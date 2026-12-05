# SNIPER - Software Requirements and Architecture Specification

Version: 0.7.0  
Status: implemented and verified  
Date: 2026-12-04  
Audience: maintainers and future implementation agents

This document is the source of truth for SNIPER: what it is, how it behaves,
how it is built, and which invariants must not regress.

![SNIPER title screen](docs/title.png)

## 1. Product overview

SNIPER is a 320x240 miniature pixel-art, two-player cover shooter. Blue and red soldiers duel
in a single-screen, procedurally generated arena. Each rifle holds one round
and takes 1.5 seconds to reload. A single hit ends the round. The reload window
is deliberately longer than a movement burst, so the core loop is:

1. Gain line of sight.
2. Fire.
3. Use the reload window to move behind cover.
4. Reposition while the opponent reloads.

The game is implemented in Dart. The simulation and renderers are pure Dart; a
thin browser host supplies keyboard input, Web Audio and a 320x240 canvas.

Two cameras render the same simulation: an isometric diamond diorama (default)
and an oblique 3/4 overhead view. `V` switches between them.

The art direction follows the MIT-licensed `diorama-pixel` skill by educlopez:
a warm paper page, a small isometric place, muted natural material ramps, 8x8
Bayer dithering on every large surface, procedural stone/grass texture, a ground
edge that dissolves into the page, soft cast shadows and tiny posed people.

## 2. Goals and non-goals

### Goals

- Reproduce the miniature diorama look: sage dithered grass, warm stone cover,
  tiny soldiers, cluster-canopy trees, a warm paper page and chunky pixel text.
- Work at the miniature art direction's native 320x240 resolution: a 24x20 tile
  arena (192x160 world pixels), a fixed 16-colour miniature palette, 8x8 Bayer
  dithering, fluid pixelated upscaling and a 3x5 bitmap font.
- Deliver a complete duel loop: title, mode select, rounds, score, match end,
  rematch, pause.
- Generate fair arenas every round, with cover and no opening sightline.
- Keep the simulation deterministic and testable without a browser.
- Ship no runtime image or audio assets.

### Non-goals (current version)

- Online or network multiplayer.
- Campaigns, progression, persistence or high-score tables.
- Gamepad or mouse aiming.
- Local two-player touch on one screen; touch is P1 versus CPU.
- Destructible cover, grenades, melee or health systems.
- Native PICO-8 `.p8` cartridge export.

## 3. Glossary

| Term | Meaning |
| --- | --- |
| Arena | The 24x20 tile playfield, rendered below the 32px HUD. |
| Tile | 8x8 pixel cell. Types: floor, rock, wall, tree. |
| Cover | Any solid tile: rock, wall or tree. |
| LOS | Line of sight; a sampled segment free of solid tiles. |
| Round | One life. A single hit or the round clock ends it. |
| Match | Best-of series, first to three round wins. |
| Reload | 1.5 second weapon lockout after firing. |
| Aim assist | Narrow LOS-validated snap toward the opponent on fire. |
| Framebuffer | 320x240 array of palette indices rendered each frame. |

## 4. Functional requirements

### FR-1 Title screen

On launch the game MUST show a title screen over a live preview of the first
round's arena. The preview MUST use the same seed as the first round. The title
MUST show the selected mode, controls, and the five-digit seed.

### FR-2 Mode selection

The title MUST allow selecting local two-player mode with `1` and CPU mode with
`2`. Two-player mode is the default. The mode line MUST visibly mark the
selected option.

### FR-3 Start

`Enter` MUST start a match from the title. `Z` and `Space` also start from the
title for convenience. Starting a match MUST create a new `Match` with the
current seed, place both soldiers at mirrored spawn points and enter the round
intro.

### FR-4 Movement

- Movement MUST be eight-directional and constant speed.
- Diagonal movement MUST be normalised; diagonal speed MUST equal cardinal
  speed.
- Soldiers MUST collide with solid tiles, slide along walls and remain inside
  the arena.
- Movement MUST be disabled during round intro and round-over phases.

### FR-5 Aim

- Player aim MUST follow the last non-zero movement direction, snapped to the
  nearest of eight compass directions.
- A stationary player MUST retain their previous aim.
- The CPU MAY supply a continuous aim direction through `PlayerInput.aim`.

### FR-6 Fire and reload

- Firing MUST require a ready rifle (`reload == 0`).
- Firing MUST spawn a bullet at `position + aim * 2.2` with speed 150 px/s and
  lifetime 1.4 s.
- Firing MUST start a 1.5 s reload, reset the muzzle flash timer and emit a
  `ShotFired` event.
- Holding fire MUST auto-fire immediately when the reload completes.
- Reload completion MUST emit `ReloadCompleted`, once per reload.
- Reload state MUST persist through movement.

### FR-7 Aim assist

On fire, if the opponent is alive, the angular error between the soldier's aim
and the direction to the opponent is at most 0.34 radians (~19.5 degrees), and
LOS from soldier centre to opponent centre is clear, the shot MUST snap to the
opponent and the visible aim MUST update to the snapped direction.

Rationale: keyboard aim is limited to eight directions while the CPU originally
had continuous aim. The snap keeps duels about cover and timing rather than
pixel alignment, and it is available to both sides.

### FR-8 Bullets

- Bullets MUST be simulated with substeps of at most 1.1 px to prevent tunnelling.
- A bullet MUST die when its 1.1 px-radius circle overlaps a solid tile, emit
  `BulletHitWall`, spawn impact particles and apply light camera shake. The
  circle test prevents rounds from clipping the corner of a pillar, boulder or
  tree tile.
- A bullet MUST kill a living opponent when within 3.0 px of the opponent's
  centre plus the bullet radius.
- Bullets MUST NOT collide with their owner.
- A kill MUST stop bullet resolution for that tick and clear dead bullets.

### FR-9 Damage and scoring

- A hit MUST kill in one shot.
- The killer MUST receive one round point.
- Scores MUST persist across rounds.
- The victim's corpse and blood particles MUST remain visible until the arena
  is replaced.

### FR-10 Round flow

The match state machine MUST be:

```
intro --1.5 s--> playing --kill--> roundOver --2.2 s--> intro (next round)
                   |                                     |
                   +--90 s timeout--> roundOver (draw)   +--> matchOver (if someone reached 3)
```

- During intro, movement and firing MUST be disabled.
- During playing, soldiers, bullets, particles and the round clock MUST update.
- During roundOver, soldiers and particles MUST continue animating but no new
  bullets or movement input MUST be accepted.
- The round-result overlay MUST be delayed by 0.55 s after entering roundOver so
  the hit and corpse are visible.
- After roundOver, a new arena MUST be generated for the next round unless the
  match is decided.

### FR-11 Round clock and draws

The round MUST last 90 seconds of simulated playing time. If it expires with no
hit, the round MUST be recorded as a draw with no score, and a new arena MUST be
generated after the result screen.

### FR-12 Match end and rematch

- Reaching three round wins MUST set the match winner.
- After the final round-over, the app MUST enter the results screen.
- The results screen MUST show the winner, final score and a blinking rematch
  prompt.
- `Enter`, `Z`, `Space` or `R` on results MUST start a fresh match with a new
  seed and a new preview arena.

### FR-13 Pause and restart

- `Esc` or `P` during a match MUST pause the simulation.
- While paused, the last frame MUST remain visible under a dark dither and a
  pause panel.
- `Esc`, `Enter`, `Z` or `Space` MUST resume.
- `R` while paused MUST restart with a new seed.

### FR-14 HUD

The top 16 pixels MUST contain a paper strip with:

- Player 1 label and three 3x3 score pips, left.
- Player 2 label and three score pips, right.
- Round number and round clock, centre.
- Mode and five-digit seed, second line.
- An umber divider on row 15.

The clock MUST turn red at 10 seconds or fewer. Pips MUST fill in the player's
colour as rounds are won.

### FR-15 Debug overlay

`F1` MUST toggle a debug view containing:

- 8px tile grid.
- LOS segment between soldiers, green when clear and red when blocked.
- Full arena seed, phase, player positions and reload timers.
- Current render clock.

### FR-16 Audio

- `M` MUST toggle mute.
- The title MUST display the current sound state.
- Sound effects MUST be synthesized at runtime with Web Audio oscillators.
- Supported cues: shot, wall impact, reload complete, soldier killed, round
  start, round end (win/draw) and match end.
- Audio MUST be unlocked on the first user gesture and MUST never throw into the
  game loop.

### FR-17 Determinism and seeds

- Arena generation and AI MUST be deterministic for a given seed.
- The first round seed MUST equal the match base seed.
- Round N (zero-based) MUST use `baseSeed + N * 7919`.
- The title MUST display the five-digit base seed.
- The HUD MUST display the five-digit current round seed.
- The debug overlay MUST display the full current arena seed.
- A fixed seed plus a per-tick input log MUST replay the same simulation.

### FR-18 CPU opponent

In CPU mode the CPU MUST control player 2 and follow the behaviour in section 9.
It MUST use the same movement, reload, bullet and cover rules as the player.

### FR-19 Camera modes

- The default camera MUST be isometric.
- `V` MUST toggle between the isometric and oblique cameras at any time.
- The simulation, collision, aiming and AI MUST be identical in both cameras.
- The title MUST show the active camera as `ISO` or `3Q`.
- The debug overlay MUST show the active camera.
- URL parameters MAY select the starting camera (`view=iso`, `view=3q`,
  `iso=0`, `iso=1`).
- The isometric renderer MUST project the same world coordinates into a diamond
  and MUST depth-sort by world `x + y`.
- Both cameras MUST keep both soldiers locatable: the isometric camera uses
  small team-coloured markers above living soldiers, and both cameras draw
  reload indicators in a late UI pass.

## 5. Display and palette

### 5.1 Display contract

| Property | Value |
| --- | --- |
| Internal resolution | 320x240 |
| HUD height | 32 px |
| Arena resolution | 192x160 world px |
| Arena grid | 24x20 tiles |
| Tile size | 8 px |
| Frame rate | fixed 60 simulation ticks/s |
| Scaling | fluid 4:3 CSS, max 960 px wide, pixelated nearest-neighbour |
| Page shell | warm paper page, soft card shadow, touch joystick below or at the edges |

The canvas element is created at 320x240 and stretched with CSS to a fluid
4:3 box. Its width is the smallest of 960 px, the viewport width minus page
padding, and a height-aware 4:3 fit that leaves room for the caption or touch
joystick. In landscape touch mode the joystick and action buttons move to the
page edges so the field stays large. The canvas uses
`image-rendering: pixelated`.
`CanvasView` writes RGBA bytes into an `ImageData` and calls `putImageData` once
per animation frame.

### 5.2 Miniature palette

| Index | Name | Hex | Typical use |
| --- | --- | --- | --- |
| 0 | ink | `#2a2420` | outlines, darkest seams, text |
| 1 | umber | `#4a3a2e` | shadows, mortar, gun wood |
| 2 | warm grey | `#776b5c` | stone base, shaded faces |
| 3 | stone | `#a8987e` | lit stone, highlights |
| 4 | cream | `#f3ead8` | paper page, highlights |
| 5 | paper | `#e4d8c1` | HUD strip, card stock |
| 6 | olive dark | `#444d2e` | deep grass shade, blades |
| 7 | olive | `#68713f` | grass shade, moss |
| 8 | sage | `#8a9566` | grass base |
| 9 | pale sage | `#b4bd91` | grass highlights |
| 10 | straw | `#d8b56a` | dry grass, muzzle, accents |
| 11 | dusty blue dark | `#3b4f5a` | P1 shade, cool shadow |
| 12 | dusty blue | `#75939c` | P1 uniform |
| 13 | faded brick dark | `#744335` | P2 shade, blood |
| 14 | faded brick | `#a8553f` | P2 uniform, danger, flowers |
| 15 | clay | `#c47a5c` | warm accents, hands |

The game MUST NOT use colours outside this palette in the framebuffer. The
palette is a custom muted miniature palette, not the PICO-8 palette.

### 5.3 Art direction

- Page: warm cream paper with a very sparse fibre texture. The isometric
  diorama sits on it with a soft warm-grey cast shadow.
- Ground: sage meadow with a restrained 8x8 Bayer blend of pale sage, olive and
  straw, sparse 2px blades and a noisy 13px dither fade into the page. No hard
  outline, no slab, no perimeter rim in the isometric view.
- Stone: warm grey and stone ramps with an 8x8 dither, cream top edges, umber
  mortar and outlines, two seams per face, moss and occasional loopholes. Ruin
  walls are 18px tall; the oblique top cap adds 6px. Boulders and trees are
  billboards in isometric mode.
- Trees: 15x19 leaf clusters with sage/pale-sage tops, olive/dark-olive
  undersides, clay fruit and an umber trunk. One to two trees per half.
- Soldiers: 9x10 body, 4px animated legs, dark helmet with a cream glint and
  brim, stone face, dusty-blue or faded-brick uniform, warm-grey vest, backpack
  on back and side poses, and an 11.5px multi-segment rifle with umber stock,
  warm-grey metal, stone hand and a straw/cream/clay muzzle flash. A 7x1 reload
  line and a 7x4 team pennant are drawn in a late UI pass.
- All large surfaces use the 8x8 Bayer matrix, not flat colour: grass, stone,
  paper veils, card shadows and ground fades.
- In the oblique camera, walls, rocks, trees and soldiers are depth-sorted by
  base Y. In the isometric camera they are sorted by world `x + y`.

### 5.4 Camera modes

| Mode | Projection | Sorting | Default |
| --- | --- | --- | --- |
| Isometric | `sx = 148 + (x - y) * 0.78`, `sy = 41 + (x + y) * 0.54 - z` | world `x + y` | yes |
| Oblique | `sx = 64 + x`, `sy = 56 + y - z` | base Y | no |

- The isometric ground fills roughly a 275x190 diamond on the 320x240 page. The
  edge wobbles with low-frequency noise and dissolves through 8x8 dither.
- Isometric blocks: ruin walls 18px, boulders billboards at 1x, trees full 15x19
  billboards. The collision border is invisible; the ground fades instead.
- The oblique camera centres the 192x160 field at (64, 56) on the paper page
  with 1:1 world pixels, a thin umber board edge and a low stone rim.
- Both cameras share the same HUD, overlays, sprites, palette and simulation.
- `V` toggles the camera. The title shows `ISO` or `3Q`.

## 6. Architecture

### 6.1 Layering

```
+-------------------------------------------------------------------+
| Browser shell                                                     |
| web/index.html, web/main.dart                                     |
|   - 320x240 canvas, warm paper page, script load                  |
+-------------------------------+-----------------------------------+
                                |
+-------------------------------v-----------------------------------+
| SniperApp (lib/src/web/app.dart)                                  |
|   requestAnimationFrame -> fixed-step accumulator -> render       |
|                                                                   |
|   WebInput ---- InputState ----+                                  |
|   CanvasView <- Framebuffer <--+--- SceneRenderer                 |
|   GameAudio <-- GameEvent -----+                                  |
|                                v                                  |
|                         Game (lib/src/app/game.dart)              |
|                           screens, mode, pause, events            |
|                                |                                  |
|                         Match (lib/src/core/match.dart)           |
|                           rounds, soldiers, bullets, particles    |
|                           |              |                        |
|                    LevelGenerator      AiController (CPU only)    |
|                    pathfinding, LOS, collision, RNG               |
+-------------------------------------------------------------------+
```

### 6.2 Layer rules

- `lib/src/core/` MUST remain free of `dart:ui`, `package:web`, DOM and audio.
  It must run under the Dart VM and in `dart test`.
- `lib/src/render/` MUST remain free of browser APIs. It draws only into
  `Framebuffer` using palette indices.
- `lib/src/app/` orchestrates screens and MUST remain browser-free.
- `lib/src/input/` defines plain input snapshots; it MUST remain browser-free.
- `lib/src/web/` is the only layer allowed to import `package:web`, access the
  DOM, create an `AudioContext` or call canvas APIs.

### 6.3 Module map

| File | Responsibility |
| --- | --- |
| `core/config.dart` | All tuning constants. |
| `core/palette.dart` | 16-colour palette and RGBA conversion. |
| `core/rng.dart` | xorshift32 deterministic RNG. |
| `core/vec.dart` | 2D vector and eight-direction snapping. |
| `core/level.dart` | `Tile`, `Decor`, `Level`; world-to-tile queries. |
| `core/los.dart` | Sampled segment visibility. |
| `core/collision.dart` | Circle/tile overlap, sliding movement, circle overlap. |
| `core/pathfinding.dart` | Four-connected BFS and `TilePos`. |
| `core/procgen.dart` | Mirrored arena generation and validation. |
| `core/player_input.dart` | Per-tick move/fire/aim intent. |
| `core/events.dart` | Sealed simulation event hierarchy. |
| `core/soldier.dart` | Position, aim, reload, muzzle, animation state. |
| `core/bullet.dart` | Projectile position, velocity, life, owner. |
| `core/particle.dart` | Cosmetic particle motion and lifetime. |
| `core/match.dart` | Match and round state machines, combat resolution. |
| `core/ai.dart` | Cover-aware CPU controller. |
| `input/input_state.dart` | Held controls plus one-shot menu actions. |
| `app/game.dart` | Title/playing/paused/results screens, mode, seed. |
| `render/framebuffer.dart` | Indexed buffer, primitives, polygon fill, Bayer/checker dither. |
| `render/sprite.dart` | Sprite parser and transparent pixel model. |
| `render/sprites.dart` | Soldier, tree and rock pixel art, player remaps. |
| `render/font.dart` | 3x5 glyph data and text layout helpers. |
| `render/isometric_world.dart` | Isometric projection, diamond terrain, extruded blocks, billboards. |
| `render/scene_renderer.dart` | Camera selection, HUD, overlays, debug. |
| `web/app.dart` | Browser loop, URL hooks, audio unlock. |
| `web/canvas_view.dart` | Framebuffer to RGBA `ImageData`. |
| `web/web_input.dart` | Physical key codes to `InputState`. |
| `web/audio.dart` | Oscillator SFX. |
| `tool/serve.dart` | Local static server. |
| `tool/render_preview.dart` | Offline PNG renderer for visual inspection. |
| `tool/seed_sheet.dart` | Eight-seed arena contact sheet for visual regression. |

### 6.4 Application state machine

```
title --Enter--> playing <----> paused
                    |              |
                    |              +--Esc/Enter--> playing
                    |              +--R--> playing (new seed)
                    |              +--V--> toggle isometric/oblique
                    |
                    +--matchOver--> results --Enter/Space/Z/R--> playing
```

`Game.screen` is one of `title`, `playing`, `paused`, `results`.

### 6.5 Match state machine

```
intro --(1.5 s)--> playing
playing --(bullet hit)--> roundOver(winner)
playing --(90 s)--> roundOver(draw)
roundOver --(2.2 s, score < 3)--> intro(next round)
roundOver --(2.2 s, score >= 3)--> matchOver
```

### 6.6 Game loop

```
onAnimationFrame(timestamp):
  frameDt = clamp(timestamp - last, 0, 0.25)
  accumulator += frameDt
  input = WebInput.sample()
  merged = pendingEdges.mergeEdges(input)
  steps = 0
  while accumulator >= 1/60 and steps < 5:
    Game.update(1/60, steps == 0 ? merged : merged.withoutEdges())
    accumulator -= 1/60
    steps++
  if steps == 5: accumulator = 0
  if steps == 0: pendingEdges = merged
  drain Game events into audio
  SceneRenderer.render(Game)
  CanvasView.present(Framebuffer)
```

Input edges are applied to the first simulation step of a frame. If a frame
contains no step, they are merged into the next frame's first step.

### 6.7 Event contract

Simulation code MUST NOT play audio or draw screen effects directly. It queues
events. The hierarchy is:

```
GameEvent
  ShotFired(player, position, direction)
  ReloadCompleted(player)
  BulletHitWall(position)
  SoldierKilled(victim, killer, position)
  RoundStarted(round, seed)
  RoundEnded(round, winner?, scores)
  MatchEnded(winner, scores)
```

`Match.takeEvents()` drains its list. `Game.update` forwards match events to its
own list. `Game.takeEvents()` drains for the browser host.

## 7. Data model

### 7.1 Vec2

Immutable `(x, y)` doubles with add/subtract/scale, length, normalisation,
distance, equality and `snapped8()`. `snapped8` returns zero for zero input,
cardinal unit vectors on an axis, or normalised diagonals. The threshold for
snapping to an axis is `abs(a) > 2.414 * abs(b)`.

### 7.2 Level

| Field | Type | Invariant |
| --- | --- | --- |
| `seed` | int | Requested seed. |
| `layoutSeed` | int | Seed actually used after retries. |
| `width`, `height` | int | 16, 14. |
| `tiles` | `List<int>` | Row-major `Tile.index`, length 224. |
| `decor` | `List<Decor>` | Visual only; always on floor. |
| `spawnA`, `spawnB` | `Vec2` | Pixel centres, mirrored, on floor. |

`tileAt` returns `Tile.wall` outside bounds. `isSolidAt` treats the outside as
solid. `tileCenter` returns the pixel centre of a tile.

### 7.3 Tile

`floor`, `rock`, `wall`, `tree`. Every non-floor tile is solid and blocks
movement, bullets and LOS. This version has no non-solid decor tiles.

### 7.4 Soldier

| Field | Meaning |
| --- | --- |
| `player` | 0 blue, 1 red. |
| `pos` | Arena pixel position (circle centre). |
| `aim` | Unit direction; eight-way for players, continuous for CPU. |
| `reload` | Seconds remaining; 0 means ready. |
| `alive` | False after a hit. |
| `muzzle` | Muzzle flash seconds remaining. |
| `walkPhase` | Animation phase. |
| `moving` | Whether the last movement attempt displaced the soldier. |
| `deathTime` | Cosmetic corpse timer. |

Constants: radius 2.5, speed 31 px/s.

### 7.5 Match

Owns the arena, two soldiers, bullets, particles, scores, phase timer, round
clock, round winner and match winner. It persists scores across rounds but
replaces the arena, soldiers, bullets and particles at each round start.

### 7.6 InputState

`p1Move`, `p1Fire`, `p2Move`, `p2Fire`, plus one-shot flags:
`startPressed`, `selectTwoPlayers`, `selectCpu`, `pausePressed`,
`debugPressed`, `mutePressed`, `reseedPressed`.

`mergeEdges` keeps the current held state and ORs pending one-shot flags.
`withoutEdges` keeps held state and clears all one-shot flags.

## 8. Procedural generation

### 8.1 Goals

- Identical cover opportunities for both players.
- No opening line of sight.
- Guaranteed walking connectivity.
- Usable cover near each spawn.
- Variety across seeds and rounds.
- Deterministic output for a seed.

### 8.2 Algorithm

```
generate(seed):
  for attempt in 0..249:
    layoutSeed = mix(seed, attempt)
    level = build(seed, layoutSeed)
    if validate(level): return level
  return fallback(seed)
```

`mix` avalanches the requested seed with the attempt counter using 32-bit
multiplicative mixing. Retries therefore produce unrelated candidates.

### 8.3 Build steps

1. Fill 24x20 with floor.
2. Build a one-tile solid border.
3. Choose a spawn row in 6..14.
4. Build a central ruin on the left half and mirror it. Four styles:
   - long broken wall through the spawn row;
   - angled bunker;
   - gate posts;
   - rectangular compound with side walls, top/bottom walls, a central gate and
     a mirrored boulder. The compound is only used when the spawn row leaves
     two tiles of clearance above and below.
   The spawn row is always blocked on the centre-left, guaranteeing no opening
   sightline.
5. Place 9..13 rock clusters per half at x 1..10, y 1..18. Shapes: 1x1, 2x1,
   1x2, a three-tile corner and a 2x2 block. Mirror each tile to the right half.
6. Place one tree per half, with a 30 percent chance of a second, at x 1..10,
   y 2..16, mirrored.
7. Clear a 3x3 floor area around both spawn tiles. This overrides cover but
   never the border.
8. Scatter 70 decor attempts on floor tiles, avoiding both 3x3 spawn rooms.
   Kinds: grass (weighted), pebble, rubble, flower, crater, bones, debris, track.
9. Return the level with mirrored pixel-centre spawns.

Every write helper mirrors the tile horizontally (`x -> width - 1 - x`) and
refuses to overwrite the border.

### 8.4 Validation requirements

A layout is accepted only if all of the following hold:

- Both spawn tiles are floor.
- Interior cover count is between 40 and 150 tiles. Border tiles are excluded.
- Each spawn has at least two open four-neighbour exits.
- There is at least one solid tile within Chebyshev distance 4 of each spawn,
  excluding the border.
- There is no LOS between the two spawn centres.
- A four-connected walking route exists between spawn tiles.
- The interior floor ratio is at most 0.86.

### 8.5 Fallback

If all 250 attempts fail, a fixed symmetric arena is returned: border walls,
central wall posts around the middle columns, mirrored rock clusters and trees,
clear spawns at the middle row, and deterministic decor. The fallback is not
expected to be used but keeps the game playable.

### 8.6 Seed handling

- `Game` base seeds are five-digit (0..99999) in normal play. A random base seed
  is drawn on launch unless a `seed` URL parameter is supplied.
- Round seed = `(baseSeed + roundIndex * 7919) & 0xFFFFFFFF`.
- The title displays the five-digit base seed. The HUD displays the five-digit
  current round seed. The debug overlay shows the full current round seed.
- A new match advances the base seed by 7919 modulo 100000.

## 9. CPU AI

### 9.1 Controller state

- Reaction timer, reset when LOS is gained.
- LOS memory from the previous tick.
- BFS path, target point and think timer.
- Stuck accumulator.
- Deterministic xorshift RNG for think jitter and aim jitter.

Constants: reaction 0.32 s, aim jitter 0.012 rad, think interval 0.18 s plus up
to 0.12 s random.

### 9.2 Decision loop

| Loaded? | LOS? | Behaviour |
| --- | --- | --- |
| Yes | Yes | Stop, wait for reaction, fire. |
| No | Yes | Move to a hidden tile adjacent to cover. |
| Yes | No | Move to a cover-adjacent tile with LOS; fall back to enemy tile. |
| No | No | Hold position. |

`_findHiddenTile` searches a six-tile radius for floor tiles that:
- are at least 4 px away from the AI and at least 18 px from the enemy;
- have no LOS to the enemy;
- have at least one solid tile in the 8-neighbourhood.

It chooses the lowest score: distance from self, plus 24 if within 30 px of the
enemy.

`_findEngageTile` searches the same radius for floor tiles that:
- are at least 4 px away from the AI;
- are 22..112 px from the enemy;
- have LOS to the enemy.

Score = `0.7 * distanceFromSelf + 0.5 * abs(distanceToEnemy - 58) - 18` when
cover-adjacent.

### 9.3 Navigation

- Paths use four-connected BFS over floor tiles. Neighbour order is
  up, down, left, right, so paths are deterministic.
- The AI follows waypoint centres with `moveCircle`, so it cannot pass through
  walls.
- If a target exists but displacement is under 0.04 px for 0.55 s, the path and
  target are dropped and a new plan is requested.
- Navigation resets automatically when the arena instance changes.

### 9.4 Aim and fire

- With LOS, the AI passes a continuous aim direction at the enemy with small
  angular jitter.
- It fires only with LOS, a ready rifle, an expired reaction timer and distance
  below 150 px.
- Shot direction still goes through the same aim-assist and collision rules as
  the player.

## 10. Rendering

### 10.1 Pipeline

1. Clear framebuffer to cream paper.
2. Select the camera from `Game.camera`.

Isometric branch:

1. Fill the playfield with cream paper and a few faint fibres.
2. Draw the soft offset arena shadow in the paper, then the sage ground diamond
   with an 8x8 material dither.
3. Stipple the ground by inverse-projecting screen pixels into world pixels;
   the edge dissolves through a wobbled dither fade.
4. Draw decor at projected positions.
5. Build a drawable list of wall blocks, rocks, trees, soldiers and bullets
   keyed by world `x + y`, then type order (cover 0, tree 1, soldier 2,
   bullet 3), then x.
6. Sort and draw the blocks/billboards.
7. Draw reload indicators and team markers in a late UI pass.
8. Draw particles at projected positions.

Oblique branch:

1. Draw the sage overscan rectangle, 8x8 grass dither, blades, decor and floor
   edge.
2. Build a drawable list of walls, rocks, trees, soldiers and bullets keyed by
   base Y.
3. Sort and draw the world.
4. Draw reload indicators in a late UI pass.
5. Draw particles.

Both branches:

1. Draw HUD (match screens only).
2. Draw phase/screen overlays.
3. Draw the debug overlay if enabled.
4. `CanvasView` expands indices to RGBA and uploads.

### 10.2 Framebuffer primitives

`pset`, `pget`, `hline`, `vline`, `fillRect`, `rect`, `line` (Bresenham),
`fillCircle`, `circle`, `fillPolygon`, `blit`, `checker`, `bayer` and `bayer8`.

`blit` supports horizontal flip and a 16-entry palette remap. Transparent pixels
use index 255 and are skipped.

`checker(x, y, w, h, color, step)` fills pixels where `(x + y) % step == 0`.

`bayer(x, y, w, h, color, threshold)` uses a 4x4 ordered matrix. `bayer8` and
`bayer8At` use the 8x8 matrix used by every large miniature surface; a threshold
of 32 is 50 percent coverage and 56 is 87.5 percent.

### 10.3 Ground (oblique)

Base sage. For every interior pixel:

```
cell = bayer8At(x, y)
color = sage
if cell < 14: color = pale sage
if cell < 4: color = olive
if hash(x, y, seed) % 211 == 0: color = straw
```

A second sparse pass adds 2px dark-olive blades. The field is overscanned by 3px
so camera shake cannot reveal edges. The oblique field is centred at (64, 56)
inside the 320x240 page. The isometric camera uses the paper-page fade in 10.10.

### 10.4 Walls and rocks (oblique)

- Ruin wall:
  - top face 8x6 at `y - 16`, warm grey with an 8x8 stone dither and a cream
    top edge;
  - front face 8x18 at `y - 10`, warm grey with an 8x8 stone dither, two umber
    horizontal seams, umber outlines and cream chips;
  - a 2px umber checked ground shadow and stone/umber base rubble only at the
    bottom of a vertical run.
- Vertical runs merge: if the tile above is a wall, the top face is skipped; if
  the tile below is a wall, the base shadow and rubble are skipped.
- Border walls are a low stone rim: warm-grey/stone dither and umber seams.
- Rock: one of three 10x9 boulder sprites drawn at `(x - 1, y - 1)`, in the
  stone/cream/moss ramp, with an umber checked ground shadow.

### 10.5 Soldiers

- Shadow: soft 8x8 umber/warm-grey ellipse offset south-east under the feet.
- Body: 9x10 sprite, down/up/side chosen by aim Y; side flipped when aiming
  left.
- Abstract sprite indices are remapped per player:
  - 0 outline -> 0 (ink)
  - 1 primary -> 12 (dusty blue) or 14 (faded brick)
  - 2 shade -> 11 or 13
  - 3 highlight -> 4 (cream)
  - 4 face -> 3 (stone)
  - 5 dark -> 0
  - 6 gun outline -> 0
  - 7 gun metal -> 2 (warm grey)
  - 8 gun wood -> 1 (umber)
  - 9 vest/pouch -> 2
- Legs: two 3px-wide, 4px-tall boots with ink outline and a 1px primary core.
  They alternate by one pixel with `walkPhase`.
- Rifle: 11.5px from the chest. An ink underlay and a coloured line offset one
  pixel along the perpendicular produce a 2px gun. Umber stock 4.0..6.4, warm
  grey receiver 6.2..9.2, stone barrel 9.0..11.5, cream tip, stone hand at 6.0.
- Muzzle flash: 3x3 straw with a cream centre and clay cross arms.
- Reload indicator: 7x1 line at `cy - 17`, growing left to right. Straw while
  reloading; full player colour with a cream tip when ready. Omitted at zero.
- Corpse: 11x5 ink heap, shade fill, player-colour strip, deterministic faded
  brick blood dither.

### 10.6 Draw order and occlusion

Every wall, rock, tree, soldier and bullet is a drawable keyed by base Y.
Sorting is ascending by Y, then by type order (cover 0, tree 1, soldier 2,
bullet 3), then by x. A soldier north of a wall or tree therefore draws first
and can be occluded by the cover in front of them; a soldier south of it draws
later and appears in front. A bullet behind a wall is hidden, so its trail
cannot appear to pass through cover.

Reload indicators are drawn after the whole world as a UI pass, so they remain
visible even when the soldier is behind cover. Particles are drawn after the
world as well; impact sparks need to remain visible on the face of the cover
they strike.

### 10.7 HUD layout

| Element | Position |
| --- | --- |
| Background | paper `#e4d8c1` strip, 0..31 |
| P1 text | x 6, y 5, dusty blue, scale 2 |
| P1 pips | x 31/41/51, y 7, 5x5 |
| P2 text | right edge 314, y 5, faded brick, scale 2 |
| P2 pips | x 264/274/284, y 7 |
| Round + clock | centred at y 5, ink, scale 2 |
| Mode + seed | centred at y 20, warm grey |
| Divider | y 31, umber |

Filled pips are solid player colour with a cream top pixel. Empty pips are warm
grey outlines with a paper centre.

### 10.8 Overlays

| Overlay | Geometry | Notes |
| --- | --- | --- |
| Round intro | full-width y 96..152, 81% cream Bayer | `ROUND n` scale 3, `READY`/`FIGHT!` scale 2 |
| Round over | arena 87.5% cream veil, panel 88,92,144,64 | Appears 0.55 s after roundOver |
| Pause | full-screen 87.5% cream veil, panel 88,92,144,64 | Esc resume, R restart |
| Results | full-screen 87.5% cream veil, panel 64,72,192,96 | Winner, score, rematch |
| Title | 87.5% cream veil, panel 32,36,256,168 | Logo scale 5, mode scale 2, controls, seed |

Panels are paper `#e4d8c1` with an umber border, a cream inner highlight line and
straw corner pips. A soft 8x8 umber card shadow is drawn behind each panel. Title
text uses a 1px umber drop shadow; the logo is faded brick with an umber offset.

### 10.9 Camera shake

Match shake starts at 2.4 on fire, 4.0 on kill and 0.8 on wall impact, decaying
at 12 px/s. Renderer applies integer `sin/cos` offsets to terrain, cover,
entities, bullets and particles. HUD and overlays do not shake.

### 10.10 Isometric camera

Projection constants in `render/isometric_world.dart`:

```
scaleX = 0.78
scaleY = 0.54
originX = 148
originY = 41
wallHeight = 18

screenX = originX + (x - y) * scaleX + shakeX
screenY = originY + (x + y) * scaleY - z + shakeY
```

- The 192x160 arena becomes a ~275x190 diamond on the cream paper page. A very
  sparse fibre texture is the only page detail.
- The arena casts a soft warm-grey shadow, drawn as an offset diamond layer
  through the 8x8 Bayer matrix.
- Ground: inverse-project each screen pixel; outside the arena the page shows.
  Inside, choose sage/pale-sage/olive/straw through the 8x8 matrix with low
  coverage, plus sparse 2px blades. The edge gets a low-frequency wobble and a
  noisy ~13px dither fade into the page. There is no outline or slab.
- Decor: project the decor position and draw small flattened marks in the muted
  palette (dirt, pebbles, bones, flowers, debris, tracks).
- Wall blocks: a soft umber shadow, a south face of stone/warm-grey, an east
  face of warm-grey/dusty-blue, and a stone top with cream dither and a cream
  back edge. Ruins extrude 18px with a small height variation. Faces get two
  umber horizontal seams, occasional 3x2 loopholes, cream chips and moss. Umber
  outlines instead of pure black keep the miniature soft.
- Boulders are 10x9 billboards with a soft shadow; trees are 15x19 billboards.
  The collision border is not drawn in isometric mode; the ground fade is the
  edge of the place.
- Billboards: 15x19 trees and 9x10 soldier bodies with legs, projected gun
  direction and a straw/cream/clay muzzle flash. Shadows are soft 8x8 dithered
  ellipses offset south-east.
- Depth sorting uses world `x + y`, then type order (cover 0, tree 1, soldier 2,
  bullet 3), then x. This produces correct occlusion for the south-facing
  camera, including bullets hidden behind cover.
- Team markers: a 7x4 player-coloured pennant above each living soldier, drawn
  after the world so occlusion does not hide the soldiers entirely.
- HUD/cards: paper strip and paper cards, umber borders, cream highlight lines,
  straw corner pips, soft 8x8 card shadows.
- The debug overlay projects the 8px tile grid to diagonals and draws the
  projected LOS segment on a paper panel.

## 11. Input

### 11.1 Keyboard

Physical `KeyboardEvent.code` values are used for layout independence.

| Function | Codes |
| --- | --- |
| P1 up/down/left/right | ArrowUp, ArrowDown, ArrowLeft, ArrowRight |
| P1 fire | KeyZ, KeyX |
| P2 up/down/left/right | KeyW, KeyS, KeyA, KeyD |
| P2 fire | Space |
| Start/rematch | Enter, NumpadEnter, KeyZ, Space |
| Mode | Digit1, Digit2 |
| Pause | Escape, KeyP |
| Debug | F1 |
| Mute | KeyM |
| Reseed/restart | KeyR |
| Camera view | KeyV |

Game keys call `preventDefault`. Held keys clear on window blur. One-shot flags
are recorded on the non-repeat keydown and cleared after sampling.

### 11.2 Touch

Touch is enabled when `(pointer: coarse)` matches or the device reports more
than zero touch points. `?touch=1` and `?touch=0` force the mode on or off. The
host adds a `touch` class to `<body>`, which reveals the circular joystick and
hides the desktop caption. Touch defaults to VS CPU; the joystick drives P1
only.

| Function | Touch control |
| --- | --- |
| P1 move / aim | Circular analog joystick, any direction including diagonals |
| P1 fire | Large FIRE button |
| Start/rematch/resume | START |
| Pause | PAUSE |
| Camera view | VIEW |
| Mute | MUTE |
| Reseed/restart | NEW |

The joystick captures one pointer and maps its offset from the stick centre to
an analog `Vec2`. A 0.16 radius dead zone suppresses accidental input, the
vector is clamped to the unit circle, and the knob is drawn with a 0.26-width
travel. Because one pointer covers the whole circle, diagonals such as
left+down and up+right work with a single thumb. FIRE tracks its own pointer,
so movement and fire can be held together. Releases are handled on the element
and again on window `pointerup` / `pointercancel`; window blur clears every
touch state. One-shot buttons feed the same `InputState` edge flags as the
keyboard and are cleared after sampling. The touch controls are styled to match
the paper UI, with `touch-action: none` and
`-webkit-tap-highlight-color: transparent`.

### 11.3 Axis normalisation

Each player's move vector is summed from held keys and normalised. Opposing keys
cancel. Diagonals are normalised to unit length.

## 12. Audio

`GameAudio` lazily creates a single `AudioContext` on the first keydown or
pointerdown. Every cue is an oscillator with a gain envelope:

```
setValueAtTime(0.0001, start)
exponentialRampToValueAtTime(gain, start + 0.005)
exponentialRampToValueAtTime(0.0001, start + duration)
stop(start + duration + 0.03)
```

Cue mapping:

| Event | Sound |
| --- | --- |
| ShotFired | Saw 240 -> 52 Hz plus square 90 -> 45 Hz |
| BulletHitWall | Square 150 -> 70 Hz, short |
| ReloadCompleted | Square 880 -> 1320 Hz, short |
| SoldierKilled | Saw 520 -> 70 Hz plus square 130 -> 40 Hz |
| RoundStarted | Two-note 330/440 blip |
| RoundEnded win | 392/523/659 ascending |
| RoundEnded draw | 220/180 descending |
| MatchEnded | 392/523/659/784 arpeggio |

If the context cannot be created or resumed, audio is silently disabled. No
exception may escape into the game loop.

## 13. Build and deployment

### 13.1 Commands

```powershell
dart pub get
dart compile js -O2 -o web/main.dart.js web/main.dart
dart run tool/serve.dart
```

The server binds `127.0.0.1` only. It serves `web/`, rejects paths containing
`..` or backslashes, disables caching and maps HTML/JS/CSS/PNG/SVG/WAV content
types. Port defaults to 8080 and falls back through 8087 when no port was passed
explicitly; passing a port disables the fallback. The actual URL is printed at
startup.

`Taskfile.yml` provides `build`, `dev`, `serve`, `test`, `analyze`, `format` and
`check`. Visual tools:

```powershell
dart run tool/render_preview.dart
dart run tool/seed_sheet.dart
```

### 13.2 Entry point

`web/main.dart` finds `#screen`, casts it to `HTMLCanvasElement`, constructs
`SniperApp` and starts the loop. `web/index.html` loads `main.dart.js` with
`defer`, applies the warm paper shell, the fluid 4:3 canvas and the touch
joystick, and documents the controls. The compiled build is published from the
`gh-pages` branch at <https://xyzzyapps.github.io/sniper/>.

### 13.3 URL parameters

| Parameter | Effect |
| --- | --- |
| `seed` | Base seed, modulo 100000. |
| `autostart` | `1` starts a match immediately. |
| `cpu` | `1` selects CPU mode. |
| `warp` | Simulates N seconds of fixed steps before the first frame. |
| `debug` | `1` enables the debug overlay. |
| `mute` | `1` starts muted. |
| `view` | `iso` or `3q` selects the starting camera. |
| `iso` | `1` isometric, `0` oblique. |
| `touch` | `1` forces the touch joystick and CPU mode; `0` forces desktop. |

`warp` is intended for screenshots, demos and smoke tests. It advances the real
simulation, including AI decisions.

## 14. Testing and QA

### 14.1 Automated suite

Run `dart test`. The suite contains 70 tests:

| File | Coverage |
| --- | --- |
| `test/rng_test.dart` | Determinism, bounds, zero-seed remap, distributions. |
| `test/procgen_test.dart` | 400 seeds: determinism, borders, symmetry, spawn clearance, cover, connectivity, no opening LOS. |
| `test/los_test.dart` | Open rays, blockers, border blockers, zero-length rays. |
| `test/collision_test.dart` | Circle/tile overlap, clipping, sliding, boundary handling. |
| `test/pathfinding_test.dart` | Corridors, walled-off goals, no diagonal corner cutting, distance. |
| `test/match_test.dart` | Intro lock, movement speed, reload cadence, aim assist, wall hits, kills, draws, first-to-three, arena bounds, scripted determinism. |
| `test/ai_test.dart` | Reaction fire, dead handling, wall pathing, kill integration, no solid penetration. |
| `test/game_test.dart` | Title, mode select, start, pause, reseed, rematch from results, input edge merge, debug/mute, camera toggle. |
| `test/render_test.dart` | Framebuffer primitives, polygon fills, Bayer coverage, sprites, font metrics, render smoke tests for title/play/pause/results/debug and both cameras. |
| `test/soak_test.dart` | 8 AI-vs-AI matches with per-tick validity checks; deterministic AI replay. |

### 14.2 Invariants asserted by tests

- Same seed produces identical tiles, spawns, decor count and layout seed.
- Layouts are horizontally symmetric.
- Spawn rooms are clear 3x3.
- Spawns are connected by a walkable route.
- Spawns never share a clear line of sight.
- Soldiers never end a tick inside solid tiles.
- One hit yields exactly one kill event and one round point.
- Reload timing is exact at 60 Hz.
- Draws do not change score.
- Match ends exactly at three wins.
- Browser build compiles.

### 14.3 Visual verification

`tool/render_preview.dart` renders six representative frames to PNG:
title, action, pause, debug, round over and results. The default game camera is
isometric; the tool can also be pointed at the oblique camera by setting
`game.camera`. `tool/seed_sheet.dart` renders an eight-seed isometric contact
sheet for checking procedural variety. Both use a minimal in-tree PNG writer and
nearest-neighbour scaling.

The browser build is verified by:

```powershell
dart compile js -O2 -o web/main.dart.js web/main.dart
dart run tool/serve.dart 8090
```

Headless Chrome captures:

```
/?seed=60117&view=iso
/?autostart=1&cpu=1&seed=4242&warp=2&view=iso
/?autostart=1&cpu=1&seed=4242&warp=2&view=3q
/?touch=1&seed=60117&view=iso
/?touch=1&autostart=1&cpu=1&seed=4242&view=iso
```

The captured images confirm canvas upload, palette conversion, both camera
projections, layout, HUD, preselected mode and simulated round progression.
Touch layout is checked at 390x844 portrait and 844x390 landscape using Chrome
DevTools `Emulation.setDeviceMetricsOverride`. `Input.dispatchMouseEvent` on the
START button and joystick verifies that DOM pointer events reach `InputState`.

### 14.4 Manual test checklist

1. Title shows a preview, selected mode and a five-digit seed.
2. Pressing 1/2 moves the selection marker.
3. Enter starts; Round 1 intro plays; FIGHT appears; movement unlocks.
4. P1 and P2 move in eight directions at equal speed.
5. Firing shows a muzzle flash, bullet trail, reload bar and reload blip.
6. A clear hit produces blood, a corpse and a score pip.
7. Rounds regenerate a different arena with a different HUD seed.
8. Round clock reaches zero and records a draw.
9. First to three shows the results panel; Enter rematches with a new seed.
10. Esc pauses; R restarts; Esc resumes.
11. F1 shows grid, LOS and timers; F1 hides them.
12. M mutes; audio unlocks on the first keypress and never throws.
13. V switches cleanly between isometric and oblique; the title label updates.
14. Browser resize keeps a crisp, centred 4:3 game; portrait and landscape both
    fit without horizontal overflow.
15. CPU mode advances, takes cover and can win against an idle player.
16. On a coarse-pointer device the touch joystick appears and VS CPU is selected.
17. Tapping START leaves the title and begins Round 1.
18. Pushing the joystick moves P1 in any direction, including diagonals; holding
    FIRE shoots and reloads.
19. `?touch=1` forces the joystick on desktop and `?touch=0` forces the keyboard
    layout.

## 15. Tuning constants

| Constant | Value |
| --- | --- |
| Screen | 320x240 |
| HUD | 32 |
| Tile | 8 |
| Arena tiles | 24x20 |
| Arena world | 192x160 px |
| Fixed tick | 1/60 s |
| Max steps/frame | 5 |
| Player speed | 40 px/s |
| Player radius | 2.5 px |
| Bullet speed | 180 px/s |
| Bullet radius | 1.1 px |
| Bullet life | 1.8 s |
| Bullet substep | <= 1.1 px |
| Hit radius | 3.0 px |
| Reload | 1.5 s |
| Muzzle flash | 0.09 s |
| Aim assist cone | 0.34 rad |
| Round time | 90 s |
| Rounds to win | 3 |
| Intro | 1.5 s |
| Round-over | 2.2 s |
| Round-over overlay delay | 0.55 s |
| AI reaction | 0.32 s |
| AI think | 0.18 s + up to 0.12 s |
| AI aim jitter | 0.012 rad |
| AI fire range | < 150 px |
| AI hide search | 6 tiles |
| AI engage search | 6 tiles |
| Particle cap | 320 |
| Iso scale X | 0.78 |
| Iso scale Y | 0.54 |
| Iso origin | 148, 41 |
| Iso ruin height | 18 px |
| Iso tree scale | 1.0 |
| Oblique field origin | 64, 56 |
| Palette | 16 muted miniature colours |
| Dither | 8x8 Bayer |

## 16. Performance requirements

- Simulation and rendering MUST sustain 60 fps on a desktop browser for the
  320x240 framebuffer.
- The renderer MUST touch at most 76,800 indexed pixels plus a 307,200-byte RGBA
  upload per frame.
- BFS pathfinding is bounded by 480 tiles and runs only on AI think ticks.
- Memory is bounded: one framebuffer, one ImageData, at most 320 particles, a
  handful of bullets and two soldiers.

## 17. Known limitations

- Local keyboard and touch only; no gamepad or mouse aim. Touch is P1 versus
  CPU, not local two-player on one screen.
- No online play, lobby, matchmaking or rollback.
- No destructible cover, grenades, health bars or melee.
- Arena symmetry is horizontal mirror only. Cover layouts are fair but
  structurally similar between rounds.
- Fixed 24x20 arena, no scrolling or multi-screen maps.
- Soldiers do not collide with each other.
- No persistent statistics, replays or seed-sharing UI.
- AI has a single difficulty profile.
- The dev server is loopback-only and not intended as a production web server.
- Five-digit HUD seeds are a display convenience; the full seed is in debug.
- No music; sound effects only.
- The isometric camera is a 0.78 x / 0.54 y diorama, not a strict 2:1
  projection, so the arena fills most of the 320x240 screen. It leaves cream
  page corners and has no zoom or camera follow.
- The 3x5 font is deliberately tiny at scale 1; the HUD uses scale 2 for the
  score line.
- Occluded soldiers can still be hard to read; 7x4 team pennants are the
  mitigation.
- Cover layouts are shared between the two cameras; the isometric view makes
  vertical walls read much larger than the oblique view.

## 18. Future work

- Gamepad and mouse aim; optional 16-direction or analog aim.
- Touch-swipe aiming and local two-player touch on one screen.
- Online duels with deterministic lockstep and rollback.
- Destructible cover and grenades.
- Campaign progression, arena themes and weather.
- Native PICO-8 cart export or TIC-80 port.
- Replay recording, seed entry and shareable match codes.
- Accessibility: colour-blind palettes, remappable keys, reduced shake.
- AI difficulty tiers and personality profiles.
- Music and richer sound design.

## 19. Change log

### 0.7.0 - 2026-12-05

- Replaced the four-button touch D-pad with a circular analog joystick. One
  pointer now covers all directions, so up+right and left+down diagonals work
  with a single thumb; the knob follows the drag and a dead zone suppresses
  accidental input.
- Joystick and FIRE still use separate pointers, so movement and fire can be
  held together.
- Bullets now collide using their 1.1px radius instead of a centre point, so a
  round cannot clip the corner of a pillar, boulder or tree tile.
- Bullets now join the world depth sort in both cameras. Cover in front of a
  round hides it, so the trail no longer appears to pass through walls, rocks
  or trees. Impact particles remain a late pass so sparks stay visible.
- Added a collision test for bullet-radius corner clipping; 70 tests passing.

### 0.6.0 - 2026-12-05

- Added a touch layout: virtual D-pad, FIRE, START, PAUSE, VIEW, MUTE and NEW
  buttons, shown when a coarse pointer or touch points are detected.
- Touch defaults to VS CPU; P1 is driven by the pad and the CPU controls red.
- Added multi-touch pointer tracking so movement and fire can be held together,
  with window-level release handling and window-blur cleanup.
- Added `?touch=1` / `?touch=0` URL hooks for forcing the touch or desktop
  layout.
- Made the canvas fluid 4:3 instead of fixed 320/480/640/960 widths. The shell
  is capped at 960 px and height-aware so it fits portrait and landscape.
- Landscape touch mode moves the pad and action buttons to the page edges so
  the battlefield stays large.
- Added touch-specific title copy (`VS CPU`, `TOUCH CONTROLS`, `TAP START`) and
  the `Game.touchMode` presentation flag.
- Added safe-area padding, `touch-action: none`, tap-highlight suppression and
  a theme colour.
- Verified 390x844 portrait and 844x390 landscape layouts with Chrome DevTools
  mobile emulation, including a dispatched touch START and D-pad hold.
- 69 automated tests still passing.

### 0.5.0 - 2026-12-04

- Moved the native framebuffer from 128x128 to 320x240, the `diorama-pixel`
  skill's intended resolution, with a 32px paper HUD and integer browser
  scaling at 320/480/640/960 px.
- Enlarged the arena from 16x14 to 24x20 tiles (192x160 world pixels) and
  retuned the isometric projection to `scaleX 0.78`, `scaleY 0.54`,
  `origin 148,41`.
- Centred the oblique 192x160 field at (64,56) on the page, added a thin board
  edge, taller 18px stone walls with two seams, and a soft board shadow.
- Isometric rocks are now boulder billboards with soft shadows instead of
  extruded cubes; ruin walls are 18px and use two seams plus 3x2 loopholes.
- Replaced the 3x2 team marker with a clearer 7x4 pennant so occluded soldiers
  remain readable on the larger map.
- Softened the grass dither coverage so the meadow reads as sage with light and
  dark speckles rather than a high-contrast weave.
- Increased cover density (9..13 clusters per half, 2x2 clusters), decor
  attempts to 70, cover budget to 40..150 tiles and the open-floor limit to 0.86.
- Retuned movement and ballistics for the larger arena: player speed 40 px/s,
  bullet speed 180 px/s, bullet life 1.8 s, round clock 90 s, AI fire range
  150 px.
- Rebuilt the 320x240 title, pause, round and results cards at 2x/3x font
  scales; the title mode selector is now large and explicit.
- 69 automated tests still passing, including 400-seed arena invariants and
  AI-vs-AI soak runs on the larger grid.

### 0.4.0 - 2026-12-04

- Repainted the game in the `diorama-pixel` miniature pixel-art direction
  (MIT skill by educlopez): warm paper page, muted 16-colour palette, 8x8 Bayer
  dithering on large surfaces, sage grass, warm stone ruins, clay/straw accents
  and soft cast shadows.
- Replaced the PICO-8 palette with `MiniPalette`; added `Framebuffer.bayer8`
  and `bayer8At`.
- Isometric ground now dissolves into the page with a wobbled, dithered edge and
  no perimeter rim; the diorama casts a soft page shadow.
- Isometric walls are 10px warm stone with 8x8 dither, single umber seams,
  loopholes, moss and cream edges. Rocks are 4px; trees are full size.
- Paper HUD strip, paper cards with soft Bayer shadows, cream veils for results,
  and a warm paper browser page with no CRT scanlines.
- Oblique camera repainted to the same sage/stone palette with 8x8 grass dither
  and stone walls.
- Reduced cover density (2..4 clusters per half, one tree per half plus 25%
  chance of a second).
- 69 automated tests still passing.

### 0.3.0 - 2026-12-04

- Added a true isometric camera and made it the default.
- `V` toggles isometric and oblique; URL parameters `view` and `iso` select the
  starting camera.
- `render/isometric_world.dart`: diamond ground with inverse-projected stipple,
  projected stone blocks with seams, loopholes and moss, billboard trees and
  soldiers, depth sorting by world `x + y`, team markers and a sparse starfield
  background.
- Added `Framebuffer.fillPolygon` for diamond and face fills.
- Lower isometric wall heights (6px ruins, 3px rim), scaled trees and fewer
  clusters/trees for readability.
- Title and debug overlay show `ISO` / `3Q`.
- 69 automated tests, including polygon fill and both-camera render smoke tests.

### 0.2.0 - 2026-12-04

- Visual upgrade. Larger 9x10 soldier bodies with helmet brims, glints, vests
  and backpacks; procedural legs and boots; 2px multi-segment rifles with stock,
  hand and muzzle flash.
- Depth-sorted cover, trees and soldiers. Merged vertical wall runs, grey stone
  ruin walls, low blue perimeter walls, base shadows and rubble.
- Large 10x9 boulders and 15x19 red-trunk trees.
- New battlefield decor: craters, bones, debris and tracks.
- Fourth central-ruin style: rectangular compound with a central gate and
  boulder.
- Reduced tree, rock and ground-stipple density for readability.
- Thin growing reload indicator replaces the heavy floating bar.
- Eight-seed contact sheet visual tool.
- 66 automated tests still passing.

### 0.1.0 - 2026-12-04

- Initial implementation.
- Pure Dart simulation, procedural mirrored arenas, CPU AI.
- PICO-8 style indexed renderer, bitmap font, sprite art.
- Browser host with fixed-step loop, keyboard, Web Audio, CRT shell.
- 66 automated tests plus headless browser verification.
- README, SPEC, preview renderer and dev server.

## 20. License

SNIPER is source-available under the PolyForm Noncommercial License 1.0.0.
Noncommercial use, study, modification and sharing are permitted. Commercial
use requires a separate license from Xyzzy Apps (xyzzyapps@gmail.com). The full
terms are in [`LICENSE`](LICENSE). PolyForm Noncommercial is not an OSI
open-source license.

A compiled browser build is published from the `gh-pages` branch at
<https://xyzzyapps.github.io/sniper/>. The branch contains only `index.html`,
`main.dart.js` and `.nojekyll`; the source of truth remains `master`.
