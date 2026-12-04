import 'dart:math' as math;

import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/vec.dart';

/// True when no solid tile blocks the straight line between [a] and [b].
///
/// The check uses dense sampling; at an 8px tile size a 1px step can never
/// skip a blocker even when the segment crosses a tile corner.
bool hasLineOfSight(Level level, Vec2 a, Vec2 b) {
  final double dx = b.x - a.x;
  final double dy = b.y - a.y;
  final double dist = math.sqrt(dx * dx + dy * dy);
  if (dist < 1e-6) return true;
  final int steps = (dist / 1.0).ceil();
  for (int i = 1; i < steps; i++) {
    final double t = i / steps;
    if (level.isSolidAt(a.x + dx * t, a.y + dy * t)) return false;
  }
  return true;
}

/// Returns all solid tile coordinates crossed by the segment (debug rendering).
List<Vec2> sightBlockers(Level level, Vec2 a, Vec2 b) {
  final List<Vec2> blockers = <Vec2>[];
  final double dx = b.x - a.x;
  final double dy = b.y - a.y;
  final double dist = math.sqrt(dx * dx + dy * dy);
  if (dist < 1e-6) return blockers;
  final int steps = (dist / 2.0).ceil();
  int lastX = -999;
  int lastY = -999;
  for (int i = 0; i <= steps; i++) {
    final double t = i / steps;
    final double px = a.x + dx * t;
    final double py = a.y + dy * t;
    final int tx = (px / Level.tileSize).floor();
    final int ty = (py / Level.tileSize).floor();
    if ((tx != lastX || ty != lastY) && level.isSolidTile(tx, ty)) {
      blockers.add(Vec2(tx.toDouble(), ty.toDouble()));
    }
    lastX = tx;
    lastY = ty;
  }
  return blockers;
}
