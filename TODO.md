# TODO - SNIPER

Status: complete for v0.7.0

## Phase 1 - Scaffold
- [x] Create Dart project metadata (`pubspec.yaml`, analysis options, gitignore)
- [x] Resolve dependencies (`dart pub get`)
- [x] Verify `dart analyze` and `dart test` run clean

## Phase 2 - Core simulation (pure Dart, no browser imports)
- [x] Palette, config, RNG, Vec2
- [x] Tiles, Level model, line of sight, collision
- [x] Procedural arena generator with fairness invariants
- [x] Soldier, weapon reload, bullets, match state machine, events
- [x] Unit tests: RNG determinism, procgen invariants, LOS, collision, reload, match flow
- [x] Aim assist cone for eight-direction keyboard aim

## Phase 3 - AI opponent
- [x] Cover-aware AI with pathfinding and reaction time
- [x] Tests: AI fires with LOS, seeks cover while reloading, eventually hits an idle target
- [x] AI-vs-AI soak test and deterministic replay test

## Phase 4 - Rendering
- [x] Indexed framebuffer and pixel primitives (now 320x240)
- [x] 3x5 bitmap font, sprite art (soldiers, trees, rocks, walls)
- [x] Scene renderer: dithered terrain, pseudo-3D cover, particles, HUD
- [x] Unit tests: framebuffer primitives, font/sprite bounds
- [x] Visual tuning pass from rendered previews (terrain, overlays, pips, bars)

## Phase 5 - Web shell
- [x] Canvas bootstrap, pixelated scaling, warm paper shell
- [x] Keyboard input bindings (2P and CPU modes)
- [x] Generated chiptune-style audio (no external assets)
- [x] Title, round intro, round over, match over, pause screens
- [x] Seeded URL hooks (`seed`, `autostart`, `cpu`, `warp`, `debug`, `mute`)

## Phase 6 - Validation and polish
- [x] `dart format`, `dart analyze`, `dart test`
- [x] Headless seeded replay simulation test
- [x] Manual browser smoke test
- [x] Build script and dev server (`dart compile js`)
- [x] Update `SPEC.md` and `README.md`
- [x] Documentation screenshots in `docs/`

## Phase 7 - Visual upgrade (Option A)
- [x] Larger 9x10 body sprites with front/back/side poses, helmet glint, vest, backpack
- [x] Procedural legs, boots and walk animation
- [x] Multi-segment rifle with stock, receiver, barrel, hand and muzzle flash
- [x] Taller merged wall runs with top faces, brick damage, base shadows and rubble
- [x] Low blue perimeter walls to keep the field open
- [x] Larger boulder and tree art with ground shadows; red-trunk tree
- [x] Depth-sorted cover, trees and soldiers
- [x] New battlefield decor: craters, bones, debris, tracks
- [x] Fourth central-ruin style: rectangular compound
- [x] Re-render previews, browser screenshots, update docs/SPEC/README
- [x] Re-run format, analyze, test and JS build

## Phase 8 - Isometric camera (Option B)
- [x] `Framebuffer.fillPolygon` scanline fill
- [x] Diamond ground, inverse-projected stipple, starfield corners
- [x] Projected wall/rock blocks with faces, seams, loopholes, moss and damage
- [x] Billboard trees, soldiers, effects and shadows
- [x] Depth sorting by world `x + y`
- [x] Team markers and late reload indicators
- [x] Isometric debug grid and projected LOS
- [x] Camera toggle with `V`; isometric default
- [x] `view` / `iso` URL parameters and ISO/3Q title label
- [x] Lower isometric wall heights and scaled trees
- [x] Tests for polygon fill, camera toggle and both-camera rendering
- [x] Re-render isometric previews, seed sheet and browser screenshots
- [x] Update docs/SPEC/README

## Phase 9 - Miniature pixel-art style
- [x] Read the `diorama-pixel` skill and art-direction reference
- [x] Replace the PICO-8 palette with the 16-colour muted miniature palette
- [x] Add the 8x8 Bayer dither helpers and coverage tests
- [x] Repaint grass, stone, trees, rocks, soldiers and particles in the new ramps
- [x] Add the warm paper page, soft diorama shadow and dissolving ground edge
- [x] Remove the isometric perimeter rim; keep the ground fade
- [x] Repaint the HUD as a paper strip and overlays as paper cards with soft shadows
- [x] Restyle the browser shell as a warm paper page without CRT scanlines
- [x] Add fluid 4:3 canvas sizing (later refined for touch in phase 12)
- [x] Thin the cover/tree density for the miniature composition
- [x] Re-render previews, seed sheet and headless Chrome screenshots
- [x] Update docs/SPEC/README and credit the MIT skill
- [x] Run format, analyze, test and JS build

## Phase 10 - Native 320x240 and larger arena
- [x] Move the framebuffer to 320x240 with a 32px paper HUD
- [x] Grow the arena to 24x20 tiles (192x160 world pixels)
- [x] Retune the isometric projection to 0.78 / 0.54, origin 148,41
- [x] Centre the oblique field at (64,56) with a board edge and shadow
- [x] Taller isometric/oblique stone walls and two seams per face
- [x] Replace isometric rock cubes with boulder billboards
- [x] Add 7x4 team pennants for occlusion readability
- [x] Soften the grass dither coverage
- [x] Retune cover density and validation for the larger grid
- [x] Retune player speed, ballistics, AI range and round clock
- [x] Rebuild the HUD, title, pause, round and results cards at 320x240
- [x] Update browser integer scaling breakpoints to 320/480/640/960 px
- [x] Re-render previews, seed sheet and headless Chrome screenshots
- [x] Update docs/SPEC/README
- [x] Run format, analyze, test and JS build

## Phase 11 - Repository and license
- [x] Add PolyForm Noncommercial License 1.0.0 (`LICENSE`)
- [x] Copyright notice uses the git author identity (Xyzzy Apps)
- [x] Document the license in README and SPEC
- [x] Create the GitHub repository and push `master`
- [x] Publish the compiled web build to the `gh-pages` branch
- [x] Enable GitHub Pages and verify the live site

## Phase 12 - Mobile touch support
- [x] Add touch controls, FIRE and utility buttons to the page shell
- [x] Wire pointer events with multi-touch pointer tracking
- [x] Merge touch held state and edge flags into `InputState`
- [x] Detect coarse pointers / touch points and default to VS CPU
- [x] Add `?touch=1` and `?touch=0` URL hooks
- [x] Show touch-specific title copy via `Game.touchMode`
- [x] Make the canvas fluid 4:3 and height-aware
- [x] Move controls to the page edges in landscape
- [x] Add safe-area padding, touch-action and tap-highlight handling
- [x] Verify 390x844 portrait and 844x390 landscape with mobile emulation
- [x] Verify START and movement through dispatched pointer events
- [x] Add `docs/mobile.png` and update README/SPEC
- [x] Run format, analyze, test and JS build

## Phase 13 - Analog joystick and bullet occlusion
- [x] Replace the touch D-pad with a circular analog joystick
- [x] Support all diagonals from a single pointer, with a dead zone and knob travel
- [x] Keep joystick and FIRE on separate pointers
- [x] Collide bullets with a circle radius to stop corner clipping
- [x] Depth-sort bullets with walls, rocks, trees and soldiers in both cameras
- [x] Add a bullet-corner collision test
- [x] Verify mobile joystick movement and layout in Chrome
- [x] Update README/SPEC and mobile screenshot
- [x] Run format, analyze, test and JS build

## Verification snapshot
- Automated tests: 70 passing.
- Web bundle: `dart compile js -O2 -o web/main.dart.js web/main.dart` succeeds.
- Browser: headless Chrome screenshots verified the 320x240 title, isometric scene, oblique board, debug overlay and round card.
- AI: debug screenshot after 20 simulated seconds showed CPU scoring on the larger arena; AI-vs-AI soak passes.
- Visual tools: `tool/render_preview.dart` and `tool/seed_sheet.dart` regenerate PNGs.
- Dev server: `dart run tool/serve.dart` serves HTML and JS with no-cache headers.
- Live demo: <https://xyzzyapps.github.io/sniper/> (GitHub Pages, `gh-pages` branch).
- Mobile: 390x844 portrait and 844x390 landscape verified with Chrome DevTools emulation; touch START and analog joystick reached `InputState`.
- Commits: v0.2.0 at `5bc2c4e`, v0.3.0 at `121b603`, v0.4.0 at `77baf6a`; v0.5.0 is the native-resolution release; v0.6.0 adds mobile touch; v0.7.0 adds the analog joystick and bullet occlusion.

## Future work
- Gamepad and mouse aim.
- Touch-swipe aiming and local two-player touch.
- Online lockstep multiplayer.
- Destructible cover, grenades and health variants.
- Campaign progression and more arena themes.
- Replay files, seed entry and shareable match codes.
- Native PICO-8 cart export.
- Diagonal-facing soldier sprites and richer leaf-cluster trees.
- More ruin styles, paths and environmental set pieces.
- Optional zoom or camera follow on the larger arena.
