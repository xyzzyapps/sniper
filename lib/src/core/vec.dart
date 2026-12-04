import 'dart:math' as math;

/// Small immutable 2D vector used by the whole simulation.
class Vec2 {
  const Vec2(this.x, this.y);

  static const Vec2 zero = Vec2(0, 0);
  static const Vec2 up = Vec2(0, -1);
  static const Vec2 down = Vec2(0, 1);
  static const Vec2 left = Vec2(-1, 0);
  static const Vec2 right = Vec2(1, 0);

  final double x;
  final double y;

  Vec2 operator +(Vec2 other) => Vec2(x + other.x, y + other.y);
  Vec2 operator -(Vec2 other) => Vec2(x - other.x, y - other.y);
  Vec2 operator *(double scalar) => Vec2(x * scalar, y * scalar);
  Vec2 operator -() => Vec2(-x, -y);

  double get length => math.sqrt(x * x + y * y);
  double get lengthSquared => x * x + y * y;
  bool get isZero => x == 0 && y == 0;

  double distanceTo(Vec2 other) => (this - other).length;

  Vec2 normalized() {
    final double len = length;
    if (len < 1e-9) return zero;
    return Vec2(x / len, y / len);
  }

  /// Snaps an arbitrary direction to the nearest of the eight compass
  /// directions. Diagonal components are normalised so movement speed is
  /// identical in every direction.
  Vec2 snapped8() {
    if (isZero) return zero;
    const double diagonalThreshold = 2.414213562373095; // tan(67.5 deg)
    final double ax = x.abs();
    final double ay = y.abs();
    if (ax > ay * diagonalThreshold) return Vec2(x.sign, 0);
    if (ay > ax * diagonalThreshold) return Vec2(0, y.sign);
    const double d = 0.7071067811865476; // 1 / sqrt(2)
    return Vec2(x.sign * d, y.sign * d);
  }

  Vec2 withX(double newX) => Vec2(newX, y);
  Vec2 withY(double newY) => Vec2(x, newY);

  @override
  String toString() => 'Vec2(${x.toStringAsFixed(1)}, ${y.toStringAsFixed(1)})';

  @override
  bool operator ==(Object other) =>
      other is Vec2 && other.x == x && other.y == y;

  @override
  int get hashCode => Object.hash(x, y);
}
