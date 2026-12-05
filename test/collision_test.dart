import 'package:sniper/src/core/collision.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:test/test.dart';

import 'support/level_builder.dart';

void main() {
  group('collision', () {
    test('detects a circle overlapping a wall', () {
      final Level level = levelFromRows(<String>['.....', '..#..', '.....']);
      expect(circleOverlapsSolid(level, const Vec2(20, 12), 2.5), isTrue);
      expect(circleOverlapsSolid(level, const Vec2(20, 3), 2.5), isFalse);
    });

    test('bullet-radius circles cannot clip a wall corner', () {
      final Level level = levelFromRows(<String>['.....', '..#..', '.....']);
      final Vec2 corner = const Vec2(16.6, 16.6);
      expect(level.isSolidAt(corner.x, corner.y), isFalse);
      expect(circleOverlapsSolid(level, corner, 1.1), isTrue);
    });

    test('treats everything outside the arena as solid', () {
      final Level level = levelFromRows(<String>['...', '...', '...']);
      expect(circleOverlapsSolid(level, const Vec2(-2, 8), 2.5), isTrue);
      expect(circleOverlapsSolid(level, const Vec2(8, 8), 2.5), isFalse);
    });

    test('moving into a wall stops the circle', () {
      final Level level = levelFromRows(<String>[
        '#######',
        '.......',
        '.......',
        '#######',
      ]);
      final Vec2 start = const Vec2(20, 20);
      final Vec2 moved = moveCircle(level, start, const Vec2(0, -20), 2.5);
      expect(moved.y, lessThan(start.y));
      expect(moved.y, greaterThan(9.5));
      expect(circleOverlapsSolid(level, moved, 2.5), isFalse);
    });

    test('diagonal movement slides along a wall', () {
      final Level level = levelFromRows(<String>[
        '..........',
        '....#.....',
        '....#.....',
        '....#.....',
        '....#.....',
      ]);
      final Vec2 start = const Vec2(28, 12);
      final Vec2 moved = moveCircle(level, start, const Vec2(12, 12), 2.5);
      expect(moved.x, lessThanOrEqualTo(29.5));
      expect(moved.y, 24);
      expect(circleOverlapsSolid(level, moved, 2.5), isFalse);
    });

    test('movement through open ground is exact', () {
      final Level level = levelFromRows(<String>[
        '.........',
        '.........',
        '.........',
      ]);
      final Vec2 moved = moveCircle(
        level,
        const Vec2(20, 12),
        const Vec2(3, 4),
        2.5,
      );
      expect(moved.x, closeTo(23, 1e-9));
      expect(moved.y, closeTo(16, 1e-9));
    });

    test('circle overlap helper is inclusive at touching distance', () {
      expect(circlesOverlap(Vec2.zero, 1, const Vec2(2, 0), 1), isTrue);
      expect(circlesOverlap(Vec2.zero, 1, const Vec2(2.1, 0), 1), isFalse);
    });
  });
}
