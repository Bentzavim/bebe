// SILVERMOOR — on-screen touch controls (mobile). Feeds the shared Input system.
'use strict';

(function () {
  const isTouch = ('ontouchstart' in window) ||
    (navigator.maxTouchPoints > 0) ||
    (navigator.msMaxTouchPoints > 0);
  if (!isTouch) return;

  window.addEventListener('load', () => {
    document.body.classList.add('touch');

    const overlay = document.getElementById('touch');
    if (!overlay) return;

    // pointerId -> logical key currently held, so multi-touch releases cleanly
    const active = new Map();

    // Directional/hold buttons and A/B: press on down, release on up.
    overlay.querySelectorAll('.btn[data-key]').forEach((el) => {
      const key = el.dataset.key;
      const tapOnly = el.dataset.tap === '1'; // fire an edge press, don't hold

      el.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        Sound.unlock();
        el.classList.add('pressed');
        if (tapOnly) {
          // emit a single leading-edge press then release next frame
          Input.press(key);
          requestAnimationFrame(() => Input.release(key));
          return;
        }
        active.set(e.pointerId, key);
        Input.press(key);
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
      }, { passive: false });

      const up = (e) => {
        el.classList.remove('pressed');
        if (active.get(e.pointerId) === key) {
          active.delete(e.pointerId);
          Input.release(key);
        }
      };
      el.addEventListener('pointerup', up);
      el.addEventListener('pointercancel', up);
      el.addEventListener('pointerleave', (e) => {
        // if the finger slides off a held direction, release it
        if (!tapOnly && active.get(e.pointerId) === key) {
          el.classList.remove('pressed');
          active.delete(e.pointerId);
          Input.release(key);
        }
      });
    });

    // ---- Analog joystick (bottom-left) ----
    const stick = document.getElementById('stick');
    const knob = stick && stick.querySelector('.knob');
    let stickId = null, stickDir = null, stickRect = null;

    function setStickDir(dir) {
      if (dir === stickDir) return;
      // release the directions we are no longer pushing
      ['up', 'down', 'left', 'right'].forEach((k) => { if (k !== dir) Input.release(k); });
      stickDir = dir;
      if (dir) Input.press(dir);      // leading-edge press (also holds for movement)
    }

    function moveKnob(dx, dy) {
      knob.style.transform = 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px))';
    }

    function updateStick(e) {
      if (!stickRect) return;
      const cx = stickRect.left + stickRect.width / 2;
      const cy = stickRect.top + stickRect.height / 2;
      let dx = e.clientX - cx, dy = e.clientY - cy;
      const R = stickRect.width / 2 - 8;
      const dist = Math.hypot(dx, dy) || 0.0001;
      if (dist > R) { dx = dx / dist * R; dy = dy / dist * R; }
      moveKnob(dx, dy);
      if (dist < stickRect.width * 0.2) { setStickDir(null); return; } // deadzone
      // dominant axis -> one of four cardinal directions
      const dir = Math.abs(dx) > Math.abs(dy) ? (dx < 0 ? 'left' : 'right')
                                              : (dy < 0 ? 'up' : 'down');
      setStickDir(dir);
    }

    function endStick() {
      stickId = null; stickRect = null;
      if (stick) stick.classList.remove('active');
      if (knob) moveKnob(0, 0);
      setStickDir(null);
    }

    if (stick) {
      stick.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        Sound.unlock();
        stickId = e.pointerId;
        stickRect = stick.getBoundingClientRect();
        stick.classList.add('active');
        try { stick.setPointerCapture(e.pointerId); } catch (_) {}
        updateStick(e);
      }, { passive: false });
      stick.addEventListener('pointermove', (e) => {
        if (e.pointerId === stickId) { e.preventDefault(); updateStick(e); }
      }, { passive: false });
      stick.addEventListener('pointerup', (e) => { if (e.pointerId === stickId) endStick(); });
      stick.addEventListener('pointercancel', (e) => { if (e.pointerId === stickId) endStick(); });
    }

    // Sound toggle button
    const soundBtn = overlay.querySelector('.btn[data-sound]');
    if (soundBtn) {
      soundBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        Sound.unlock();
        const on = Sound.toggle();
        soundBtn.classList.toggle('pressed', !on);
      }, { passive: false });
    }

    // Safety net: any pointer lifted anywhere releases whatever it was holding.
    const globalUp = (e) => {
      const key = active.get(e.pointerId);
      if (key) { active.delete(e.pointerId); Input.release(key); }
    };
    window.addEventListener('pointerup', (e) => { globalUp(e); if (e.pointerId === stickId) endStick(); });
    window.addEventListener('pointercancel', (e) => { globalUp(e); if (e.pointerId === stickId) endStick(); });
    // If the page loses focus mid-hold, drop everything so nothing sticks.
    window.addEventListener('blur', () => {
      active.forEach((key) => Input.release(key));
      active.clear();
      overlay.querySelectorAll('.btn.pressed').forEach((el) => el.classList.remove('pressed'));
      endStick();
    });

    // Tap the game screen itself to confirm/advance (handy for dialog).
    const cv = document.getElementById('game');
    if (cv) {
      cv.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        Sound.unlock();
        Input.press('A');
      }, { passive: false });
      const rel = () => Input.release('A');
      cv.addEventListener('pointerup', rel);
      cv.addEventListener('pointercancel', rel);
    }

    // Re-fit once the canvas exists (main.js's load handler runs after this
    // one and calls fitCanvas itself, but re-fit on the next frame to be safe).
    requestAnimationFrame(() => {
      if (typeof fitCanvas === 'function' && typeof cv !== 'undefined' && cv) fitCanvas();
    });
  });
})();
