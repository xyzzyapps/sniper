# SNIPER

A miniature pixel-art two-player cover shooter written in Dart. Two soldiers,
blue and red, duel across a procedurally generated, mirrored diorama of sage
grass, dithered stone ruins and warm paper. One hit ends a round. The rifle
takes 1.5 seconds to reload, and that gap is the game: move, peek, hide, repeat.

The default camera is a true isometric diorama with projected diamond tiles and
extruded stone cover. Pressing `V` switches to the oblique 3/4 overhead view.
The game renders natively at 320x240 with a 24x20 tile arena (192x160 world
pixels), then scales fluidly in a crisp 4:3 box that fits desktop and mobile.

![SNIPER title screen](docs/title.png)

## Play online

<https://xyzzyapps.github.io/sniper/>

The browser build is published from the `gh-pages` branch: `index.html`,
the compiled `main.dart.js`, and a `.nojekyll` marker.

## Features

- Fixed 320x240 framebuffer, muted 16-colour miniature palette, 8x8 Bayer
  dithering, 3x5 bitmap font, fluid pixelated scaling and a warm paper page
  shell.
- Local two-player (shared keyboard) and a cover-aware CPU opponent.
- Touch layout for phones and tablets: a circular analog joystick (including
  diagonals), FIRE, START, PAUSE, VIEW, MUTE and NEW. Touch defaults to VS CPU,
  and portrait and landscape both fit.
- One-hit-kill rounds, first to three, 90-second round clock.
- A 24x20 tile arena (192x160 world pixels) with procedurally generated,
  mirrored cover: guaranteed cover near both spawns, no opening line of sight,
  connected walking routes.
- Two camera modes: an isometric diorama (default, 0.78 x / 0.54 y projection)
  and the oblique 3/4 overhead view, toggled with `V`.
- Hand-drawn 9x10 soldier bodies with helmet brims, glints, vests, backpacks,
  procedural legs and boots, and a multi-segment rifle with a visible hand.
- Depth-sorted stone ruins, low perimeter walls, boulders and red-trunk trees,
  plus craters, bones, debris and track marks on the ground. In isometric mode,
  team markers keep both soldiers locatable when cover occludes them.
- Seeded determinism: the same seed and input log replay the same match.
- Generated chiptune sound effects. No runtime audio or image assets are shipped.
- Debug overlay (F1) with tile grid, collision-safe positions, reload timers and
  line of sight.

![SNIPER miniature diorama](docs/gameplay.png)

The same arena in the optional oblique 3/4 camera:

![SNIPER oblique gameplay](docs/oblique.png)

![Round result](docs/round_over.png)

On touch devices the joystick and action buttons appear automatically:

<img src="docs/mobile.png" alt="SNIPER on a phone" width="280">

Eight seeded arenas, showing the paper-and-sage miniature art direction:

![Eight seeded arenas](docs/arenas.png)

## Requirements

- Dart SDK 3.14 or newer.
- A modern browser with Canvas 2D and Web Audio (Chrome, Edge, Firefox, Safari).

## Quick start

```powershell
dart pub get
dart compile js -O2 -o web/main.dart.js web/main.dart
dart run tool/serve.dart
```

Open the URL printed by the server. It starts at <http://localhost:8080/> and
automatically tries the next port when 8080 is busy. Passing an explicit port
(e.g. `dart run tool/serve.dart 8090`) disables the fallback.

If [Task](https://taskfile.dev/) is installed, `task dev` builds once and starts
the server.

## Controls

| Action | Player 1 (blue) | Player 2 (red) |
| --- | --- | --- |
| Move / aim | Arrow keys | W A S D |
| Fire | Z or X | Space |
| Start / rematch | Enter (Z and Space also work in menus) | |
| Two players | 1 | |
| Versus CPU | 2 | |
| New map / restart | R | |
| Pause | Esc or P | |
| Camera view | V | |
| Debug overlay | F1 | |
| Mute | M | |

Movement is eight-directional and the rifle faces the last movement direction.
A shot snaps to the opponent when they are within a narrow cone and line of
sight is clear, so keyboard duels stay about cover and timing rather than pixel
alignment.

### Touch devices

On a coarse-pointer or touch-capable device, the browser adds a circular analog
joystick below the game (or at the page edges in landscape). Touch starts in
**VS CPU** mode; the stick drives P1 and the CPU takes the red soldier.

| Action | Touch control |
| --- | --- |
| Move / aim | Circular analog joystick (8-way diagonals) |
| Fire | FIRE |
| Start / rematch / resume | START |
| Pause | PAUSE |
| Camera view | VIEW |
| Mute | MUTE |
| New map / restart | NEW |

The joystick and FIRE use separate pointers, so they can be held together.
Pushing the stick diagonally gives a diagonal move and aim direction, which is
why up+right and left+down no longer require two separate buttons. On a
touchscreen laptop you can force the desktop layout with `?touch=0`, or force
the joystick with `?touch=1`.

## Rules

- Blue spawns on the left, red on the right. The arena is mirrored for fairness.
- One bullet hit ends the round. The first soldier to win three rounds wins the
  match.
- Each rifle holds one round. Reload takes 1.5 seconds; holding fire fires again
  automatically when the rifle is ready.
- Rocks, ruined walls and trees block movement, bullets and line of sight.
- If 90 seconds pass without a hit, the round is a draw and a new arena is
  generated.
- A new procedurally generated arena is built for every round.

## Project layout

```
lib/
  src/
    app/game.dart             app screens and input routing
    core/                     pure Dart simulation (no browser imports)
      ai.dart                 cover-aware CPU
      bullet.dart             projectile state
      collision.dart          circle/tile collision and sliding
      config.dart             tuning constants
      events.dart             simulation-to-presentation events
      level.dart              Tile enum and Level model
      los.dart                sampled line-of-sight checks
      match.dart              rounds, bullets, scoring, state machine
      palette.dart            16-colour miniature palette
      particle.dart           cosmetic particles
      pathfinding.dart        deterministic BFS
      player_input.dart       per-tick intent
      procgen.dart            mirrored arena generator
      rng.dart                xorshift32
      soldier.dart            combatant state
      vec.dart                2D vector
    input/input_state.dart    held controls plus one-shot actions
    render/
      framebuffer.dart        indexed 320x240 buffer and primitives
      font.dart               hand-authored 3x5 font
      isometric_world.dart    projected diamond world, blocks, billboards
      scene_renderer.dart     camera selection, HUD, overlays, debug view
      sprite.dart             sprite parser and blitter data
      sprites.dart            soldier, tree and rock art
    web/
      app.dart                fixed-step loop, URL hooks
      audio.dart              Web Audio oscillator SFX
      canvas_view.dart        indexed buffer to RGBA canvas
      web_input.dart          keyboard and touch bindings
web/
  index.html                  warm paper page shell and card styling
  main.dart                   entry point
test/                         unit, simulation and soak tests
tool/
  serve.dart                  local static server
  render_preview.dart         offline PNG frames for visual checks
  seed_sheet.dart             eight-seed arena contact sheet
docs/                         screenshots
```

## Development

```powershell
dart format lib test tool web
dart analyze
dart test
```

Build the web bundle and serve it:

```powershell
dart compile js -O2 -o web/main.dart.js web/main.dart
dart run tool/serve.dart
```

Regenerate representative PNG frames and an eight-seed contact sheet
(written to `build/preview/`):

```powershell
dart run tool/render_preview.dart
dart run tool/seed_sheet.dart
```

### URL hooks

Useful for demos, screenshots and bug reproduction:

| Query | Effect |
| --- | --- |
| `?seed=60117` | Use a fixed seed for the preview and round one. |
| `?autostart=1` | Skip the title screen. |
| `?cpu=1` | Use the CPU opponent. |
| `?warp=3` | Simulate three seconds before the first rendered frame. |
| `?debug=1` | Start with the debug overlay. |
| `?mute=1` | Start muted. |
| `?view=iso` | Start in the isometric camera (default). |
| `?view=3q` | Start in the oblique 3/4 camera. |
| `?iso=0` | Shorthand for the oblique camera. |
| `?touch=1` | Force the touch joystick and CPU mode. |
| `?touch=0` | Force the keyboard/desktop layout. |

Example:

```
http://localhost:8080/?autostart=1&cpu=1&seed=4242&warp=3&view=iso&debug=1
```

## Testing

`dart test` runs 70 tests covering:

- deterministic RNG and seeded arena generation, including 400 generated seeds
  with symmetry, connectivity, cover and opening-sightline invariants;
- line of sight, collision, sliding, pathfinding and arena boundaries;
- reload timing, aim assist, bullet impacts, round flow, draws and match end;
- AI reactions, cover seeking, collision safety and AI-versus-AI soak runs;
- framebuffer primitives, polygon fills, font metrics, sprite blitting and
  full-frame render smoke tests for every screen and both cameras;
- camera toggle, deterministic replay of scripted and AI-driven matches.

The browser build is also smoke-tested by compiling with `dart compile js` and
capturing headless Chrome screenshots of the title, gameplay, round flow and
both cameras. Touch layout is checked with Chrome DevTools mobile emulation at
390x844 portrait and 844x390 landscape, including dispatched pointer events on
the START button and analog joystick.

## Technical notes

- The simulation runs at a fixed 60 Hz with an accumulator; rendering is capped
  at five simulation steps per animation frame.
- All gameplay lives in `lib/src/core/` and has no browser dependency. The web
  layer only supplies input, audio, and a 320x240 RGBA canvas upload.
- The page shell sizes the canvas with CSS `min(960px, 100vw - padding,
  (100dvh - reserved controls) * 4 / 3)`. Touch mode reserves space for the
  joystick in portrait and pins it to the page edges in short landscape
  viewports.
- Touch buttons are ordinary DOM elements tracked by pointer ID. The joystick
  sends an analog direction vector; FIRE and the utility buttons send held or
  edge actions. They merge into the same `InputState` as the keyboard, so the
  simulation has no touch-specific code paths.
- Bullets join the world depth sort, so cover in front of a round hides it
  instead of letting the trail draw over a wall, boulder or tree.
- The isometric camera projects the 24x20 collision grid into a diamond:
  `screenX = 148 + (x - y) * 0.78`, `screenY = 41 + (x + y) * 0.54 - z`. Walls,
  rocks, trees and soldiers are depth-sorted by world `x + y`. Boulders and
  trees are billboards; ruins are extruded blocks. The oblique camera centres
  the 192x160 field on the paper page with 1:1 world pixels. The simulation is
  identical in both views.
- Every large surface uses the 8x8 Bayer matrix: grass is a sage/pale-sage
  stipple, stone is a warm grey ramp, paper is cream, and the ground edge
  dissolves into the page through a noisy fade. The palette is a custom muted
  16-colour miniature palette, not the PICO-8 palette.
- In isometric mode, team markers and reload indicators are drawn in a late
  screen-space pass so occluded soldiers remain locatable.
- Art is encoded as palette-indexed ASCII sprites and procedural tile drawing.
  Audio is synthesized with short oscillator envelopes.
- Seeds are shown in the HUD (five digits) and the title screen. The debug
  overlay shows the full arena seed for every round.

## License

SNIPER is source-available under the
[PolyForm Noncommercial License 1.0.0](LICENSE).

Noncommercial use, study, modification and sharing are permitted. Commercial
use requires a separate license from the copyright holder, Xyzzy Apps
(`xyzzyapps@gmail.com`). This is not an OSI open-source license. The required
copyright notice is in [`NOTICE`](NOTICE).

## Credits

Inspired by Sensible Software's *Cannon Fodder* and the PICO-8 fantasy console
by Lexaloffle. The miniature art direction is adapted from the MIT-licensed
`diorama-pixel` skill by educlopez
(<https://github.com/educlopez/diorama>): muted material ramps, 8x8 Bayer
dithering, procedural stone/grass textures, a dissolving ground edge, soft
shadows and a warm paper page. All code, sprite art, font glyphs and sound
design in this project are original and generated in-tree.
