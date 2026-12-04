import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/vec.dart';

/// Test helper: builds a [Level] from ASCII rows.
///
/// `.` floor, `#` wall, `r` rock, `t` tree.
Level levelFromRows(
  List<String> rows, {
  Vec2 spawnA = const Vec2(12, 12),
  Vec2 spawnB = const Vec2(20, 12),
}) {
  final int height = rows.length;
  final int width = rows.first.length;
  final List<int> tiles = List<int>.filled(width * height, Tile.floor.index);
  for (int y = 0; y < height; y++) {
    for (int x = 0; x < width; x++) {
      final String char = rows[y][x];
      switch (char) {
        case '#':
          tiles[y * width + x] = Tile.wall.index;
        case 'r':
          tiles[y * width + x] = Tile.rock.index;
        case 't':
          tiles[y * width + x] = Tile.tree.index;
        default:
          tiles[y * width + x] = Tile.floor.index;
      }
    }
  }
  return Level(
    seed: 1,
    layoutSeed: 1,
    width: width,
    height: height,
    tiles: tiles,
    decor: const <Decor>[],
    spawnA: spawnA,
    spawnB: spawnB,
  );
}
