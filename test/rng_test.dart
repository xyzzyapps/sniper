import 'package:sniper/src/core/rng.dart';
import 'package:test/test.dart';

void main() {
  group('Rng', () {
    test('is deterministic for the same seed', () {
      final Rng a = Rng(12345);
      final Rng b = Rng(12345);
      for (int i = 0; i < 100; i++) {
        expect(a.nextUint32(), b.nextUint32());
      }
    });

    test('different seeds diverge', () {
      final Rng a = Rng(1);
      final Rng b = Rng(2);
      bool differs = false;
      for (int i = 0; i < 20; i++) {
        if (a.nextUint32() != b.nextUint32()) differs = true;
      }
      expect(differs, isTrue);
    });

    test('range stays within bounds', () {
      final Rng rng = Rng(99);
      for (int i = 0; i < 1000; i++) {
        final int value = rng.range(-3, 4);
        expect(value, greaterThanOrEqualTo(-3));
        expect(value, lessThan(4));
      }
    });

    test('range with an empty span returns the lower bound', () {
      final Rng rng = Rng(4);
      expect(rng.range(7, 7), 7);
    });

    test('nextDouble is in [0, 1)', () {
      final Rng rng = Rng(7);
      for (int i = 0; i < 1000; i++) {
        final double value = rng.nextDouble();
        expect(value, greaterThanOrEqualTo(0));
        expect(value, lessThan(1));
      }
    });

    test('zero seed is remapped to avoid a stuck generator', () {
      final Rng rng = Rng(0);
      final int first = rng.nextUint32();
      final int second = rng.nextUint32();
      expect(first, isNot(0));
      expect(second, isNot(first));
    });
  });
}
