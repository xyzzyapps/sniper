import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/los.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:test/test.dart';

import 'support/level_builder.dart';

void main() {
  group('line of sight', () {
    test('clear open ground is visible', () {
      final Level level = levelFromRows(<String>[
        '..........',
        '..........',
        '..........',
        '..........',
      ]);
      expect(
        hasLineOfSight(level, const Vec2(4, 16), const Vec2(72, 16)),
        isTrue,
      );
    });

    test('a rock blocks the ray', () {
      final Level level = levelFromRows(<String>[
        '..........',
        '....r.....',
        '..........',
        '..........',
      ]);
      expect(
        hasLineOfSight(level, const Vec2(4, 12), const Vec2(72, 12)),
        isFalse,
      );
    });

    test('rays above and below a blocker still pass', () {
      final Level level = levelFromRows(<String>[
        '..........',
        '....r.....',
        '..........',
        '..........',
      ]);
      expect(
        hasLineOfSight(level, const Vec2(4, 4), const Vec2(72, 4)),
        isTrue,
      );
      expect(
        hasLineOfSight(level, const Vec2(4, 28), const Vec2(72, 28)),
        isTrue,
      );
    });

    test('borders block sight', () {
      final Level level = levelFromRows(<String>[
        '#####',
        '#...#',
        '#...#',
        '#...#',
        '#####',
      ]);
      expect(
        hasLineOfSight(level, const Vec2(20, 20), const Vec2(28, 20)),
        isTrue,
      );
      expect(
        hasLineOfSight(level, const Vec2(20, 20), const Vec2(4, 4)),
        isFalse,
      );
    });

    test('same point is visible', () {
      final Level level = levelFromRows(<String>['..', '..']);
      expect(hasLineOfSight(level, const Vec2(4, 4), const Vec2(4, 4)), isTrue);
    });
  });
}
