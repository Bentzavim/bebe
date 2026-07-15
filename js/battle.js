// SILVERMOOR — battle engine (wild + trainer battles).
'use strict';

const Battle = {
  active: false,
  kind: 'wild',            // 'wild' | 'trainer'
  trainer: null,           // trainer def
  foeParty: [], foeIdx: 0,
  playerIdx: 0,
  stages: null,            // stat stages
  steps: [],               // step queue
  mode: 'seq',             // 'seq' | 'menu' | 'moves'
  menuIdx: 0, moveIdx: 0,
  msg: '', msgChars: 0,
  dispHp: { p:0, f:0 },    // animated hp bar values
  dispExp: 0,
  flash: { p:0, f:0 },
  shake: { p:0, f:0 },
  wait: 0,
  onEnd: null,
  result: null,
  catching: 0,             // orb shake animation counter

  get pb() { return Game.party[this.playerIdx]; },
  get fb() { return this.foeParty[this.foeIdx]; },

  // ---------- lifecycle ----------
  start(opts) {
    this.active = true;
    Game.state = 'battle';
    this.kind = opts.kind;
    this.trainer = opts.trainer || null;
    this.foeParty = opts.foeParty;
    this.foeIdx = 0;
    this.playerIdx = Math.max(0, firstHealthy());
    this.stages = { p:{atk:0,def:0}, f:{atk:0,def:0} };
    this.steps = [];
    this.mode = 'seq';
    this.msg = ''; this.msgChars = 0;
    this.onEnd = opts.onEnd || null;
    this.result = null;
    this.dispHp.p = this.pb.hp;
    this.dispHp.f = this.fb.hp;
    this.dispExp = this.expFrac();
    this.flash.p = this.flash.f = 0;
    this.shake.p = this.shake.f = 0;
    Sound.play('battle');

    if (this.kind === 'trainer') {
      this.push(
        this.mMsg(this.trainer.intro),
        this.mMsg(this.trainer.name + ' sent out ' + beastName(this.fb) + '!'),
        this.mMsg('Go! ' + beastName(this.pb) + '!'),
        { t:'menu' },
      );
    } else {
      this.push(
        this.mMsg('Wild ' + beastName(this.fb) + ' appeared!'),
        this.mMsg('Go! ' + beastName(this.pb) + '!'),
        { t:'menu' },
      );
    }
  },

  end(result) {
    this.active = false;
    Game.state = 'world';
    const cb = this.onEnd; this.onEnd = null;
    if (cb) cb(result);
  },

  // ---------- step helpers ----------
  mMsg(s) { return { t:'msg', s }; },
  mFn(f) { return { t:'fn', f }; },
  push(...st) { this.steps.push(...st); },
  pushFront(...st) { this.steps.unshift(...st); },

  expFrac() {
    const b = this.pb;
    const cur = expForLevel(b.level), next = expForLevel(b.level + 1);
    return Math.max(0, Math.min(1, (b.exp - cur) / (next - cur)));
  },

  stageMult(s) { return s >= 0 ? (2 + s) / 2 : 2 / (2 - s); },

  // ---------- combat math ----------
  calcDamage(att, def, attStage, defStage, move) {
    const level = att.level;
    const atk = att.stats.atk * this.stageMult(attStage.atk);
    const dfn = Math.max(1, def.stats.def * this.stageMult(defStage.def));
    let dmg = ((2 * level / 5 + 2) * move.pow * atk / dfn) / 50 + 2;
    const eff = typeEff(move.type, DEX[def.species].types);
    dmg *= eff;
    if (DEX[att.species].types.includes(move.type)) dmg *= 1.5; // STAB
    const crit = Math.random() < 1/16;
    if (crit) dmg *= 1.5;
    dmg *= 0.85 + Math.random() * 0.15;
    return { dmg: Math.max(eff === 0 ? 0 : 1, Math.floor(dmg)), eff, crit };
  },

  foePickMove() {
    const f = this.fb;
    const damaging = f.moves.filter(m => MOVES[m].pow > 0);
    if (damaging.length && Math.random() < 0.75) {
      let best = damaging[0], bestEff = -1;
      for (const m of damaging) {
        const e = typeEff(MOVES[m].type, DEX[this.pb.species].types) * MOVES[m].pow;
        if (e > bestEff) { bestEff = e; best = m; }
      }
      return Math.random() < 0.7 ? best : damaging[Math.floor(Math.random()*damaging.length)];
    }
    return f.moves[Math.floor(Math.random() * f.moves.length)];
  },

  // queue one side's move execution
  queueMove(side, moveId) {
    const isP = side === 'p';
    const att = () => isP ? this.pb : this.fb;
    const def = () => isP ? this.fb : this.pb;
    const attStage = isP ? this.stages.p : this.stages.f;
    const defStage = isP ? this.stages.f : this.stages.p;
    const move = MOVES[moveId];

    this.push(this.mFn(() => {
      if (att().hp <= 0 || def().hp <= 0) return; // move fizzles
      const seq = [ this.mMsg(beastName(att()) + ' used ' + move.name + '!') ];

      if (Math.random() * 100 >= move.acc) {
        seq.push(this.mMsg('But it missed!'));
        this.pushFront(...seq);
        return;
      }

      if (move.pow > 0) {
        const r = this.calcDamage(att(), def(), attStage, defStage, move);
        seq.push(this.mFn(() => {
          this.flash[isP ? 'f' : 'p'] = 16;
          this.shake[isP ? 'f' : 'p'] = 10;
          if (r.eff > 1) Sound.sfx.superhit();
          else if (r.eff < 1) Sound.sfx.weakhit();
          else Sound.sfx.hit();
        }));
        seq.push({ t:'wait', n:18 });
        seq.push(this.mFn(() => {
          def().hp = Math.max(0, def().hp - r.dmg);
        }));
        seq.push({ t:'hp', side: isP ? 'f' : 'p' });
        if (r.eff === 0) seq.push(this.mMsg('It had no effect...'));
        else {
          if (r.crit) seq.push(this.mMsg('A critical hit!'));
          if (r.eff > 1) seq.push(this.mMsg("It's super effective!"));
          else if (r.eff < 1) seq.push(this.mMsg("It's not very effective..."));
        }
        seq.push(this.mFn(() => this.checkFaint(isP ? 'f' : 'p')));
      } else if (move.effect === 'foeAtk-1') {
        seq.push(this.mFn(() => { defStage.atk = Math.max(-6, defStage.atk - 1); Sound.sfx.weakhit(); }));
        seq.push(this.mMsg(beastName(def()) + "'s ATTACK fell!"));
      } else if (move.effect === 'selfDef+1') {
        seq.push(this.mFn(() => { attStage.def = Math.min(6, attStage.def + 1); Sound.sfx.select(); }));
        seq.push(this.mMsg(beastName(att()) + "'s DEFENSE rose!"));
      } else if (move.effect === 'heal50') {
        seq.push(this.mFn(() => {
          att().hp = Math.min(att().stats.hp, att().hp + Math.floor(att().stats.hp / 2));
          Sound.sfx.heal();
        }));
        seq.push({ t:'hp', side: isP ? 'p' : 'f' });
        seq.push(this.mMsg(beastName(att()) + ' bathed in moonlight!'));
      }
      this.pushFront(...seq);
    }));
  },

  // full round: both sides act in speed order; then back to menu
  queueRound(playerMoveId) {
    const foeMoveId = this.foePickMove();
    const pSpd = this.pb.stats.spd, fSpd = this.fb.stats.spd;
    const playerFirst = pSpd > fSpd || (pSpd === fSpd && Math.random() < 0.5);
    if (playerFirst) { this.queueMove('p', playerMoveId); this.queueMove('f', foeMoveId); }
    else { this.queueMove('f', foeMoveId); this.queueMove('p', playerMoveId); }
    this.push({ t:'menu' });
  },

  // foe gets a free attack (after switch/item/failed run)
  queueFoeAttack() {
    this.queueMove('f', this.foePickMove());
    this.push({ t:'menu' });
  },

  // ---------- faints, exp, evolution ----------
  checkFaint(side) {
    if (side === 'f') {
      if (this.fb.hp > 0) return;
      const foe = this.fb;
      this.pushFront(
        this.mFn(() => { Sound.sfx.faint(); this.flash.f = 30; }),
        { t:'wait', n:20 },
        this.mMsg(beastName(foe) + ' fainted!'),
        this.mFn(() => this.queueExpGain(foe)),
      );
    } else {
      if (this.pb.hp > 0) return;
      const mine = this.pb;
      this.pushFront(
        this.mFn(() => { Sound.sfx.faint(); this.flash.p = 30; }),
        { t:'wait', n:20 },
        this.mMsg(beastName(mine) + ' fainted!'),
        this.mFn(() => {
          // drop everything else queued this round and handle the faint
          this.steps = [];
          if (firstHealthy() < 0) {
            this.push(
              this.mMsg('You have no beasts left...'),
              this.mFn(() => this.end('lose')),
            );
          } else {
            this.push(this.mFn(() => this.forceSwitch()));
          }
        }),
      );
    }
  },

  forceSwitch() {
    Menu.pickBeast((i) => {
      if (i < 0 || Game.party[i].hp <= 0) {
        this.pushFront(this.mMsg('Choose a healthy beast!'), this.mFn(() => this.forceSwitch()));
      } else {
        this.switchTo(i, true);
      }
    }, 'switch');
  },

  switchTo(i, free) {
    this.playerIdx = i;
    this.stages.p = { atk:0, def:0 };
    this.dispHp.p = this.pb.hp;
    this.dispExp = this.expFrac();
    this.pushFront(this.mMsg('Go! ' + beastName(this.pb) + '!'));
    if (free) this.push({ t:'menu' });
  },

  queueExpGain(foe) {
    const gain = Math.floor(DEX[foe.species].expy * foe.level / 6 * (this.kind === 'trainer' ? 1.5 : 1));
    const b = this.pb;
    const seq = [
      this.mMsg(beastName(b) + ' gained ' + gain + ' EXP!'),
      this.mFn(() => { b.exp += gain; }),
      { t:'exp' },
      this.mFn(() => this.queueLevelUps()),
      this.mFn(() => this.queueNextFoeOrWin()),
    ];
    this.pushFront(...seq);
  },

  queueLevelUps() {
    const b = this.pb;
    if (b.exp < expForLevel(b.level + 1)) return;
    const seq = [];
    seq.push(this.mFn(() => {
      b.level++;
      const old = b.stats;
      b.stats = calcStats(b.species, b.level);
      b.hp = Math.min(b.stats.hp, b.hp + (b.stats.hp - old.hp));
      this.dispHp.p = b.hp;
      this.dispExp = this.expFrac();
      Sound.sfx.levelup();
    }));
    seq.push(this.mFn(() => {
      this.pushFront(this.mMsg(beastName(b) + ' grew to LV ' + b.level + '!'));
    }));
    seq.push(this.mFn(() => this.queueLearnMoves(b)));
    seq.push(this.mFn(() => this.queueEvolution(b)));
    seq.push(this.mFn(() => this.queueLevelUps())); // may level again
    this.pushFront(...seq);
  },

  queueLearnMoves(b) {
    const newMoves = DEX[b.species].learnset.filter(([lv,m]) => lv === b.level && !b.moves.includes(m));
    for (const [, mid] of newMoves) {
      this.pushFront(this.mFn(() => {
        if (b.moves.length < 4) {
          b.moves.push(mid);
          this.pushFront(this.mMsg(beastName(b) + ' learned ' + MOVES[mid].name + '!'));
        } else {
          this.pushFront(
            this.mMsg(beastName(b) + ' wants to learn ' + MOVES[mid].name + '! Forget an old move?'),
            { t:'choice',
              options: b.moves.map(m => MOVES[m].name).concat('GIVE UP'),
              cb: (c) => {
                if (c >= 0 && c < 4) {
                  const old = MOVES[b.moves[c]].name;
                  b.moves[c] = mid;
                  this.pushFront(this.mMsg(b ? beastName(b) + ' forgot ' + old + ' and learned ' + MOVES[mid].name + '!' : ''));
                } else {
                  this.pushFront(this.mMsg(beastName(b) + ' did not learn ' + MOVES[mid].name + '.'));
                }
              } },
          );
        }
      }));
    }
  },

  queueEvolution(b) {
    const ev = DEX[b.species].evolve;
    if (!ev || b.level < ev.at) return;
    this.pushFront(
      this.mMsg('What? ' + beastName(b) + ' is evolving!'),
      this.mFn(() => {
        this.flash.p = 40;
        Sound.sfx.levelup();
        const hpFrac = b.hp / b.stats.hp;
        b.species = ev.to;
        b.stats = calcStats(b.species, b.level);
        b.hp = Math.max(1, Math.round(b.stats.hp * hpFrac));
        this.dispHp.p = b.hp;
      }),
      { t:'wait', n:30 },
      this.mFn(() => { this.pushFront(this.mMsg('It evolved into ' + beastName(b) + '!')); }),
      this.mFn(() => this.queueLearnMoves(b)),
    );
  },

  queueNextFoeOrWin() {
    if (this.kind === 'trainer' && this.foeIdx < this.foeParty.length - 1) {
      this.pushFront(this.mFn(() => {
        this.foeIdx++;
        this.stages.f = { atk:0, def:0 };
        this.dispHp.f = this.fb.hp;
        this.pushFront(
          this.mMsg(this.trainer.name + ' sent out ' + beastName(this.fb) + '!'),
          { t:'menu' },
        );
      }));
    } else if (this.kind === 'trainer') {
      this.pushFront(
        this.mFn(() => Sound.sfx.victory()),
        this.mMsg('You defeated ' + this.trainer.name + '!'),
        this.mMsg(this.trainer.lose),
        this.mFn(() => { Game.money += this.trainer.payout; }),
        this.mMsg('You got $' + this.trainer.payout + ' for winning!'),
        this.mFn(() => this.end('win')),
      );
    } else {
      this.pushFront(this.mFn(() => this.end('win')));
    }
  },

  // ---------- catching ----------
  queueCatch() {
    Game.bag.orb--;
    const foe = this.fb;
    const rate = DEX[foe.species].catch;
    const p = Math.max(0.08, Math.min(0.95, rate * (1.3 - foe.hp / foe.stats.hp)));
    const success = Math.random() < p;
    const shakes = success ? 3 : (Math.random() < p + 0.3 ? 2 : 1);

    this.push(
      this.mMsg('You threw a MOON ORB!'),
      this.mFn(() => { Sound.sfx.throw_(); this.catching = 1; this.flash.f = 999; }),
      { t:'wait', n:20 },
    );
    for (let i = 0; i < shakes; i++) {
      this.push(
        this.mFn(() => { Sound.sfx.shake(); this.shake.f = 8; }),
        { t:'wait', n:24 },
      );
    }
    if (success) {
      this.push(
        this.mFn(() => Sound.sfx.caught()),
        this.mMsg('Gotcha! ' + beastName(foe) + ' was caught!'),
        this.mFn(() => {
          this.catching = 0;
          if (Game.party.length < 6) {
            Game.party.push(foe);
            this.pushFront(this.mMsg(beastName(foe) + ' joined your party!'));
          } else {
            Game.vault.push(foe);
            this.pushFront(this.mMsg(beastName(foe) + ' was sent to the VAULT.'));
          }
          this.pushFront(this.mFn(() => this.end('caught')));
        }),
      );
    } else {
      this.push(
        this.mFn(() => { this.catching = 0; this.flash.f = 0; Sound.sfx.bump(); }),
        this.mMsg('Oh no! It broke free!'),
        this.mFn(() => this.queueFoeAttack()),
      );
    }
  },

  // ---------- update ----------
  update() {
    Sound.tick();
    if (this.flash.p > 0 && this.flash.p < 900) this.flash.p--;
    if (this.flash.f > 0 && this.flash.f < 900) this.flash.f--;
    if (this.shake.p > 0) this.shake.p--;
    if (this.shake.f > 0) this.shake.f--;
    // animate hp bars
    for (const side of ['p','f']) {
      const target = side === 'p' ? (this.pb ? this.pb.hp : 0) : (this.fb ? this.fb.hp : 0);
      const d = this.dispHp[side];
      if (Math.abs(d - target) > 0.01) {
        const speed = Math.max(0.3, Math.abs(d - target) / 20);
        this.dispHp[side] += d < target ? speed : -speed;
        if (Math.abs(this.dispHp[side] - target) <= speed) this.dispHp[side] = target;
      }
    }
    // exp bar
    const ef = this.expFrac();
    if (Math.abs(this.dispExp - ef) > 0.002) {
      this.dispExp += this.dispExp < ef ? 0.02 : -0.05;
      if (Math.abs(this.dispExp - ef) < 0.021) this.dispExp = ef;
    }

    if (Menu.active) { Menu.update(); return; }
    if (Choice.active) { Choice.update(); return; }

    if (this.mode === 'menu') { this.updMenu(); return; }
    if (this.mode === 'moves') { this.updMoves(); return; }
    this.runSteps();
  },

  runSteps() {
    if (this.wait > 0) { this.wait--; return; }
    // hp animation blocking
    if (this.blockHp) {
      const side = this.blockHp;
      const target = side === 'p' ? this.pb.hp : this.fb.hp;
      if (Math.abs(this.dispHp[side] - target) < 0.01) this.blockHp = null;
      else return;
    }
    if (this.blockExp) {
      if (Math.abs(this.dispExp - this.expFrac()) < 0.003) this.blockExp = null;
      else return;
    }
    if (this.msgWaiting) {
      // typewriter then wait for key
      const total = this.msg.length;
      if (this.msgChars < total) {
        this.msgChars += (Input.held('A') || Input.held('B')) ? 3 : 1;
        Input.pressed('A'); Input.pressed('B');
        return;
      }
      if (Input.pressed('A') || Input.pressed('B')) {
        Sound.sfx.select();
        this.msgWaiting = false;
      }
      return;
    }
    if (!this.active) return;
    const st = this.steps.shift();
    if (!st) { this.mode = 'menu'; this.menuIdx = 0; return; }
    switch (st.t) {
      case 'msg':
        this.msg = st.s; this.msgChars = 0; this.msgWaiting = true;
        break;
      case 'fn': st.f(); break;
      case 'wait': this.wait = st.n; break;
      case 'hp': this.blockHp = st.side; break;
      case 'exp': this.blockExp = true; break;
      case 'menu': this.mode = 'menu'; this.menuIdx = 0; this.msg = ''; break;
      case 'choice':
        Choice.show(st.options, (c) => { st.cb(c); }, { cancelable:false });
        break;
    }
  },

  updMenu() {
    const grid = ['FIGHT','BAG','BEAST','RUN'];
    if (Input.pressed('left') || Input.pressed('right')) { this.menuIdx ^= 1; Sound.sfx.move(); }
    if (Input.pressed('up') || Input.pressed('down')) { this.menuIdx ^= 2; Sound.sfx.move(); }
    if (!Input.pressed('A')) return;
    Sound.sfx.select();
    const pick = grid[this.menuIdx];
    if (pick === 'FIGHT') { this.mode = 'moves'; this.moveIdx = 0; }
    else if (pick === 'BAG') {
      Menu.pickItem((itemId) => {
        if (!itemId) return; // stayed in menu
        this.mode = 'seq';
        const item = ITEMS[itemId];
        if (item.ball) {
          if (this.kind === 'trainer') {
            this.push(this.mMsg("You can't catch another trainer's beast!"), { t:'menu' });
          } else {
            this.queueCatch();
          }
        } else {
          const b = this.pb;
          if (b.hp >= b.stats.hp) {
            this.push(this.mMsg(beastName(b) + ' is already at full HP!'), { t:'menu' });
          } else {
            Game.bag[itemId]--;
            this.push(
              this.mFn(() => { b.hp = Math.min(b.stats.hp, b.hp + item.heal); Sound.sfx.heal(); }),
              { t:'hp', side:'p' },
              this.mMsg(beastName(b) + ' recovered HP!'),
              this.mFn(() => this.queueFoeAttack()),
            );
          }
        }
      });
    }
    else if (pick === 'BEAST') {
      Menu.pickBeast((i) => {
        if (i < 0) return;
        if (i === this.playerIdx) { this.push(this.mMsg(beastName(this.pb) + ' is already out!'), { t:'menu' }); this.mode='seq'; return; }
        if (Game.party[i].hp <= 0) { this.push(this.mMsg('It has no energy left to battle!'), { t:'menu' }); this.mode='seq'; return; }
        this.mode = 'seq';
        this.push(
          this.mMsg('Come back, ' + beastName(this.pb) + '!'),
          this.mFn(() => {
            this.playerIdx = i;
            this.stages.p = { atk:0, def:0 };
            this.dispHp.p = this.pb.hp;
            this.dispExp = this.expFrac();
          }),
          this.mFn(() => this.pushFront(this.mMsg('Go! ' + beastName(this.pb) + '!'))),
          this.mFn(() => this.queueFoeAttack()),
        );
      }, 'switch');
    }
    else if (pick === 'RUN') {
      this.mode = 'seq';
      if (this.kind === 'trainer') {
        this.push(this.mMsg("You can't run from a trainer battle!"), { t:'menu' });
      } else {
        const chance = Math.max(0.3, Math.min(0.95, 0.6 + (this.pb.stats.spd - this.fb.stats.spd) / 100));
        if (Math.random() < chance) {
          this.push(
            this.mFn(() => Sound.sfx.run()),
            this.mMsg('Got away safely!'),
            this.mFn(() => this.end('ran')),
          );
        } else {
          this.push(this.mMsg("Can't escape!"), this.mFn(() => this.queueFoeAttack()));
        }
      }
    }
  },

  updMoves() {
    const moves = this.pb.moves;
    if (Input.pressed('B')) { Sound.sfx.back(); this.mode = 'menu'; return; }
    if (Input.pressed('left') || Input.pressed('right')) { if (moves.length > 1) { this.moveIdx ^= 1; Sound.sfx.move(); } }
    if (Input.pressed('up') || Input.pressed('down')) { if (moves.length > 2) { this.moveIdx ^= 2; Sound.sfx.move(); } }
    this.moveIdx = Math.min(this.moveIdx, moves.length - 1);
    if (!Input.pressed('A')) return;
    Sound.sfx.select();
    this.mode = 'seq';
    this.queueRound(moves[this.moveIdx]);
  },

  // ---------- draw ----------
  draw() {
    // background
    S.fillStyle = '#f0f0f4'; S.fillRect(0, 0, W, H);
    S.fillStyle = '#d8e8c8';
    S.beginPath(); S.ellipse(128, 56, 30, 8, 0, 0, 7); S.fill();
    S.beginPath(); S.ellipse(34, 106, 32, 8, 0, 0, 7); S.fill();

    S.imageSmoothingEnabled = false;

    // foe sprite
    const fb = this.fb;
    if (fb && fb.hp >= 0) {
      const sx = this.shake.f > 0 ? ((this.shake.f & 2) ? 2 : -2) : 0;
      const visible = this.flash.f > 0 ? ((Game.frame >> 2) & 1) === 0 : true;
      if (this.catching) {
        // orb instead of the beast
        S.fillStyle = '#182028'; S.fillRect(124 + sx, 42, 10, 10);
        S.fillStyle = '#b8c8e8'; S.fillRect(125 + sx, 43, 8, 4);
        S.fillStyle = '#6888c8'; S.fillRect(125 + sx, 47, 8, 4);
        S.fillStyle = '#f8f8f8'; S.fillRect(128 + sx, 46, 2, 2);
      } else if (visible && this.dispHp.f > 0) {
        S.imageSmoothingEnabled = true;
        S.drawImage(Sprites.mons[fb.species].front, 96 + sx, 4, 56, 56);
        S.imageSmoothingEnabled = false;
      }
    }
    // player sprite (back = mirrored)
    const pb = this.pb;
    if (pb) {
      const sx = this.shake.p > 0 ? ((this.shake.p & 2) ? 2 : -2) : 0;
      const visible = this.flash.p > 0 ? ((Game.frame >> 2) & 1) === 0 : true;
      if (visible && this.dispHp.p > 0) {
        S.imageSmoothingEnabled = true;
        S.drawImage(Sprites.mons[pb.species].back, 6 + sx, 52, 56, 56);
        S.imageSmoothingEnabled = false;
      }
    }

    // foe info
    if (fb) {
      uiBox(2, 4, 74, 26);
      drawText(S, beastName(fb), 6, 8);
      drawText(S, 'LV' + fb.level, 6, 17);
      drawHpBar(32, 19, 38, this.dispHp.f, fb.stats.hp);
    }
    // player info
    if (pb) {
      uiBox(84, 64, 74, 38);
      drawText(S, beastName(pb), 88, 68);
      drawText(S, 'LV' + pb.level, 88, 77);
      drawHpBar(114, 79, 38, this.dispHp.p, pb.stats.hp);
      const hpTxt = Math.ceil(this.dispHp.p) + '/' + pb.stats.hp;
      drawText(S, hpTxt, 152 - textWidth(hpTxt), 86);
      // exp bar
      S.fillStyle = '#283040'; S.fillRect(88, 96, 64, 3);
      S.fillStyle = '#48a8e8'; S.fillRect(88, 96, Math.round(64 * this.dispExp), 3);
      drawText(S, 'EXP', 88, 88, '#687088');
    }

    // bottom panel
    if (this.mode === 'menu') {
      uiBox(0, H-40, W, 40);
      drawText(S, 'What will ' + (pb ? beastName(pb) : '') + ' do?', 6, H-32);
      uiBox(76, H-40, 84, 40);
      const grid = ['FIGHT','BAG','BEAST','RUN'];
      for (let i = 0; i < 4; i++) {
        const gx = 90 + (i & 1) * 40, gy = H - 30 + (i >> 1) * 14;
        drawText(S, grid[i], gx, gy);
        if (i === this.menuIdx) {
          S.fillStyle = '#283040';
          S.fillRect(gx-6, gy, 1, 5); S.fillRect(gx-5, gy+1, 1, 3); S.fillRect(gx-4, gy+2, 1, 1);
        }
      }
    } else if (this.mode === 'moves') {
      uiBox(0, H-40, W, 40);
      const moves = this.pb.moves;
      for (let i = 0; i < moves.length; i++) {
        const gx = 12 + (i & 1) * 76, gy = H - 32 + (i >> 1) * 12;
        drawText(S, MOVES[moves[i]].name, gx, gy);
        if (i === this.moveIdx) {
          S.fillStyle = '#283040';
          S.fillRect(gx-6, gy, 1, 5); S.fillRect(gx-5, gy+1, 1, 3); S.fillRect(gx-4, gy+2, 1, 1);
        }
      }
      const sel = MOVES[moves[this.moveIdx]];
      drawText(S, sel.type + (sel.pow ? ' PWR ' + sel.pow : ' STATUS'), 12, H-8, TYPE_COLOR[sel.type]);
    } else {
      uiBox(0, H-40, W, 40);
      if (this.msg) {
        const lines = Dialog.wrap(this.msg, 36);
        let shown = this.msgChars;
        for (let i = 0; i < Math.min(2, lines.length); i++) {
          drawText(S, lines[i].slice(0, Math.max(0, shown)), 6, H-32 + i*10);
          shown -= lines[i].length;
        }
        if (this.msgWaiting && this.msgChars >= this.msg.length && ((Game.frame >> 4) & 1)) {
          S.fillStyle = '#283040';
          S.fillRect(W-10, H-8, 5, 1); S.fillRect(W-9, H-7, 3, 1); S.fillRect(W-8, H-6, 1, 1);
        }
      }
    }

    if (Choice.active) Choice.draw();
    if (Menu.active) Menu.draw();
  },
};
