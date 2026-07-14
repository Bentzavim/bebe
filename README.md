# SILVERMOOR — Tale of the Moon Beasts

An original, Game Boy–style monster-catching RPG that runs entirely in your
browser. All creatures, sprites, maps, music, and text are original and
generated in code — there are no external assets and no build step.

## How to play

Just open `index.html` in any modern browser. That's it.

(Optionally serve it — `npx serve` or `python3 -m http.server` — and visit
the printed URL; both work identically.)

## Controls

| Key | Action |
| --- | --- |
| Arrow keys / WASD | Move |
| Z / Enter / Space | Confirm, talk, interact |
| X / Esc | Cancel, open menu |
| M | Toggle sound |

### On phones / tablets

On any touch device the game shows an on-screen **D-pad** (bottom-left) and
**A / B** buttons (bottom-right), plus **MENU** and a **sound** toggle in the
top-right. You can also just **tap the screen** to confirm and advance
dialog. The controls are hidden automatically on desktop.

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

- 12 original moon beasts with types, stats, movesets, and evolutions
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
