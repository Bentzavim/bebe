// SILVERMOOR — all pixel art, generated in code. No external assets.
// Sprites are authored as 16x16 character grids; '.' or ' ' = transparent.
'use strict';

const TILE = 16;

// ---------- grid -> canvas ----------
function gridToCanvas(rows, pal, w, h) {
  w = w || 16; h = h || 16;
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  for (let r = 0; r < Math.min(rows.length, h); r++) {
    const row = rows[r];
    for (let i = 0; i < Math.min(row.length, w); i++) {
      const ch = row[i];
      if (ch === '.' || ch === ' ') continue;
      const col = pal[ch];
      if (!col) continue;
      x.fillStyle = col;
      x.fillRect(i, r, 1, 1);
    }
  }
  return c;
}

function flipCanvas(src) {
  const c = document.createElement('canvas');
  c.width = src.width; c.height = src.height;
  const x = c.getContext('2d');
  x.translate(src.width, 0); x.scale(-1, 1);
  x.drawImage(src, 0, 0);
  return c;
}

// ---------- character sprites ----------
// grids: hero has cap; villager m/f are palette-swapped for every NPC.
const HERO_GRIDS = {
  down0: [
    '................',
    '................',
    '....oooooooo....',
    '...occcccccco...',
    '...occcccccco...',
    '...oohhhhhhoo...',
    '...ohssssssho...',
    '...osesssseso...',
    '...oossssssoo...',
    '....occcccco....',
    '...osccccccso...',
    '...osccccccso...',
    '....oppppppo....',
    '....opp..ppo....',
    '....oo....oo....',
    '................',
  ],
  down1: [
    '................',
    '................',
    '....oooooooo....',
    '...occcccccco...',
    '...occcccccco...',
    '...oohhhhhhoo...',
    '...ohssssssho...',
    '...osesssseso...',
    '...oossssssoo...',
    '....occcccco....',
    '...osccccccso...',
    '...osccccccso...',
    '....oppppppo....',
    '...opp...ppo....',
    '...oo.....oo....',
    '................',
  ],
  up0: [
    '................',
    '................',
    '....oooooooo....',
    '...occcccccco...',
    '...occcccccco...',
    '...ochhhhhhco...',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...oohhhhhhoo...',
    '....occcccco....',
    '...osccccccso...',
    '...osccccccso...',
    '....oppppppo....',
    '....opp..ppo....',
    '....oo....oo....',
    '................',
  ],
  up1: [
    '................',
    '................',
    '....oooooooo....',
    '...occcccccco...',
    '...occcccccco...',
    '...ochhhhhhco...',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...oohhhhhhoo...',
    '....occcccco....',
    '...osccccccso...',
    '...osccccccso...',
    '....oppppppo....',
    '....opp...ppo...',
    '....oo.....oo...',
    '................',
  ],
  side0: [ // faces left
    '................',
    '................',
    '....oooooooo....',
    '...occcccccco...',
    '...occcccccco...',
    '...oohhhhhhho...',
    '...ohsssshhho...',
    '...ohsesshhho...',
    '...oosssshhoo...',
    '....occcccco....',
    '....occcccco....',
    '....osccccso....',
    '....opppppo.....',
    '....opp.ppo.....',
    '.....oo.oo......',
    '................',
  ],
  side1: [
    '................',
    '................',
    '....oooooooo....',
    '...occcccccco...',
    '...occcccccco...',
    '...oohhhhhhho...',
    '...ohsssshhho...',
    '...ohsesshhho...',
    '...oosssshhoo...',
    '....occcccco....',
    '....occcccco....',
    '....osccccso....',
    '....opppppo.....',
    '...opp...ppo....',
    '...oo.....oo....',
    '................',
  ],
};

const VILLAGER_M_GRIDS = {
  down0: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohssssssho...',
    '...osesssseso...',
    '...oossssssoo...',
    '....occcccco....',
    '...osccccccso...',
    '...osccccccso...',
    '....occcccco....',
    '....oppppppo....',
    '....opp..ppo....',
    '....oo....oo....',
    '................',
  ],
  up0: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...oohhhhhhoo...',
    '....occcccco....',
    '...osccccccso...',
    '...osccccccso...',
    '....occcccco....',
    '....oppppppo....',
    '....opp..ppo....',
    '....oo....oo....',
    '................',
  ],
  side0: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '...ohhhhhhhho...',
    '...ohsssshhho...',
    '...ohsesshhho...',
    '...oosssshhoo...',
    '....occcccco....',
    '....occcccco....',
    '....osccccso....',
    '....occccc,o....',
    '....opppppo.....',
    '....opp.ppo.....',
    '.....oo.oo......',
    '................',
  ],
};

const VILLAGER_F_GRIDS = {
  down0: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '..ohhhhhhhhhho..',
    '..ohhssssssho...',
    '..ohsesssseso...',
    '..ohossssssoo...',
    '...o.occcco.....',
    '....occcccco....',
    '...occcccccco...',
    '..occcccccccco..',
    '..occcccccccco..',
    '....ss....ss....',
    '....oo....oo....',
    '................',
  ],
  up0: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '..ohhhhhhhhhho..',
    '..ohhhhhhhhhho..',
    '..ohhhhhhhhhho..',
    '..oohhhhhhhhoo..',
    '.....occcco.....',
    '....occcccco....',
    '...occcccccco...',
    '..occcccccccco..',
    '..occcccccccco..',
    '....ss....ss....',
    '....oo....oo....',
    '................',
  ],
  side0: [
    '................',
    '................',
    '....oooooooo....',
    '...ohhhhhhhho...',
    '..ohhhhhhhhhho..',
    '..ohsssshhhhho..',
    '..ohsesshhhhho..',
    '..oosssshhhhoo..',
    '.....occcco.....',
    '....occcccco....',
    '...occcccccco...',
    '...occcccccco...',
    '...occcccccco...',
    '.....ss.ss......',
    '.....oo.oo......',
    '................',
  ],
};

// palettes: o outline, h hair, s skin, e eye, c clothes, p pants, ',' hand accent
const SKIN = '#f0c8a0';
const CHAR_PALS = {
  hero:     { o:'#182028', h:'#3a4470', s:SKIN, e:'#182028', c:'#c03028', p:'#3850a0' },
  rival:    { o:'#182028', h:'#c8d0dc', s:SKIN, e:'#182028', c:'#384058', p:'#282838', ',':SKIN },
  prof:     { o:'#182028', h:'#a8a8a0', s:SKIN, e:'#182028', c:'#f0f0e8', p:'#586068', ',':SKIN },
  oldman:   { o:'#182028', h:'#c8c8c0', s:SKIN, e:'#182028', c:'#786848', p:'#504838', ',':SKIN },
  kid:      { o:'#182028', h:'#684828', s:SKIN, e:'#182028', c:'#e89030', p:'#3868b0', ',':SKIN },
  camper:   { o:'#182028', h:'#503820', s:SKIN, e:'#182028', c:'#30a078', p:'#605038', ',':SKIN },
  shopkeep: { o:'#182028', h:'#383028', s:SKIN, e:'#182028', c:'#8858b0', p:'#404048', ',':SKIN },
  mom:      { o:'#182028', h:'#805030', s:SKIN, e:'#182028', c:'#d05860' },
  nurse:    { o:'#182028', h:'#e090a8', s:SKIN, e:'#182028', c:'#f8f0f0' },
  warden:   { o:'#182028', h:'#d8dee8', s:SKIN, e:'#182028', c:'#4858a8' },
};
// which body a character uses
const CHAR_BODY = {
  hero:'hero', rival:'m', prof:'m', oldman:'m', kid:'m', camper:'m', shopkeep:'m',
  mom:'f', nurse:'f', warden:'f',
};

// ---------- monster sprites (procedural, shaded, original designs) ----------
// Each species is described by a palette + form + feature flags, then drawn
// with soft cel-shading and a clean outline for a polished handheld-RPG look.
const MON_SIZE = 64;

const MonRender = (() => {
  const S = MON_SIZE;

  // ---- shading primitives ----
  function grad(ctx) {
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0.00, 'rgba(255,255,255,0.30)');
    g.addColorStop(0.42, 'rgba(255,255,255,0.04)');
    g.addColorStop(0.72, 'rgba(0,0,0,0.06)');
    g.addColorStop(1.00, 'rgba(0,0,0,0.36)');
    return g;
  }
  // fill a path with base colour + volume gradient + outline
  function body(ctx, path, P, o) {
    o = o || {};
    ctx.save(); path();
    ctx.fillStyle = o.fill || P.base; ctx.fill();
    ctx.clip();
    ctx.fillStyle = grad(ctx); ctx.fillRect(0, 0, S, S);
    // rim light along the upper-left
    if (o.rim !== false) {
      ctx.globalCompositeOperation = 'source-atop';
      const r = ctx.createLinearGradient(0, 0, S * 0.5, S * 0.5);
      r.addColorStop(0, 'rgba(255,255,255,0.22)');
      r.addColorStop(0.35, 'rgba(255,255,255,0)');
      ctx.fillStyle = r; ctx.fillRect(0, 0, S, S);
    }
    ctx.restore();
    if (o.outline !== false) {
      ctx.save(); path(); ctx.lineJoin = 'round';
      ctx.lineWidth = o.ow || 2.4; ctx.strokeStyle = o.oc || P.dark; ctx.stroke(); ctx.restore();
    }
  }
  const ell = (ctx, x, y, rx, ry, rot) => () => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 7); ctx.closePath(); };
  const cir = (ctx, x, y, r) => () => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.closePath(); };

  function eye(ctx, x, y, r, P) {
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.24, 0, 0, 7); ctx.fill();
    ctx.fillStyle = P.eye; ctx.beginPath(); ctx.ellipse(x, y + r * 0.14, r * 0.64, r * 0.9, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.4, r * 0.3, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(x + r * 0.28, y + r * 0.42, r * 0.16, 0, 7); ctx.fill();
  }
  function glowEye(ctx, x, y, r, col) {
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.3, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(x - r * 0.3, y - r * 0.4, r * 0.32, 0, 7); ctx.fill();
  }
  function cheeks(ctx, x1, x2, y) {
    ctx.fillStyle = 'rgba(240,120,140,0.26)';
    ctx.beginPath(); ctx.arc(x1, y, 3, 0, 7); ctx.arc(x2, y, 3, 0, 7); ctx.fill();
  }
  function mouth(ctx, x, y, w) {
    ctx.strokeStyle = 'rgba(40,24,30,0.72)'; ctx.lineWidth = 1.3; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + 3, x + w, y); ctx.stroke();
  }
  function nose(ctx, x, y, P) { ctx.fillStyle = P.dark; ctx.beginPath(); ctx.ellipse(x, y, 2, 1.5, 0, 0, 7); ctx.fill(); }
  function fang(ctx, x, y) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(x - 2, y); ctx.lineTo(x, y + 3.4); ctx.lineTo(x + 2, y); ctx.closePath(); ctx.fill(); }
  function shadowOval(ctx, F) {
    ctx.fillStyle = 'rgba(0,0,0,0.17)';
    ctx.beginPath(); ctx.ellipse(32, 58, F.big ? 20 : 17, 4, 0, 0, 7); ctx.fill();
  }

  // ---- feature layers ----
  function flame(ctx, x, y, P, sc) {
    sc = sc || 1;
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(x, y - 14 * sc);
      ctx.quadraticCurveTo(x + 8 * sc, y - 4 * sc, x + 4 * sc, y + 4 * sc);
      ctx.quadraticCurveTo(x, y + 1, x - 4 * sc, y + 4 * sc);
      ctx.quadraticCurveTo(x - 8 * sc, y - 4 * sc, x, y - 14 * sc); ctx.closePath(); },
      P, { fill: P.accent, ow: 1.8 });
    ctx.fillStyle = P.accent2; ctx.beginPath();
    ctx.moveTo(x, y - 8 * sc); ctx.quadraticCurveTo(x + 4 * sc, y - 1, x + 2 * sc, y + 3);
    ctx.quadraticCurveTo(x, y + 1, x - 2 * sc, y + 3); ctx.quadraticCurveTo(x - 4 * sc, y - 1, x, y - 8 * sc); ctx.fill();
  }
  function leaf(ctx, x, y, s, rot, P) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.72, 0, 0, s);
      ctx.quadraticCurveTo(-s * 0.72, 0, 0, -s); ctx.closePath(); }, P, { fill: P.accent2 || '#7ec850', ow: 1.5 });
    ctx.strokeStyle = P.dark; ctx.lineWidth = 0.9; ctx.globalAlpha = 0.6;
    ctx.beginPath(); ctx.moveTo(0, -s * 0.7); ctx.lineTo(0, s * 0.7); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.restore();
  }
  function ears(ctx, hx, hy, hr, kind, P) {
    const spots = [[-1], [1]];
    spots.forEach(([s]) => {
      const x = hx + s * hr * 0.7, y = hy - hr * 0.55;
      if (kind === 'cat' || kind === 'tuft') {
        body(ctx, () => { ctx.beginPath(); ctx.moveTo(x - s * 2, y + 5); ctx.lineTo(x + s * 1, y - 9);
          ctx.lineTo(x + s * 7, y + 3); ctx.closePath(); }, P, { ow: 2 });
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.moveTo(x, y + 2); ctx.lineTo(x + s * 1.5, y - 3.5);
        ctx.lineTo(x + s * 4, y + 1.5); ctx.closePath(); ctx.fill();
        if (kind === 'tuft') flame(ctx, x + s * 2.5, y - 6, P, 0.62);
      } else if (kind === 'round') {
        body(ctx, cir(ctx, x + s * 1.5, y, 5.5), P, { ow: 2 });
        ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(x + s * 1.5, y + 0.5, 2.6, 0, 7); ctx.fill();
      } else if (kind === 'long') {
        body(ctx, ell(ctx, x + s * 1, y - 6, 3.6, 11, s * 0.16), P, { ow: 2 });
        ctx.fillStyle = P.belly; ctx.beginPath(); ctx.ellipse(x + s * 1, y - 6, 1.7, 7.5, s * 0.16, 0, 7); ctx.fill();
      } else if (kind === 'flop') {
        body(ctx, ell(ctx, x + s * 4, y + 6, 4.4, 9, s * 0.5), P, { ow: 2 });
      } else if (kind === 'leaf') {
        leaf(ctx, x + s * 1.5, y - 3, 8, s * 0.5, P);
      }
    });
  }
  function horns(ctx, hx, hy, hr, kind, P) {
    ctx.strokeStyle = P.accent2; ctx.lineWidth = 3; ctx.lineCap = 'round';
    if (kind === 'pair') {
      [[-1], [1]].forEach(([s]) => { ctx.beginPath();
        ctx.moveTo(hx + s * hr * 0.55, hy - hr * 0.5); ctx.quadraticCurveTo(hx + s * hr * 1.0, hy - hr * 1.2, hx + s * hr * 0.8, hy - hr * 1.5); ctx.stroke(); });
    } else if (kind === 'ram') {
      [[-1], [1]].forEach(([s]) => { ctx.beginPath();
        ctx.arc(hx + s * hr * 0.9, hy - hr * 0.2, hr * 0.5, s > 0 ? -1.2 : 1.2, s > 0 ? 2.6 : Math.PI + 1.6, s < 0); ctx.stroke(); });
    } else if (kind === 'antler') {
      ctx.strokeStyle = P.accent2; ctx.lineWidth = 2.4;
      [[-1], [1]].forEach(([s]) => {
        ctx.beginPath(); ctx.moveTo(hx + s * hr * 0.45, hy - hr * 0.6); ctx.lineTo(hx + s * hr * 0.9, hy - hr * 1.5);
        ctx.moveTo(hx + s * hr * 0.66, hy - hr * 1.05); ctx.lineTo(hx + s * hr * 1.35, hy - hr * 1.15);
        ctx.moveTo(hx + s * hr * 0.8, hy - hr * 1.3); ctx.lineTo(hx + s * hr * 0.95, hy - hr * 1.9); ctx.stroke();
        leaf(ctx, hx + s * hr * 0.95, hy - hr * 1.9, 3.4, s * 0.5, P);
      });
    }
  }
  function mane(ctx, hx, hy, hr, P) {
    body(ctx, () => { ctx.beginPath();
      for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; const rr = hr * (1.28 + (i % 2 ? 0.12 : 0));
        const px = hx + Math.cos(a) * rr, py = hy + Math.sin(a) * rr;
        i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.closePath(); },
      P, { fill: P.accent, ow: 1.6 });
  }
  function wings(ctx, kind, P, big) {
    const yy = 30, ext = big ? 20 : 16;
    [[-1], [1]].forEach(([s]) => {
      if (kind === 'bat') {
        body(ctx, () => { ctx.beginPath(); ctx.moveTo(32 + s * 8, yy - 4);
          ctx.lineTo(32 + s * (10 + ext), yy - ext); ctx.lineTo(32 + s * (12 + ext), yy - 2);
          ctx.lineTo(32 + s * (10 + ext), yy + 6); ctx.lineTo(32 + s * (8 + ext * 0.6), yy + 12);
          ctx.lineTo(32 + s * 8, yy + 6); ctx.closePath(); }, P, { fill: P.belly, ow: 1.8 });
      } else if (kind === 'fin') {
        body(ctx, () => { ctx.beginPath(); ctx.moveTo(32 + s * 6, yy);
          ctx.quadraticCurveTo(32 + s * (16 + ext * 0.4), yy - 10, 32 + s * (14 + ext * 0.5), yy + 8);
          ctx.quadraticCurveTo(32 + s * 10, yy + 8, 32 + s * 6, yy); ctx.closePath(); }, P, { fill: P.accent, ow: 1.6 });
      }
    });
  }
  function crown(ctx, hx, hy, hr) {
    ctx.fillStyle = '#f4d24a';
    const y = hy - hr * 0.95, w = hr * 0.9;
    ctx.beginPath(); ctx.moveTo(hx - w, y + 5); ctx.lineTo(hx - w, y);
    ctx.lineTo(hx - w * 0.5, y + 3); ctx.lineTo(hx, y - 3); ctx.lineTo(hx + w * 0.5, y + 3);
    ctx.lineTo(hx + w, y); ctx.lineTo(hx + w, y + 5); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#a8842a'; ctx.lineWidth = 0.8; ctx.stroke();
    ctx.fillStyle = '#e8583c'; ctx.beginPath(); ctx.arc(hx, y + 2, 1.4, 0, 7); ctx.fill();
  }
  function halo(ctx, hx, hy, hr) {
    ctx.strokeStyle = 'rgba(250,244,160,0.9)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(hx, hy - hr * 1.35, hr * 0.85, hr * 0.3, 0, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(250,244,160,0.35)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(hx, hy - hr * 1.35, hr * 0.85, hr * 0.3, 0, 0, 7); ctx.stroke();
  }
  function flower(ctx, hx, hy, hr, P) {
    const y = hy - hr - 2;
    ctx.fillStyle = P.accent;
    for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283;
      ctx.beginPath(); ctx.ellipse(hx + Math.cos(a) * 5, y + Math.sin(a) * 5, 3.2, 4, a, 0, 7); ctx.fill(); }
    ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.arc(hx, y, 3, 0, 7); ctx.fill();
    ctx.strokeStyle = P.dark; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(hx, y + 5); ctx.lineTo(hx, hy - hr + 2); ctx.stroke();
  }

  // ---- forms ----
  function quad(ctx, P, F, style) {
    const slim = style === 'feline';
    // tail
    const t = F.tail;
    if (t === 'flame') flame(ctx, 50, 40, P);
    else if (t === 'drop') body(ctx, ell(ctx, 50, 40, 5, 7, -0.4), P, { fill: P.accent, ow: 1.8 });
    else if (t === 'fin') body(ctx, () => { ctx.beginPath(); ctx.moveTo(46, 42); ctx.lineTo(56, 30); ctx.lineTo(54, 42); ctx.lineTo(56, 48); ctx.closePath(); }, P, { fill: P.accent, ow: 1.8 });
    else if (t === 'leaf') leaf(ctx, 51, 40, 9, 0.9, P);
    else if (t === 'puff') body(ctx, cir(ctx, 50, 44, 6), P, { fill: P.belly, ow: 1.8 });
    else if (t === 'spike') body(ctx, () => { ctx.beginPath(); ctx.moveTo(46, 44); ctx.lineTo(58, 34); ctx.lineTo(52, 44); ctx.closePath(); }, P, { fill: P.accent, ow: 1.6 });
    // legs
    [22, 30, 34, 42].forEach((lx) => body(ctx, ell(ctx, lx, 51, 4, 6), P, { ow: 2 }));
    // body
    body(ctx, ell(ctx, 32, 41, slim ? 14 : 16, slim ? 12 : 13), P, { ow: 2.6 });
    body(ctx, ell(ctx, 32, 45, 9, 8), P, { fill: P.belly, outline: false, rim: false });
    if (F.pattern === 'stripes') { ctx.save(); ell(ctx, 32, 41, 16, 13)(); ctx.clip();
      ctx.strokeStyle = 'rgba(0,0,0,0.14)'; ctx.lineWidth = 3;
      [24, 32, 40].forEach((sx) => { ctx.beginPath(); ctx.moveTo(sx, 30); ctx.lineTo(sx - 3, 52); ctx.stroke(); }); ctx.restore(); }
    if (F.mane) mane(ctx, 32, 24, 14, P);
    if (F.horns) horns(ctx, 32, 22, 14, F.horns, P);
    ears(ctx, 32, 22, 14, F.ears || 'round', P);
    // head
    body(ctx, cir(ctx, 32, 24, 14), P, { ow: 2.6 });
    if (style === 'canine' || style === 'otter') body(ctx, ell(ctx, 32, 30, 7, 5.5), P, { fill: P.belly, outline: false, rim: false });
    // face
    eye(ctx, 26, 24, 3.6, P); eye(ctx, 38, 24, 3.6, P);
    cheeks(ctx, 22, 42, 29);
    nose(ctx, 32, 29, P); mouth(ctx, 32, 33, 3.4);
    if (F.fangs) { fang(ctx, 29, 32); fang(ctx, 35, 32); }
    if (F.leaf) leaf(ctx, 32, 8, 7, 0, P);
    if (F.flower) flower(ctx, 32, 24, 14, P);
    if (F.crown) crown(ctx, 32, 24, 14);
    if (F.halo) halo(ctx, 32, 24, 14);
  }

  function rodent(ctx, P, F) {
    if (F.tail === 'puff') body(ctx, cir(ctx, 48, 44, 5), P, { fill: P.belly, ow: 1.6 });
    else if (F.tail === 'leaf') leaf(ctx, 49, 42, 8, 0.8, P);
    body(ctx, ell(ctx, 26, 52, 4, 4.5), P, { ow: 1.8 });
    body(ctx, ell(ctx, 38, 52, 4, 4.5), P, { ow: 1.8 });
    ears(ctx, 32, 22, 15, F.ears || 'long', P);
    body(ctx, ell(ctx, 32, 34, 17, 18), P, { ow: 2.6 });      // big round head-body
    body(ctx, ell(ctx, 32, 40, 11, 11), P, { fill: P.belly, outline: false, rim: false });
    eye(ctx, 25, 31, 4, P); eye(ctx, 39, 31, 4, P);
    cheeks(ctx, 20, 44, 37);
    nose(ctx, 32, 37, P); mouth(ctx, 32, 41, 3);
    if (F.flower) flower(ctx, 32, 20, 15, P);
  }

  function feline(ctx, P, F) { quad(ctx, P, F, 'feline'); }
  function canine(ctx, P, F) { quad(ctx, P, F, 'canine'); }
  function otter(ctx, P, F) { quad(ctx, P, F, 'otter'); }
  function beast(ctx, P, F) { quad(ctx, P, F, 'beast'); }

  function dragon(ctx, P, F) {
    if (F.wings) wings(ctx, F.wings, P, F.big);
    if (F.tail === 'flame') flame(ctx, 52, 42, P);
    else body(ctx, () => { ctx.beginPath(); ctx.moveTo(44, 46); ctx.quadraticCurveTo(58, 44, 56, 30);
      ctx.quadraticCurveTo(54, 40, 44, 42); ctx.closePath(); }, P, { fill: P.base, ow: 2 });
    body(ctx, ell(ctx, 26, 52, 4.5, 6), P, { ow: 2 });
    body(ctx, ell(ctx, 38, 52, 4.5, 6), P, { ow: 2 });
    body(ctx, ell(ctx, 32, 40, 14, 15), P, { ow: 2.6 });      // body
    body(ctx, ell(ctx, 32, 44, 8, 9), P, { fill: P.belly, outline: false, rim: false });
    // belly scutes
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1;
    [40, 46, 50].forEach((y) => { ctx.beginPath(); ctx.moveTo(27, y); ctx.quadraticCurveTo(32, y + 2, 37, y); ctx.stroke(); });
    if (F.horns) horns(ctx, 32, 20, 13, F.horns, P);
    // crest spikes
    ctx.fillStyle = P.accent; [-6, 0, 6].forEach((dx) => { ctx.beginPath();
      ctx.moveTo(32 + dx - 3, 12); ctx.lineTo(32 + dx, 5); ctx.lineTo(32 + dx + 3, 12); ctx.closePath(); ctx.fill(); });
    body(ctx, cir(ctx, 32, 22, 13), P, { ow: 2.6 });          // head
    body(ctx, ell(ctx, 32, 27, 6, 4.5), P, { fill: P.belly, outline: false, rim: false });
    eye(ctx, 26, 21, 3.4, P); eye(ctx, 38, 21, 3.4, P);
    nose(ctx, 30, 28, P); nose(ctx, 34, 28, P); mouth(ctx, 32, 31, 4);
    if (F.fangs) { fang(ctx, 29, 30); fang(ctx, 35, 30); }
    if (F.halo) halo(ctx, 32, 22, 13);
  }

  function bird(ctx, P, F, raptor) {
    // tail feathers
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(30, 48); ctx.lineTo(24, 60); ctx.lineTo(32, 54);
      ctx.lineTo(40, 60); ctx.lineTo(34, 48); ctx.closePath(); }, P, { fill: P.accent, ow: 1.8 });
    // wings
    [[-1], [1]].forEach(([s]) => body(ctx, () => { ctx.beginPath();
      ctx.moveTo(32 + s * 10, 34); ctx.quadraticCurveTo(32 + s * 24, 30, 32 + s * 20, 48);
      ctx.quadraticCurveTo(32 + s * 12, 46, 32 + s * 10, 34); ctx.closePath(); }, P, { fill: P.belly, ow: 2 }));
    body(ctx, ell(ctx, 32, 38, 12, 15), P, { ow: 2.6 });       // body
    body(ctx, ell(ctx, 32, 42, 7, 9), P, { fill: P.belly, outline: false, rim: false });
    // feet
    ctx.strokeStyle = P.accent2 || '#e8a030'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(29, 52); ctx.lineTo(29, 57); ctx.moveTo(35, 52); ctx.lineTo(35, 57); ctx.stroke();
    if (F.crest) { ctx.fillStyle = P.accent; [-4, 0, 4].forEach((dx) => { ctx.beginPath();
      ctx.moveTo(32 + dx - 2, 12); ctx.lineTo(32 + dx, 4); ctx.lineTo(32 + dx + 2, 12); ctx.closePath(); ctx.fill(); }); }
    body(ctx, cir(ctx, 32, 22, 11), P, { ow: 2.6 });           // head
    // beak
    ctx.fillStyle = P.accent2 || '#e8a838';
    if (raptor) { ctx.beginPath(); ctx.moveTo(32, 24); ctx.lineTo(40, 26); ctx.quadraticCurveTo(38, 30, 32, 29); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(32, 23); ctx.lineTo(41, 26); ctx.lineTo(32, 28); ctx.closePath(); ctx.fill(); }
    eye(ctx, 27, 21, 3.4, P); eye(ctx, 37, 21, 3.2, P);
    if (F.halo) halo(ctx, 32, 22, 11);
    if (F.big) { /* larger handled by scale */ }
  }
  function raptor(ctx, P, F) { bird(ctx, P, F, true); }

  function fish(ctx, P, F) {
    if (F.wings === 'fin') { [[-1], [1]].forEach(([s]) => body(ctx, () => { ctx.beginPath();
      ctx.moveTo(30, 34); ctx.quadraticCurveTo(30 + s * 18, 24, 30 + s * 14, 40); ctx.quadraticCurveTo(30 + s * 6, 38, 30, 34); ctx.closePath(); }, P, { fill: P.accent, ow: 1.6 })); }
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(48, 34); ctx.lineTo(60, 24); ctx.lineTo(57, 34); ctx.lineTo(60, 46); ctx.closePath(); }, P, { fill: P.accent, ow: 1.8 });
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(24, 22); ctx.quadraticCurveTo(32, 10, 40, 22); ctx.closePath(); }, P, { fill: P.accent, ow: 1.6 });
    body(ctx, ell(ctx, 29, 36, 20, 14), P, { ow: 2.6 });        // body
    body(ctx, ell(ctx, 26, 40, 11, 8), P, { fill: P.belly, outline: false, rim: false });
    ctx.strokeStyle = P.dark; ctx.lineWidth = 1.1; ctx.globalAlpha = 0.5; ctx.beginPath(); ctx.arc(34, 36, 8, -0.9, 0.9); ctx.stroke(); ctx.globalAlpha = 1;
    eye(ctx, 18, 32, 4.2, P);
    mouth(ctx, 14, 39, 2.6);
  }

  function moth(ctx, P, F) {
    const wing = (sx, sy, rx, ry, rot) => { body(ctx, ell(ctx, sx, sy, rx, ry, rot), P, { fill: P.belly, ow: 1.8 });
      ctx.fillStyle = P.accent; ctx.beginPath(); ctx.ellipse(sx, sy, rx * 0.42, ry * 0.42, rot, 0, 7); ctx.fill();
      ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.arc(sx, sy, rx * 0.16, 0, 7); ctx.fill(); };
    wing(14, 30, 12, 9, -0.3); wing(50, 30, 12, 9, 0.3);
    wing(18, 44, 9, 7, 0.4); wing(46, 44, 9, 7, -0.4);
    body(ctx, ell(ctx, 32, 36, 7, 16), P, { ow: 2.2 });
    ctx.strokeStyle = P.dark; ctx.lineWidth = 0.9; ctx.globalAlpha = 0.5;
    [32, 40, 46].forEach((y) => { ctx.beginPath(); ctx.moveTo(26, y); ctx.quadraticCurveTo(32, y + 2, 38, y); ctx.stroke(); }); ctx.globalAlpha = 1;
    body(ctx, cir(ctx, 32, 20, 9), P, { ow: 2.2 });
    body(ctx, ell(ctx, 32, 19, 6, 5), P, { fill: P.accent, outline: false, rim: false });
    if (F.antennae) { ctx.strokeStyle = P.dark; ctx.lineWidth = 1.4; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(28, 13); ctx.quadraticCurveTo(22, 4, 25, 2);
      ctx.moveTo(36, 13); ctx.quadraticCurveTo(42, 4, 39, 2); ctx.stroke();
      ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.arc(25, 2, 2, 0, 7); ctx.arc(39, 2, 2, 0, 7); ctx.fill(); }
    eye(ctx, 28, 20, 3, P); eye(ctx, 36, 20, 3, P);
    mouth(ctx, 32, 25, 2);
  }

  function crab(ctx, P, F) {
    // claws
    [[-1], [1]].forEach(([s]) => { body(ctx, ell(ctx, 32 + s * 20, 40, 8, 6, s * 0.3), P, { fill: P.accent, ow: 2.2 });
      ctx.strokeStyle = P.dark; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(32 + s * 24, 38); ctx.lineTo(32 + s * 16, 39); ctx.stroke();
      body(ctx, ell(ctx, 32 + s * 12, 44, 3.5, 4), P, { ow: 1.6 }); });
    // legs
    [[-1], [1]].forEach(([s]) => { ctx.strokeStyle = P.dark; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(32 + s * 10, 46); ctx.lineTo(32 + s * 16, 54);
      ctx.moveTo(32 + s * 8, 48); ctx.lineTo(32 + s * 12, 56); ctx.stroke(); });
    body(ctx, ell(ctx, 32, 38, 17, 13), P, { ow: 2.6 });          // shell
    body(ctx, ell(ctx, 32, 42, 10, 7), P, { fill: P.belly, outline: false, rim: false });
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(32, 40, 9, -2.4, -0.7); ctx.stroke();
    if (F.horns) horns(ctx, 32, 28, 12, F.horns, P);
    eye(ctx, 26, 33, 3.4, P); eye(ctx, 38, 33, 3.4, P);
    cheeks(ctx, 22, 42, 39); mouth(ctx, 32, 41, 3);
  }

  function slime(ctx, P, F) {
    // rounded blobby body
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(16, 46); ctx.quadraticCurveTo(14, 24, 32, 24);
      ctx.quadraticCurveTo(50, 24, 48, 46); ctx.quadraticCurveTo(46, 54, 32, 54); ctx.quadraticCurveTo(18, 54, 16, 46); ctx.closePath(); },
      P, { ow: 2.6 });
    body(ctx, ell(ctx, 32, 46, 12, 7), P, { fill: P.belly, outline: false, rim: false });
    if (F.cap) {
      body(ctx, () => { ctx.beginPath(); ctx.moveTo(12, 26); ctx.quadraticCurveTo(32, 2, 52, 26); ctx.quadraticCurveTo(32, 34, 12, 26); ctx.closePath(); },
        P, { fill: P.accent, ow: 2.4 });
      ctx.fillStyle = P.belly; [[24, 20], [40, 21], [32, 14], [18, 26], [46, 26]].forEach(([x, y]) => { ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill(); });
    }
    if (F.leaf) { leaf(ctx, 24, 16, 6, -0.5, P); leaf(ctx, 40, 16, 6, 0.5, P); leaf(ctx, 32, 12, 7, 0, P); }
    if (F.crest) { ctx.fillStyle = P.accent2; for (let i = 0; i < 8; i++) { const a = -0.6 + i * 0.2; ctx.beginPath();
      ctx.moveTo(32 + Math.cos(a) * 12, 20 + Math.sin(a) * 8); ctx.lineTo(32 + Math.cos(a) * 20, 14 + Math.sin(a) * 10); ctx.lineTo(32 + Math.cos(a + 0.1) * 12, 20 + Math.sin(a + 0.1) * 8); ctx.closePath(); ctx.fill(); } }
    eye(ctx, 26, 40, 3.6, P); eye(ctx, 38, 40, 3.6, P);
    cheeks(ctx, 21, 43, 45); mouth(ctx, 32, 46, 3);
    if (F.crown) crown(ctx, 32, 30, 16);
  }

  function golem(ctx, P, F) {
    const rock = (x, y, r) => body(ctx, () => { ctx.beginPath();
      ctx.moveTo(x - r, y + r * 0.2); ctx.lineTo(x - r * 0.5, y - r); ctx.lineTo(x + r * 0.6, y - r * 0.85);
      ctx.lineTo(x + r, y + r * 0.25); ctx.lineTo(x + r * 0.4, y + r); ctx.lineTo(x - r * 0.7, y + r * 0.8); ctx.closePath(); }, P, { ow: 2.4 });
    rock(21, 50, 8); rock(43, 50, 8);
    rock(32, 40, 17);
    ctx.fillStyle = P.belly; ctx.beginPath(); ctx.moveTo(26, 34); ctx.lineTo(38, 33); ctx.lineTo(35, 42); ctx.lineTo(25, 42); ctx.closePath(); ctx.fill();
    if (F.horns) horns(ctx, 32, 20, 13, F.horns, P);
    rock(32, 22, 12);
    // gem eyes
    [[-1], [1]].forEach(([s]) => { ctx.save(); ctx.translate(32 + s * 5.5, 22); ctx.rotate(0.78);
      ctx.fillStyle = P.accent2; ctx.fillRect(-3, -3, 6, 6);
      ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.fillRect(-2.4, -2.4, 2.2, 2.2); ctx.restore(); });
    mouth(ctx, 32, 27, 3.5);
  }

  function ghost(ctx, P, F) {
    const g = ctx.createRadialGradient(32, 28, 5, 32, 28, 28);
    g.addColorStop(0, 'rgba(200,180,255,0.28)'); g.addColorStop(1, 'rgba(200,180,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    if (F.ears) ears(ctx, 32, 20, 13, F.ears, P);
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(15, 32); ctx.quadraticCurveTo(15, 10, 32, 10);
      ctx.quadraticCurveTo(49, 10, 49, 32); ctx.lineTo(49, 50);
      ctx.quadraticCurveTo(45, 45, 41, 50); ctx.quadraticCurveTo(37, 55, 32, 50);
      ctx.quadraticCurveTo(27, 45, 23, 50); ctx.quadraticCurveTo(19, 55, 15, 49); ctx.closePath(); }, P, { ow: 2.4 });
    body(ctx, ell(ctx, 32, 30, 10, 8), P, { fill: P.belly, outline: false, rim: false });
    glowEye(ctx, 26, 26, 3.4, P.accent2 || '#faf27e'); glowEye(ctx, 38, 26, 3.4, P.accent2 || '#faf27e');
    cheeks(ctx, 21, 43, 32); mouth(ctx, 32, 34, 2.6);
    if (F.fangs) { fang(ctx, 30, 35); fang(ctx, 34, 35); }
    if (F.crown) crown(ctx, 32, 18, 13);
    if (F.halo) halo(ctx, 32, 20, 13);
  }

  function serpent(ctx, P, F) {
    // coiled body
    body(ctx, () => { ctx.beginPath(); ctx.moveTo(18, 54); ctx.quadraticCurveTo(8, 44, 20, 40);
      ctx.quadraticCurveTo(40, 34, 30, 46); ctx.quadraticCurveTo(24, 52, 40, 52);
      ctx.quadraticCurveTo(54, 52, 50, 40); ctx.quadraticCurveTo(48, 30, 38, 30);
      ctx.quadraticCurveTo(20, 30, 24, 20); ctx.quadraticCurveTo(28, 12, 40, 16);
      ctx.quadraticCurveTo(30, 8, 22, 16); ctx.quadraticCurveTo(14, 26, 22, 36);
      ctx.quadraticCurveTo(30, 44, 18, 46); ctx.quadraticCurveTo(8, 48, 18, 54); ctx.closePath(); },
      P, { ow: 2.4 });
    if (F.crest) { ctx.fillStyle = P.accent; [[26, 12], [30, 9], [34, 12]].forEach(([x, y]) => { ctx.beginPath();
      ctx.moveTo(x - 2, y + 4); ctx.lineTo(x, y - 3); ctx.lineTo(x + 2, y + 4); ctx.closePath(); ctx.fill(); }); }
    body(ctx, ell(ctx, 30, 18, 11, 9), P, { ow: 2.4 });           // head
    body(ctx, ell(ctx, 30, 22, 6, 4), P, { fill: P.belly, outline: false, rim: false });
    eye(ctx, 25, 16, 3.2, P); eye(ctx, 35, 16, 3.2, P);
    ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.moveTo(30, 24); ctx.lineTo(28, 30); ctx.lineTo(32, 30); ctx.closePath(); ctx.fill();
    mouth(ctx, 30, 23, 3);
  }

  const FORMS = { beast, feline, canine, otter, rodent, moth, fish, crab, slime, golem, ghost, bird, raptor, dragon, serpent };

  function render(art) {
    const cv = document.createElement('canvas');
    cv.width = S; cv.height = S;
    const ctx = cv.getContext('2d');
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    const P = art.pal, F = art.feat || {};
    ctx.save();
    const sc = F.big ? 1.1 : F.small ? 0.82 : 1.0;
    ctx.translate(32, 57); ctx.scale(sc, sc); ctx.translate(-32, -57);
    shadowOval(ctx, F);
    (FORMS[art.form] || beast)(ctx, P, F);
    ctx.restore();
    return cv;
  }
  return { render };
})();


// ---------- tiles ----------
const PAL = {
  grass:'#8cc84c', grassD:'#6ca83c',
  tall:'#5aa040', tallD:'#3c7c2c',
  path:'#e8d8a0', pathD:'#c8b078',
  treeD:'#1e5128', tree:'#3c8c44', treeL:'#58ac54', trunk:'#7a4a2b',
  water:'#4a90d9', waterL:'#9cc9f0',
  fence:'#a06a3a', fenceD:'#6a4020',
  flowerR:'#e84848', flowerY:'#f8d048',
  roofR:'#b04030', roofRD:'#802818', roofB:'#4868b0', roofBD:'#2c4480',
  wall:'#f0e0c0', wallD:'#c8b088', win:'#88c0f0', winD:'#3c5c8c',
  door:'#583828', doorD:'#301c10',
  caveW:'#5a5a6e', caveWD:'#3a3a4c', caveF:'#8a8a9a', caveFD:'#6e6e80',
  rock:'#9a9484', rockD:'#6a6458',
  plaza:'#c8c8d4', plazaD:'#a8a8b8',
  signW:'#c89858', signD:'#7a5a30',
  black:'#101018',
};

const Tiles = {}; // id -> [frame0, frame1]

function makeTile(fn0, fn1) {
  const mk = (fn) => {
    const c = document.createElement('canvas');
    c.width = TILE; c.height = TILE;
    const x = c.getContext('2d');
    fn(x);
    return c;
  };
  const a = mk(fn0);
  return [a, fn1 ? mk(fn1) : a];
}

function fill(x, col) { x.fillStyle = col; x.fillRect(0,0,TILE,TILE); }
function px(x, X, Y, col, w, h) { x.fillStyle = col; x.fillRect(X, Y, w||1, h||1); }

function grassBase(x) {
  fill(x, PAL.grass);
  [[2,3],[6,7],[11,2],[13,9],[4,12],[9,13],[14,14],[1,8],[8,5],[12,6]].forEach(([a,b])=>{
    px(x,a,b,PAL.grassD); px(x,a+1,b,PAL.grassD);
  });
}

function buildTiles() {
  Tiles.grass = makeTile(grassBase);

  Tiles.tall = makeTile((x)=>{
    grassBase(x);
    x.fillStyle = PAL.tall;
    for (let i=0;i<4;i++) for(let j=0;j<2;j++)
      x.fillRect(i*4, j*8+2, 3, 6);
    x.fillStyle = PAL.tallD;
    [[1,3],[5,4],[9,3],[13,4],[1,11],[5,12],[9,11],[13,12]].forEach(([a,b])=>{
      x.fillRect(a,b,1,4);
    });
  });

  Tiles.path = makeTile((x)=>{
    fill(x, PAL.path);
    [[3,4],[9,2],[13,7],[5,11],[11,13],[1,9],[7,7],[14,3]].forEach(([a,b])=>px(x,a,b,PAL.pathD,2,1));
  });

  Tiles.tree = makeTile((x)=>{
    grassBase(x);
    px(x,6,11,PAL.trunk,4,5);
    px(x,7,11,'#5c3820',1,5);
    x.fillStyle = PAL.treeD;
    x.fillRect(1,2,14,10);
    x.fillStyle = PAL.tree;
    x.fillRect(2,3,12,8);
    x.fillStyle = PAL.treeL;
    [[3,4,3,2],[8,3,4,2],[4,7,3,2],[9,6,3,3]].forEach(([a,b,w,h])=>x.fillRect(a,b,w,h));
    px(x,1,2,PAL.treeD); px(x,14,2,PAL.treeD);
  });

  Tiles.water = makeTile(
    (x)=>{ fill(x,PAL.water);
      [[2,3],[8,6],[12,2],[4,10],[10,12],[14,9]].forEach(([a,b])=>px(x,a,b,PAL.waterL,3,1)); },
    (x)=>{ fill(x,PAL.water);
      [[4,4],[10,7],[14,3],[2,11],[8,13],[12,10]].forEach(([a,b])=>px(x,a,b,PAL.waterL,3,1)); }
  );

  Tiles.flower = makeTile(
    (x)=>{ grassBase(x);
      px(x,3,3,PAL.flowerR,2,2); px(x,10,9,PAL.flowerY,2,2);
      px(x,4,5,PAL.grassD); px(x,11,11,PAL.grassD); },
    (x)=>{ grassBase(x);
      px(x,3,4,PAL.flowerR,2,2); px(x,10,8,PAL.flowerY,2,2);
      px(x,2,6,PAL.grassD); px(x,12,10,PAL.grassD); }
  );

  Tiles.fence = makeTile((x)=>{
    grassBase(x);
    px(x,0,5,PAL.fence,16,3); px(x,0,8,PAL.fenceD,16,1);
    px(x,2,3,PAL.fence,3,10); px(x,11,3,PAL.fence,3,10);
    px(x,2,12,PAL.fenceD,3,1); px(x,11,12,PAL.fenceD,3,1);
  });

  const roof = (base, dark) => (x)=>{
    fill(x, base);
    px(x,0,0,dark,16,2);
    px(x,0,5,dark,16,1); px(x,0,10,dark,16,1); px(x,0,15,dark,16,1);
    px(x,0,0,dark,1,16); px(x,15,0,dark,1,16);
  };
  Tiles.roofR = makeTile(roof(PAL.roofR, PAL.roofRD));
  Tiles.roofB = makeTile(roof(PAL.roofB, PAL.roofBD));

  Tiles.wall = makeTile((x)=>{
    fill(x, PAL.wall);
    px(x,0,0,PAL.wallD,16,1);
    px(x,0,14,PAL.wallD,16,2);
    [[3,4],[9,8],[13,4],[5,10]].forEach(([a,b])=>px(x,a,b,PAL.wallD,2,1));
  });

  Tiles.window = makeTile((x)=>{
    fill(x, PAL.wall);
    px(x,0,14,PAL.wallD,16,2);
    px(x,2,2,PAL.winD,12,10);
    px(x,3,3,PAL.win,10,8);
    px(x,7,3,PAL.winD,1,8); px(x,3,6,PAL.winD,10,1);
    px(x,4,4,'#d8ecf8',2,1);
  });

  Tiles.door = makeTile((x)=>{
    fill(x, PAL.wall);
    px(x,0,14,PAL.wallD,16,2);
    px(x,2,1,PAL.doorD,12,14);
    px(x,3,2,PAL.door,10,13);
    px(x,11,8,'#e8c048',1,2);
    px(x,3,2,'#6a4630',10,1);
  });

  Tiles.sign = makeTile((x)=>{
    grassBase(x);
    px(x,7,8,PAL.signD,2,7);
    px(x,2,2,PAL.signD,12,7);
    px(x,3,3,PAL.signW,10,5);
    px(x,4,4,PAL.signD,8,1); px(x,4,6,PAL.signD,6,1);
  });

  Tiles.caveWall = makeTile((x)=>{
    fill(x, PAL.caveW);
    x.fillStyle = PAL.caveWD;
    [[0,0,7,5],[9,2,7,6],[2,8,6,6],[10,10,6,5]].forEach(([a,b,w,h])=>x.fillRect(a,b,w,h));
    x.fillStyle = '#6e6e84';
    [[1,1,4,2],[10,3,4,2],[3,9,3,2],[11,11,3,2]].forEach(([a,b,w,h])=>x.fillRect(a,b,w,h));
  });

  Tiles.caveFloor = makeTile((x)=>{
    fill(x, PAL.caveF);
    [[3,4],[9,2],[13,7],[5,11],[11,13],[1,9],[7,7]].forEach(([a,b])=>px(x,a,b,PAL.caveFD,2,1));
  });

  Tiles.caveEnt = makeTile((x)=>{
    fill(x, PAL.caveW);
    px(x,2,2,PAL.black,12,14);
    px(x,3,4,'#2a2a3a',2,3);
    px(x,0,0,PAL.caveWD,16,2);
  });

  Tiles.rock = makeTile((x)=>{
    grassBase(x);
    px(x,2,4,PAL.rockD,12,10);
    px(x,3,3,PAL.rock,10,10);
    px(x,4,4,'#b8b2a2',4,3);
    px(x,9,8,PAL.rockD,3,2);
  });

  Tiles.plaza = makeTile((x)=>{
    fill(x, PAL.plaza);
    px(x,0,0,PAL.plazaD,16,1); px(x,0,0,PAL.plazaD,1,16);
    px(x,8,0,PAL.plazaD,1,16); px(x,0,8,PAL.plazaD,16,1);
  });

  Tiles.fountain = makeTile(
    (x)=>{ fill(x,PAL.plaza);
      px(x,1,1,PAL.plazaD,14,14);
      px(x,2,2,PAL.water,12,12);
      [[3,4],[8,7],[5,10]].forEach(([a,b])=>px(x,a,b,PAL.waterL,3,1));
      px(x,7,6,'#e8f4fc',2,2); },
    (x)=>{ fill(x,PAL.plaza);
      px(x,1,1,PAL.plazaD,14,14);
      px(x,2,2,PAL.water,12,12);
      [[5,5],[9,9],[3,11]].forEach(([a,b])=>px(x,a,b,PAL.waterL,3,1));
      px(x,7,7,'#e8f4fc',2,2); }
  );

  Tiles.itemBall = makeTile((x)=>{
    // drawn over the underlying floor tile at runtime; transparent bg
    px(x,5,6,'#182028',6,1); px(x,4,7,'#182028',8,4); px(x,5,11,'#182028',6,1);
    px(x,5,7,'#b8c8e8',6,2);
    px(x,5,9,'#6888c8',6,2);
    px(x,7,8,'#f8f8f8',2,2);
  });

  // ---------- interior tiles ----------
  const IFLOOR = '#b88858', IFLOORD = '#9a6c40', IWOOD = '#caa06e';
  Tiles.ifloor = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,0,0,IFLOORD,16,1); px(x,0,8,IFLOORD,16,1);
    px(x,4,3,IWOOD,1,4); px(x,11,11,IWOOD,1,4);
    px(x,7,5,IFLOORD,2,1); px(x,2,12,IFLOORD,2,1);
  });
  Tiles.iwall = makeTile((x)=>{
    fill(x, '#6a5a86');
    px(x,0,0,'#8a7aa8',16,4);
    px(x,0,4,'#54466a',16,1);
    px(x,0,10,'#4a3c5e',16,6);
    [[2,6],[9,6],[6,12],[13,12]].forEach(([a,b])=>px(x,a,b,'#3c3050',2,3));
  });
  Tiles.mat = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,2,2,'#c85848',12,12);
    px(x,3,3,'#e07a5a',10,10);
    px(x,5,5,'#c85848',6,6);
    px(x,6,6,'#f0a070',4,4);
  });
  Tiles.counter = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,0,2,'#8a5a34',16,10); px(x,0,2,'#b98452',16,2);
    px(x,0,12,'#5e3c20',16,2);
    px(x,3,6,'#5e3c20',1,4); px(x,11,6,'#5e3c20',1,4);
  });
  Tiles.shelf = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,1,0,'#7a5230',14,15); px(x,1,0,'#9a6c42',14,2);
    px(x,2,3,'#3c2a18',12,1); px(x,2,7,'#3c2a18',12,1); px(x,2,11,'#3c2a18',12,1);
    px(x,3,4,'#c8484c',2,3); px(x,6,4,'#48a0c8',2,3); px(x,10,4,'#48c878',2,3);
    px(x,4,8,'#e0c048',2,3); px(x,9,8,'#c878c8',2,3);
  });
  Tiles.plant = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,5,11,'#8a5a34',6,4); px(x,5,11,'#a5744a',6,1);
    x.fillStyle = '#2f7a34'; x.beginPath(); x.arc(8,7,6,0,7); x.fill();
    x.fillStyle = '#3f9a44'; x.beginPath(); x.arc(6,5,3,0,7); x.arc(10,6,3,0,7); x.fill();
  });
  Tiles.table = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,2,4,'#9a6c42',12,8); px(x,2,4,'#bb8a58',12,2);
    px(x,3,11,'#5e3c20',2,4); px(x,11,11,'#5e3c20',2,4);
    px(x,6,6,'#e8e0c8',4,3);
  });
  Tiles.rug = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,1,1,'#3f6ea8',14,14); px(x,3,3,'#5a8ac8',10,10);
    px(x,6,6,'#a8c8e8',4,4);
  });
  Tiles.bed = makeTile((x)=>{
    fill(x, IFLOOR);
    px(x,1,1,'#c8c0d0',14,14);
    px(x,1,1,'#e8e4f0',14,5);       // pillow area
    px(x,1,7,'#5878b8',14,8);       // blanket
    px(x,1,7,'#7898d8',14,2);
    px(x,1,1,'#9a92a8',14,1);
  });
}

// map legend char -> tile id + solidity
const LEGEND = {
  '.': { t:'grass' },
  'g': { t:'tall', grass:true },
  'p': { t:'path' },
  't': { t:'tree', solid:true },
  'w': { t:'water', solid:true },
  ',': { t:'flower' },
  'f': { t:'fence', solid:true },
  'R': { t:'roofR', solid:true },
  'r': { t:'roofB', solid:true },
  'W': { t:'wall', solid:true },
  'n': { t:'window', solid:true },
  'D': { t:'door' },                 // walkable — doors warp you inside
  'S': { t:'sign', solid:true, sign:true },
  '#': { t:'caveWall', solid:true },
  'C': { t:'caveFloor' },
  'E': { t:'caveEnt' },
  'o': { t:'rock', solid:true },
  'P': { t:'plaza' },
  'F': { t:'fountain', solid:true },
  // interiors
  '_': { t:'ifloor' },
  '=': { t:'iwall', solid:true },
  'm': { t:'mat' },                  // exit mat — warps back outside
  'K': { t:'counter', solid:true },
  'H': { t:'shelf', solid:true },
  'Y': { t:'plant', solid:true },
  'T': { t:'table', solid:true },
  'u': { t:'rug' },
  'b': { t:'bed', solid:true },
};

// ---------- built sprite stores ----------
const Sprites = { chars:{}, mons:{} };

function buildCharSprites() {
  for (const id in CHAR_PALS) {
    const pal = CHAR_PALS[id];
    const body = CHAR_BODY[id];
    const set = {};
    if (body === 'hero') {
      for (const k in HERO_GRIDS) set[k] = gridToCanvas(HERO_GRIDS[k], pal);
      set.left0 = set.side0; set.left1 = set.side1;
      set.right0 = flipCanvas(set.side0); set.right1 = flipCanvas(set.side1);
    } else {
      const g = body === 'f' ? VILLAGER_F_GRIDS : VILLAGER_M_GRIDS;
      set.down0 = gridToCanvas(g.down0, pal);
      set.down1 = set.down0;
      set.up0 = gridToCanvas(g.up0, pal);
      set.up1 = set.up0;
      set.left0 = gridToCanvas(g.side0, pal);
      set.left1 = set.left0;
      set.right0 = flipCanvas(set.left0);
      set.right1 = set.right0;
    }
    Sprites.chars[id] = set;
  }
}

function buildMonSprites() {
  for (const id in DEX) {
    const front = MonRender.render(DEX[id].art);
    Sprites.mons[id] = { front, back: flipCanvas(front) };
  }
}

function buildAllSprites() {
  buildTiles();
  buildCharSprites();
  buildMonSprites();
}
