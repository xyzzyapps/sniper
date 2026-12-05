import 'dart:js_interop';
import 'dart:math' as math;

import 'package:sniper/src/app/game.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/events.dart';
import 'package:sniper/src/input/input_state.dart';
import 'package:sniper/src/render/scene_renderer.dart';
import 'package:sniper/src/web/audio.dart';
import 'package:sniper/src/web/canvas_view.dart';
import 'package:sniper/src/web/web_input.dart';
import 'package:web/web.dart' as web;

/// Browser host: fixed-timestep game loop, keyboard, audio and canvas blitting.
class SniperApp {
  SniperApp(this.canvas)
    : view = CanvasView(canvas),
      renderer = SceneRenderer(),
      input = WebInput(),
      audio = GameAudio(),
      game = Game(seed: _randomSeed()) {
    _installAudioUnlock();
  }

  final web.HTMLCanvasElement canvas;
  final CanvasView view;
  final SceneRenderer renderer;
  final WebInput input;
  final GameAudio audio;
  final Game game;

  double _accumulator = 0;
  double? _lastTimestamp;
  double _clock = 0;
  InputState _pendingEdges = InputState.empty;

  static int _randomSeed() {
    final Map<String, String> query = _queryParameters();
    final int? seed = int.tryParse(query['seed'] ?? '');
    if (seed != null) return seed.abs() % 100000;
    return math.Random().nextInt(100000);
  }

  void start() {
    // Development / demo hooks:
    //   ?autostart=1&cpu=1&seed=1234&debug=1
    //   ?touch=1 forces the touch layout; ?touch=0 forces desktop layout.
    final Map<String, String> query = _queryParameters();
    final bool touch = _detectTouch(query);
    game.touchMode = touch;
    if (touch) {
      web.document.body?.classList.add('touch');
    }
    if (query['cpu'] == '1') {
      game.mode = GameMode.vsCpu;
    } else if (query['cpu'] == '0') {
      game.mode = GameMode.twoPlayers;
    } else if (touch) {
      // Touch is a single-player experience: the pad drives P1 and the CPU
      // takes the red soldier.
      game.mode = GameMode.vsCpu;
    }
    if (query['debug'] == '1') game.debug = true;
    if (query['mute'] == '1') game.muted = true;
    final String view = query['view'] ?? '';
    if (view == '3q' || view == 'oblique' || query['iso'] == '0') {
      game.camera = CameraMode.oblique;
    } else if (view == 'iso' || view == 'isometric' || query['iso'] == '1') {
      game.camera = CameraMode.isometric;
    }
    if (query['autostart'] == '1') {
      game.startMatch();
      final int warpSeconds = int.tryParse(query['warp'] ?? '') ?? 0;
      for (int i = 0; i < warpSeconds * GameConfig.ticksPerSecond; i++) {
        game.update(GameConfig.fixedDt, InputState.empty);
      }
      game.takeEvents();
    }
    _requestFrame();
  }

  void _requestFrame() {
    web.window.requestAnimationFrame(_onFrame.toJS);
  }

  void _onFrame(double timestampMs) {
    final double timestamp = timestampMs / 1000;
    final double? last = _lastTimestamp;
    _lastTimestamp = timestamp;
    double frameDt = last == null ? 0 : timestamp - last;
    if (frameDt < 0 || frameDt > 0.25) frameDt = 0;

    _accumulator += frameDt;
    _clock += frameDt;

    final InputState sampled = input.sample();
    final InputState merged = _pendingEdges.mergeEdges(sampled);
    _pendingEdges = InputState.empty;

    int steps = 0;
    bool firstStep = true;
    while (_accumulator >= GameConfig.fixedDt &&
        steps < GameConfig.maxStepsPerFrame) {
      game.update(
        GameConfig.fixedDt,
        firstStep ? merged : merged.withoutEdges(),
      );
      firstStep = false;
      _accumulator -= GameConfig.fixedDt;
      steps++;
    }
    if (steps == GameConfig.maxStepsPerFrame) {
      _accumulator = 0;
    }
    if (steps == 0) {
      _pendingEdges = merged;
    }

    for (final GameEvent event in game.takeEvents()) {
      audio.play(event, muted: game.muted);
    }

    renderer.render(game, _clock);
    view.present(renderer.fb);
    _requestFrame();
  }

  static Map<String, String> _queryParameters() {
    final String search = web.window.location.search;
    if (search.length <= 1) return const <String, String>{};
    return Uri.splitQueryString(search.substring(1));
  }

  /// Touch is enabled for coarse pointers and touch-capable devices, unless a
  /// URL hook forces the layout on or off for screenshots and debugging.
  static bool _detectTouch(Map<String, String> query) {
    if (query['touch'] == '1') return true;
    if (query['touch'] == '0') return false;
    return web.window.matchMedia('(pointer: coarse)').matches ||
        web.window.navigator.maxTouchPoints > 0;
  }

  void _installAudioUnlock() {
    web.window.addEventListener(
      'keydown',
      ((web.Event event) {
        audio.unlock();
      }).toJS,
    );
    web.document.addEventListener(
      'pointerdown',
      ((web.Event event) {
        audio.unlock();
      }).toJS,
    );
  }
}
