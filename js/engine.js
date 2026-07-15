// SILVERMOOR — core engine: canvas, input, UI boxes, dialog, beasts, save.
'use strict';

const W = 160, H = 144;
let cv, S; // canvas + ctx

// ---------- global game state ----------
const Game = {
  state: 'title',       // 'title' | 'world' | 'battle'
  frame: 0,
  map: 'moonvale',
  player: { x:8, y:7, dir:'down', moving:false, mx:0, my:0, step:0 },
  party: [],
  vault: [],
  bag: { tonic:0, supertonic:0, orb:0 },
  money: 2000,
  flags: {},
};

// ---------- input ----------
const Input = (() => {
  const held = {};
  let queue = [];
  const map = {
    ArrowLeft:'left', ArrowRight:'right', ArrowUp:'up', ArrowDown:'down',
    a:'left', d:'right', w:'up', s:'down',
    A:'left', D:'right', W:'up', S:'down',
    z:'A', Z:'A', Enter:'A', ' ':'A',
    x:'B', X:'B', Escape:'B', Backspace:'B',
  };
  // logical button press/release — shared by keyboard and on-screen touch controls
  function press(k) {
    if (!held[k]) queue.push(k);   // queue only the leading edge
    held[k] = true;
  }
  function release(k) { held[k] = false; }

  window.addEventListener('keydown', (e) => {
    // While the save-transfer modal is open, let the DOM handle typing.
    if (window.Transfer && Transfer.active) return;
    if (e.key === 'm' || e.key === 'M') { Sound.unlock(); Sound.toggle(); e.preventDefault(); return; }
    const k = map[e.key];
    if (!k) return;
    e.preventDefault();
    Sound.unlock();
    press(k);
  });
  window.addEventListener('keyup', (e) => {
    const k = map[e.key];
    if (k) release(k);
  });
  return {
    held: (k) => !!held[k],
    press, release,
    // consume one edge-press of key k this frame
    pressed(k) {
      const i = queue.indexOf(k);
      if (i >= 0) { queue.splice(i, 1); return true; }
      return false;
    },
    anyPressed() { return queue.length > 0 ? queue.shift() : null; },
    flush() { queue = []; },
  };
})();

// ---------- UI primitives ----------
function uiBox(x, y, w, h) {
  S.fillStyle = '#f8f8f8';
  S.fillRect(x, y, w, h);
  S.fillStyle = '#283040';
  S.fillRect(x, y, w, 1); S.fillRect(x, y+h-1, w, 1);
  S.fillRect(x, y, 1, h); S.fillRect(x+w-1, y, 1, h);
  S.fillStyle = '#98a0b0';
  S.fillRect(x+1, y+h-2, w-2, 1); S.fillRect(x+w-2, y+1, 1, h-2);
}

function hpColor(frac) {
  return frac > 0.5 ? '#40b048' : frac > 0.2 ? '#e8a020' : '#e04838';
}

function drawHpBar(x, y, w, cur, max) {
  S.fillStyle = '#283040'; S.fillRect(x-1, y-1, w+2, 5);
  S.fillStyle = '#c8ccd8'; S.fillRect(x, y, w, 3);
  const frac = Math.max(0, cur / max);
  S.fillStyle = hpColor(frac);
  S.fillRect(x, y, Math.round(w * frac), 3);
}

// ---------- dialog ----------
const Dialog = {
  active: false,
  pages: [], page: 0, chars: 0, done: null,

  wrap(text, width) {
    const words = String(text).split(' ');
    const lines = [];
    let cur = '';
    for (const w of words) {
      if ((cur + (cur ? ' ' : '') + w).length <= width) cur += (cur ? ' ' : '') + w;
      else { if (cur) lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    return lines;
  },

  show(texts, done) {
    if (!Array.isArray(texts)) texts = [texts];
    const lines = [];
    for (const t of texts) lines.push(...this.wrap(t, 36));
    this.pages = [];
    for (let i = 0; i < lines.length; i += 2) this.pages.push(lines.slice(i, i + 2));
    this.page = 0; this.chars = 0;
    this.active = true;
    this.done = done || null;
  },

  update() {
    if (!this.active) return;
    const total = this.pages[this.page].join('').length;
    if (this.chars < total) {
      this.chars += (Input.held('A') || Input.held('B')) ? 3 : 1;
      Input.pressed('A'); Input.pressed('B'); // eat presses while typing
      return;
    }
    if (Input.pressed('A') || Input.pressed('B')) {
      Sound.sfx.select();
      this.page++;
      this.chars = 0;
      if (this.page >= this.pages.length) {
        this.active = false;
        const d = this.done; this.done = null;
        if (d) d();
      }
    }
  },

  draw() {
    if (!this.active) return;
    uiBox(0, H-40, W, 40);
    const lines = this.pages[this.page];
    let shown = this.chars;
    for (let i = 0; i < lines.length; i++) {
      const s = lines[i].slice(0, Math.max(0, shown));
      shown -= lines[i].length;
      drawText(S, s, 6, H-32 + i*10);
    }
    const total = lines.join('').length;
    if (this.chars >= total && this.page < this.pages.length) {
      if ((Game.frame >> 4) & 1) {
        S.fillStyle = '#283040';
        S.fillRect(W-10, H-8, 5, 1); S.fillRect(W-9, H-7, 3, 1); S.fillRect(W-8, H-6, 1, 1);
      }
    }
  },
};

// ---------- choice menu ----------
const Choice = {
  active: false, options: [], idx: 0, cb: null, x:0, y:0, w:0, cancelable: true,

  show(options, cb, opts) {
    opts = opts || {};
    this.options = options;
    this.idx = 0;
    this.cb = cb;
    this.cancelable = opts.cancelable !== false;
    this.w = opts.w || (Math.max(...options.map(o => String(o).length)) * FONT_W + 18);
    this.x = opts.x !== undefined ? opts.x : W - this.w - 2;
    const h = options.length * 10 + 8;
    this.y = opts.y !== undefined ? opts.y : Math.max(2, H - 42 - h);
    this.active = true;
  },

  update() {
    if (!this.active) return;
    if (Input.pressed('up'))   { this.idx = (this.idx + this.options.length - 1) % this.options.length; Sound.sfx.move(); }
    if (Input.pressed('down')) { this.idx = (this.idx + 1) % this.options.length; Sound.sfx.move(); }
    if (Input.pressed('A')) {
      Sound.sfx.select();
      this.active = false;
      const cb = this.cb; this.cb = null;
      if (cb) cb(this.idx);
    } else if (this.cancelable && Input.pressed('B')) {
      Sound.sfx.back();
      this.active = false;
      const cb = this.cb; this.cb = null;
      if (cb) cb(-1);
    }
  },

  draw() {
    if (!this.active) return;
    const h = this.options.length * 10 + 8;
    uiBox(this.x, this.y, this.w, h);
    for (let i = 0; i < this.options.length; i++) {
      drawText(S, this.options[i], this.x + 12, this.y + 5 + i * 10);
      if (i === this.idx) {
        S.fillStyle = '#283040';
        const ay = this.y + 5 + i * 10;
        S.fillRect(this.x+5, ay, 1, 5); S.fillRect(this.x+6, ay+1, 1, 3); S.fillRect(this.x+7, ay+2, 1, 1);
      }
    }
  },
};

// ---------- beasts ----------
function calcStats(speciesId, level) {
  const b = DEX[speciesId].base;
  return {
    hp:  Math.floor(b.hp  * 2 * level / 100) + level + 10,
    atk: Math.floor(b.atk * 2 * level / 100) + 5,
    def: Math.floor(b.def * 2 * level / 100) + 5,
    spd: Math.floor(b.spd * 2 * level / 100) + 5,
  };
}

function movesAtLevel(speciesId, level) {
  const learned = DEX[speciesId].learnset.filter(([lv]) => lv <= level).map(([,m]) => m);
  return learned.slice(-4);
}

function mkBeast(speciesId, level) {
  const st = calcStats(speciesId, level);
  return {
    species: speciesId,
    level,
    exp: level * level * level,
    hp: st.hp,
    stats: st,
    moves: movesAtLevel(speciesId, level),
  };
}

function beastName(b) { return DEX[b.species].name; }
function expForLevel(l) { return l * l * l; }

function healParty() {
  for (const b of Game.party) b.hp = b.stats.hp;
}

function firstHealthy() {
  return Game.party.findIndex(b => b.hp > 0);
}

// ---------- save / load ----------
const SAVE_KEY = 'silvermoor_save_v1';

// Serialize current progress into a plain object (shared by save + export).
function snapshotSave() {
  return {
    map: Game.map,
    player: { x: Game.player.x, y: Game.player.y, dir: Game.player.dir },
    party: Game.party, vault: Game.vault,
    bag: Game.bag, money: Game.money, flags: Game.flags,
  };
}

// Apply a save object to the live game state (shared by load + import).
function applySaveData(d) {
  Game.map = d.map;
  Game.player.x = d.player.x; Game.player.y = d.player.y; Game.player.dir = d.player.dir;
  Game.player.moving = false; Game.player.mx = 0; Game.player.my = 0; Game.player.step = 0;
  Game.party = d.party; Game.vault = d.vault || [];
  Game.bag = Object.assign({ tonic:0, supertonic:0, orb:0 }, d.bag || {});
  Game.money = d.money; Game.flags = d.flags || {};
}

// Basic shape check so a bad/foreign code can't corrupt the game.
function isValidSaveData(d) {
  return d && typeof d === 'object' &&
    Array.isArray(d.party) &&
    d.player && typeof d.player.x === 'number' && typeof d.player.y === 'number' &&
    typeof d.map === 'string' && MAPS[d.map];
}

function saveGame() {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(snapshotSave()));
    return true;
  } catch (e) { return false; }
}

function hasSave() {
  try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; }
}

function loadGame() {
  try {
    const d = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!d) return false;
    applySaveData(d);
    return true;
  } catch (e) { return false; }
}

function newGame() {
  Game.map = 'moonvale';
  Game.player = { x:8, y:7, dir:'down', moving:false, mx:0, my:0, step:0 };
  Game.party = [];
  Game.vault = [];
  Game.bag = { tonic:0, supertonic:0, orb:0 };
  Game.money = 2000;
  Game.flags = {};
}
