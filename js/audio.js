// SILVERMOOR — tiny WebAudio chiptune engine (sfx + looping square-wave tunes).
'use strict';

const Sound = (() => {
  let ctx = null;
  let enabled = true;
  let unlocked = false;

  // --- music state ---
  let curSong = null, curName = '';
  let nextNoteTime = 0, noteIdx = 0;
  let musicGain = null;

  function ensure() {
    if (!ctx) {
      try {
        ctx = new (window.AudioContext || window.webkitAudioContext)();
        musicGain = ctx.createGain();
        musicGain.gain.value = 0.05;
        musicGain.connect(ctx.destination);
      } catch (e) { ctx = null; }
    }
    if (ctx && ctx.state === 'suspended') ctx.resume();
    unlocked = !!ctx;
    return unlocked;
  }

  function note(n) { // semitone offset from A4=440, null = rest
    return n === null ? 0 : 440 * Math.pow(2, n / 12);
  }

  function blip(freq, dur, type, vol, when, slide) {
    if (!enabled || !ensure() || !freq) return;
    const t = when !== undefined ? when : ctx.currentTime;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'square';
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.linearRampToValueAtTime(freq * slide, t + dur);
    g.gain.setValueAtTime(vol || 0.06, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  // --- sound effects ---
  const sfx = {
    select() { blip(880, 0.06, 'square', 0.05); },
    move()   { blip(660, 0.04, 'square', 0.04); },
    back()   { blip(440, 0.06, 'square', 0.045); },
    bump()   { blip(120, 0.07, 'square', 0.05); },
    hit()    { blip(200, 0.12, 'sawtooth', 0.07, undefined, 0.6); },
    superhit(){ blip(300, 0.16, 'sawtooth', 0.08, undefined, 0.4); },
    weakhit(){ blip(160, 0.09, 'triangle', 0.05, undefined, 0.8); },
    faint()  { if (!ensure()) return; blip(300, 0.35, 'sawtooth', 0.07, undefined, 0.25); },
    heal()   { if (!ensure()) return; const t = ctx.currentTime;
               [0,4,7,12].forEach((n,i)=>blip(note(n),0.1,'square',0.05,t+i*0.08)); },
    levelup(){ if (!ensure()) return; const t = ctx.currentTime;
               [0,4,7,12,16].forEach((n,i)=>blip(note(n),0.09,'square',0.055,t+i*0.07)); },
    catch_() { if (!ensure()) return; const t = ctx.currentTime;
               [12,7,4,0].forEach((n,i)=>blip(note(n),0.1,'square',0.05,t+i*0.09)); },
    caught() { if (!ensure()) return; const t = ctx.currentTime;
               [0,0,4,7,12,12].forEach((n,i)=>blip(note(n),0.1,'square',0.055,t+i*0.09)); },
    throw_() { blip(500, 0.15, 'square', 0.05, undefined, 1.8); },
    shake()  { blip(240, 0.06, 'square', 0.05); },
    run()    { blip(700, 0.2, 'square', 0.05, undefined, 0.5); },
    save()   { if (!ensure()) return; const t = ctx.currentTime;
               [7,12].forEach((n,i)=>blip(note(n),0.12,'square',0.05,t+i*0.1)); },
    victory(){ if (!ensure()) return; const t = ctx.currentTime;
               [0,4,7,12,7,12,16,19].forEach((n,i)=>blip(note(n),0.11,'square',0.055,t+i*0.1)); },
  };

  // --- songs: [semitone|null, beats] pairs; tempo = seconds per beat ---
  const SONGS = {
    title: { tempo: 0.22, bass: -24, seq: [
      [0,1],[4,1],[7,1],[12,2],[7,1],[4,1],[0,1],
      [-2,1],[2,1],[5,1],[10,2],[5,1],[2,1],[-2,1],
      [-4,1],[0,1],[3,1],[8,2],[3,1],[0,1],[-4,1],
      [-5,1],[-1,1],[2,1],[7,2],[null,1],[7,1],[12,2],
    ]},
    town: { tempo: 0.26, bass: -24, seq: [
      [7,1],[4,1],[7,1],[9,1],[7,2],[4,2],
      [5,1],[2,1],[5,1],[7,1],[5,2],[2,2],
      [4,1],[0,1],[4,1],[5,1],[4,2],[0,2],
      [2,1],[5,1],[9,1],[7,1],[4,2],[null,2],
    ]},
    route: { tempo: 0.2, bass: -24, seq: [
      [0,1],[0,1],[7,1],[5,1],[4,1],[5,1],[7,2],
      [-2,1],[-2,1],[5,1],[4,1],[2,1],[4,1],[5,2],
      [-4,1],[-4,1],[4,1],[2,1],[0,1],[2,1],[4,2],
      [5,1],[7,1],[9,1],[11,1],[12,2],[null,2],
    ]},
    cave: { tempo: 0.34, bass: -36, seq: [
      [-12,2],[-9,1],[-12,1],[-5,2],[-9,2],
      [-14,2],[-10,1],[-14,1],[-7,2],[-10,2],
      [-12,2],[-9,1],[-5,1],[-2,2],[-5,2],
      [-9,2],[-12,2],[-16,2],[null,2],
    ]},
    battle: { tempo: 0.14, bass: -24, seq: [
      [0,1],[0,1],[3,1],[0,1],[5,1],[3,1],[0,1],[3,1],
      [-2,1],[-2,1],[2,1],[-2,1],[3,1],[2,1],[-2,1],[2,1],
      [0,1],[3,1],[7,1],[3,1],[8,1],[7,1],[3,1],[7,1],
      [10,1],[8,1],[7,1],[3,1],[2,1],[3,1],[7,2],
    ]},
  };

  function play(name) {
    if (name === curName) return;
    curName = name;
    curSong = SONGS[name] || null;
    noteIdx = 0;
    nextNoteTime = ctx ? ctx.currentTime + 0.05 : 0;
  }
  function stop() { curName = ''; curSong = null; }

  function tick() {
    if (!enabled || !curSong || !ensure()) return;
    // schedule ahead
    while (nextNoteTime < ctx.currentTime + 0.15) {
      const [n, beats] = curSong.seq[noteIdx];
      const dur = beats * curSong.tempo;
      if (n !== null) {
        melodyBlip(note(n), dur * 0.9, nextNoteTime);
        melodyBlip(note(n + curSong.bass), dur * 0.9, nextNoteTime, true);
      }
      nextNoteTime += dur;
      noteIdx = (noteIdx + 1) % curSong.seq.length;
    }
  }

  function melodyBlip(freq, dur, t, isBass) {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = isBass ? 'triangle' : 'square';
    o.frequency.value = freq;
    g.gain.setValueAtTime(isBass ? 0.9 : 0.5, t);
    g.gain.setValueAtTime(isBass ? 0.9 : 0.5, t + dur * 0.7);
    g.gain.linearRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(musicGain);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function toggle() { enabled = !enabled; return enabled; }
  function isOn() { return enabled; }
  function unlock() { ensure(); }

  return { sfx, play, stop, tick, toggle, isOn, unlock };
})();
