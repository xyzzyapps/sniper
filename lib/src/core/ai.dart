import 'dart:math' as math;

import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/los.dart';
import 'package:sniper/src/core/pathfinding.dart';
import 'package:sniper/src/core/player_input.dart';
import 'package:sniper/src/core/rng.dart';
import 'package:sniper/src/core/soldier.dart';
import 'package:sniper/src/core/vec.dart';

/// Cover-aware CPU opponent.
///
/// Behaviour loop:
/// 1. Loaded and visible  -> stop and shoot after a human-like reaction delay.
/// 2. Reloading and visible -> run to the nearest tile that breaks line of sight.
/// 3. Loaded and hidden -> peek at a cover-adjacent tile that can see the enemy.
/// 4. Reloading and hidden -> hold position.
///
/// Paths come from deterministic BFS, so the same match plus inputs always
/// produces the same AI behaviour.
class AiController {
  AiController({
    this.reactionTime = 0.32,
    this.aimJitter = 0.012,
    this.thinkInterval = 0.18,
    int seed = 0xA11CE,
  }) : _rng = Rng(seed);

  final double reactionTime;
  final double aimJitter;
  final double thinkInterval;
  final Rng _rng;

  final List<Vec2> _path = <Vec2>[];
  Vec2? _target;
  double _thinkTimer = 0;
  double _reactionLeft = 0;
  bool _hadLineOfSight = false;
  Level? _level;
  Vec2 _lastPos = Vec2(-999, -999);
  double _stuckTime = 0;

  /// Clears navigation state. Called automatically when the arena changes.
  void reset() {
    _path.clear();
    _target = null;
    _thinkTimer = 0;
    _reactionLeft = 0;
    _hadLineOfSight = false;
    _stuckTime = 0;
    _lastPos = Vec2(-999, -999);
  }

  PlayerInput update({
    required Level level,
    required Soldier self,
    required Soldier enemy,
    required double dt,
  }) {
    if (!identical(level, _level)) {
      _level = level;
      reset();
    }
    if (!self.alive || !enemy.alive) return PlayerInput.none;

    final Vec2 toEnemy = enemy.pos - self.pos;
    final double distance = toEnemy.length;
    final bool los =
        distance > 1e-6 && hasLineOfSight(level, self.pos, enemy.pos);

    if (los) {
      if (!_hadLineOfSight) _reactionLeft = reactionTime;
      _reactionLeft = math.max(0, _reactionLeft - dt);
    } else {
      _reactionLeft = reactionTime;
    }
    _hadLineOfSight = los;

    _thinkTimer -= dt;
    if (_thinkTimer <= 0) {
      _thinkTimer = thinkInterval + _rng.nextDouble() * 0.12;
      _plan(level, self, enemy, los);
    }

    final Vec2 move = _followPath(level, self);

    // Unstick: if a target exists but the soldier has not moved, drop the plan
    // and let the next think pick a different route.
    final double moved = self.pos.distanceTo(_lastPos);
    _lastPos = self.pos;
    if (_target != null) {
      if (moved < 0.04) {
        _stuckTime += dt;
      } else {
        _stuckTime = 0;
      }
      if (_stuckTime > 0.55) {
        _target = null;
        _path.clear();
        _stuckTime = 0;
        _thinkTimer = 0;
      }
    } else {
      _stuckTime = 0;
    }

    Vec2? aimOverride;
    if (los) {
      final Vec2 baseAim = toEnemy.normalized();
      aimOverride = _jitter(baseAim);
    }

    final bool canFire =
        los && self.ready && _reactionLeft <= 0 && distance < 150;

    return PlayerInput(move: move, fire: canFire, aim: aimOverride);
  }

  void _plan(Level level, Soldier self, Soldier enemy, bool los) {
    if (!self.ready) {
      if (los) {
        _setTarget(_findHiddenTile(level, self, enemy));
      } else {
        _setTarget(null);
      }
      return;
    }

    if (los) {
      // Loaded with a clean shot: plant the feet and take it.
      _setTarget(null);
    } else {
      final Vec2? peek = _findEngageTile(level, self, enemy);
      _setTarget(
        peek ?? level.tileCenter(_tileX(enemy.pos), _tileY(enemy.pos)),
      );
    }
  }

  void _setTarget(Vec2? target) {
    if (target == null) {
      _target = null;
      _path.clear();
      return;
    }
    if (_target != null && _target!.distanceTo(target) < 4) return;
    _target = target;
    _path.clear();
    _stuckTime = 0;
  }

  Vec2 _followPath(Level level, Soldier self) {
    final Vec2? target = _target;
    if (target == null) return Vec2.zero;
    if (self.pos.distanceTo(target) < 3) {
      _target = null;
      _path.clear();
      return Vec2.zero;
    }

    if (_path.isEmpty) {
      final List<Vec2>? path = findPath(level, self.pos, target);
      if (path == null) {
        _target = null;
        return Vec2.zero;
      }
      _path.addAll(path);
      if (_path.isEmpty) {
        _target = null;
        return Vec2.zero;
      }
    }

    while (_path.isNotEmpty && self.pos.distanceTo(_path.first) < 2.5) {
      _path.removeAt(0);
    }
    if (_path.isEmpty) {
      _target = null;
      return Vec2.zero;
    }
    return (_path.first - self.pos).normalized();
  }

  Vec2? _findHiddenTile(Level level, Soldier self, Soldier enemy) {
    final int cx = _tileX(self.pos);
    final int cy = _tileY(self.pos);
    Vec2? best;
    double bestScore = double.infinity;

    for (int dy = -6; dy <= 6; dy++) {
      for (int dx = -6; dx <= 6; dx++) {
        final int tx = cx + dx;
        final int ty = cy + dy;
        if (tx < 1 ||
            ty < 1 ||
            tx >= level.width - 1 ||
            ty >= level.height - 1) {
          continue;
        }
        if (level.isSolidTile(tx, ty)) continue;
        final Vec2 center = level.tileCenter(tx, ty);
        if (center.distanceTo(self.pos) < 4) continue;
        if (center.distanceTo(enemy.pos) < 18) continue;
        if (hasLineOfSight(level, center, enemy.pos)) continue;
        if (!_hasAdjacentCover(level, tx, ty)) continue;

        final double score =
            center.distanceTo(self.pos) * 1.0 +
            (center.distanceTo(enemy.pos) < 30 ? 24 : 0);
        if (score < bestScore) {
          bestScore = score;
          best = center;
        }
      }
    }
    return best;
  }

  Vec2? _findEngageTile(Level level, Soldier self, Soldier enemy) {
    final int cx = _tileX(self.pos);
    final int cy = _tileY(self.pos);
    Vec2? best;
    double bestScore = double.infinity;

    for (int dy = -6; dy <= 6; dy++) {
      for (int dx = -6; dx <= 6; dx++) {
        final int tx = cx + dx;
        final int ty = cy + dy;
        if (tx < 1 ||
            ty < 1 ||
            tx >= level.width - 1 ||
            ty >= level.height - 1) {
          continue;
        }
        if (level.isSolidTile(tx, ty)) continue;
        final Vec2 center = level.tileCenter(tx, ty);
        if (center.distanceTo(self.pos) < 4) continue;
        final double enemyDistance = center.distanceTo(enemy.pos);
        if (enemyDistance < 22 || enemyDistance > 150) continue;
        if (!hasLineOfSight(level, center, enemy.pos)) continue;

        final double coverBonus = _hasAdjacentCover(level, tx, ty) ? -18 : 0;
        final double score =
            center.distanceTo(self.pos) * 0.7 +
            (enemyDistance - 78).abs() * 0.5 +
            coverBonus;
        if (score < bestScore) {
          bestScore = score;
          best = center;
        }
      }
    }
    return best;
  }

  bool _hasAdjacentCover(Level level, int tx, int ty) {
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        if (dx == 0 && dy == 0) continue;
        if (level.isSolidTile(tx + dx, ty + dy)) return true;
      }
    }
    return false;
  }

  Vec2 _jitter(Vec2 direction) {
    if (aimJitter <= 0) return direction;
    final double angle = (_rng.nextDouble() * 2 - 1) * aimJitter;
    final double c = math.cos(angle);
    final double s = math.sin(angle);
    return Vec2(
      direction.x * c - direction.y * s,
      direction.x * s + direction.y * c,
    );
  }

  int _tileX(Vec2 pos) => (pos.x / GameConfig.tileSize).floor();
  int _tileY(Vec2 pos) => (pos.y / GameConfig.tileSize).floor();
}
