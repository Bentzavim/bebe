// SILVERMOOR — game data: types, moves, species, items, trainers.
'use strict';

// ---------- Type chart ----------
const TYPES = ['NORMAL','FLAME','AQUA','FLORA','VOLT','STONE','SPIRIT'];

const TYPE_COLOR = {
  NORMAL:'#a8a090', FLAME:'#e06838', AQUA:'#4890e8', FLORA:'#58b048',
  VOLT:'#e8c030', STONE:'#a89058', SPIRIT:'#8868b8',
};

// CHART[attacker][defender] -> multiplier (missing = 1)
const CHART = {
  FLAME:  { FLORA:2, AQUA:0.5, FLAME:0.5, STONE:0.5 },
  AQUA:   { FLAME:2, STONE:2, AQUA:0.5, FLORA:0.5 },
  FLORA:  { AQUA:2, STONE:2, FLAME:0.5, FLORA:0.5 },
  VOLT:   { AQUA:2, FLORA:0.5, VOLT:0.5, STONE:0 },
  STONE:  { FLAME:2, VOLT:2, FLORA:0.5 },
  SPIRIT: { SPIRIT:2, NORMAL:0 },
  NORMAL: { SPIRIT:0 },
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
  voltsurge:   { name:'VOLT SURGE',   type:'VOLT',   pow:65, acc:95  },
  rocktoss:    { name:'ROCK TOSS',    type:'STONE',  pow:45, acc:95  },
  boulderram:  { name:'BOULDER RAM',  type:'STONE',  pow:70, acc:90  },
  spook:       { name:'SPOOK',        type:'SPIRIT', pow:45, acc:100 },
  phantomclaw: { name:'PHANTOM CLAW', type:'SPIRIT', pow:65, acc:95  },
};

// ---------- Species ----------
// base: hp/atk/def/spd. catch: base catch factor. expy: exp yield base.
// learnset: [level, moveId]. evolve: {at, to}.
const DEX = {
  cindercub: {
    name:'CINDERCUB', types:['FLAME'], base:{hp:45,atk:52,def:43,spd:60},
    catch:0.45, expy:64, evolve:{at:16,to:'pyrelynx'},
    learnset:[[1,'pounce'],[1,'squeak'],[6,'cinder'],[12,'flamewhip'],[19,'pyreburst']],
    entry:'A cub born of warm ash. Its paws smolder softly when it is happy.',
  },
  pyrelynx: {
    name:'PYRELYNX', types:['FLAME'], base:{hp:60,atk:72,def:58,spd:95},
    catch:0.2, expy:142,
    learnset:[[1,'pounce'],[1,'squeak'],[6,'cinder'],[12,'flamewhip'],[19,'pyreburst']],
    entry:'Its whiskers glow like embers. It hunts silently under the moon.',
  },
  puddlepaw: {
    name:'PUDDLEPAW', types:['AQUA'], base:{hp:46,atk:48,def:55,spd:52},
    catch:0.45, expy:64, evolve:{at:16,to:'tidehound'},
    learnset:[[1,'pounce'],[1,'shellup'],[6,'splashjet'],[12,'tidecrash'],[19,'riptide']],
    entry:'It leaves tiny wet pawprints wherever it trots. Loves rainy days.',
  },
  tidehound: {
    name:'TIDEHOUND', types:['AQUA'], base:{hp:65,atk:68,def:75,spd:68},
    catch:0.2, expy:142,
    learnset:[[1,'pounce'],[1,'shellup'],[6,'splashjet'],[12,'tidecrash'],[19,'riptide']],
    entry:'Its howl sounds like distant waves. Fishermen consider it lucky.',
  },
  sproutle: {
    name:'SPROUTLE', types:['FLORA'], base:{hp:48,atk:50,def:50,spd:45},
    catch:0.45, expy:64, evolve:{at:16,to:'thornstag'},
    learnset:[[1,'pounce'],[1,'squeak'],[6,'leafdart'],[12,'vinesnap'],[19,'bloomblast']],
    entry:'A seed sprouted on its back the day it was born. They grow together.',
  },
  thornstag: {
    name:'THORNSTAG', types:['FLORA'], base:{hp:70,atk:74,def:66,spd:58},
    catch:0.2, expy:142,
    learnset:[[1,'pounce'],[1,'squeak'],[6,'leafdart'],[12,'vinesnap'],[19,'bloomblast']],
    entry:'Its antlers bloom in spring. Old trails follow where it walks.',
  },
  nibbit: {
    name:'NIBBIT', types:['NORMAL'], base:{hp:38,atk:45,def:35,spd:62},
    catch:0.55, expy:44,
    learnset:[[1,'nip'],[3,'squeak'],[8,'pounce'],[14,'slam']],
    entry:'It nibbles everything to test if it is food. Usually it is not.',
  },
  bloomouse: {
    name:'BLOOMOUSE', types:['FLORA'], base:{hp:42,atk:40,def:45,spd:50},
    catch:0.55, expy:48,
    learnset:[[1,'pounce'],[4,'leafdart'],[10,'squeak'],[15,'vinesnap']],
    entry:'The flower on its head wilts when it is sad. Villagers water it.',
  },
  zapmoth: {
    name:'ZAPMOTH', types:['VOLT'], base:{hp:40,atk:50,def:38,spd:70},
    catch:0.5, expy:52,
    learnset:[[1,'nip'],[5,'sparknip'],[11,'squeak'],[16,'voltsurge']],
    entry:'Drawn to lanterns, it sips static instead of nectar.',
  },
  flitterfin: {
    name:'FLITTERFIN', types:['AQUA'], base:{hp:40,atk:42,def:48,spd:55},
    catch:0.5, expy:50,
    learnset:[[1,'nip'],[5,'splashjet'],[12,'tidecrash']],
    entry:'It skips across ponds like a thrown stone, giggling in bubbles.',
  },
  gravelisk: {
    name:'GRAVELISK', types:['STONE'], base:{hp:50,atk:58,def:72,spd:30},
    catch:0.35, expy:72,
    learnset:[[1,'pounce'],[1,'shellup'],[7,'rocktoss'],[14,'boulderram']],
    entry:'It naps for years inside cave walls. Miners apologize when they wake one.',
  },
  wispurr: {
    name:'WISPURR', types:['SPIRIT'], base:{hp:44,atk:55,def:42,spd:66},
    catch:0.3, expy:78,
    learnset:[[1,'spook'],[6,'squeak'],[11,'phantomclaw'],[16,'moonglow']],
    entry:'A cat-shaped glimmer of moonlight. Its purr echoes from nowhere.',
  },
};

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
    party:()=>[mkBeast('nibbit',6), mkBeast('zapmoth',7)],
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
    party:()=>[mkBeast('gravelisk',13), mkBeast('wispurr',14), mkBeast('thornstag',15)],
    intro:'ARGENTA: I am the Warden of Argent City. Show me the bond you share with your beasts!',
    lose:'ARGENTA: Magnificent... Your beasts shine brighter than silver.',
  },
};
