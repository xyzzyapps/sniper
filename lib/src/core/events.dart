import 'package:sniper/src/core/vec.dart';

/// Events are the only channel between the simulation and presentation.
///
/// The simulation never plays audio or spawns screen effects directly. It
/// queues events, the app consumes them, and this keeps headless tests free of
/// browser dependencies.
sealed class GameEvent {
  const GameEvent();
}

class ShotFired extends GameEvent {
  const ShotFired(this.player, this.position, this.direction);

  final int player;
  final Vec2 position;
  final Vec2 direction;
}

class ReloadCompleted extends GameEvent {
  const ReloadCompleted(this.player);

  final int player;
}

class BulletHitWall extends GameEvent {
  const BulletHitWall(this.position);

  final Vec2 position;
}

class SoldierKilled extends GameEvent {
  const SoldierKilled(this.victim, this.killer, this.position);

  final int victim;
  final int killer;
  final Vec2 position;
}

class RoundStarted extends GameEvent {
  const RoundStarted(this.round, this.seed);

  final int round;
  final int seed;
}

class RoundEnded extends GameEvent {
  const RoundEnded(this.round, this.winner, this.scores);

  final int round;

  /// Null means the round clock ran out with no hit.
  final int? winner;
  final List<int> scores;
}

class MatchEnded extends GameEvent {
  const MatchEnded(this.winner, this.scores);

  final int winner;
  final List<int> scores;
}
