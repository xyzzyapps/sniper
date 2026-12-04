import 'package:sniper/src/core/vec.dart';

/// A travelling rifle round. Bullets are simulated with substeps so they can
/// never tunnel through an 8px wall at their speed.
class Bullet {
  Bullet({
    required this.pos,
    required this.vel,
    required this.owner,
    required this.life,
  });

  Vec2 pos;
  final Vec2 vel;
  final int owner;
  double life;
  bool dead = false;
}
