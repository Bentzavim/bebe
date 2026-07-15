// SILVERMOOR — game data: types, moves, species (original designs), items, trainers.
'use strict';

// ---------- Types ----------
const TYPES = ['NORMAL','FLAME','AQUA','FLORA','VOLT','STONE','SPIRIT','GALE','FROST'];

const TYPE_COLOR = {
  NORMAL:'#a8a090', FLAME:'#e8683a', AQUA:'#4a90e8', FLORA:'#54b048',
  VOLT:'#e8c030', STONE:'#a89058', SPIRIT:'#9068c0', GALE:'#8fbce0', FROST:'#74cfe4',
};

// CHART[attacker][defender] -> multiplier (missing = 1)
const CHART = {
  FLAME:  { FLORA:2, FROST:2, AQUA:0.5, FLAME:0.5, STONE:0.5 },
  AQUA:   { FLAME:2, STONE:2, AQUA:0.5, FLORA:0.5 },
  FLORA:  { AQUA:2, STONE:2, FLAME:0.5, FLORA:0.5, GALE:0.5, FROST:0.5 },
  VOLT:   { AQUA:2, GALE:2, FLORA:0.5, VOLT:0.5, STONE:0 },
  STONE:  { FLAME:2, VOLT:2, GALE:2, FLORA:0.5 },
  SPIRIT: { SPIRIT:2, NORMAL:0 },
  NORMAL: { SPIRIT:0 },
  GALE:   { FLORA:2, STONE:0.5, VOLT:0.5, FROST:0.5 },
  FROST:  { FLORA:2, GALE:2, AQUA:0.5, FLAME:0.5, FROST:0.5 },
};

function typeEff(moveType, defTypes) {
  let m = 1;
  for (const t of defTypes) {
    const row = CHART[moveType];
    if (row && row[t] !== undefined) m *= row[t];
  }
  return m;
}

// ---------- Moves ----------
// effect: 'foeAtk-1' | 'selfDef+1' | 'heal50'
const MOVES = {
  pounce:      { name:'POUNCE',       type:'NORMAL', pow:40, acc:100 },
  nip:         { name:'NIP',          type:'NORMAL', pow:35, acc:100 },
  slam:        { name:'SLAM',         type:'NORMAL', pow:70, acc:90  },
  rampage:     { name:'RAMPAGE',      type:'NORMAL', pow:85, acc:90  },
  bite:        { name:'BITE',         type:'NORMAL', pow:55, acc:100 },
  squeak:      { name:'SQUEAK',       type:'NORMAL', pow:0,  acc:100, effect:'foeAtk-1' },
  shellup:     { name:'SHELL UP',     type:'NORMAL', pow:0,  acc:100, effect:'selfDef+1' },
  moonglow:    { name:'MOON GLOW',    type:'NORMAL', pow:0,  acc:100, effect:'heal50' },
  cinder:      { name:'CINDER',       type:'FLAME',  pow:40, acc:100 },
  flamewhip:   { name:'FLAME WHIP',   type:'FLAME',  pow:60, acc:100 },
  pyreburst:   { name:'PYRE BURST',   type:'FLAME',  pow:85, acc:90  },
  splashjet:   { name:'SPLASH JET',   type:'AQUA',   pow:40, acc:100 },
  tidecrash:   { name:'TIDE CRASH',   type:'AQUA',   pow:60, acc:100 },
  riptide:     { name:'RIPTIDE',      type:'AQUA',   pow:85, acc:90  },
  leafdart:    { name:'LEAF DART',    type:'FLORA',  pow:40, acc:100 },
  vinesnap:    { name:'VINE SNAP',    type:'FLORA',  pow:60, acc:100 },
  bloomblast:  { name:'BLOOM BLAST',  type:'FLORA',  pow:85, acc:90  },
  sparknip:    { name:'SPARK NIP',    type:'VOLT',   pow:40, acc:100 },
  voltsurge:   { name:'VOLT SURGE',   type:'VOLT',   pow:60, acc:100 },
  thunderclap: { name:'THUNDERCLAP',  type:'VOLT',   pow:85, acc:90  },
  rocktoss:    { name:'ROCK TOSS',    type:'STONE',  pow:45, acc:95  },
  boulderram:  { name:'BOULDER RAM',  type:'STONE',  pow:65, acc:95  },
  avalanche:   { name:'AVALANCHE',    type:'STONE',  pow:85, acc:85  },
  spook:       { name:'SPOOK',        type:'SPIRIT', pow:45, acc:100 },
  phantomclaw: { name:'PHANTOM CLAW', type:'SPIRIT', pow:60, acc:100 },
  hauntwave:   { name:'HAUNT WAVE',   type:'SPIRIT', pow:85, acc:90  },
  gust:        { name:'GUST',         type:'GALE',   pow:40, acc:100 },
  aircut:      { name:'AIR CUT',      type:'GALE',   pow:60, acc:100 },
  galeforce:   { name:'GALE FORCE',   type:'GALE',   pow:85, acc:90  },
  frostbite:   { name:'FROSTBITE',    type:'FROST',  pow:40, acc:100 },
  icefang:     { name:'ICE FANG',     type:'FROST',  pow:60, acc:100 },
  blizzard:    { name:'BLIZZARD',     type:'FROST',  pow:85, acc:85  },
};

// per primary type -> [weak, mid, strong, status]
const TYPE_MOVES = {
  NORMAL: ['pounce','slam','rampage','squeak'],
  FLAME:  ['cinder','flamewhip','pyreburst','shellup'],
  AQUA:   ['splashjet','tidecrash','riptide','shellup'],
  FLORA:  ['leafdart','vinesnap','bloomblast','squeak'],
  VOLT:   ['sparknip','voltsurge','thunderclap','squeak'],
  STONE:  ['rocktoss','boulderram','avalanche','shellup'],
  SPIRIT: ['spook','phantomclaw','hauntwave','squeak'],
  GALE:   ['gust','aircut','galeforce','squeak'],
  FROST:  ['frostbite','icefang','blizzard','shellup'],
};

function genLearnset(type) {
  const [w, mid, strong, st] = TYPE_MOVES[type] || TYPE_MOVES.NORMAL;
  return [[1,'pounce'],[1,st],[6,w],[12,'bite'],[18,mid],[24,'moonglow'],[32,strong]];
}

// ---------- Species build helpers ----------
function pal(base, dark, belly, accent, accent2) {
  return { base, dark, belly, accent, accent2: accent2 || accent, eye:'#241c30' };
}
const _AVG = { basic:52, mid:68, final:84, legend:98 };
const _ROLE = {
  attacker: { hp:0.95, atk:1.28, def:0.82, spd:1.12 },
  tank:     { hp:1.22, atk:0.92, def:1.34, spd:0.72 },
  speed:    { hp:0.86, atk:1.10, def:0.84, spd:1.36 },
  balanced: { hp:1.05, atk:1.02, def:1.00, spd:0.98 },
};
function mkBase(tier, role) {
  const a = _AVG[tier], m = _ROLE[role] || _ROLE.balanced;
  return {
    hp: Math.max(20, Math.round(a * m.hp)),
    atk: Math.max(20, Math.round(a * m.atk)),
    def: Math.max(20, Math.round(a * m.def)),
    spd: Math.max(20, Math.round(a * m.spd)),
  };
}
const _CATCH = { basic:0.45, mid:0.2, final:0.11, legend:0.03 };
const _EXPY  = { basic:64, mid:124, final:186, legend:235 };

// ---------- Families (original creatures) ----------
// stage: [id, NAME, type, type2|null, tier, role, form, feat, pal, entry]
const FAMILIES = [
  // ===== STARTERS =====
  { evo:[16,34], stages:[
    ['cindercub','CINDERCUB','FLAME',null,'basic','attacker','beast',{ears:'cat',tail:'flame',pattern:'belly'},
      pal('#f0904a','#7a3410','#f8dca8','#ef5a2a','#ffd24a'),'A cub born of warm ash. Its paws smoulder softly when it is happy.'],
    ['pyrelynx','PYRELYNX','FLAME',null,'mid','attacker','feline',{ears:'tuft',tail:'flame',mane:true,fangs:true},
      pal('#ef6e28','#6e2a0c','#f8e0b0','#e23a1a','#ffcf3e'),'Its whiskers glow like embers. It hunts silently under the moon.'],
    ['infernyx','INFERNYX','FLAME',null,'final','attacker','feline',{ears:'tuft',tail:'flame',mane:true,fangs:true,horns:'pair',big:true},
      pal('#e8571c','#5c220a','#f8d8a0','#f0341a','#ffc23a'),'A blaze given shape. Villages once lit signal fires just to summon it.'],
  ]},
  { evo:[16,34], stages:[
    ['puddlepaw','PUDDLEPAW','AQUA',null,'basic','balanced','otter',{ears:'round',tail:'drop',pattern:'belly'},
      pal('#57a7e6','#1c4c86','#cdeafb','#3d84cf','#a9e5ff'),'It leaves tiny wet pawprints wherever it trots. Loves rainy days.'],
    ['tidehound','TIDEHOUND','AQUA',null,'mid','balanced','canine',{ears:'flop',tail:'fin',mane:true},
      pal('#3f89cf','#123a68','#bfe6f6','#2f6fb0','#8fd6ef'),'Its howl sounds like distant waves. Fishermen consider it lucky.'],
    ['maelhound','MAELHOUND','AQUA',null,'final','balanced','canine',{ears:'flop',tail:'fin',mane:true,horns:'pair',big:true},
      pal('#2f74c0','#0e2f56','#b6e0f4','#245e9c','#7fccec'),'Storms follow in its wake. Old sailors salute it and pray for calm seas.'],
  ]},
  { evo:[16,34], stages:[
    ['sproutle','SPROUTLE','FLORA',null,'basic','tank','beast',{ears:'leaf',tail:'leaf',leaf:true,pattern:'belly'},
      pal('#6bb84c','#245a20','#d3ecac','#e06a86','#8fd35f'),'A seed sprouted on its back the day it was born. They grow together.'],
    ['thornstag','THORNSTAG','FLORA',null,'mid','tank','beast',{ears:'leaf',horns:'antler',tail:'leaf',leaf:true},
      pal('#5aa242','#20501c','#cde8a4','#e06a86','#7c5a30'),'Its antlers bloom in spring. Old trails follow where it walks.'],
    ['elderstag','ELDERSTAG','FLORA',null,'final','tank','beast',{ears:'leaf',horns:'antler',tail:'leaf',leaf:true,big:true},
      pal('#4c9038','#173f16','#c4e298','#e85c7e','#6a4c28'),'Elders say a whole forest sleeps within its mossy antlers.'],
  ]},

  // ===== NORMAL =====
  { evo:[18], stages:[
    ['nibbit','NIBBIT','NORMAL',null,'basic','speed','rodent',{ears:'long',tail:'puff'},
      pal('#cba06a','#4c3620','#f1e2c4','#e58aa0','#f6ead0'),'It nibbles everything to test if it is food. Usually it is not.'],
    ['loper','LOPER','NORMAL',null,'final','speed','rodent',{ears:'long',tail:'puff',big:true},
      pal('#bf9058','#42301c','#eaddbe','#e07f96','#efe0c4'),'It bounds across whole fields in a heartbeat, ears streaming behind.'],
  ]},
  { evo:[20], stages:[
    ['fluffkit','FLUFFKIT','NORMAL',null,'basic','balanced','feline',{ears:'round',tail:'puff',pattern:'stripes'},
      pal('#e8d2a0','#7a5c34','#fbf1dc','#d89a54','#f6e6c2'),'A ball of warm fluff. It purrs loud enough to rattle teacups.'],
    ['maneleo','MANELEO','NORMAL',null,'final','attacker','feline',{ears:'tuft',tail:'puff',mane:true,fangs:true,big:true},
      pal('#dcb46e','#6a4622','#f6e6c4','#c68a3a','#f0d89a'),'Its proud mane catches the moonlight. Its roar quiets a whole valley.'],
  ]},

  // ===== VOLT =====
  { evo:[17], stages:[
    ['zapmoth','ZAPMOTH','VOLT',null,'basic','speed','moth',{antennae:true},
      pal('#f2d24a','#5a4808','#f8efbf','#e79f22','#b9c6d6'),'Drawn to lanterns, it sips static instead of nectar.'],
    ['voltmoth','VOLTMOTH','VOLT',null,'final','speed','moth',{antennae:true,big:true},
      pal('#f4c62e','#5e4606','#f9edb0','#e88a1a','#c6d4e4'),'Its wingbeats crackle. A swarm can light a village for a night.'],
  ]},
  { evo:[18], stages:[
    ['sparkpup','SPARKPUP','VOLT',null,'basic','attacker','canine',{ears:'cat',tail:'spike'},
      pal('#f4d24e','#6a5210','#faf0c0','#e79a24','#fff0a0'),'Static clings to its fur. Petting it is a shocking experience.'],
    ['thundog','THUNDOG','VOLT',null,'final','attacker','canine',{ears:'cat',tail:'spike',mane:true,fangs:true,big:true},
      pal('#eec230','#5c4410','#f6e8a8','#d98618','#ffe27a'),'It races the thunder and usually wins. Sparks fly from every stride.'],
  ]},

  // ===== AQUA extras =====
  { evo:[18], stages:[
    ['flitterfin','FLITTERFIN','AQUA',null,'basic','speed','fish',{},
      pal('#57bcd8','#164a63','#cbeefb','#3f96c4','#bff0ff'),'It skips across ponds like a thrown stone, giggling in bubbles.'],
    ['gillray','GILLRAY','AQUA',null,'final','speed','fish',{wings:'fin',big:true},
      pal('#3f9ec4','#123f5a','#bde6f6','#2c7ba6','#9fdcf0'),'It glides above the shallows on wing-like fins, chasing the moonlight.'],
  ]},
  { evo:[20], stages:[
    ['coralkit','CORALKIT','AQUA','STONE','basic','tank','crab',{},
      pal('#f28a72','#7a2e28','#ffd7c2','#e85a56','#ffb59c'),'A soft crab that borrows empty coral for a shell. Shy but curious.'],
    ['reefguard','REEFGUARD','AQUA','STONE','final','tank','crab',{big:true,horns:'pair'},
      pal('#e2705a','#6a241f','#ffc7b0','#c8443f','#ff9c82'),'Its claws could crack an anchor. It stands watch over sleeping reefs.'],
  ]},

  // ===== FLORA extras =====
  { evo:[18], stages:[
    ['bloomouse','BLOOMOUSE','FLORA',null,'basic','balanced','rodent',{flower:true,tail:'puff'},
      pal('#a9d97c','#356020','#eef7dd','#ee7aa4','#f7d34a'),'The flower on its head wilts when it is sad. Villagers water it.'],
    ['blossomer','BLOSSOMER','FLORA',null,'final','balanced','rodent',{flower:true,tail:'leaf',big:true},
      pal('#8fce62','#2e5418','#e6f4cf','#ec6a98','#f6cf3e'),'In full bloom it smells of spring rain. Petals trail wherever it hops.'],
  ]},
  { evo:[16,32], stages:[
    ['sporelet','SPORELET','FLORA',null,'basic','tank','slime',{cap:true},
      pal('#c8a0d8','#5a3a6a','#efe0f6','#e0e0c0','#f0d0a0'),'A wandering mushroom sprite. It hums a low tune as it toddles.'],
    ['myconid','MYCONID','FLORA',null,'mid','tank','slime',{cap:true},
      pal('#b884cc','#4c2e5c','#e8d4f0','#d8d8b0','#e8c088'),'Its cap releases drowsy spores. Nap under one at your own risk.'],
    ['shroomking','SHROOMKING','FLORA','SPIRIT','final','tank','slime',{cap:true,big:true,crown:true},
      pal('#a86ec0','#402450','#e0c8ec','#e8d090','#d8a860'),'Ancient and slow. Rings of smaller mushrooms bow as it passes.'],
  ]},

  // ===== STONE =====
  { evo:[18], stages:[
    ['gravelisk','GRAVELISK','STONE',null,'basic','tank','golem',{},
      pal('#8f887a','#3a352d','#b7b0a1','#5f5a50','#f2cf49'),'It naps for years inside cave walls. Miners apologize when they wake one.'],
    ['boulderon','BOULDERON','STONE',null,'final','tank','golem',{big:true,horns:'pair'},
      pal('#7f786a','#302b24','#aaa294','#54504a','#f0c840'),'A walking crag. It shrugs off landslides and keeps right on rolling.'],
  ]},
  { evo:[16,34], stages:[
    ['pebblet','PEBBLET','STONE',null,'basic','tank','golem',{small:true},
      pal('#a89a80','#463c2c','#cabfa4','#6e6450','#e0b848'),'A pebble with legs and a stubborn streak. It refuses to be skipped.'],
    ['craghorn','CRAGHORN','STONE',null,'mid','tank','golem',{horns:'ram'},
      pal('#988a70','#3e3626','#bdb094','#645a48','#e8c050'),'It charges cliff faces to sharpen its horns. The cliffs usually lose.'],
    ['mountanox','MOUNTANOX','STONE',null,'final','tank','golem',{horns:'ram',big:true},
      pal('#867a62','#332c1e','#b0a488','#585040','#f0c848'),'A peak that decided to walk. Weather forms around its shoulders.'],
  ]},

  // ===== SPIRIT =====
  { evo:[16,34], stages:[
    ['wispurr','WISPURR','SPIRIT',null,'basic','speed','ghost',{ears:'cat'},
      pal('#9b83cc','#3a2c58','#d8ccf0','#c0b0ff','#f7ef86'),'A cat-shaped glimmer of moonlight. Its purr echoes from nowhere.'],
    ['phanteline','PHANTELINE','SPIRIT',null,'mid','speed','ghost',{ears:'cat',fangs:true},
      pal('#8a6ec0','#33254e','#d0c2ec','#b09cff','#f6ec78'),'It slips through walls to steal warm spots by the fire. Harmless.'],
    ['lunacat','LUNACAT','SPIRIT',null,'final','speed','ghost',{ears:'cat',crown:true,big:true},
      pal('#7a5cb4','#2a1e44','#cabaf0','#a488ff','#faf27e'),'On the fullest moon it grows solid enough to be held, just once.'],
  ]},
  { evo:[20], stages:[
    ['shadelet','SHADELET','SPIRIT','GALE','basic','speed','ghost',{ears:'round'},
      pal('#5c6a92','#232a44','#b8c2de','#8f9ecb','#cfe0f0'),'A shy shadow that mimics your shape and follows a few steps behind.'],
    ['umbraraven','UMBRARAVEN','SPIRIT','GALE','final','speed','bird',{crest:true,big:true},
      pal('#4a5578','#1c2136','#aab4d4','#7684b0','#c8d4ec'),'It carries messages between the living and the sleeping. Never lost.'],
  ]},

  // ===== GALE =====
  { evo:[16,34], stages:[
    ['breezling','BREEZLING','GALE',null,'basic','speed','bird',{},
      pal('#bfe0f2','#5a7088','#f0f8ff','#9cc4e2','#ffffff'),'Light as a feather and twice as flighty. It naps on passing clouds.'],
    ['galehawk','GALEHAWK','GALE',null,'mid','speed','raptor',{crest:true},
      pal('#9cc0e0','#3e5470','#e2eefa','#6f9ac6','#f4fbff'),'It rides thermals higher than kites can climb, screeching with joy.'],
    ['stormraptor','STORMRAPTOR','GALE',null,'final','speed','raptor',{crest:true,big:true,fangs:true},
      pal('#7fa6d0','#2c405e','#d4e6f6','#547fb0','#eaf4ff'),'Where it folds its wings, the wind holds its breath. Then it dives.'],
  ]},
  { evo:[18], stages:[
    ['driftseed','DRIFTSEED','GALE','FLORA','basic','balanced','slime',{leaf:true},
      pal('#cfe6b8','#5c7248','#f2f8e6','#a8cf88','#f6e07a'),'A dandelion sprite that travels on the wind, planting wishes as it goes.'],
    ['dandewisp','DANDEWISP','GALE','FLORA','final','balanced','slime',{leaf:true,crest:true,big:true},
      pal('#bcdf9c','#4c6438','#eef6dc','#96c470','#f4d85e'),'Blow on it and make a wish; it scatters seeds to make it come true.'],
  ]},

  // ===== FROST =====
  { evo:[20], stages:[
    ['snowpup','SNOWPUP','FROST',null,'basic','balanced','canine',{ears:'flop',tail:'puff'},
      pal('#d8ecf6','#5c7d96','#ffffff','#a6d2ea','#e8f6ff'),'It rolls in fresh snow until it is a fluffy snowball with a nose.'],
    ['frostwolf','FROSTWOLF','FROST',null,'final','attacker','canine',{ears:'cat',mane:true,fangs:true,tail:'puff',big:true},
      pal('#bfe0f0','#42627c','#f4fbff','#8cbfde','#dcf1ff'),'Its breath frosts the air. A lone howl can freeze a pond solid.'],
  ]},
  { evo:[20], stages:[
    ['iciclet','ICICLET','FROST','STONE','basic','tank','golem',{small:true},
      pal('#bfe6f2','#48748c','#eafaff','#88c2dc','#ffffff'),'A shard of living ice. It hums when the wind blows through it.'],
    ['glacikron','GLACIKRON','FROST','STONE','final','tank','golem',{big:true,horns:'pair'},
      pal('#a8daec','#3c6478','#e0f6ff','#6fabca','#f0fbff'),'A glacier that woke up. It moves once a century, but you feel it coming.'],
  ]},

  // ===== FLAME dragon line =====
  { evo:[16,36], stages:[
    ['dragonet','DRAGONET','FLAME',null,'basic','balanced','dragon',{wings:'bat',tail:'spike'},
      pal('#e07a54','#6c2c1c','#f6d2b0','#d8482c','#ffc248'),'A hatchling dragon, all wobble and hiccups of flame. Fiercely proud.'],
    ['drakis','DRAKIS','FLAME',null,'mid','balanced','dragon',{wings:'bat',tail:'spike',horns:'pair'},
      pal('#d65e38','#5e2414','#f2c8a2','#c43a20','#ffb63a'),'Its scales ring like warm coals. It guards its hoard of shiny pebbles.'],
    ['sovradon','SOVRADON','FLAME',null,'final','attacker','dragon',{wings:'bat',tail:'flame',horns:'pair',big:true,fangs:true},
      pal('#c84c28','#521c0e','#eebe94','#b02c14','#ffab30'),'A sovereign of ember and ash. Its shadow alone warms a winter field.'],
  ]},

  // ===== Legendaries =====
  { evo:[], stages:[
    ['lunara','LUNARA','SPIRIT',null,'legend','balanced','ghost',{ears:'cat',crown:true,big:true,halo:true},
      pal('#c8bcf0','#463a6e','#eee6ff','#bfa8ff','#fdf7a0'),'The Moon Beast of legend. It is said to grant one wish beneath a silver eclipse.'],
  ]},
  { evo:[], stages:[
    ['solkarn','SOLKARN','FLAME','GALE','legend','attacker','dragon',{wings:'bat',tail:'flame',horns:'pair',big:true,fangs:true,halo:true},
      pal('#f08a2a','#6e2c08','#ffe0a8','#e2481a','#ffd23a'),'A sun-scaled dragon that sleeps in the caldera. Dawn follows its wingbeats.'],
  ]},
  { evo:[], stages:[
    ['tidalord','TIDALORD','AQUA','FROST','legend','tank','serpent',{crest:true,big:true},
      pal('#3f9ad0','#123f66','#bfe6f6','#6fd0e6','#e0f6ff'),'A serpent as long as a river. When it stirs, the tides answer its name.'],
  ]},
];

// ---------- Build DEX ----------
const DEX = {};
for (const fam of FAMILIES) {
  fam.stages.forEach((s, i) => {
    const [id, name, type, type2, tier, role, form, feat, palette, entry] = s;
    DEX[id] = {
      name, types: type2 ? [type, type2] : [type],
      base: mkBase(tier, role),
      catch: _CATCH[tier], expy: _EXPY[tier],
      learnset: genLearnset(type),
      entry,
      art: { form, feat: feat || {}, pal: palette },
    };
    if (i < fam.stages.length - 1 && fam.evo[i]) {
      DEX[id].evolve = { at: fam.evo[i], to: fam.stages[i + 1][0] };
    }
  });
}

const DEX_ORDER = Object.keys(DEX);           // stable dex numbering
const STARTERS = ['cindercub','puddlepaw','sproutle'];
const RIVAL_COUNTER = { cindercub:'puddlepaw', puddlepaw:'sproutle', sproutle:'cindercub' };

// ---------- Items ----------
const ITEMS = {
  tonic:      { name:'TONIC',       desc:'Restores 20 HP.',  price:150, heal:20 },
  supertonic: { name:'SUPER TONIC', desc:'Restores 60 HP.',  price:400, heal:60 },
  orb:        { name:'MOON ORB',    desc:'Catches wild beasts.', price:250, ball:true },
};

// ---------- Trainers ----------
const TRAINERS = {
  camper: {
    name:'CAMPER REED', payout:300,
    party:()=>[mkBeast('nibbit',6), mkBeast('sparkpup',7)],
    intro:'CAMPER REED: My beasts and I camp here every summer! Battle me!',
    lose:"REED: Whoa! You're a natural!",
  },
  rival: {
    name:'STERLING', payout:600,
    party:()=>[mkBeast('nibbit',7), mkBeast(RIVAL_COUNTER[Game.flags.starterId]||'nibbit',9)],
    intro:"STERLING: There you are! Gramps gave you a beast too, huh? Let's see whose is stronger!",
    lose:'STERLING: Tch... I picked the wrong one. Next time, you lose!',
  },
  warden: {
    name:'WARDEN ARGENTA', payout:1500,
    party:()=>[mkBeast('craghorn',13), mkBeast('phanteline',14), mkBeast('thornstag',15)],
    intro:'ARGENTA: I am the Warden of Argent City. Show me the bond you share with your beasts!',
    lose:'ARGENTA: Magnificent... Your beasts shine brighter than silver.',
  },
};
