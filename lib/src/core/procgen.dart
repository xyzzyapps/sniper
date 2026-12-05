import 'dart:collection';

import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/los.dart';
import 'package:sniper/src/core/rng.dart';
import 'package:sniper/src/core/vec.dart';

/// Builds fair, mirrored, procedurally generated arenas.
///
/// Design goals:
/// - Both soldiers get identical cover because the map is mirrored left/right.
/// - Spawn points are never in direct line of sight, so every round opens with
///   a repositioning phase.
/// - The floor graph between spawns is connected, so neither player can be
///   walled in.
/// - Cover clusters sit within a few tiles of each spawn, so the reload window
///   always has somewhere useful to hide.
abstract final class LevelGenerator {
  static const int width = GameConfig.arenaTilesX;
  static const int height = GameConfig.arenaTilesY;

  /// Number of layouts attempted before falling back to a known-good arena.
  static const int maxAttempts = 250;

  static Level generate(int seed) {
    for (int attempt = 0; attempt < maxAttempts; attempt++) {
      final int layoutSeed = _mix(seed, attempt);
      final Level level = _build(seed, layoutSeed);
      if (_validate(level)) return level;
    }
    return _fallback(seed);
  }

  /// Avalanches the requested seed together with the attempt counter so a
  /// rejected layout produces a completely different next candidate.
  static int _mix(int seed, int attempt) {
    int x = (seed ^ (attempt * 0x9E3779B9)) & 0xFFFFFFFF;
    x ^= x >> 16;
    x = (x * 0x7FEB352D) & 0xFFFFFFFF;
    x ^= x >> 15;
    x = (x * 0x846CA68B) & 0xFFFFFFFF;
    x ^= x >> 16;
    return x == 0 ? 1 : x;
  }

  static Level _build(int seed, int layoutSeed) {
    final Rng rng = Rng(layoutSeed);
    final List<int> tiles = List<int>.filled(width * height, Tile.floor.index);

    // Solid arena border.
    for (int tx = 0; tx < width; tx++) {
      tiles[_index(tx, 0)] = Tile.wall.index;
      tiles[_index(tx, height - 1)] = Tile.wall.index;
    }
    for (int ty = 0; ty < height; ty++) {
      tiles[_index(0, ty)] = Tile.wall.index;
      tiles[_index(width - 1, ty)] = Tile.wall.index;
    }

    // Spawn row is mirrored so both players always have the same sight lines.
    final int spawnRow = height ~/ 2 - 4 + rng.range(0, 9);

    _buildCentralRuin(tiles, rng, spawnRow);

    // Mirrored rock clusters on the left half. The larger arena needs denser
    // cover so the centre does not become one long open lane.
    final int halfWidth = width ~/ 2;
    final int clusterCount = 9 + rng.range(0, 5); // 9..13 per half
    for (int i = 0; i < clusterCount; i++) {
      final int tx = 1 + rng.range(0, halfWidth - 2);
      final int ty = 1 + rng.range(0, height - 2);
      final int shape = rng.range(0, 5);
      _placeRockShape(tiles, tx, ty, shape);
    }

    // A few trees, mirrored.
    final int treeCount = 1 + (rng.chance(0.3) ? 1 : 0);
    for (int i = 0; i < treeCount; i++) {
      final int tx = 1 + rng.range(0, halfWidth - 2);
      final int ty = 2 + rng.range(0, height - 4);
      _setMirrored(tiles, tx, ty, Tile.tree, onlyOnFloor: true);
    }

    // Guaranteed breathing room around both spawn tiles.
    _clearSpawn(tiles, 2, spawnRow);
    _clearSpawn(tiles, width - 3, spawnRow);

    final List<Decor> decor = _buildDecor(rng, tiles, spawnRow);

    return Level(
      seed: seed,
      layoutSeed: layoutSeed,
      width: width,
      height: height,
      tiles: tiles,
      decor: decor,
      spawnA: _tileCenter(2, spawnRow),
      spawnB: _tileCenter(width - 3, spawnRow),
    );
  }

  /// Central ruin: built on the left half and mirrored, which leaves a
  /// symmetric gate around the middle of the arena.
  static void _buildCentralRuin(List<int> tiles, Rng rng, int row) {
    final int blockerX = width ~/ 2 - 2;
    int style = rng.range(0, 4);
    if (style == 3 && (row < 4 || row > height - 5)) {
      // The compound needs two rows of clearance above and below.
      style = 1;
    }
    final List<Vec2> cells = <Vec2>[];

    // Always block the straight spawn-to-spawn line.
    cells.add(Vec2(blockerX.toDouble(), row.toDouble()));

    switch (style) {
      case 0:
        // Long broken wall.
        for (int dy = -2; dy <= 2; dy++) {
          if (dy == 1) continue;
          cells.add(Vec2(blockerX.toDouble(), (row + dy).toDouble()));
        }
      case 1:
        // Angled bunker.
        for (int dy = -2; dy <= 2; dy++) {
          if (dy == 0) continue;
          cells.add(Vec2(blockerX.toDouble(), (row + dy).toDouble()));
        }
        cells.add(Vec2((blockerX - 1).toDouble(), (row - 3).toDouble()));
        cells.add(Vec2((blockerX - 1).toDouble(), (row + 3).toDouble()));
      case 2:
        // Gate posts.
        cells.add(Vec2(blockerX.toDouble(), (row - 2).toDouble()));
        cells.add(Vec2(blockerX.toDouble(), (row + 2).toDouble()));
        cells.add(Vec2((blockerX - 1).toDouble(), (row - 3).toDouble()));
        cells.add(Vec2((blockerX - 1).toDouble(), (row + 3).toDouble()));
      case 3:
        // Rectangular compound: side walls plus top and bottom walls, with a
        // central gate and boulder.
        for (int dy = -1; dy <= 1; dy++) {
          cells.add(Vec2((blockerX - 1).toDouble(), (row + dy).toDouble()));
        }
        for (int dx = blockerX - 1; dx <= blockerX; dx++) {
          cells.add(Vec2(dx.toDouble(), (row - 2).toDouble()));
          cells.add(Vec2(dx.toDouble(), (row + 2).toDouble()));
        }
    }

    for (final Vec2 cell in cells) {
      final int tx = cell.x.toInt();
      final int ty = cell.y.toInt();
      if (ty < 2 || ty > height - 3) continue;
      if (tx < 1 || tx > width ~/ 2 - 1) continue;
      _setMirrored(tiles, tx, ty, Tile.wall, onlyOnFloor: true);
    }

    if (style == 3) {
      _setMirrored(tiles, blockerX + 1, row, Tile.rock, onlyOnFloor: true);
    }
  }

  static void _placeRockShape(List<int> tiles, int tx, int ty, int shape) {
    final List<Vec2> offsets;
    switch (shape) {
      case 0:
        offsets = <Vec2>[Vec2.zero];
      case 1:
        offsets = <Vec2>[Vec2.zero, const Vec2(1, 0)];
      case 2:
        offsets = <Vec2>[Vec2.zero, const Vec2(0, 1)];
      case 3:
        offsets = <Vec2>[Vec2.zero, const Vec2(0, 1), const Vec2(1, 1)];
      default:
        offsets = <Vec2>[
          Vec2.zero,
          const Vec2(1, 0),
          const Vec2(0, 1),
          const Vec2(1, 1),
        ];
    }
    for (final Vec2 offset in offsets) {
      final int x = tx + offset.x.toInt();
      final int y = ty + offset.y.toInt();
      if (x >= width - 1 || y >= height - 1) continue;
      _setMirrored(tiles, x, y, Tile.rock, onlyOnFloor: true);
    }
  }

  /// Writes a tile and its horizontal mirror. Only floor tiles are replaced
  /// when [onlyOnFloor] is set, which keeps borders and ruins intact.
  static void _setMirrored(
    List<int> tiles,
    int tx,
    int ty,
    Tile tile, {
    bool onlyOnFloor = false,
  }) {
    if (tx < 1 || tx > width - 2 || ty < 1 || ty > height - 2) return;
    final int mirrorX = width - 1 - tx;
    for (final int x in <int>{tx, mirrorX}) {
      final int index = _index(x, ty);
      if (onlyOnFloor && tiles[index] != Tile.floor.index) continue;
      tiles[index] = tile.index;
    }
  }

  static void _clearSpawn(List<int> tiles, int sx, int sy) {
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -1; dx <= 1; dx++) {
        final int tx = sx + dx;
        final int ty = sy + dy;
        if (tx < 1 || tx > width - 2 || ty < 1 || ty > height - 2) continue;
        tiles[_index(tx, ty)] = Tile.floor.index;
      }
    }
  }

  static List<Decor> _buildDecor(Rng rng, List<int> tiles, int spawnRow) {
    final List<Decor> decor = <Decor>[];
    final List<DecorKind> kinds = <DecorKind>[
      DecorKind.grass,
      DecorKind.grass,
      DecorKind.grass,
      DecorKind.grass,
      DecorKind.pebble,
      DecorKind.pebble,
      DecorKind.rubble,
      DecorKind.rubble,
      DecorKind.flower,
      DecorKind.debris,
      DecorKind.track,
      DecorKind.crater,
      DecorKind.bones,
    ];

    for (int i = 0; i < 70; i++) {
      final int tx = 1 + rng.range(0, width - 2);
      final int ty = 1 + rng.range(0, height - 2);
      if (tiles[_index(tx, ty)] != Tile.floor.index) continue;
      // Keep the spawn tiles clean and readable.
      if ((tx - 2).abs() <= 1 && (ty - spawnRow).abs() <= 1) continue;
      if ((tx - (width - 3)).abs() <= 1 && (ty - spawnRow).abs() <= 1) continue;
      final DecorKind kind = kinds[rng.range(0, kinds.length)];
      final double px = (tx * GameConfig.tileSize + 2 + rng.range(0, 5))
          .toDouble();
      final double py = (ty * GameConfig.tileSize + 3 + rng.range(0, 4))
          .toDouble();
      decor.add(Decor(kind, Vec2(px, py)));
    }
    return decor;
  }

  static bool _validate(Level level) {
    final int rowA = (level.spawnA.y / GameConfig.tileSize).floor();
    final int rowB = (level.spawnB.y / GameConfig.tileSize).floor();
    final int colA = (level.spawnA.x / GameConfig.tileSize).floor();
    final int colB = (level.spawnB.x / GameConfig.tileSize).floor();

    if (level.isSolidTile(colA, rowA) || level.isSolidTile(colB, rowB)) {
      return false;
    }

    // Fair cover budget. Border walls do not count.
    int interiorCover = 0;
    for (int ty = 1; ty < height - 1; ty++) {
      for (int tx = 1; tx < width - 1; tx++) {
        if (level.isSolidTile(tx, ty)) interiorCover++;
      }
    }
    if (interiorCover < 40 || interiorCover > 150) return false;

    // Both spawns must have at least two exits.
    if (_openNeighbours(level, colA, rowA) < 2) return false;
    if (_openNeighbours(level, colB, rowB) < 2) return false;

    // There must be usable cover near each spawn.
    if (!_hasCoverNear(level, colA, rowA)) return false;
    if (!_hasCoverNear(level, colB, rowB)) return false;

    // Never start the round with a clean shot.
    if (hasLineOfSight(level, level.spawnA, level.spawnB)) return false;

    // Both soldiers must be able to walk to each other.
    if (!_isConnected(level, colA, rowA, colB, rowB)) return false;

    // Reject arenas where one side is a huge open field (boring duels). The
    // larger 24x20 arena tolerates a little more open space than the old
    // 16x14 layout while still keeping cover density meaningful.
    if (_openAreaRatio(level) > 0.86) return false;

    return true;
  }

  static int _openNeighbours(Level level, int tx, int ty) {
    int open = 0;
    const List<Vec2> dirs = <Vec2>[Vec2.up, Vec2.down, Vec2.left, Vec2.right];
    for (final Vec2 dir in dirs) {
      if (!level.isSolidTile(tx + dir.x.toInt(), ty + dir.y.toInt())) open++;
    }
    return open;
  }

  static bool _hasCoverNear(Level level, int tx, int ty) {
    for (int dy = -4; dy <= 4; dy++) {
      for (int dx = -4; dx <= 4; dx++) {
        final int x = tx + dx;
        final int y = ty + dy;
        if (x < 1 || x > width - 2 || y < 1 || y > height - 2) continue;
        if (level.isSolidTile(x, y)) return true;
      }
    }
    return false;
  }

  static bool _isConnected(Level level, int ax, int ay, int bx, int by) {
    final Queue<int> open = Queue<int>();
    final Set<int> seen = <int>{};
    final int start = _index(ax, ay);
    final int goal = _index(bx, by);
    open.add(start);
    seen.add(start);

    while (open.isNotEmpty) {
      final int current = open.removeFirst();
      if (current == goal) return true;
      final int cx = current % width;
      final int cy = current ~/ width;
      for (final Vec2 dir in const <Vec2>[
        Vec2.up,
        Vec2.down,
        Vec2.left,
        Vec2.right,
      ]) {
        final int nx = cx + dir.x.toInt();
        final int ny = cy + dir.y.toInt();
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        if (level.isSolidTile(nx, ny)) continue;
        final int next = _index(nx, ny);
        if (seen.add(next)) open.add(next);
      }
    }
    return false;
  }

  static double _openAreaRatio(Level level) {
    int floor = 0;
    for (int ty = 1; ty < height - 1; ty++) {
      for (int tx = 1; tx < width - 1; tx++) {
        if (!level.isSolidTile(tx, ty)) floor++;
      }
    }
    return floor / (interiorWidth * interiorHeight);
  }

  static const int interiorWidth = width - 2;
  static const int interiorHeight = height - 2;

  static Level _fallback(int seed) {
    final List<int> tiles = List<int>.filled(width * height, Tile.floor.index);
    for (int tx = 0; tx < width; tx++) {
      tiles[_index(tx, 0)] = Tile.wall.index;
      tiles[_index(tx, height - 1)] = Tile.wall.index;
    }
    for (int ty = 0; ty < height; ty++) {
      tiles[_index(0, ty)] = Tile.wall.index;
      tiles[_index(width - 1, ty)] = Tile.wall.index;
    }

    final int row = height ~/ 2;
    final int blockerX = width ~/ 2 - 2;
    for (int dy = -2; dy <= 2; dy++) {
      _setMirrored(tiles, blockerX, row + dy, Tile.wall);
    }
    _setMirrored(tiles, 4, 5, Tile.rock);
    _setMirrored(tiles, 4, height - 6, Tile.rock);
    _setMirrored(tiles, 5, 5, Tile.rock);
    _setMirrored(tiles, 3, 6, Tile.rock);
    _setMirrored(tiles, 3, height - 7, Tile.rock);
    _setMirrored(tiles, blockerX - 1, 4, Tile.rock);
    _setMirrored(tiles, blockerX - 1, height - 5, Tile.rock);
    _setMirrored(tiles, blockerX - 2, 6, Tile.rock);
    _setMirrored(tiles, blockerX - 2, height - 7, Tile.rock);
    _setMirrored(tiles, blockerX - 2, 3, Tile.tree);
    _setMirrored(tiles, blockerX - 2, height - 4, Tile.tree);
    _setMirrored(tiles, 7, 4, Tile.tree);
    _setMirrored(tiles, 7, height - 5, Tile.tree);
    _setMirrored(tiles, blockerX - 1, row - 3, Tile.wall);
    _setMirrored(tiles, blockerX - 1, row + 3, Tile.wall);
    _setMirrored(tiles, 6, row - 2, Tile.rock);
    _setMirrored(tiles, 6, row + 2, Tile.rock);
    _clearSpawn(tiles, 2, row);
    _clearSpawn(tiles, width - 3, row);

    final Rng rng = Rng(seed ^ 0x5EED);
    return Level(
      seed: seed,
      layoutSeed: seed,
      width: width,
      height: height,
      tiles: tiles,
      decor: _buildDecor(rng, tiles, row),
      spawnA: _tileCenter(2, row),
      spawnB: _tileCenter(width - 3, row),
    );
  }

  static int _index(int tx, int ty) => ty * width + tx;

  static Vec2 _tileCenter(int tx, int ty) => Vec2(
    tx * GameConfig.tileSize + GameConfig.tileSize / 2,
    ty * GameConfig.tileSize + GameConfig.tileSize / 2,
  );
}
