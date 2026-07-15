# SILVERMOOR — Tale of the Moon Beasts

An original, Game Boy–style monster-catching RPG that runs entirely in your
browser. All creatures, sprites, maps, music, and text are original and
generated in code — there are no external assets and no build step.

## How to play

Just open `index.html` in any modern browser. That's it.

(Optionally serve it — `npx serve` or `python3 -m http.server` — and visit
the printed URL; both work identically.)

## Install it like an app (PWA)

Silvermoor is a Progressive Web App, so you can install it to your phone or
desktop and play fullscreen and offline.

1. **Serve it over http(s)** — PWAs don't install from `file://`. Any static
   host works: `npx serve` or `python3 -m http.server`, then open the printed
   URL. (GitHub Pages, Netlify, etc. all work too.)
2. **Install:**
   - **iPhone/iPad (Safari):** Share → *Add to Home Screen*.
   - **Android (Chrome):** menu → *Install app* / *Add to Home screen*.
   - **Desktop (Chrome/Edge):** the install icon in the address bar.
3. Launch it from your home screen — it opens fullscreen with no browser
   chrome, and works with no internet connection after the first load
   (a service worker caches everything).

## Saving

- Open the menu (**X/Esc**, or the **MENU** button on touch) and choose
  **SAVE**. Your progress is stored in the browser and restored with
  **CONTINUE** on the title screen.
- The game also **auto-saves when you leave** — closing the tab, swiping the
  installed app away, or locking your phone — so you won't lose progress.
- Note: some browsers block storage on `file://`, so if SAVE ever reports a
  failure, serve the game over http (see above) and it'll work.

### Moving your save between devices (backup code)

Because each browser/device has its own storage, use a **save code** to carry
progress across them:

1. On the device with your progress: menu → **TRANSFER → EXPORT SAVE**, then
   **COPY** the code (or select it) and send it to yourself.
2. On the other device: from the title screen choose **LOAD CODE** (or
   menu → **TRANSFER → LOAD CODE** mid-game), paste the code, and press
   **LOAD**. Loading replaces that device's save with the code's progress.

The code is a plain text string — keep it as a backup and you can always
restore from it.

## Hosting (GitHub Pages)

This repo includes a workflow (`.github/workflows/deploy.yml`) that publishes
the game to **GitHub Pages** on every push to the deploy branches. After the
first run, if it isn't already live, go to **Settings → Pages** and set the
source to **GitHub Actions**. Your live URL will be:

```
https://<your-user>.github.io/<repo>/
```

All paths are relative, so it works correctly whether served from a domain
root or a project subpath.

## Controls

| Key | Action |
| --- | --- |
| Arrow keys / WASD | Move |
| Z / Enter / Space | Confirm, talk, interact |
| X / Esc | Cancel, open menu |
| M | Toggle sound |

### On phones / tablets

On any touch device the game shows an on-screen **joystick** (bottom-left) and
**A / B** buttons (bottom-right), plus **MENU** and a **sound** toggle in the
top-right. Push the joystick to walk and to move menu cursors; you can also
just **tap the screen** to confirm and advance dialog. The controls are hidden
automatically on desktop.

## The game

You start in **Moonvale Town**. Talk to **Prof. Aspen** in front of his lab
to choose your first beast:

- **CINDERCUB** (Flame)
- **PUDDLEPAW** (Aqua)
- **SPROUTLE** (Flora)

Then head north through **Route 1** (watch the tall grass!), explore
**Glimmer Cave**, and reach **Argent City** to challenge **Warden Argenta**.
Along the way your rival **Sterling** will find you...

### Features

- 50+ original moon beasts across 9 types, with stats, movesets, and multi-stage evolution families
- Turn-based battles: type effectiveness, STAB, crits, stat stages
- Catch wild beasts with **Moon Orbs** (weaken them first!)
- EXP, level-ups, move learning, and evolution at level 16
- Trainer battles, prize money, and an item shop in Argent City
- Bag, party management, and a Beast Vault for overflow catches
- Save/continue via the pause menu (stored in your browser)
- Chiptune music and sound effects (WebAudio, no files)

### Tips

- Your **Mom** (Moonvale) and the **Nurse** (Argent City plaza) heal your
  party for free.
- Lower a wild beast's HP into the red before throwing an orb.
- Item balls on the ground in Glimmer Cave are free loot — walk up and
  press Z.
- Type chart: Flame > Flora, Aqua > Flame/Stone, Flora > Aqua/Stone,
  Volt > Aqua (but can't touch Stone), Stone > Flame/Volt,
  Spirit ⇄ Spirit (and Normal ⇄ Spirit don't touch each other).
