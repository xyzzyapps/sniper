import 'package:sniper/src/core/ai.dart';
import 'package:sniper/src/core/events.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/match.dart';
import 'package:sniper/src/core/player_input.dart';
import 'package:sniper/src/core/procgen.dart';
import 'package:sniper/src/input/input_state.dart';

enum GameScreen { title, playing, paused, results }

enum GameMode { twoPlayers, vsCpu }

enum CameraMode { isometric, oblique }

/// Top-level application state: menus, the active match and presentation flags.
///
/// This class has no browser dependencies. The web shell only feeds it an
/// [InputState] per fixed tick and renders the resulting state.
class Game {
  Game({int seed = 1337}) {
    _seed = seed;
    _preview = LevelGenerator.generate(_seed);
  }

  late int _seed;
  late Level _preview;

  GameScreen screen = GameScreen.title;
  GameMode mode = GameMode.twoPlayers;
  CameraMode camera = CameraMode.isometric;

  Match? _match;
  AiController? _ai;

  bool debug = false;
  bool muted = false;

  /// True when the web host detected a coarse-pointer device. The title screen
  /// uses this to show touch-specific copy instead of keyboard bindings.
  bool touchMode = false;

  /// Accumulated wall-clock time for cosmetic animation.
  double clock = 0;

  final List<GameEvent> events = <GameEvent>[];

  Match? get match => _match;

  /// Arena shown behind the title screen. Always the layout for round one.
  Level get preview => _preview;

  int get seed => _seed;

  void _refreshPreview() {
    _preview = LevelGenerator.generate(_seed);
  }

  /// Starts a match with the current seed.
  void startMatch() {
    _match = Match(baseSeed: _seed);
    _ai = AiController(seed: _seed ^ 0x5EED);
    events.clear();
    screen = GameScreen.playing;
  }

  /// Drains simulation events for audio and presentation consumers.
  List<GameEvent> takeEvents() {
    final List<GameEvent> out = List<GameEvent>.of(events);
    events.clear();
    return out;
  }

  /// Starts a fresh match with a new seed (results screen rematch).
  void rematch() {
    _seed = (_seed + 7919) % 100000;
    _refreshPreview();
    startMatch();
  }

  void update(double dt, InputState input) {
    clock += dt;

    if (input.debugPressed) debug = !debug;
    if (input.mutePressed) muted = !muted;
    if (input.viewPressed) {
      camera = camera == CameraMode.isometric
          ? CameraMode.oblique
          : CameraMode.isometric;
    }

    switch (screen) {
      case GameScreen.title:
        if (input.selectTwoPlayers) mode = GameMode.twoPlayers;
        if (input.selectCpu) mode = GameMode.vsCpu;
        if (input.reseedPressed) {
          _seed = (_seed + 7919) % 100000;
          _refreshPreview();
        }
        if (input.startPressed) startMatch();
      case GameScreen.playing:
        if (input.pausePressed) {
          screen = GameScreen.paused;
          return;
        }
        final Match active = _match!;
        final PlayerInput p1 = PlayerInput(
          move: input.p1Move,
          fire: input.p1Fire,
        );
        final PlayerInput p2;
        if (mode == GameMode.vsCpu) {
          p2 = _ai!.update(
            level: active.level,
            self: active.soldiers[1],
            enemy: active.soldiers[0],
            dt: dt,
          );
        } else {
          p2 = PlayerInput(move: input.p2Move, fire: input.p2Fire);
        }
        active.update(dt, p1, p2);
        events.addAll(active.takeEvents());
        if (active.phase == MatchPhase.matchOver) {
          screen = GameScreen.results;
        }
      case GameScreen.paused:
        if (input.pausePressed || input.startPressed) {
          screen = GameScreen.playing;
        } else if (input.reseedPressed) {
          _seed = (_seed + 7919) % 100000;
          _refreshPreview();
          startMatch();
        }
      case GameScreen.results:
        if (input.startPressed || input.reseedPressed) {
          rematch();
        }
    }
  }
}
