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
const MON_SIZE = 48;

// palette: base, dark (outline), belly, accent, accent2, eye
const MON_DEF = {
  cindercub:  { form:'quad', ears:'cat',  tail:'flame',  pal:c('#f08b3c','#7a3410','#f7dca6','#ef5a2a','#ffd24a') },
  pyrelynx:   { form:'quad', ears:'tuft', tail:'flame', fangs:true, mane:true, pal:c('#ef6e28','#6e2a0c','#f8e0b0','#e23a1a','#ffcf3e') },
  puddlepaw:  { form:'quad', ears:'round',tail:'drop',   pal:c('#57a7e6','#1c4c86','#cdeafb','#3d84cf','#a9e5ff') },
  tidehound:  { form:'quad', ears:'flop', tail:'fin', mane:true, pal:c('#3f89cf','#123a68','#bfe6f6','#2f6fb0','#8fd6ef') },
  sproutle:   { form:'quad', ears:'leaf', tail:'leaf', leaf:true, pal:c('#6bb84c','#245a20','#d3ecac','#e06a86','#8fd35f') },
  thornstag:  { form:'quad', ears:'leaf', antler:true, tail:'leaf', pal:c('#5aa242','#20501c','#cde8a4','#e06a86','#7c5a30') },
  nibbit:     { form:'round',ears:'long', tail:'puff',  pal:c('#cBa06a','#4c3620','#f1e2c4','#e58aa0','#f6ead0') },
  bloomouse:  { form:'round',ears:'round',flower:true,  pal:c('#a9d97c','#356020','#eef7dd','#ee7aa4','#f7d34a') },
  zapmoth:    { form:'bug',  antennae:true,             pal:c('#f2d24a','#5a4808','#f8efbf','#e79f22','#b9c6d6') },
  flitterfin: { form:'fish',                            pal:c('#57bcd8','#164a63','#cbeefb','#3f96c4','#bff0ff') },
  gravelisk:  { form:'golem',                           pal:c('#8f887a','#3a352d','#b7b0a1','#5f5a50','#f2cf49') },
  wispurr:    { form:'ghost',ears:'cat',                pal:c('#9b83cc','#3a2c58','#d8ccf0','#c0b0ff','#f7ef86') },
};

function c(base, dark, belly, accent, accent2) {
  return { base, dark, belly, accent, accent2:accent2 || accent, eye:'#241c30' };
}

const MonRender = (() => {
  const S = MON_SIZE;
  const LIGHT = 'rgba(255,255,255,0.30)';
  const SHADE = 'rgba(0,0,0,0.26)';

  function shade(ctx, path, base, outline, ow) {
    ctx.save(); path();
    ctx.fillStyle = base; ctx.fill();
    ctx.clip();
    const g = ctx.createLinearGradient(0, 0, 0, S);
    g.addColorStop(0, LIGHT); g.addColorStop(0.55, 'rgba(0,0,0,0)'); g.addColorStop(1, SHADE);
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    ctx.restore();
    if (outline !== null) {
      ctx.save(); path(); ctx.lineWidth = ow || 2.4; ctx.strokeStyle = outline;
      ctx.lineJoin = 'round'; ctx.stroke(); ctx.restore();
    }
  }
  const ell = (ctx, x, y, rx, ry, rot) => () => { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot || 0, 0, 7); ctx.closePath(); };
  const circ = (ctx, x, y, r) => () => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.closePath(); };

  function eye(ctx, x, y, r, P) {
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.ellipse(x, y, r, r * 1.25, 0, 0, 7); ctx.fill();
    ctx.fillStyle = P.eye; ctx.beginPath(); ctx.ellipse(x, y + r * 0.15, r * 0.62, r * 0.85, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.95)'; ctx.beginPath(); ctx.arc(x - r * 0.28, y - r * 0.35, r * 0.28, 0, 7); ctx.fill();
  }
  function cheeks(ctx, P) {
    ctx.fillStyle = 'rgba(240,120,140,0.28)';
    ctx.beginPath(); ctx.arc(16, 23, 2.6, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.arc(32, 23, 2.6, 0, 7); ctx.fill();
  }
  function mouth(ctx, x, y, w) {
    ctx.strokeStyle = 'rgba(40,24,30,0.7)'; ctx.lineWidth = 1.1; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - w, y); ctx.quadraticCurveTo(x, y + 2.2, x + w, y); ctx.stroke();
  }
  function shadow(ctx) {
    ctx.fillStyle = 'rgba(0,0,0,0.16)';
    ctx.beginPath(); ctx.ellipse(24, 44, 14, 3, 0, 0, 7); ctx.fill();
  }
  function flame(ctx, x, y, P) {
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.quadraticCurveTo(x + 6, y - 3, x + 3, y + 3);
      ctx.quadraticCurveTo(x, y + 1, x - 3, y + 3); ctx.quadraticCurveTo(x - 6, y - 3, x, y - 11); ctx.closePath(); },
      P.accent, P.dark, 1.8);
    ctx.fillStyle = P.accent2; ctx.beginPath();
    ctx.moveTo(x, y - 6); ctx.quadraticCurveTo(x + 3, y - 1, x + 1.5, y + 2);
    ctx.quadraticCurveTo(x, y, x - 1.5, y + 2); ctx.quadraticCurveTo(x - 3, y - 1, x, y - 6); ctx.fill();
  }
  function leafShape(ctx, x, y, s, rot, P) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(0, -s); ctx.quadraticCurveTo(s * 0.7, 0, 0, s);
      ctx.quadraticCurveTo(-s * 0.7, 0, 0, -s); ctx.closePath(); }, P.accent2, P.dark, 1.6);
    ctx.strokeStyle = P.dark; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.moveTo(0, -s * 0.7); ctx.lineTo(0, s * 0.7); ctx.stroke();
    ctx.restore();
  }
  function ear(ctx, x, y, kind, P, side) {
    const sgn = side; // -1 left, +1 right
    if (kind === 'cat' || kind === 'tuft') {
      shade(ctx, () => { ctx.beginPath(); ctx.moveTo(x, y + 4); ctx.lineTo(x + sgn * 2, y - 8);
        ctx.lineTo(x + sgn * 7, y + 2); ctx.closePath(); }, P.base, P.dark, 2);
      ctx.fillStyle = P.accent; ctx.beginPath(); ctx.moveTo(x + sgn * 1.5, y + 1.5);
      ctx.lineTo(x + sgn * 2.4, y - 4); ctx.lineTo(x + sgn * 5, y + 1); ctx.closePath(); ctx.fill();
      if (kind === 'tuft') { flame(ctx, x + sgn * 3, y - 6, P); }
    } else if (kind === 'round') {
      shade(ctx, circ(ctx, x + sgn * 3, y - 2, 5), P.base, P.dark, 2);
      ctx.fillStyle = P.accent; ctx.beginPath(); ctx.arc(x + sgn * 3, y - 1, 2.4, 0, 7); ctx.fill();
    } else if (kind === 'long') {
      shade(ctx, ell(ctx, x + sgn * 3, y - 6, 3.4, 9, sgn * 0.2), P.base, P.dark, 2);
      ctx.fillStyle = P.belly; ctx.beginPath(); ctx.ellipse(x + sgn * 3, y - 6, 1.6, 6.5, sgn * 0.2, 0, 7); ctx.fill();
    } else if (kind === 'flop') {
      shade(ctx, ell(ctx, x + sgn * 6, y + 4, 4, 8, sgn * 0.5), P.base, P.dark, 2);
    } else if (kind === 'leaf') {
      leafShape(ctx, x + sgn * 3, y - 5, 7, sgn * 0.5, P);
    }
  }

  // ---------- forms ----------
  function quad(ctx, P, f) {
    shadow(ctx);
    // tail
    if (f.tail === 'flame') flame(ctx, 39, 28, P);
    else if (f.tail === 'drop') { shade(ctx, ell(ctx, 39, 28, 4, 6, -0.4), P.accent, P.dark, 1.8); }
    else if (f.tail === 'fin') { shade(ctx, () => { ctx.beginPath(); ctx.moveTo(37, 30); ctx.lineTo(44, 22);
      ctx.lineTo(43, 30); ctx.lineTo(44, 34); ctx.closePath(); }, P.accent, P.dark, 1.8); }
    else if (f.tail === 'leaf') leafShape(ctx, 40, 28, 7, 0.9, P);
    else if (f.tail === 'puff') shade(ctx, circ(ctx, 39, 32, 4.5), P.belly, P.dark, 1.8);
    // legs
    [15, 22, 27, 34].forEach((lx, i) => shade(ctx, ell(ctx, lx, 39, 3.2, 5), i < 2 ? P.base : P.base, P.dark, 2));
    // body
    shade(ctx, ell(ctx, 24, 31, 13, 10), P.base, P.dark, 2.4);
    shade(ctx, ell(ctx, 24, 34, 8, 6.5), P.belly, null);
    // mane/ruff
    if (f.mane) { shade(ctx, ell(ctx, 24, 22, 12, 6), P.accent, P.dark, 1.6); }
    // horns/antlers behind head
    if (f.antler) {
      ctx.strokeStyle = P.accent2; ctx.lineWidth = 2.2; ctx.lineCap = 'round';
      [[-1], [1]].forEach(([s]) => {
        ctx.beginPath(); ctx.moveTo(24 + s * 5, 10); ctx.lineTo(24 + s * 8, 3);
        ctx.moveTo(24 + s * 6.5, 6.5); ctx.lineTo(24 + s * 11, 5);
        ctx.moveTo(24 + s * 7, 4); ctx.lineTo(24 + s * 9, -1); ctx.stroke();
      });
      leafShape(ctx, 32, 3, 3, 0.6, P); leafShape(ctx, 16, 3, 3, -0.6, P);
    }
    // ears
    ear(ctx, 16, 14, f.ears, P, -1); ear(ctx, 32, 14, f.ears, P, 1);
    // head
    shade(ctx, circ(ctx, 24, 18, 12), P.base, P.dark, 2.4);
    shade(ctx, ell(ctx, 24, 22, 7, 5), P.belly, null);
    // eyes / face
    eye(ctx, 19, 18, 3, P); eye(ctx, 29, 18, 3, P);
    cheeks(ctx, P);
    ctx.fillStyle = P.dark; ctx.beginPath(); ctx.ellipse(24, 22, 1.5, 1.1, 0, 0, 7); ctx.fill();
    mouth(ctx, 24, 25, 3);
    if (f.fangs) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(22, 25); ctx.lineTo(23, 27.5); ctx.lineTo(24, 25); ctx.fill();
      ctx.beginPath(); ctx.moveTo(24, 25); ctx.lineTo(25, 27.5); ctx.lineTo(26, 25); ctx.fill(); }
    if (f.leaf) leafShape(ctx, 24, 5, 6, 0, P);
  }

  function round(ctx, P, f) {
    shadow(ctx);
    if (f.tail === 'puff') shade(ctx, circ(ctx, 38, 34, 4), P.belly, P.dark, 1.6);
    // feet
    shade(ctx, ell(ctx, 18, 41, 3, 3.4), P.base, P.dark, 1.8);
    shade(ctx, ell(ctx, 30, 41, 3, 3.4), P.base, P.dark, 1.8);
    // ears
    ear(ctx, 16, 15, f.ears, P, -1); ear(ctx, 32, 15, f.ears, P, 1);
    // big body+head blob
    shade(ctx, ell(ctx, 24, 26, 14, 15), P.base, P.dark, 2.4);
    shade(ctx, ell(ctx, 24, 31, 9, 9), P.belly, null);
    // face
    eye(ctx, 19, 24, 3.2, P); eye(ctx, 29, 24, 3.2, P);
    cheeks(ctx, P);
    ctx.fillStyle = P.dark; ctx.beginPath(); ctx.ellipse(24, 28, 1.5, 1.1, 0, 0, 7); ctx.fill();
    mouth(ctx, 24, 31, 3);
    if (f.flower) {
      ctx.fillStyle = P.accent; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283;
        ctx.beginPath(); ctx.ellipse(24 + Math.cos(a) * 5, 8 + Math.sin(a) * 5, 3, 3.6, a, 0, 7); ctx.fill(); }
      ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.arc(24, 8, 3, 0, 7); ctx.fill();
      ctx.strokeStyle = P.dark; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(24, 12); ctx.lineTo(24, 16); ctx.stroke();
    }
  }

  function bug(ctx, P, f) {
    shadow(ctx);
    // wings (behind)
    const wing = (sx, sy, rx, ry, rot) => {
      shade(ctx, ell(ctx, sx, sy, rx, ry, rot), P.belly, P.dark, 1.8);
      ctx.fillStyle = P.accent; ctx.beginPath(); ctx.ellipse(sx, sy, rx * 0.4, ry * 0.4, rot, 0, 7); ctx.fill();
    };
    wing(11, 22, 9, 7, -0.3); wing(37, 22, 9, 7, 0.3);
    wing(13, 33, 7, 5, 0.4); wing(35, 33, 7, 5, -0.4);
    // body
    shade(ctx, ell(ctx, 24, 27, 6, 13), P.base, P.dark, 2.2);
    // segments
    ctx.strokeStyle = P.dark; ctx.lineWidth = 0.8;
    [24, 30, 36].forEach((y) => { ctx.beginPath(); ctx.moveTo(19, y); ctx.quadraticCurveTo(24, y + 2, 29, y); ctx.stroke(); });
    // fuzzy head
    shade(ctx, circ(ctx, 24, 16, 7), P.base, P.dark, 2.2);
    shade(ctx, ell(ctx, 24, 15, 5, 4), P.accent, null);
    if (f.antennae) { ctx.strokeStyle = P.dark; ctx.lineWidth = 1.2; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(21, 11); ctx.quadraticCurveTo(17, 4, 19, 2);
      ctx.moveTo(27, 11); ctx.quadraticCurveTo(31, 4, 29, 2); ctx.stroke();
      ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.arc(19, 2, 1.6, 0, 7); ctx.arc(29, 2, 1.6, 0, 7); ctx.fill(); }
    eye(ctx, 21, 16, 2.6, P); eye(ctx, 27, 16, 2.6, P);
    mouth(ctx, 24, 20, 2);
  }

  function fish(ctx, P, f) {
    shadow(ctx);
    // tail fin
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(36, 26); ctx.lineTo(45, 18); ctx.lineTo(43, 26);
      ctx.lineTo(45, 34); ctx.closePath(); }, P.accent, P.dark, 1.8);
    // top fin
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(18, 16); ctx.quadraticCurveTo(24, 6, 30, 16); ctx.closePath(); }, P.accent, P.dark, 1.6);
    // body teardrop
    shade(ctx, ell(ctx, 22, 27, 15, 11), P.base, P.dark, 2.4);
    shade(ctx, ell(ctx, 20, 30, 9, 6), P.belly, null);
    // gill
    ctx.strokeStyle = P.dark; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(26, 27, 6, -0.8, 0.8); ctx.stroke();
    // eye big
    eye(ctx, 14, 24, 3.6, P);
    mouth(ctx, 11, 30, 2.4);
    // side fin
    shade(ctx, () => { ctx.beginPath(); ctx.moveTo(22, 32); ctx.quadraticCurveTo(20, 40, 27, 37); ctx.closePath(); }, P.accent, P.dark, 1.4);
  }

  function ghost(ctx, P, f) {
    // floating: soft glow
    const g = ctx.createRadialGradient(24, 22, 4, 24, 22, 22);
    g.addColorStop(0, 'rgba(200,180,255,0.30)'); g.addColorStop(1, 'rgba(200,180,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0, 0, S, S);
    // wavy body
    const body = () => { ctx.beginPath(); ctx.moveTo(11, 24); ctx.quadraticCurveTo(11, 8, 24, 8);
      ctx.quadraticCurveTo(37, 8, 37, 24); ctx.lineTo(37, 38);
      ctx.quadraticCurveTo(34, 34, 31, 38); ctx.quadraticCurveTo(28, 42, 24, 38);
      ctx.quadraticCurveTo(20, 34, 17, 38); ctx.quadraticCurveTo(14, 42, 11, 37); ctx.closePath(); };
    ear(ctx, 16, 12, f.ears, P, -1); ear(ctx, 32, 12, f.ears, P, 1);
    shade(ctx, body, P.base, P.dark, 2.2);
    shade(ctx, ell(ctx, 24, 24, 8, 6), P.belly, null);
    // glowing eyes
    ctx.fillStyle = P.accent2; ctx.beginPath(); ctx.ellipse(19, 20, 2.6, 3.4, 0, 0, 7); ctx.ellipse(29, 20, 2.6, 3.4, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.arc(18.4, 19, 0.9, 0, 7); ctx.arc(28.4, 19, 0.9, 0, 7); ctx.fill();
    mouth(ctx, 24, 27, 2.5);
  }

  function golem(ctx, P, f) {
    shadow(ctx);
    // chunky rock body from facets
    const rock = (x, y, r) => shade(ctx, () => { ctx.beginPath();
      ctx.moveTo(x - r, y); ctx.lineTo(x - r * 0.5, y - r); ctx.lineTo(x + r * 0.6, y - r * 0.9);
      ctx.lineTo(x + r, y + r * 0.2); ctx.lineTo(x + r * 0.4, y + r); ctx.lineTo(x - r * 0.7, y + r * 0.8);
      ctx.closePath(); }, P.base, P.dark, 2.2);
    rock(16, 38, 7); rock(32, 38, 7);
    rock(24, 30, 13);
    // facet highlights
    ctx.fillStyle = P.belly;
    ctx.beginPath(); ctx.moveTo(20, 26); ctx.lineTo(28, 25); ctx.lineTo(26, 31); ctx.lineTo(19, 31); ctx.closePath(); ctx.fill();
    // head boulder
    rock(24, 16, 10);
    // gem eyes
    ctx.fillStyle = P.eye2 || '#f2cf49';
    [[-1], [1]].forEach(([s]) => { ctx.save(); ctx.translate(24 + s * 5, 16); ctx.rotate(0.78);
      ctx.fillStyle = P.accent2; ctx.fillRect(-2.4, -2.4, 4.8, 4.8);
      ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.fillRect(-2, -2, 1.8, 1.8); ctx.restore(); });
    mouth(ctx, 24, 21, 3);
  }

  const FORMS = { quad, round, bug, fish, ghost, golem };

  function render(def) {
    const cv = document.createElement('canvas');
    cv.width = S; cv.height = S;
    const ctx = cv.getContext('2d');
    ctx.lineJoin = 'round'; ctx.lineCap = 'round';
    (FORMS[def.form] || quad)(ctx, def.pal, def);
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
  for (const id in MON_DEF) {
    const front = MonRender.render(MON_DEF[id]);
    Sprites.mons[id] = { front, back: flipCanvas(front) };
  }
}

function buildAllSprites() {
  buildTiles();
  buildCharSprites();
  buildMonSprites();
}
