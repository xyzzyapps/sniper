import 'package:sniper/src/core/vec.dart';

/// Short-lived cosmetic particle produced by shots, impacts and deaths.
class Particle {
  Particle({
    required this.pos,
    required this.vel,
    required this.life,
    required this.color,
    this.gravity = 0,
    this.size = 1,
  }) : maxLife = life;

  Vec2 pos;
  Vec2 vel;
  double life;
  final double maxLife;
  final int color;
  final double gravity;
  final int size;

  bool get dead => life <= 0;

  void update(double dt) {
    pos = pos + vel * dt;
    vel = vel + Vec2(0, gravity) * dt;
    vel = vel * 0.94;
    life -= dt;
  }
}
