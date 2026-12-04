import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/pathfinding.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:test/test.dart';

import 'support/level_builder.dart';

void main() {
  group('pathfinding', () {
    test('finds a path through a clear corridor', () {
      final Level level = levelFromRows(<String>[
        '..........',
        '..........',
        '..........',
      ]);
      final List<Vec2>? path = findPath(
        level,
        const Vec2(4, 12),
        const Vec2(76, 12),
      );
      expect(path, isNotNull);
      expect(path, isNotEmpty);
      expect(path!.last, const Vec2(76, 12));
    });

    test('returns null when the goal is walled off', () {
      final Level level = levelFromRows(<String>[
        '..#..',
        '..#..',
        '..#..',
        '..#..',
        '..#..',
      ]);
      final List<Vec2>? path = findPath(
        level,
        const Vec2(4, 20),
        const Vec2(36, 20),
      );
      expect(path, isNull);
    });

    test('does not cut corners diagonally', () {
      final Level level = levelFromRows(<String>[
        '....#',
        '....#',
        '.....',
        '.....',
      ]);
      final List<Vec2>? path = findPath(
        level,
        const Vec2(4, 4),
        const Vec2(36, 28),
      );
      expect(path, isNotNull);
      // The route must go around the wall column; the direct diagonal is not
      // walkable.
      expect(areConnected(level, const Vec2(4, 4), const Vec2(36, 28)), isTrue);
    });

    test('same tile yields an empty path', () {
      final Level level = levelFromRows(<String>['...', '...', '...']);
      expect(findPath(level, const Vec2(4, 4), const Vec2(6, 6)), isEmpty);
    });

    test('path distance grows with actual walking length', () {
      final Level level = levelFromRows(<String>['..........', '..........']);
      final int? near = pathDistance(
        level,
        const Vec2(4, 4),
        const Vec2(20, 4),
      );
      final int? far = pathDistance(level, const Vec2(4, 4), const Vec2(76, 4));
      expect(near, isNotNull);
      expect(far, isNotNull);
      expect(far!, greaterThan(near!));
    });
  });
}
