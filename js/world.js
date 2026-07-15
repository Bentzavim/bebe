// SILVERMOOR — overworld: movement, camera, NPCs, warps, wild encounters.
'use strict';

// Pixels per frame the player walks (TILE = 16). Lower = slower, calmer pace.
const WALK_SPEED = 1;

const World = {
  flashTimer: 0,       // battle-start flash
  pendingBattle: null,

  map() { return MAPS[Game.map]; },
  tileAt(x, y) {
    const m = this.map();
    if (y < 0 || y >= m.rows.length || x < 0 || x >= m.rows[0].length) return null;
    return LEGEND[m.rows[y][x]] || LEGEND['.'];
  },

  npcAt(x, y) {
    for (const n of this.map().npcs) {
      if (n.hideIf && Game.flags[n.hideIf]) continue;
      if (n.x === x && n.y === y) return n;
    }
    return null;
  },

  itemAt(x, y) {
    const items = this.map().items || [];
    for (const it of items) {
      if (!Game.flags[it.flag] && it.x === x && it.y === y) return it;
    }
    return null;
  },

  solid(x, y) {
    const t = this.tileAt(x, y);
    if (!t || t.solid) return true;
    if (this.npcAt(x, y)) return true;
    if (this.itemAt(x, y)) return true;
    return false;
  },

  // ---------- update ----------
  update() {
    Sound.tick();
    if (this.flashTimer > 0) {
      this.flashTimer--;
      if (this.flashTimer === 0 && this.pendingBattle) {
        const b = this.pendingBattle; this.pendingBattle = null;
        Battle.start(b);
      }
      return;
    }
    if (Menu.active) { Menu.update(); return; }
    if (Dialog.active) { Dialog.update(); return; }
    if (Choice.active) { Choice.update(); return; }

    const p = Game.player;

    if (!p.moving) {
      if (Input.pressed('B')) { Sound.sfx.select(); Menu.openPause(); return; }
      if (Input.pressed('A')) { this.interact(); return; }

      let dir = null;
      if (Input.held('left')) dir = 'left';
      else if (Input.held('right')) dir = 'right';
      else if (Input.held('up')) dir = 'up';
      else if (Input.held('down')) dir = 'down';
      if (!dir) return;

      const d = { left:[-1,0], right:[1,0], up:[0,-1], down:[0,1] }[dir];
      if (p.dir !== dir) { p.dir = dir; Input.flush(); return; } // turn first
      const nx = p.x + d[0], ny = p.y + d[1];

      // map edge exits
      const m = this.map();
      if (ny < 0 && m.exits.north) { this.gotoMap(m.exits.north); return; }
      if (ny >= m.rows.length && m.exits.south) { this.gotoMap(m.exits.south); return; }
      if (nx < 0 && m.exits.west) { this.gotoMap(m.exits.west); return; }
      if (nx >= m.rows[0].length && m.exits.east) { this.gotoMap(m.exits.east); return; }

      if (this.solid(nx, ny)) { if (Game.frame % 20 === 0) Sound.sfx.bump(); return; }
      p.moving = true;
      p.mx = d[0]; p.my = d[1];
      p.step = 0;
    } else {
      p.step += WALK_SPEED;
      if (p.step >= TILE) {
        p.x += p.mx; p.y += p.my;
        p.moving = false; p.step = 0;
        this.onStep();
      }
    }
  },

  gotoMap(exit) {
    Game.map = exit.map;
    Game.player.x = exit.x; Game.player.y = exit.y;
    if (exit.dir) Game.player.dir = exit.dir;
    Game.player.moving = false; Game.player.step = 0; Game.player.mx = 0; Game.player.my = 0;
    Input.flush();
    Sound.play(this.map().music);
  },

  onStep() {
    const p = Game.player;
    const m = this.map();

    // warps (cave entrances etc)
    const warp = m.warps && m.warps[p.x + ',' + p.y];
    if (warp) { Sound.sfx.select(); this.gotoMap(warp); return; }

    // scripted triggers
    for (const tr of (m.triggers || [])) {
      if (tr.x === p.x && tr.y === p.y && tr.rival && !Game.flags.rivalBeaten && Game.flags.starter) {
        this.rivalAmbush();
        return;
      }
    }

    // wild encounters
    const t = this.tileAt(p.x, p.y);
    const enc = m.encounters;
    if (enc && ((t.grass) || (enc.all && !t.solid)) && Math.random() < enc.rate) {
      this.startWild();
    }
  },

  pickEncounter() {
    const enc = this.map().encounters;
    let roll = Math.random() * 100;
    for (const [sp, weight, lo, hi] of enc.table) {
      roll -= weight;
      if (roll <= 0) {
        const lv = lo + Math.floor(Math.random() * (hi - lo + 1));
        return mkBeast(sp, lv);
      }
    }
    const [sp,,lo] = enc.table[0];
    return mkBeast(sp, lo);
  },

  startWild() {
    if (firstHealthy() < 0) return;
    const foe = this.pickEncounter();
    this.beginBattle({
      kind: 'wild',
      foeParty: [foe],
      onEnd: (r) => this.afterBattle(r),
    });
  },

  beginBattle(opts) {
    this.flashTimer = 40;
    this.pendingBattle = opts;
    Sound.sfx.superhit();
  },

  afterBattle(result) {
    Sound.play(this.map().music);
    if (result === 'lose') this.whiteout();
  },

  whiteout() {
    Game.money = Math.floor(Game.money / 2);
    healParty();
    Game.map = 'moonvale';
    Game.player.x = 8; Game.player.y = 7; Game.player.dir = 'down';
    Game.player.moving = false; Game.player.step = 0;
    Sound.play('town');
    Dialog.show(['Everything went white...',
      'You scurried back home and MOM patched up your beasts. You lost half your money...']);
  },

  rivalAmbush() {
    Game.flags.rivalSeen = true;
    Dialog.show(TRAINERS.rival.intro, () => {
      this.beginBattle({
        kind: 'trainer',
        trainer: TRAINERS.rival,
        foeParty: TRAINERS.rival.party(),
        onEnd: (r) => {
          Sound.play(this.map().music);
          if (r === 'win') {
            Game.flags.rivalBeaten = true;
            Dialog.show("STERLING stormed off toward ARGENT CITY...");
          } else if (r === 'lose') {
            this.whiteout();
          }
        },
      });
    });
  },

  // ---------- interaction ----------
  interact() {
    const p = Game.player;
    const d = { left:[-1,0], right:[1,0], up:[0,-1], down:[0,1] }[p.dir];
    const tx = p.x + d[0], ty = p.y + d[1];
    const m = this.map();

    // item pickup
    const item = this.itemAt(tx, ty);
    if (item) {
      Game.flags[item.flag] = true;
      Game.bag[item.item] = (Game.bag[item.item] || 0) + item.qty;
      Sound.sfx.heal();
      Dialog.show('You found ' + (item.qty > 1 ? item.qty + ' ' : 'a ') + ITEMS[item.item].name + (item.qty > 1 ? 'S' : '') + '!');
      return;
    }

    // NPC
    const npc = this.npcAt(tx, ty);
    if (npc) { this.talkTo(npc); return; }

    // signs & doors
    const key = tx + ',' + ty;
    const t = this.tileAt(tx, ty);
    if (t && t.sign && m.signs[key]) { Sound.sfx.select(); Dialog.show(m.signs[key]); return; }
    if (t && t.door) { Sound.sfx.select(); Dialog.show(m.doors[key] || 'The door is locked.'); return; }
  },

  talkTo(npc) {
    // face the player
    const p = Game.player;
    if (!npc.noTurn) {
      npc.dir = p.x < npc.x ? 'left' : p.x > npc.x ? 'right' : p.y < npc.y ? 'up' : 'down';
    }
    Sound.sfx.select();

    if (npc.starter) { this.starterScene(npc); return; }

    if (npc.shop) {
      Dialog.show('MERCHANT: Welcome! Finest goods under the moon!', () => Menu.openShop(npc.shop));
      return;
    }

    if (npc.heal) {
      const lines = (Game.party.length === 0 && npc.linesNoParty) ? npc.linesNoParty : npc.lines;
      Dialog.show(lines, () => {
        if (Game.party.length > 0) { healParty(); Sound.sfx.heal(); }
      });
      return;
    }

    if (npc.trainer && !Game.flags[npc.beatenFlag]) {
      const tr = TRAINERS[npc.trainer];
      Dialog.show(tr.intro, () => {
        this.beginBattle({
          kind: 'trainer',
          trainer: tr,
          foeParty: tr.party(),
          onEnd: (r) => {
            Sound.play(this.map().music);
            if (r === 'win') {
              Game.flags[npc.beatenFlag] = true;
              if (npc.trainer === 'warden') {
                Dialog.show(['ARGENTA handed you the SILVER CREST!',
                  'You are a true MOONKEEPER now. (You have reached the end of this tale... but wild beasts still roam. Keep catching!)']);
              }
            } else if (r === 'lose') {
              this.whiteout();
            }
          },
        });
      });
      return;
    }
    if (npc.trainer && Game.flags[npc.beatenFlag]) {
      Dialog.show(npc.afterLines || [TRAINERS[npc.trainer].lose]);
      return;
    }

    Dialog.show(npc.lines || '...');
  },

  starterScene(npc) {
    if (Game.flags.starter) {
      Dialog.show('PROF. ASPEN: How is ' + DEX[Game.flags.starterId].name + ' doing? Beasts grow when they battle. Head north to ROUTE 1!');
      return;
    }
    Dialog.show(['PROF. ASPEN: Ah! I was hoping you would come by. I study the moon beasts of SILVERMOOR.',
      'A young keeper needs a partner. Go on... choose one!'], () => {
      const opts = STARTERS.map(id => DEX[id].name + ' ' + DEX[id].types[0]);
      Choice.show(opts, (c) => {
        if (c < 0) { Dialog.show('PROF. ASPEN: Take your time!'); return; }
        const id = STARTERS[c];
        Dialog.show('Choose ' + DEX[id].name + ', the ' + DEX[id].types[0] + ' beast?', () => {
          Choice.show(['YES','NO'], (yn) => {
            if (yn !== 0) { this.starterScene(npc); return; }
            Game.party.push(mkBeast(id, 5));
            Game.flags.starter = true;
            Game.flags.starterId = id;
            Game.bag.orb += 5;
            Game.bag.tonic += 3;
            Sound.sfx.caught();
            Dialog.show([DEX[id].name + ' looks happy to meet you!',
              'PROF. ASPEN: Take these 5 MOON ORBS and 3 TONICS too.',
              'Weaken wild beasts, then throw an orb to catch them. Now go — the WARDEN of ARGENT CITY awaits a challenger like you!']);
          }, { cancelable:false });
        });
      }, { x:4, y:4 });
    });
  },

  // ---------- draw ----------
  draw() {
    const m = this.map();
    const p = Game.player;
    const mw = m.rows[0].length * TILE, mh = m.rows.length * TILE;

    // camera centered on player (with sub-tile offset), clamped
    let px = p.x * TILE + (p.moving ? p.mx * p.step : 0);
    let py = p.y * TILE + (p.moving ? p.my * p.step : 0);
    let camX = Math.round(px - W/2 + TILE/2);
    let camY = Math.round(py - H/2 + TILE/2);
    camX = Math.max(0, Math.min(mw - W, camX));
    camY = Math.max(0, Math.min(mh - H, camY));
    if (mw < W) camX = -(W - mw) / 2;
    if (mh < H) camY = -(H - mh) / 2;

    S.fillStyle = '#101018'; S.fillRect(0, 0, W, H);
    S.imageSmoothingEnabled = false;

    const frame = (Game.frame >> 5) & 1;
    const x0 = Math.floor(camX / TILE), y0 = Math.floor(camY / TILE);
    for (let ty = y0; ty <= y0 + Math.ceil(H/TILE); ty++) {
      for (let tx = x0; tx <= x0 + Math.ceil(W/TILE); tx++) {
        if (ty < 0 || ty >= m.rows.length || tx < 0 || tx >= m.rows[0].length) continue;
        const leg = LEGEND[m.rows[ty][tx]];
        if (!leg) continue;
        const tile = Tiles[leg.t];
        S.drawImage(tile[frame % tile.length], tx * TILE - camX, ty * TILE - camY);
      }
    }

    // items on ground
    for (const it of (m.items || [])) {
      if (Game.flags[it.flag]) continue;
      S.drawImage(Tiles.itemBall[0], it.x * TILE - camX, it.y * TILE - camY);
    }

    // NPCs
    for (const n of m.npcs) {
      if (n.hideIf && Game.flags[n.hideIf]) continue;
      const set = Sprites.chars[n.id] || Sprites.chars.kid;
      const spr = set[n.dir + '0'] || set.down0;
      S.drawImage(spr, n.x * TILE - camX, n.y * TILE - camY - 2);
    }

    // player
    const set = Sprites.chars.hero;
    const wf = p.moving && ((p.step >> 3) & 1) ? '1' : '0';
    const spr = set[p.dir + wf] || set.down0;
    S.drawImage(spr, px - camX, py - camY - 2);

    // map name toast on entry could go here (kept minimal)

    if (this.flashTimer > 0) {
      if ((this.flashTimer >> 2) & 1) { S.fillStyle = '#f8f8f8'; S.fillRect(0, 0, W, H); }
      else if (this.flashTimer < 12) { S.fillStyle = '#101018'; S.fillRect(0, 0, W, H); }
    }

    Dialog.draw();
    Choice.draw();
    if (Menu.active) Menu.draw();
  },
};
