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
    window.addEventListener('pointerup', globalUp);
    window.addEventListener('pointercancel', globalUp);
    // If the page loses focus mid-hold, drop everything so nothing sticks.
    window.addEventListener('blur', () => {
      active.forEach((key) => Input.release(key));
      active.clear();
      overlay.querySelectorAll('.btn.pressed').forEach((el) => el.classList.remove('pressed'));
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
