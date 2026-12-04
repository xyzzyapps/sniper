import 'dart:collection';

import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/vec.dart';

/// Tile coordinate pair used by pathfinding and AI planning.
class TilePos {
  const TilePos(this.x, this.y);

  final int x;
  final int y;

  Vec2 get center => Vec2(
    x * Level.tileSize + Level.tileSize / 2,
    y * Level.tileSize + Level.tileSize / 2,
  );

  @override
  bool operator ==(Object other) =>
      other is TilePos && other.x == x && other.y == y;

  @override
  int get hashCode => Object.hash(x, y);

  @override
  String toString() => 'TilePos($x, $y)';
}

/// Four-connected BFS path over walkable tiles.
///
/// Returns waypoint centers excluding the starting tile, or null when the
/// target is unreachable. The path is deterministic (neighbour order is
/// fixed), which keeps AI replays reproducible.
List<Vec2>? findPath(Level level, Vec2 from, Vec2 to) {
  final TilePos start = _tileOf(from);
  final TilePos goal = _tileOf(to);
  if (level.isSolidTile(start.x, start.y)) return null;
  if (level.isSolidTile(goal.x, goal.y)) return null;
  if (start == goal) return const <Vec2>[];

  final Queue<TilePos> open = Queue<TilePos>();
  final Map<TilePos, TilePos?> cameFrom = <TilePos, TilePos?>{start: null};
  open.add(start);

  bool found = false;
  while (open.isNotEmpty) {
    final TilePos current = open.removeFirst();
    if (current == goal) {
      found = true;
      break;
    }
    for (final TilePos next in _neighbours(level, current)) {
      if (cameFrom.containsKey(next)) continue;
      cameFrom[next] = current;
      open.add(next);
    }
  }

  if (!found) return null;

  final List<Vec2> reversed = <Vec2>[];
  TilePos? cursor = goal;
  while (cursor != null && cursor != start) {
    reversed.add(cursor.center);
    cursor = cameFrom[cursor];
  }
  return reversed.reversed.toList(growable: false);
}

/// True when a walking path exists between two world positions.
bool areConnected(Level level, Vec2 from, Vec2 to) =>
    findPath(level, from, to) != null;

/// BFS distance in tiles, useful for AI target ranking.
int? pathDistance(Level level, Vec2 from, Vec2 to) {
  final List<Vec2>? path = findPath(level, from, to);
  if (path == null) return null;
  return path.length;
}

Iterable<TilePos> _neighbours(Level level, TilePos tile) sync* {
  const List<Vec2> dirs = <Vec2>[Vec2.up, Vec2.down, Vec2.left, Vec2.right];
  for (final Vec2 dir in dirs) {
    final int nx = tile.x + dir.x.toInt();
    final int ny = tile.y + dir.y.toInt();
    if (nx < 0 || ny < 0 || nx >= level.width || ny >= level.height) continue;
    if (level.isSolidTile(nx, ny)) continue;
    yield TilePos(nx, ny);
  }
}

TilePos _tileOf(Vec2 world) => TilePos(
  (world.x / Level.tileSize).floor(),
  (world.y / Level.tileSize).floor(),
);
