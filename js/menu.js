// SILVERMOOR — pause menu, party screen, bag, vault, shop overlays.
'use strict';

const Menu = {
  active: false,
  mode: 'pause',       // pause | party | stats | bag | vault | shop
  idx: 0,
  scroll: 0,
  pickCb: null,        // when picking for battle / item target
  pickReason: '',      // 'switch' | 'item'
  pendingItem: null,
  shopItems: [],
  statsBeast: null,

  openPause() {
    this.active = true; this.mode = 'pause'; this.idx = 0;
  },
  // battle helpers: pick a beast (cb(index|-1)) or an item (cb(itemId|null))
  pickBeast(cb, reason) {
    this.active = true; this.mode = 'party'; this.idx = 0;
    this.pickCb = cb; this.pickReason = reason || 'switch';
  },
  pickItem(cb) {
    this.active = true; this.mode = 'bag'; this.idx = 0;
    this.pickCb = cb; this.pickReason = 'battleItem';
  },
  openShop(items) {
    this.active = true; this.mode = 'shop'; this.idx = 0;
    this.shopItems = items;
  },

  close() {
    this.active = false; this.pickCb = null; this.pickReason = '';
    this.pendingItem = null;
  },

  // ---------------- update ----------------
  update() {
    if (!this.active) return;
    if (Choice.active) { Choice.update(); return; }
    if (Dialog.active) { Dialog.update(); return; }
    const m = this.mode;
    if (m === 'pause') this.updPause();
    else if (m === 'party') this.updParty();
    else if (m === 'stats') this.updStats();
    else if (m === 'bag') this.updBag();
    else if (m === 'vault') this.updVault();
    else if (m === 'shop') this.updShop();
  },

  nav(n) {
    if (Input.pressed('up'))   { this.idx = (this.idx + n - 1) % n; Sound.sfx.move(); }
    if (Input.pressed('down')) { this.idx = (this.idx + 1) % n; Sound.sfx.move(); }
  },

  updPause() {
    const opts = ['BEASTS','BAG','VAULT','SAVE','TRANSFER','SOUND: ' + (Sound.isOn() ? 'ON' : 'OFF'),'CLOSE'];
    this.nav(opts.length);
    if (Input.pressed('B')) { Sound.sfx.back(); this.close(); return; }
    if (!Input.pressed('A')) return;
    Sound.sfx.select();
    const pick = opts[this.idx];
    if (pick === 'BEASTS') { this.mode = 'party'; this.idx = 0; }
    else if (pick === 'BAG') { this.mode = 'bag'; this.idx = 0; }
    else if (pick === 'VAULT') { this.mode = 'vault'; this.idx = 0; this.scroll = 0; }
    else if (pick === 'SAVE') {
      const ok = saveGame();
      if (ok) Sound.sfx.save();
      Dialog.show(ok ? 'Your progress has been saved!' : 'Save failed! (Is storage blocked?)');
    }
    else if (pick === 'TRANSFER') {
      Choice.show(['EXPORT SAVE','LOAD CODE','CANCEL'], (c) => {
        if (c === 0) { Transfer.showExport(); }
        else if (c === 1) {
          Transfer.showImport((ok) => {
            if (ok) {
              this.close();
              Sound.play(MAPS[Game.map].music);
              Sound.sfx.save();
              Dialog.show('Save code loaded! Your progress has been restored.');
            }
          });
        }
      });
    }
    else if (pick.startsWith('SOUND')) { Sound.toggle(); }
    else this.close();
  },

  updParty() {
    const n = Game.party.length;
    if (n === 0) { this.mode = 'pause'; return; }
    this.nav(n);
    if (Input.pressed('B')) {
      Sound.sfx.back();
      if (this.pickCb) { const cb = this.pickCb; this.close(); cb(-1); }
      else this.mode = 'pause';
      return;
    }
    if (!Input.pressed('A')) return;
    Sound.sfx.select();
    const i = this.idx;

    if (this.pickCb) { // battle switch pick / item target pick
      const cb = this.pickCb;
      if (this.pickReason === 'switch') { this.close(); cb(i); return; }
    }
    if (this.pendingItem) { // using an item on a beast (overworld)
      this.useItemOn(i);
      return;
    }
    Choice.show(['SWITCH','STATS','CANCEL'], (c) => {
      if (c === 0) {
        Choice.show(Game.party.map((b,j)=> (j===i?'>':'') + beastName(b)), (c2) => {
          if (c2 >= 0 && c2 !== i) {
            const t = Game.party[i];
            Game.party[i] = Game.party[c2];
            Game.party[c2] = t;
            Sound.sfx.select();
          }
        });
      } else if (c === 1) {
        this.statsBeast = Game.party[i];
        this.mode = 'stats';
      }
    });
  },

  updStats() {
    if (Input.pressed('A') || Input.pressed('B')) {
      Sound.sfx.back(); this.mode = 'party';
    }
  },

  updBag() {
    const ids = Object.keys(Game.bag).filter(k => Game.bag[k] > 0);
    if (Input.pressed('B')) {
      Sound.sfx.back();
      if (this.pickCb) { const cb = this.pickCb; this.close(); cb(null); }
      else this.mode = 'pause';
      return;
    }
    if (ids.length === 0) {
      if (Input.pressed('A')) { Sound.sfx.back(); }
      return;
    }
    this.idx = Math.min(this.idx, ids.length - 1);
    this.nav(ids.length);
    if (!Input.pressed('A')) return;
    Sound.sfx.select();
    const id = ids[this.idx];

    if (this.pickCb) { // battle: hand chosen item back
      const cb = this.pickCb; this.close(); cb(id); return;
    }
    const item = ITEMS[id];
    if (item.ball) { Dialog.show("Can't use that here! Throw orbs during battle."); return; }
    // heal item: pick target
    this.pendingItem = id;
    this.mode = 'party'; this.idx = 0;
    Dialog.show('Use ' + item.name + ' on which beast?');
  },

  useItemOn(i) {
    const id = this.pendingItem;
    const item = ITEMS[id];
    const b = Game.party[i];
    this.pendingItem = null;
    if (b.hp <= 0) { Dialog.show(beastName(b) + ' has fainted! A TONIC cannot help now.'); this.mode = 'bag'; return; }
    if (b.hp >= b.stats.hp) { Dialog.show(beastName(b) + ' is already at full HP!'); this.mode = 'bag'; return; }
    b.hp = Math.min(b.stats.hp, b.hp + item.heal);
    Game.bag[id]--;
    Sound.sfx.heal();
    Dialog.show(beastName(b) + ' recovered HP!');
    this.mode = 'bag'; this.idx = 0;
  },

  updVault() {
    if (Input.pressed('A') || Input.pressed('B')) { Sound.sfx.back(); this.mode = 'pause'; return; }
    if (Input.pressed('up') && this.scroll > 0) this.scroll--;
    if (Input.pressed('down') && this.scroll < Math.max(0, Game.vault.length - 8)) this.scroll++;
  },

  updShop() {
    const opts = this.shopItems;
    if (Input.pressed('B')) { Sound.sfx.back(); this.close(); return; }
    this.nav(opts.length + 1);
    if (!Input.pressed('A')) return;
    if (this.idx === opts.length) { Sound.sfx.back(); this.close(); return; }
    const id = opts[this.idx];
    const item = ITEMS[id];
    if (Game.money < item.price) { Sound.sfx.bump(); Dialog.show("You can't afford that!"); return; }
    Game.money -= item.price;
    Game.bag[id] = (Game.bag[id] || 0) + 1;
    Sound.sfx.select();
    Dialog.show('You bought a ' + item.name + '!');
  },

  // ---------------- draw ----------------
  draw() {
    if (!this.active) return;
    const m = this.mode;
    if (m === 'pause') this.drwPause();
    else if (m === 'party') this.drwParty();
    else if (m === 'stats') this.drwStats();
    else if (m === 'bag') this.drwBag();
    else if (m === 'vault') this.drwVault();
    else if (m === 'shop') this.drwShop();
    Choice.draw();
    Dialog.draw();
  },

  cursor(x, y) {
    S.fillStyle = '#283040';
    S.fillRect(x, y, 1, 5); S.fillRect(x+1, y+1, 1, 3); S.fillRect(x+2, y+2, 1, 1);
  },

  drwPause() {
    const opts = ['BEASTS','BAG','VAULT','SAVE','TRANSFER','SOUND: ' + (Sound.isOn() ? 'ON' : 'OFF'),'CLOSE'];
    const w = 78, x = W - w - 2;
    uiBox(x, 2, w, opts.length * 10 + 8);
    for (let i = 0; i < opts.length; i++) {
      drawText(S, opts[i], x + 12, 7 + i * 10);
      if (i === this.idx) this.cursor(x + 5, 7 + i * 10);
    }
  },

  drwParty() {
    uiBox(0, 0, W, H);
    drawText(S, this.pickCb ? 'CHOOSE A BEAST' : this.pendingItem ? 'USE ON WHICH?' : 'YOUR BEASTS', 8, 5, '#485068');
    for (let i = 0; i < Game.party.length; i++) {
      const b = Game.party[i];
      const y = 15 + i * 20;
      if (i === this.idx) this.cursor(3, y + 4);
      drawText(S, beastName(b), 10, y);
      drawText(S, 'LV' + b.level, 96, y);
      drawText(S, b.hp + '/' + b.stats.hp, 120, y);
      drawHpBar(11, y + 9, 80, b.hp, b.stats.hp);
      if (b.hp <= 0) drawText(S, 'FNT', 100, y + 8, '#c03028');
    }
    drawText(S, 'A:PICK B:BACK', 8, H - 9, '#98a0b0');
  },

  drwStats() {
    const b = this.statsBeast;
    if (!b) { this.mode = 'party'; return; }
    const d = DEX[b.species];
    uiBox(0, 0, W, H);
    const spr = Sprites.mons[b.species].front;
    S.imageSmoothingEnabled = true;
    S.drawImage(spr, 4, 8, 52, 52);
    S.imageSmoothingEnabled = false;
    drawText(S, d.name, 60, 10);
    drawText(S, 'LV ' + b.level, 60, 20);
    drawText(S, d.types.join('/'), 60, 30, TYPE_COLOR[d.types[0]]);
    drawText(S, 'HP  ' + b.hp + '/' + b.stats.hp, 60, 42);
    drawText(S, 'ATK ' + b.stats.atk, 60, 52);
    drawText(S, 'DEF ' + b.stats.def, 110, 52);
    drawText(S, 'SPD ' + b.stats.spd, 60, 62);
    const next = expForLevel(b.level + 1) - b.exp;
    drawText(S, 'NEXT LV: ' + Math.max(0, next) + ' EXP', 60, 72, '#687088');
    drawText(S, 'MOVES:', 8, 62, '#485068');
    b.moves.forEach((mid, i) => {
      const mv = MOVES[mid];
      drawText(S, mv.name, 8, 72 + i * 10);
    });
    // dex entry
    const lines = Dialog.wrap(d.entry, 36);
    lines.slice(0, 3).forEach((l, i) => drawText(S, l, 8, 112 + i * 9, '#687088'));
    drawText(S, 'B:BACK', W - 34, H - 9, '#98a0b0');
  },

  drwBag() {
    uiBox(0, 0, W, H);
    drawText(S, 'BAG', 8, 5, '#485068');
    drawText(S, '$' + Game.money, W - 8 - textWidth('$' + Game.money), 5, '#485068');
    const ids = Object.keys(Game.bag).filter(k => Game.bag[k] > 0);
    if (ids.length === 0) {
      drawText(S, 'THE BAG IS EMPTY.', 20, 40, '#687088');
    }
    for (let i = 0; i < ids.length; i++) {
      const y = 18 + i * 14;
      const it = ITEMS[ids[i]];
      if (i === this.idx) this.cursor(3, y);
      drawText(S, it.name, 10, y);
      drawText(S, 'X' + Game.bag[ids[i]], 100, y);
    }
    const sel = ids[this.idx];
    if (sel) drawText(S, ITEMS[sel].desc, 8, H - 20, '#687088');
    drawText(S, 'A:USE B:BACK', 8, H - 9, '#98a0b0');
  },

  drwVault() {
    uiBox(0, 0, W, H);
    drawText(S, 'BEAST VAULT (' + Game.vault.length + ')', 8, 5, '#485068');
    if (Game.vault.length === 0) {
      drawText(S, 'NO BEASTS STORED YET.', 16, 40, '#687088');
      drawText(S, 'CAUGHT BEASTS GO HERE', 16, 52, '#687088');
      drawText(S, 'WHEN YOUR PARTY IS FULL.', 16, 62, '#687088');
    }
    const vis = Game.vault.slice(this.scroll, this.scroll + 8);
    vis.forEach((b, i) => {
      drawText(S, beastName(b), 12, 18 + i * 12);
      drawText(S, 'LV' + b.level, 100, 18 + i * 12);
    });
    drawText(S, 'B:BACK', 8, H - 9, '#98a0b0');
  },

  drwShop() {
    uiBox(0, 0, W, 20);
    drawText(S, 'WHAT WILL YOU BUY?', 6, 7);
    drawText(S, '$' + Game.money, W - 6 - textWidth('$' + Game.money), 7, '#485068');
    const opts = this.shopItems;
    const h = (opts.length + 1) * 12 + 10;
    uiBox(10, 26, 140, h);
    for (let i = 0; i < opts.length; i++) {
      const it = ITEMS[opts[i]];
      const y = 32 + i * 12;
      if (i === this.idx) this.cursor(15, y);
      drawText(S, it.name, 24, y);
      drawText(S, '$' + it.price, 108, y);
    }
    const cy = 32 + opts.length * 12;
    if (this.idx === opts.length) this.cursor(15, cy);
    drawText(S, 'LEAVE', 24, cy);
    const sel = opts[this.idx];
    if (sel !== undefined && this.idx < opts.length) {
      uiBox(0, H - 22, W, 22);
      drawText(S, ITEMS[sel].desc, 6, H - 14, '#485068');
    }
  },
};
