import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/vec.dart';

/// Terrain kinds stored one byte per tile.
enum Tile { floor, rock, wall, tree }

extension TileInfo on Tile {
  /// Solid tiles stop soldiers, bullets and line of sight.
  bool get solid => this != Tile.floor;

  bool get isCover =>
      this == Tile.rock || this == Tile.wall || this == Tile.tree;

  String get label {
    switch (this) {
      case Tile.floor:
        return 'floor';
      case Tile.rock:
        return 'rock';
      case Tile.wall:
        return 'wall';
      case Tile.tree:
        return 'tree';
    }
  }
}

/// Purely decorative ground details. They never affect gameplay.
enum DecorKind { grass, flower, pebble, rubble, crater, bones, debris, track }

class Decor {
  const Decor(this.kind, this.pos);

  final DecorKind kind;

  /// World-pixel position inside the arena.
  final Vec2 pos;
}

/// Immutable arena layout for one round.
class Level {
  Level({
    required this.seed,
    required this.layoutSeed,
    required this.width,
    required this.height,
    required this.tiles,
    required this.decor,
    required this.spawnA,
    required this.spawnB,
  });

  /// Seed requested by the game. Stable across generation attempts.
  final int seed;

  /// Seed actually used to build this layout (may differ after retries).
  final int layoutSeed;

  final int width;
  final int height;

  /// Row-major [Tile] indices, [width] * [height] bytes.
  final List<int> tiles;

  final List<Decor> decor;

  /// Pixel positions of the two mirrored spawn points.
  final Vec2 spawnA;
  final Vec2 spawnB;

  static const int tileSize = GameConfig.tileSize;

  int indexOf(int tx, int ty) => ty * width + tx;

  Tile tileAt(int tx, int ty) {
    if (tx < 0 || ty < 0 || tx >= width || ty >= height) return Tile.wall;
    return Tile.values[tiles[indexOf(tx, ty)]];
  }

  bool isSolidTile(int tx, int ty) => tileAt(tx, ty).solid;

  bool isFloorTile(int tx, int ty) => tileAt(tx, ty) == Tile.floor;

  /// World-pixel query. Anything outside the arena counts as solid wall.
  bool isSolidAt(double x, double y) {
    if (x < 0 || y < 0 || x >= width * tileSize || y >= height * tileSize) {
      return true;
    }
    return tileAt((x / tileSize).floor(), (y / tileSize).floor()).solid;
  }

  Tile tileAtWorld(double x, double y) {
    if (x < 0 || y < 0 || x >= width * tileSize || y >= height * tileSize) {
      return Tile.wall;
    }
    return tileAt((x / tileSize).floor(), (y / tileSize).floor());
  }

  /// Center of a tile in arena pixel coordinates.
  Vec2 tileCenter(int tx, int ty) =>
      Vec2(tx * tileSize + tileSize / 2, ty * tileSize + tileSize / 2);

  int get interiorWidth => width - 2;
  int get interiorHeight => height - 2;

  int countTiles(Tile kind) {
    int total = 0;
    for (final int t in tiles) {
      if (t == kind.index) total++;
    }
    return total;
  }

  int get coverCount {
    int total = 0;
    for (final int t in tiles) {
      if (Tile.values[t].isCover) total++;
    }
    return total;
  }

  /// Debug helper: one character per tile.
  List<String> debugRows() {
    const Map<Tile, String> glyphs = <Tile, String>{
      Tile.floor: '.',
      Tile.rock: 'r',
      Tile.wall: '#',
      Tile.tree: 't',
    };
    return List<String>.generate(
      height,
      (int ty) => List<String>.generate(
        width,
        (int tx) => glyphs[tileAt(tx, ty)]!,
      ).join(),
    );
  }
}
