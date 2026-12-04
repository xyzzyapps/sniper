# TODO - SNIPER

Status: complete for v0.2.0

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

## Phase 4 - Rendering (PICO-8 style)
- [x] Indexed 128x128 framebuffer and pixel primitives
- [x] 3x5 bitmap font, sprite art (soldiers, trees, rocks, walls)
- [x] Scene renderer: dithered terrain, pseudo-3D cover, particles, HUD
- [x] Unit tests: framebuffer primitives, font/sprite bounds
- [x] Visual tuning pass from rendered previews (terrain, overlays, pips, bars)

## Phase 5 - Web shell
- [x] Canvas bootstrap, nearest-neighbor scaling, CRT overlay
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
- [ ] Commit (waiting for end-of-session signal)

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

## Verification snapshot
- Automated tests: 66 passing.
- Web bundle: `dart compile js -O2 -o web/main.dart.js web/main.dart` succeeds.
- Browser: headless Chrome screenshots verified title, gameplay, round progression and HUD with the new art.
- Visual tools: `tool/render_preview.dart` and `tool/seed_sheet.dart` regenerate PNGs.
- Dev server: `dart run tool/serve.dart` serves HTML and JS with no-cache headers.

## Future work (not in v0.2.0)
- Gamepad, mouse aim and touch controls.
- Online lockstep multiplayer.
- Destructible cover, grenades and health variants.
- Campaign progression and more arena themes.
- Replay files, seed entry and shareable match codes.
- Native PICO-8 cart export.
