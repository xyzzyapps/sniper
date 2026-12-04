import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/vec.dart';

/// True when a circle centered at [center] overlaps any solid tile.
bool circleOverlapsSolid(Level level, Vec2 center, double radius) {
  const int tile = GameConfig.tileSize;
  final int minTx = ((center.x - radius) / tile).floor();
  final int maxTx = ((center.x + radius) / tile).floor();
  final int minTy = ((center.y - radius) / tile).floor();
  final int maxTy = ((center.y + radius) / tile).floor();

  for (int ty = minTy; ty <= maxTy; ty++) {
    for (int tx = minTx; tx <= maxTx; tx++) {
      if (!level.isSolidTile(tx, ty)) continue;
      final double rx = tx * tile.toDouble();
      final double ry = ty * tile.toDouble();
      final double nx = center.x.clamp(rx, rx + tile);
      final double ny = center.y.clamp(ry, ry + tile);
      final double dx = center.x - nx;
      final double dy = center.y - ny;
      if (dx * dx + dy * dy < radius * radius) return true;
    }
  }
  return false;
}

/// Moves a circle through the level, sliding along walls.
///
/// Axes are resolved independently so diagonal input keeps gliding along a
/// wall instead of sticking to it. Sub-steps prevent tunnelling at high speed.
Vec2 moveCircle(Level level, Vec2 position, Vec2 delta, double radius) {
  Vec2 result = position;
  final int steps = (delta.length / 1.5).ceil().clamp(1, 16);
  final Vec2 step = delta * (1.0 / steps);
  for (int i = 0; i < steps; i++) {
    if (step.x != 0) {
      final Vec2 candidate = result.withX(result.x + step.x);
      if (!circleOverlapsSolid(level, candidate, radius)) result = candidate;
    }
    if (step.y != 0) {
      final Vec2 candidate = result.withY(result.y + step.y);
      if (!circleOverlapsSolid(level, candidate, radius)) result = candidate;
    }
  }
  return result;
}

bool circlesOverlap(Vec2 a, double radiusA, Vec2 b, double radiusB) {
  final double dx = a.x - b.x;
  final double dy = a.y - b.y;
  final double r = radiusA + radiusB;
  return dx * dx + dy * dy <= r * r;
}
