import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/los.dart';
import 'package:sniper/src/core/pathfinding.dart';
import 'package:sniper/src/core/procgen.dart';
import 'package:test/test.dart';

void main() {
  group('LevelGenerator', () {
    test('generation is deterministic', () {
      final Level a = LevelGenerator.generate(424242);
      final Level b = LevelGenerator.generate(424242);
      expect(a.tiles, b.tiles);
      expect(a.spawnA, b.spawnA);
      expect(a.spawnB, b.spawnB);
      expect(a.layoutSeed, b.layoutSeed);
      expect(a.decor.length, b.decor.length);
    });

    test('different seeds produce different layouts', () {
      final Level a = LevelGenerator.generate(1);
      final Level b = LevelGenerator.generate(2);
      expect(a.tiles, isNot(equals(b.tiles)));
    });

    test('arena invariants hold across many seeds', () {
      for (int seed = 0; seed < 400; seed++) {
        final Level level = LevelGenerator.generate(seed);
        final String context = 'seed=$seed\n${level.debugRows().join('\n')}';

        expect(level.width, GameConfig.arenaTilesX, reason: context);
        expect(level.height, GameConfig.arenaTilesY, reason: context);
        expect(level.seed, seed);

        // Solid border.
        for (int x = 0; x < level.width; x++) {
          expect(level.isSolidTile(x, 0), isTrue, reason: context);
          expect(
            level.isSolidTile(x, level.height - 1),
            isTrue,
            reason: context,
          );
        }
        for (int y = 0; y < level.height; y++) {
          expect(level.isSolidTile(0, y), isTrue, reason: context);
          expect(
            level.isSolidTile(level.width - 1, y),
            isTrue,
            reason: context,
          );
        }

        // Symmetric layout and spawns.
        for (int y = 0; y < level.height; y++) {
          for (int x = 0; x < level.width; x++) {
            expect(
              level.tileAt(x, y),
              level.tileAt(level.width - 1 - x, y),
              reason: 'asymmetry at $x,$y $context',
            );
          }
        }
        expect(level.spawnA.y, level.spawnB.y, reason: context);
        expect(
          level.spawnA.x + level.spawnB.x,
          level.width * Level.tileSize.toDouble(),
          reason: context,
        );

        // Spawn rooms are clear.
        final int ax = (level.spawnA.x / Level.tileSize).floor();
        final int ay = (level.spawnA.y / Level.tileSize).floor();
        final int bx = (level.spawnB.x / Level.tileSize).floor();
        final int by = (level.spawnB.y / Level.tileSize).floor();
        for (int dy = -1; dy <= 1; dy++) {
          for (int dx = -1; dx <= 1; dx++) {
            expect(
              level.isSolidTile(ax + dx, ay + dy),
              isFalse,
              reason: context,
            );
            expect(
              level.isSolidTile(bx + dx, by + dy),
              isFalse,
              reason: context,
            );
          }
        }

        // A walking route exists.
        expect(
          areConnected(level, level.spawnA, level.spawnB),
          isTrue,
          reason: 'disconnected $context',
        );

        // Cover exists and the round does not open with a clean shot.
        expect(level.coverCount, greaterThan(25), reason: context);
        expect(
          hasLineOfSight(level, level.spawnA, level.spawnB),
          isFalse,
          reason: 'spawns see each other $context',
        );
      }
    });

    test('both halves receive equivalent cover', () {
      for (int seed = 0; seed < 100; seed++) {
        final Level level = LevelGenerator.generate(seed);
        for (int y = 0; y < level.height; y++) {
          for (int x = 0; x < level.width ~/ 2; x++) {
            expect(
              level.tileAt(x, y),
              level.tileAt(level.width - 1 - x, y),
              reason: 'seed=$seed',
            );
          }
        }
      }
    });
  });
}
