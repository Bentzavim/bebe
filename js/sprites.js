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

// ---------- monster sprites (16x16, front view facing left-ish) ----------
// pal chars: o outline, a primary, b secondary, w white/light, e eye, f accent
const MON_ART = {
  cindercub: { pal:{o:'#602810', a:'#e87830', b:'#f8d8a0', e:'#201810', f:'#f8b820', g:'#e03818'},
    rows:[
      '...oo......oo...',
      '..oaao....oaao..',
      '..oafao..oafao..',
      '.oaaaaaooaaaaao.',
      '.oaaaaaaaaaaaao.',
      '.oaeaaaaaaaaeao.',
      '.oaaaabbbbaaaao.',
      '..oaabbbbbbaao..',
      '..oaabobbobaao..',
      '...oaabbbbaao.g.',
      '..oaaaaaaaaaogg.',
      '..oaaaaaaaaaoff.',
      '..oaaoaaaaoaof..',
      '..oaao....oaao..',
      '...oo......oo...',
      '................',
    ]},
  pyrelynx: { pal:{o:'#601808', a:'#e86020', b:'#f8d8a0', e:'#f8e030', f:'#f8b820', g:'#e03818'},
    rows:[
      '..o..........o..',
      '.oao....f...oao.',
      '.oaao..ggf.oaao.',
      '.oaaaooooooaaao.',
      '.oaaaaaaaaaaaao.',
      '..oeaaaaaaaaeo..',
      '..oaaabbbbaaao..',
      '..obaabobobaab..',
      '...obbbbbbbbo...',
      '...oaaaaaaaao.g.',
      '..oaaaaaaaaaogg.',
      '..oaaaaaaaaaaog.',
      '..oaoaaaaaaoao..',
      '..oao.oaao.oao..',
      '..oo..oo.o..oo..',
      '................',
    ]},
  puddlepaw: { pal:{o:'#183860', a:'#50a0e0', b:'#c8e8f8', e:'#182838', f:'#3878c0'},
    rows:[
      '................',
      '...oo......oo...',
      '..oaao....oaao..',
      '..oafao..oafao..',
      '.oaaaaaooaaaaao.',
      '.oaaaaaaaaaaaao.',
      '.oaeaaaaaaaaeao.',
      '.oaaabbbbbbaaao.',
      '..oaabbobbobaa..',
      '..oaabbbbbbaao..',
      '...oabbbbbbao...',
      '..oaaaaaaaaaao..',
      '..oaaaaaaaaaao..',
      '..oaaoaaaaooao..',
      '..oaao....oaao..',
      '...oo......oo...',
    ]},
  tidehound: { pal:{o:'#102848', a:'#3878c8', b:'#b8dff5', e:'#e8f0f8', f:'#78b8e8'},
    rows:[
      '..oo............',
      '.oaao.....oo....',
      '.oaaao...oaao...',
      '.oaaaaooooaaao..',
      '.oaaaaaaaaaaao..',
      '..oeaaaaaaaeao..',
      '..oaabbbbbaaao..',
      '..obbbobbobbbo..',
      '...obbbbbbbbo...',
      '..oaaaaaaaaaaof.',
      '.oaaaaaaaaaaaoff',
      '.oaaaaaaaaaaaaof',
      '.oaoaaaaaaaaoao.',
      '.oao.oaaaao.oao.',
      '.oo...oo.oo..oo.',
      '................',
    ]},
  sproutle: { pal:{o:'#204818', a:'#68b048', b:'#c8e8a0', e:'#182818', f:'#e05878', g:'#387028'},
    rows:[
      '.......gg.......',
      '......gffg......',
      '.......gg.......',
      '....oooggooo....',
      '...oaaaaaaaao...',
      '..oaaaaaaaaaao..',
      '..oaeaaaaaaeao..',
      '..oaaabbbbaaao..',
      '..oaabbobbbaao..',
      '...oabbbbbbao...',
      '..oaaaaaaaaaao..',
      '..oaaaaaaaaaao..',
      '..oaaaaaaaaaao..',
      '..oaoaaaaaaoao..',
      '..oao.oaao.oao..',
      '...oo..oo...oo..',
    ]},
  thornstag: { pal:{o:'#1c3a14', a:'#5a9840', b:'#c8e8a0', e:'#182818', f:'#e05878', g:'#7a5a30'},
    rows:[
      '.og.o......o.go.',
      '.ogogo....ogogo.',
      '..ogo..ff..ogo..',
      '..oggooffooggo..',
      '...oaaaaaaaao...',
      '..oaaaaaaaaaao..',
      '..oaeaaaaaaeao..',
      '..oaabbbbbbaao..',
      '...oabbobbbao...',
      '...oaabbbbaao...',
      '..oaaaaaaaaaao..',
      '..oaaaaaaaaaao..',
      '..ogoaaaaaaogo..',
      '..ogo.oaao.ogo..',
      '..oo...oo...oo..',
      '................',
    ]},
  nibbit: { pal:{o:'#4a3520', a:'#c8a060', b:'#f0e0c0', e:'#201810', f:'#e88898'},
    rows:[
      '................',
      '..oo........oo..',
      '.oafo......ofao.',
      '.oafao....oafao.',
      '.oaaaoooooaaaao.',
      '.oaaaaaaaaaaaao.',
      '..oaeaaaaaaea o.',
      '..oaaabbbbaaao..',
      '..oaabbwwbbaao..',
      '...oabbwwbbao...',
      '...oaabbbbaao...',
      '..oaaaaaaaaaao..',
      '..oaaaaaaaaaao..',
      '..oaoaaaaaaoao..',
      '...o..oaao..o...',
      '.......oo.......',
    ]},
  bloomouse: { pal:{o:'#204818', a:'#a8d878', b:'#f0f8e0', e:'#182818', f:'#e878a0', g:'#f8d048'},
    rows:[
      '.......ff.......',
      '......fgggf.....',
      '.......ff.......',
      '..oo...oo...oo..',
      '.oaao.o..o.oaao.',
      '.oaaaoooooaaaao.',
      '.oaaaaaaaaaaaao.',
      '..oaeaaaaaaeao..',
      '..oaabbbbbbaao..',
      '...oabbobbao....',
      '...oaabbbbaao...',
      '..oaaaaaaaaaao..',
      '..oaaaaaaaaaao..',
      '..oaoaaaaaaoao..',
      '...o..oaao..o...',
      '.......oo.......',
    ]},
  zapmoth: { pal:{o:'#584808', a:'#f0d040', b:'#f8f0c0', e:'#201810', f:'#a8b8c8', g:'#e8a020'},
    rows:[
      '.o..........o...',
      '..o....oo...o...',
      '.ofoo.oaao.oofo.',
      '.offooaaaaooffo.',
      '.offfoaeeaofffo.',
      'offffoaaaaofffoo',
      'offbfoaaaaofbffo',
      'offffoaggaoffffo',
      '.offoaaaaaaoffo.',
      '.offoagagaoffo..',
      '..ofoaaaaaofo...',
      '...ooagagaoo....',
      '....oaaaaao.....',
      '.....oaaao......',
      '......ooo.......',
      '................',
    ]},
  flitterfin: { pal:{o:'#183860', a:'#58b0d8', b:'#c8ecf8', e:'#182838', f:'#3878c0'},
    rows:[
      '................',
      '......oo........',
      '..oooofao.......',
      '.oaaaaafao..oo..',
      'oaaaaaaaaao.ofo.',
      'oaeaaaaaaaaooffo',
      'oaaaaaaaaaaaoffo',
      'oabbaaaaaaaaoffo',
      'oabbbaaaaaaooffo',
      'oaabbbbaaaao.ofo',
      '.oaaaaaaaao..oo.',
      '..ooooofao......',
      '......ofao......',
      '.......oo.......',
      '................',
      '................',
    ]},
  gravelisk: { pal:{o:'#33302c', a:'#8a8478', b:'#b8b2a4', e:'#f0d048', f:'#5c5850'},
    rows:[
      '................',
      '....oooooo......',
      '...obbbbbbo.....',
      '..obbabbabbo....',
      '..obeabbaebo....',
      '..obbbbbbbbo....',
      '...obbaabbo.....',
      '..oaaaaaaaaao...',
      '.oaafaaaafaaao..',
      '.oaaaaaaaaaaao..',
      'oaafaaaafaaaaao.',
      'oaaaaaaaaaaaaao.',
      'oaaoaaaoaaaoaao.',
      '.oo.oaao.oo.oo..',
      '.....oo.........',
      '................',
    ]},
  wispurr: { pal:{o:'#3a2c58', a:'#9078c8', b:'#d8ccf0', e:'#f8f080', f:'#c8b8ff'},
    rows:[
      '..o..........o..',
      '.ofo........ofo.',
      '.ofao......oafo.',
      '.oaaaoooooaaaao.',
      '.oaaaaaaaaaaaao.',
      '..oeaaaaaaaaeo..',
      '..oaaaabbaaaao..',
      '..oaabbbbbbaao..',
      '...oabbobboao...',
      '...oaabbbbaao...',
      '....oaaaaaao..f.',
      '...oaaaaaaaaoff.',
      '...oaaaaaaaaof..',
      '....obaaaabo....',
      '.....obbbbo.....',
      '......oo.o......',
    ]},
};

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
  'D': { t:'door', solid:true, door:true },
  'S': { t:'sign', solid:true, sign:true },
  '#': { t:'caveWall', solid:true },
  'C': { t:'caveFloor' },
  'E': { t:'caveEnt' },
  'o': { t:'rock', solid:true },
  'P': { t:'plaza' },
  'F': { t:'fountain', solid:true },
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
  for (const id in MON_ART) {
    const m = MON_ART[id];
    const front = gridToCanvas(m.rows, m.pal);
    Sprites.mons[id] = { front, back: flipCanvas(front) };
  }
}

function buildAllSprites() {
  buildTiles();
  buildCharSprites();
  buildMonSprites();
}
