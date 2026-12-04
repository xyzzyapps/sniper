/// Deterministic xorshift32 random number generator.
///
/// Every procedural arena and every AI decision runs on this generator, so a
/// seed plus an input log is enough to reproduce a session exactly.
class Rng {
  Rng(int seed)
    : _state = (seed & 0xFFFFFFFF) == 0 ? 0x9E3779B9 : seed & 0xFFFFFFFF;

  int _state;

  int get state => _state;

  /// Next unsigned 32-bit value.
  int nextUint32() {
    int x = _state;
    x ^= (x << 13) & 0xFFFFFFFF;
    x ^= x >> 17;
    x ^= (x << 5) & 0xFFFFFFFF;
    _state = x & 0xFFFFFFFF;
    return _state;
  }

  /// Uniform double in [0, 1).
  double nextDouble() => (nextUint32() >> 8) / 16777216.0;

  /// Uniform integer in [min, maxExclusive).
  int range(int min, int maxExclusive) {
    if (maxExclusive <= min) return min;
    return min + nextUint32() % (maxExclusive - min);
  }

  /// True with probability [p].
  bool chance(double p) => nextDouble() < p;

  T pick<T>(List<T> values) => values[range(0, values.length)];

  /// Fisher-Yates shuffle, deterministic for this generator.
  void shuffle<T>(List<T> values) {
    for (int i = values.length - 1; i > 0; i--) {
      final int j = range(0, i + 1);
      final T tmp = values[i];
      values[i] = values[j];
      values[j] = tmp;
    }
  }

  /// Returns a new seed derived from this generator.
  int nextSeed() => nextUint32();
}
