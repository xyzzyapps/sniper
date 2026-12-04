import 'dart:math' as math;

import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/vec.dart';

/// A combatant. Position, aim and reload timers are the entire gameplay state.
class Soldier {
  Soldier({required this.player, required this.pos, required this.aim});

  final int player;
  Vec2 pos;
  Vec2 aim;

  /// Seconds until the rifle is ready. Zero means loaded.
  double reload = 0;

  bool alive = true;

  /// Cosmetic state consumed by the renderer.
  double muzzle = 0;
  double walkPhase = 0;
  double deathTime = 0;
  bool moving = false;

  static const List<int> paletteByPlayer = <int>[12, 8]; // blue, red

  bool get ready => reload <= 0;

  double get reloadProgress =>
      (1 - reload / GameConfig.reloadTime).clamp(0.0, 1.0);

  Vec2 get muzzlePosition => pos + aim * 4.5;

  /// Advances timers and animation phase. Gameplay movement happens in Match.
  void tick(double dt) {
    if (reload > 0) {
      reload = math.max(0, reload - dt);
    }
    if (muzzle > 0) {
      muzzle = math.max(0, muzzle - dt);
    }
    if (!alive) {
      deathTime += dt;
      return;
    }
    if (moving) {
      walkPhase += dt * 9;
    } else {
      walkPhase = 0;
    }
  }

  void kill() {
    alive = false;
    moving = false;
    muzzle = 0;
  }
}
