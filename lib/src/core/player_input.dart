import 'package:sniper/src/core/vec.dart';

/// One player's intent for a single simulation tick.
class PlayerInput {
  const PlayerInput({this.move = Vec2.zero, this.fire = false, this.aim});

  static const PlayerInput none = PlayerInput();

  /// Desired movement direction. Diagonal values must be normalised by the
  /// input layer; the simulation still normalises defensively.
  final Vec2 move;

  /// Held fire. The weapon auto-fires the instant it finishes reloading.
  final bool fire;

  /// Optional precise aim override used by the AI. Player aim is derived from
  /// [move] and snapped to eight directions. AI aim may be continuous so its
  /// shots can track a target between compass points.
  final Vec2? aim;

  bool get hasMove => !move.isZero;
}
