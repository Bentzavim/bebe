// SILVERMOOR — save export/import via a portable text code (move progress
// between devices). Uses a DOM modal so it works even in a fullscreen PWA.
'use strict';

const Transfer = (() => {
  const PREFIX = 'SILVERMOOR-';
  let root, panel, titleEl, descEl, ta, primaryBtn, secondaryBtn, msgEl;
  let active = false;
  let importCb = null;

  // Unicode-safe base64 (handles any characters in the save JSON).
  function b64encode(str) { return btoa(unescape(encodeURIComponent(str))); }
  function b64decode(b64) { return decodeURIComponent(escape(atob(b64))); }

  function injectStyles() {
    const s = document.createElement('style');
    s.textContent = `
      #xfer[hidden] { display: none; }
      #xfer {
        position: fixed; inset: 0; z-index: 50;
        display: flex; align-items: center; justify-content: center;
        background: rgba(8,10,20,.74); padding: 16px;
        font-family: monospace;
        padding-top: calc(16px + env(safe-area-inset-top));
        padding-bottom: calc(16px + env(safe-area-inset-bottom));
      }
      #xfer .xpanel {
        background: #1a2038; border: 2px solid #8a98c8; border-radius: 12px;
        width: 100%; max-width: 440px; padding: 18px;
        box-shadow: 0 12px 44px rgba(0,0,0,.6);
        color: #cdd6f0; box-sizing: border-box;
      }
      #xfer .xtitle { font-size: 15px; font-weight: bold; letter-spacing: 1px; color: #e8ecf6; }
      #xfer .xdesc { font-size: 12px; line-height: 1.5; color: #8f9bc0; margin: 8px 0 12px; }
      #xfer textarea {
        width: 100%; box-sizing: border-box; height: 104px; resize: none;
        background: #0e1226; color: #b8c6ee; border: 1px solid #4a5680; border-radius: 8px;
        padding: 10px; font-family: monospace; font-size: 11px; line-height: 1.4;
        word-break: break-all; outline: none;
      }
      #xfer textarea:focus { border-color: #8a98c8; }
      #xfer .xrow { display: flex; gap: 10px; margin-top: 14px; }
      #xfer button {
        flex: 1; padding: 12px 8px; border-radius: 8px; border: 1px solid #8a98c8;
        background: #2a335c; color: #e8ecf6; font-family: monospace; font-weight: bold;
        font-size: 13px; letter-spacing: 1px; cursor: pointer;
      }
      #xfer button:active { background: #3a4676; transform: scale(.98); }
      #xfer .xmsg { margin-top: 10px; font-size: 12px; min-height: 16px; color: #8fe0a0; }
      #xfer .xmsg.err { color: #f19090; }
    `;
    document.head.appendChild(s);
  }

  function build() {
    injectStyles();
    root = document.createElement('div');
    root.id = 'xfer';
    root.hidden = true;
    root.innerHTML =
      '<div class="xpanel">' +
        '<div class="xtitle"></div>' +
        '<div class="xdesc"></div>' +
        '<textarea class="xcode" spellcheck="false" autocomplete="off" ' +
          'autocapitalize="off" autocorrect="off"></textarea>' +
        '<div class="xrow"><button class="xprimary"></button>' +
        '<button class="xsecondary"></button></div>' +
        '<div class="xmsg"></div>' +
      '</div>';
    document.body.appendChild(root);
    panel = root.querySelector('.xpanel');
    titleEl = root.querySelector('.xtitle');
    descEl = root.querySelector('.xdesc');
    ta = root.querySelector('.xcode');
    primaryBtn = root.querySelector('.xprimary');
    secondaryBtn = root.querySelector('.xsecondary');
    msgEl = root.querySelector('.xmsg');

    secondaryBtn.addEventListener('click', () => close(false));
    // click outside the panel closes
    root.addEventListener('pointerdown', (e) => { if (e.target === root) close(false); });
    // Escape closes
    root.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(false); } });
  }

  function msg(text, isErr) {
    msgEl.textContent = text;
    msgEl.className = 'xmsg' + (isErr ? ' err' : '');
  }

  function open() {
    if (!root) build();
    active = true;
    root.hidden = false;
  }

  function close(imported) {
    active = false;
    if (root) root.hidden = true;
    const cb = importCb; importCb = null;
    if (cb) cb(!!imported);
  }

  function showExport() {
    open();
    importCb = null;
    let code = '';
    try {
      code = PREFIX + b64encode(JSON.stringify(snapshotSave()));
    } catch (e) { code = ''; }
    titleEl.textContent = 'EXPORT SAVE CODE';
    descEl.textContent = 'Copy this code and keep it somewhere safe. On another ' +
      'device, choose LOAD CODE and paste it to restore your progress.';
    ta.value = code;
    ta.readOnly = true;
    primaryBtn.textContent = 'COPY';
    secondaryBtn.textContent = 'CLOSE';
    msg('');
    primaryBtn.onclick = async () => {
      try {
        await navigator.clipboard.writeText(code);
        msg('Copied to clipboard!');
      } catch (_) {
        ta.focus(); ta.select();
        try {
          const ok = document.execCommand('copy');
          msg(ok ? 'Copied to clipboard!' : 'Select the text and copy it manually.', !ok);
        } catch (e) { msg('Select the text and copy it manually.', true); }
      }
    };
    // show the code selected & ready
    setTimeout(() => { ta.focus(); ta.select(); }, 0);
  }

  function showImport(cb) {
    open();
    importCb = cb || null;
    titleEl.textContent = 'LOAD SAVE CODE';
    descEl.textContent = 'Paste a code from EXPORT SAVE to restore progress. ' +
      'This replaces your current save on this device.';
    ta.value = '';
    ta.readOnly = false;
    primaryBtn.textContent = 'LOAD';
    secondaryBtn.textContent = 'CANCEL';
    msg('');
    primaryBtn.onclick = doImport;
    setTimeout(() => ta.focus(), 0);
  }

  function doImport() {
    let raw = (ta.value || '').trim();
    if (!raw) { msg('Paste a code first.', true); return; }
    raw = raw.replace(/\s+/g, '').replace(new RegExp('^' + PREFIX, 'i'), '');
    let data;
    try {
      data = JSON.parse(b64decode(raw));
    } catch (e) { msg('That code could not be read. Check you copied all of it.', true); return; }
    if (!isValidSaveData(data)) { msg('That code is not a valid Silvermoor save.', true); return; }
    applySaveData(data);
    saveGame();
    close(true);
  }

  return {
    get active() { return active; },
    showExport, showImport,
  };
})();
