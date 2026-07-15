// SILVERMOOR — boot, title screen, main loop.
'use strict';

const Title = {
  idx: 0,
  phase: 0, // 0 = press start, 1 = menu

  update() {
    Sound.tick();
    if (this.phase === 0) {
      if (Input.pressed('A')) {
        Sound.sfx.select();
        this.phase = 1;
        this.idx = 0;
        Sound.play('title');
      }
      return;
    }
    const opts = (hasSave() ? ['CONTINUE','NEW GAME'] : ['NEW GAME']).concat('LOAD CODE');
    if (Input.pressed('up'))   { this.idx = (this.idx + opts.length - 1) % opts.length; Sound.sfx.move(); }
    if (Input.pressed('down')) { this.idx = (this.idx + 1) % opts.length; Sound.sfx.move(); }
    if (!Input.pressed('A')) return;
    Sound.sfx.select();
    const pick = opts[this.idx];
    if (pick === 'CONTINUE' && loadGame()) {
      Game.state = 'world';
      Sound.play(MAPS[Game.map].music);
    } else if (pick === 'LOAD CODE') {
      Transfer.showImport((ok) => {
        if (ok) {
          Game.state = 'world';
          Sound.play(MAPS[Game.map].music);
          Sound.sfx.save();
          Dialog.show('Save code loaded! Your progress has been restored.');
        }
      });
    } else {
      newGame();
      Game.state = 'world';
      Sound.play('town');
      Dialog.show(['Welcome to SILVERMOOR — a land where moon beasts and people live side by side.',
        'Step into the LAB on the right (by the sign) to meet PROF. ASPEN and get your first beast! (Press X or ESC anytime for the menu.)']);
    }
  },

  draw() {
    // night sky
    S.fillStyle = '#182040'; S.fillRect(0, 0, W, H);
    // stars
    S.fillStyle = '#8898c8';
    [[12,18],[40,8],[70,24],[100,10],[130,20],[150,34],[20,44],[60,40],[90,48],[140,52],[8,60],[120,64]]
      .forEach(([x,y],i)=>{ if (((Game.frame >> 4) + i) % 7 !== 0) S.fillRect(x,y,1,1); });
    // moon
    S.fillStyle = '#e8ecf4';
    S.beginPath(); S.arc(128, 28, 14, 0, 7); S.fill();
    S.fillStyle = '#182040';
    S.beginPath(); S.arc(122, 24, 12, 0, 7); S.fill();
    // hills
    S.fillStyle = '#243458';
    S.beginPath(); S.ellipse(30, 96, 60, 26, 0, 0, 7); S.fill();
    S.beginPath(); S.ellipse(130, 100, 70, 30, 0, 0, 7); S.fill();
    S.fillStyle = '#2c4068';
    S.fillRect(0, 100, W, 44);

    // logo
    const t = 'SILVERMOOR';
    const tw = t.length * 8;
    let x = (W - tw) / 2;
    for (let i = 0; i < t.length; i++) {
      // drop shadow then letter, 2x scale via block drawing
      drawBig(t[i], x + i * 8 + 1, 45, '#101828');
      drawBig(t[i], x + i * 8, 44, '#d8e0f0');
    }
    drawText(S, 'TALE OF THE MOON BEASTS', (W - textWidth('TALE OF THE MOON BEASTS'))/2, 60, '#8898c8');

    if (this.phase === 0) {
      if ((Game.frame >> 4) & 1)
        drawText(S, 'PRESS Z OR ENTER', (W - textWidth('PRESS Z OR ENTER'))/2, 96, '#e8ecf4');
    } else {
      const opts = hasSave() ? ['CONTINUE','NEW GAME'] : ['NEW GAME'];
      const bw = 76, bx = (W - bw) / 2, by = 86;
      uiBox(bx, by, bw, opts.length * 12 + 10);
      opts.forEach((o, i) => {
        drawText(S, o, bx + 16, by + 6 + i * 12);
        if (i === this.idx) {
          S.fillStyle = '#283040';
          S.fillRect(bx+8, by+6+i*12, 1, 5); S.fillRect(bx+9, by+7+i*12, 1, 3); S.fillRect(bx+10, by+8+i*12, 1, 1);
        }
      });
    }
    drawText(S, 'AN ORIGINAL FAN-STYLE RPG', (W - textWidth('AN ORIGINAL FAN-STYLE RPG'))/2, 126, '#48587c');
    Dialog.draw();
  },
};

// 2x-scale letter using the bitmap font
function drawBig(ch, x, y, color) {
  const g = FONT[ch.toUpperCase()];
  if (!g) return;
  S.fillStyle = color;
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 3; c++) {
      if (g[r] & (4 >> c)) S.fillRect(x + c*2, y + r*2, 2, 2);
    }
  }
}

// ---------- resize ----------
function fitCanvas() {
  const touch = document.body.classList.contains('touch');
  // On touch, keep the canvas in the upper area so the D-pad/buttons have room.
  const reserveH = touch ? 210 : 50;
  const reserveW = touch ? 16 : 20;
  const scale = Math.max(1, Math.floor(Math.min(
    (window.innerWidth - reserveW) / W,
    (window.innerHeight - reserveH) / H,
  )));
  cv.style.width = (W * scale) + 'px';
  cv.style.height = (H * scale) + 'px';
}

// ---------- boot ----------
window.addEventListener('load', () => {
  cv = document.getElementById('game');
  S = cv.getContext('2d');
  S.imageSmoothingEnabled = false;
  buildAllSprites();
  fitCanvas();
  window.addEventListener('resize', fitCanvas);
  requestAnimationFrame(loop);

  // Save-on-exit: when the game is backgrounded or closed (e.g. swiping the
  // installed app away, or locking the phone), persist progress so nothing is
  // lost. Only auto-saves once a game is actually underway.
  const autosave = () => {
    if (Game.state !== 'title' && Game.party.length > 0) saveGame();
  };
  window.addEventListener('pagehide', autosave);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') autosave();
  });
});

function loop() {
  Game.frame++;

  if (Game.state === 'title') {
    if (Dialog.active) Dialog.update(); else Title.update();
    Title.draw();
  } else if (Game.state === 'battle') {
    Battle.update();
    Battle.draw();
  } else {
    World.update();
    World.draw();
  }

  requestAnimationFrame(loop);
}
