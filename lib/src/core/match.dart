import 'dart:math' as math;

import 'package:sniper/src/core/bullet.dart';
import 'package:sniper/src/core/collision.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/events.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/los.dart';
import 'package:sniper/src/core/palette.dart';
import 'package:sniper/src/core/particle.dart';
import 'package:sniper/src/core/player_input.dart';
import 'package:sniper/src/core/procgen.dart';
import 'package:sniper/src/core/rng.dart';
import 'package:sniper/src/core/soldier.dart';
import 'package:sniper/src/core/vec.dart';

typedef LevelFactory = Level Function(int seed);

enum MatchPhase { intro, playing, roundOver, matchOver }

/// One complete best-of series. Owns the current arena, both soldiers, the
/// bullet/particle pools and the round state machine.
class Match {
  Match({
    required this.baseSeed,
    LevelFactory? levelFactory,
    int startingRound = 0,
    List<int>? startingScores,
  }) : _levelFactory = levelFactory ?? LevelGenerator.generate,
       scores = List<int>.of(startingScores ?? const <int>[0, 0]) {
    _beginRound(startingRound);
  }

  final int baseSeed;
  final LevelFactory _levelFactory;

  /// Scores indexed by player (0 = blue, 1 = red). Persist across rounds.
  final List<int> scores;

  late Level level;
  late int roundIndex;

  final List<Soldier> soldiers = <Soldier>[];
  final List<Bullet> bullets = <Bullet>[];
  final List<Particle> particles = <Particle>[];

  MatchPhase phase = MatchPhase.intro;
  double phaseTimer = 0;
  double roundClock = GameConfig.roundTime;

  int? roundWinner;
  int? matchWinner;

  final List<GameEvent> _events = <GameEvent>[];
  final Rng _fxRng = Rng(0x51A9E);

  double _shake = 0;

  int get roundNumber => roundIndex + 1;

  int get secondsLeft => roundClock <= 0 ? 0 : roundClock.ceil();

  /// Screen-shake strength in pixels, consumed by the renderer.
  double get shake => _shake;

  bool get isPlaying => phase == MatchPhase.playing;

  List<GameEvent> takeEvents() {
    final List<GameEvent> out = List<GameEvent>.of(_events);
    _events.clear();
    return out;
  }

  /// Advances the whole simulation by one fixed step.
  void update(double dt, PlayerInput p1, PlayerInput p2) {
    _shake = math.max(0, _shake - dt * 12);

    switch (phase) {
      case MatchPhase.intro:
        for (final Soldier s in soldiers) {
          s.tick(dt);
        }
        _updateParticles(dt);
        phaseTimer -= dt;
        if (phaseTimer <= 0) {
          phase = MatchPhase.playing;
        }
      case MatchPhase.playing:
        _updateSoldiers(dt, p1, p2);
        _updateBullets(dt);
        _updateParticles(dt);
        roundClock -= dt;
        if (roundClock <= 0 && phase == MatchPhase.playing) {
          _endRound(null);
        }
      case MatchPhase.roundOver:
        for (final Soldier s in soldiers) {
          s.tick(dt);
        }
        _updateParticles(dt);
        phaseTimer -= dt;
        if (phaseTimer <= 0) {
          if (matchWinner != null) {
            phase = MatchPhase.matchOver;
            _events.add(
              MatchEnded(matchWinner!, List<int>.unmodifiable(scores)),
            );
          } else {
            _beginRound(roundIndex + 1);
          }
        }
      case MatchPhase.matchOver:
        for (final Soldier s in soldiers) {
          s.tick(dt);
        }
        _updateParticles(dt);
    }
  }

  void _beginRound(int index) {
    roundIndex = index;
    final int seed = (baseSeed + index * 7919) & 0xFFFFFFFF;
    level = _levelFactory(seed);

    soldiers
      ..clear()
      ..add(Soldier(player: 0, pos: level.spawnA, aim: Vec2.right))
      ..add(Soldier(player: 1, pos: level.spawnB, aim: Vec2.left));

    bullets.clear();
    particles.clear();
    roundWinner = null;
    phase = MatchPhase.intro;
    phaseTimer = GameConfig.introTime;
    roundClock = GameConfig.roundTime;
    _shake = 0;
    _events.add(RoundStarted(roundNumber, level.seed));
  }

  void _updateSoldiers(double dt, PlayerInput p1, PlayerInput p2) {
    final List<PlayerInput> inputs = <PlayerInput>[p1, p2];
    for (int i = 0; i < soldiers.length; i++) {
      final Soldier soldier = soldiers[i];
      final bool wasReloading = soldier.reload > 0;
      soldier.tick(dt);
      if (wasReloading && soldier.reload <= 0 && soldier.alive) {
        _events.add(ReloadCompleted(i));
      }
      if (!soldier.alive) continue;

      final PlayerInput input = inputs[i];
      soldier.moving = false;

      if (input.hasMove) {
        final Vec2 direction = input.move.normalized();
        final Vec2 before = soldier.pos;
        soldier.pos = moveCircle(
          level,
          soldier.pos,
          direction * (GameConfig.playerSpeed * dt),
          GameConfig.playerRadius,
        );
        soldier.moving = soldier.pos.distanceTo(before) > 0.01;
        soldier.aim = direction.snapped8();
      }

      final Vec2? aimOverride = input.aim;
      if (aimOverride != null) {
        final Vec2 aim = aimOverride.normalized();
        if (!aim.isZero) soldier.aim = aim;
      }

      if (input.fire && soldier.ready) {
        _fire(soldier);
      }
    }
  }

  void _fire(Soldier soldier) {
    Vec2 direction = soldier.aim;

    // Eight-direction aim is deliberately coarse. A narrow, line-of-sight
    // snap keeps keyboard duels about cover and timing rather than pixel
    // alignment. The visible rifle also snaps so the shot is honest.
    final Soldier target = soldiers[1 - soldier.player];
    if (target.alive) {
      final Vec2 toTarget = target.pos - soldier.pos;
      if (toTarget.length > 1e-6) {
        final Vec2 desired = toTarget.normalized();
        final double dot = (direction.x * desired.x + direction.y * desired.y)
            .clamp(-1.0, 1.0);
        final double angle = math.acos(dot);
        if (angle <= GameConfig.aimAssistAngle &&
            hasLineOfSight(level, soldier.pos, target.pos)) {
          direction = desired;
          soldier.aim = desired;
        }
      }
    }

    final Vec2 muzzle = soldier.pos + direction * 2.2;
    bullets.add(
      Bullet(
        pos: muzzle,
        vel: direction * GameConfig.bulletSpeed,
        owner: soldier.player,
        life: GameConfig.bulletLife,
      ),
    );
    soldier.reload = GameConfig.reloadTime;
    soldier.muzzle = GameConfig.muzzleFlashTime;
    _shake = math.max(_shake, 2.4);
    _events.add(ShotFired(soldier.player, soldier.muzzlePosition, direction));

    for (int i = 0; i < 3; i++) {
      _addParticle(
        Particle(
          pos: muzzle,
          vel:
              direction * (8 + _fxRng.nextDouble() * 14) +
              Vec2(
                (_fxRng.nextDouble() - 0.5) * 14,
                (_fxRng.nextDouble() - 0.5) * 14,
              ),
          life: 0.18 + _fxRng.nextDouble() * 0.16,
          color: _fxRng.chance(0.5) ? MiniPalette.warmGrey : MiniPalette.stone,
          size: 1,
        ),
      );
    }
  }

  void _updateBullets(double dt) {
    for (final Bullet bullet in bullets) {
      if (bullet.dead) continue;
      final Vec2 travel = bullet.vel * dt;
      final int steps = math.max(1, (travel.length / 1.1).ceil());
      final Vec2 step = travel * (1.0 / steps);
      bool roundDecided = false;

      for (int i = 0; i < steps; i++) {
        bullet.pos = bullet.pos + step;

        if (circleOverlapsSolid(level, bullet.pos, GameConfig.bulletRadius)) {
          bullet.dead = true;
          _events.add(BulletHitWall(bullet.pos));
          _impactParticles(bullet.pos);
          _shake = math.max(_shake, 0.8);
          break;
        }

        final Soldier target = soldiers[1 - bullet.owner];
        if (target.alive &&
            circlesOverlap(
              bullet.pos,
              GameConfig.bulletRadius,
              target.pos,
              3.0,
            )) {
          bullet.dead = true;
          _kill(target, bullet.owner);
          roundDecided = true;
          break;
        }
      }

      if (roundDecided) {
        bullets.removeWhere((Bullet b) => b.dead);
        return;
      }

      bullet.life -= dt;
      if (bullet.life <= 0) bullet.dead = true;
    }
    bullets.removeWhere((Bullet b) => b.dead);
  }

  void _kill(Soldier victim, int killer) {
    if (!victim.alive) return;
    victim.kill();
    scores[killer] = scores[killer] + 1;
    if (scores[killer] >= GameConfig.roundsToWin) {
      matchWinner = killer;
    }
    _shake = math.max(_shake, 4.0);
    _events.add(SoldierKilled(victim.player, killer, victim.pos));
    _bloodBurst(victim.pos, killer);
    _endRound(killer);
  }

  void _endRound(int? winner) {
    if (phase == MatchPhase.roundOver || phase == MatchPhase.matchOver) return;
    roundWinner = winner;
    phase = MatchPhase.roundOver;
    phaseTimer = GameConfig.roundOverTime;
    _events.add(
      RoundEnded(roundNumber, winner, List<int>.unmodifiable(scores)),
    );
  }

  void _updateParticles(double dt) {
    for (final Particle particle in particles) {
      particle.update(dt);
    }
    particles.removeWhere((Particle p) => p.dead);
  }

  void _addParticle(Particle particle) {
    if (particles.length < 320) particles.add(particle);
  }

  void _bloodBurst(Vec2 position, int shooter) {
    for (int i = 0; i < 14; i++) {
      final double angle = _fxRng.nextDouble() * math.pi * 2;
      final double speed = 8 + _fxRng.nextDouble() * 34;
      _addParticle(
        Particle(
          pos: position,
          vel: Vec2(math.cos(angle) * speed, math.sin(angle) * speed),
          life: 0.35 + _fxRng.nextDouble() * 0.5,
          color: _fxRng.chance(0.7) ? MiniPalette.brick : MiniPalette.umber,
          gravity: 46,
          size: _fxRng.chance(0.35) ? 2 : 1,
        ),
      );
    }
    for (int i = 0; i < 6; i++) {
      _addParticle(
        Particle(
          pos: position,
          vel: Vec2(
            (_fxRng.nextDouble() - 0.5) * 20,
            -6 - _fxRng.nextDouble() * 12,
          ),
          life: 0.3 + _fxRng.nextDouble() * 0.3,
          color: MiniPalette.stone,
          size: 1,
        ),
      );
    }
  }

  void _impactParticles(Vec2 position) {
    for (int i = 0; i < 5; i++) {
      final double angle = _fxRng.nextDouble() * math.pi * 2;
      final double speed = 6 + _fxRng.nextDouble() * 22;
      _addParticle(
        Particle(
          pos: position,
          vel: Vec2(math.cos(angle) * speed, math.sin(angle) * speed),
          life: 0.12 + _fxRng.nextDouble() * 0.2,
          color: _fxRng.chance(0.5) ? MiniPalette.straw : MiniPalette.stone,
          gravity: 30,
        ),
      );
    }
  }
}
