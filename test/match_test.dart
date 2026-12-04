import 'dart:math' as math;

import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/events.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/match.dart';
import 'package:sniper/src/core/player_input.dart';
import 'package:sniper/src/core/soldier.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:test/test.dart';

import 'support/level_builder.dart';

Level openArena() => levelFromRows(
  <String>[
    '################',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '#..............#',
    '################',
  ],
  spawnA: const Vec2(20, 60),
  spawnB: const Vec2(108, 60),
);

Match openMatch({int baseSeed = 1}) =>
    Match(baseSeed: baseSeed, levelFactory: (int seed) => openArena());

void advance(
  Match match,
  int ticks, {
  PlayerInput p1 = PlayerInput.none,
  PlayerInput p2 = PlayerInput.none,
}) {
  for (int i = 0; i < ticks; i++) {
    match.update(GameConfig.fixedDt, p1, p2);
  }
}

void skipIntro(Match match) {
  advance(match, (GameConfig.introTime / GameConfig.fixedDt).ceil() + 2);
}

int countShots(Match match) {
  int shots = 0;
  for (final GameEvent event in match.takeEvents()) {
    if (event is ShotFired) shots++;
  }
  return shots;
}

void placeForShot(Match match) {
  final Soldier attacker = match.soldiers[0];
  final Soldier target = match.soldiers[1];
  attacker.pos = const Vec2(20, 20);
  attacker.aim = Vec2.right;
  target.pos = const Vec2(108, 100);
}

void main() {
  group('Match flow', () {
    test('intro locks movement, then play begins', () {
      final Match match = openMatch();
      expect(match.phase, MatchPhase.intro);
      final Vec2 before = match.soldiers[0].pos;

      advance(match, 30, p1: const PlayerInput(move: Vec2.right));
      expect(match.phase, MatchPhase.intro);
      expect(match.soldiers[0].pos, before);

      skipIntro(match);
      expect(match.phase, MatchPhase.playing);

      advance(match, 30, p1: const PlayerInput(move: Vec2.right));
      expect(match.soldiers[0].pos.x, greaterThan(before.x));
    });

    test('soldier moves at a fixed speed in all directions', () {
      final Match match = openMatch();
      skipIntro(match);
      match.soldiers[0].pos = const Vec2(64, 56);
      final Vec2 start = match.soldiers[0].pos;
      advance(match, 60, p1: const PlayerInput(move: Vec2(1, 1)));
      final Vec2 moved = match.soldiers[0].pos - start;
      expect(moved.x, closeTo(moved.y, 0.001));
      expect(moved.length, closeTo(GameConfig.playerSpeed * 1.0, 1.5));
    });

    test('holding fire respects the reload timer', () {
      final Match match = openMatch();
      skipIntro(match);
      placeForShot(match);

      advance(match, 1, p1: const PlayerInput(fire: true));
      expect(countShots(match), 1);
      expect(match.soldiers[0].reload, greaterThan(0));
      expect(match.soldiers[0].ready, isFalse);

      // 1.4 seconds of held fire must not produce another round.
      advance(match, 84, p1: const PlayerInput(fire: true));
      expect(countShots(match), 0);

      // A little past the 1.5 second reload, the next round leaves the barrel.
      advance(match, 12, p1: const PlayerInput(fire: true));
      expect(countShots(match), 1);
    });

    test('reloading soldier cannot fire', () {
      final Match match = openMatch();
      skipIntro(match);
      match.soldiers[0].reload = 1.0;
      advance(match, 10, p1: const PlayerInput(fire: true));
      expect(countShots(match), 0);
      expect(match.bullets, isEmpty);
    });

    test('a bullet kills and scores a round', () {
      final Match match = openMatch();
      skipIntro(match);
      match.soldiers[0].pos = const Vec2(20, 60);
      match.soldiers[0].aim = Vec2.right;
      match.soldiers[1].pos = const Vec2(60, 60);

      advance(match, 1, p1: const PlayerInput(fire: true));
      advance(match, 40, p1: const PlayerInput(fire: true));

      expect(match.soldiers[1].alive, isFalse);
      expect(match.scores, <int>[1, 0]);
      expect(match.roundWinner, 0);
      expect(match.phase, MatchPhase.roundOver);

      final List<GameEvent> events = match.takeEvents();
      expect(
        events.whereType<SoldierKilled>().length,
        1,
        reason: 'exactly one kill event',
      );
      expect(events.whereType<RoundEnded>().single.winner, 0);
    });

    test('aim assist snaps small angular errors on a clear line', () {
      final Match match = openMatch();
      skipIntro(match);
      match.soldiers[0].pos = const Vec2(20, 60);
      match.soldiers[0].aim = Vec2.right;
      match.soldiers[1].pos = const Vec2(80, 80); // about 18.4 degrees

      advance(match, 1, p1: const PlayerInput(fire: true));
      advance(match, 60, p1: const PlayerInput(fire: true));

      expect(match.soldiers[1].alive, isFalse);
      expect(match.scores, <int>[1, 0]);
    });

    test('aim assist refuses wide angular errors', () {
      final Match match = openMatch();
      skipIntro(match);
      match.soldiers[0].pos = const Vec2(20, 60);
      match.soldiers[0].aim = Vec2.right;
      match.soldiers[1].pos = const Vec2(80, 90); // about 26.6 degrees

      advance(match, 1, p1: const PlayerInput(fire: true));
      advance(match, 60, p1: const PlayerInput(fire: true));

      expect(match.soldiers[1].alive, isTrue);
      expect(match.scores, <int>[0, 0]);
    });

    test('aim assist does not shoot through cover', () {
      final Level cover = levelFromRows(
        <String>[
          '################',
          '#..............#',
          '#..............#',
          '#..............#',
          '#..............#',
          '#.....#........#',
          '#.....#........#',
          '#.....#........#',
          '#.....#........#',
          '#..............#',
          '#..............#',
          '#..............#',
          '#..............#',
          '################',
        ],
        spawnA: const Vec2(20, 60),
        spawnB: const Vec2(108, 60),
      );
      final Match match = Match(baseSeed: 1, levelFactory: (int seed) => cover);
      skipIntro(match);
      match.soldiers[0].pos = const Vec2(20, 60);
      match.soldiers[0].aim = Vec2.right;
      match.soldiers[1].pos = const Vec2(90, 76);
      match.soldiers[1].alive = true;

      advance(match, 1, p1: const PlayerInput(fire: true));
      advance(match, 60, p1: const PlayerInput(fire: true));

      expect(match.soldiers[1].alive, isTrue);
      expect(match.scores, <int>[0, 0]);
    });

    test('a wall stops a bullet', () {
      final Level walled = levelFromRows(
        <String>[
          '################',
          '#..............#',
          '#..............#',
          '#..............#',
          '#.......#......#',
          '#.......#......#',
          '#.......#......#',
          '#.......#......#',
          '#.......#......#',
          '#..............#',
          '#..............#',
          '#..............#',
          '#..............#',
          '################',
        ],
        spawnA: const Vec2(20, 60),
        spawnB: const Vec2(108, 60),
      );
      final Match match = Match(
        baseSeed: 1,
        levelFactory: (int seed) => walled,
      );
      skipIntro(match);
      match.soldiers[0].pos = const Vec2(20, 52);
      match.soldiers[0].aim = Vec2.right;
      match.soldiers[1].pos = const Vec2(108, 52);

      advance(match, 1, p1: const PlayerInput(fire: true));
      advance(match, 80, p1: const PlayerInput(fire: true));

      expect(match.soldiers[1].alive, isTrue);
      expect(match.scores, <int>[0, 0]);
    });

    test('round clock runs out as a draw and starts a new round', () {
      final Match match = openMatch();
      skipIntro(match);
      match.roundClock = 0.01;

      advance(match, 1);
      expect(match.phase, MatchPhase.roundOver);
      expect(match.roundWinner, isNull);
      expect(match.scores, <int>[0, 0]);
      final List<GameEvent> events = match.takeEvents();
      expect(events.whereType<RoundEnded>().single.winner, isNull);

      advance(
        match,
        (GameConfig.roundOverTime / GameConfig.fixedDt).ceil() + 2,
      );
      expect(match.roundNumber, 2);
      expect(match.phase, MatchPhase.intro);
    });

    test('first to three kills ends the match', () {
      final Match match = openMatch();

      for (int round = 0; round < 3; round++) {
        if (round == 0) {
          skipIntro(match);
        } else {
          advance(
            match,
            (GameConfig.roundOverTime / GameConfig.fixedDt).ceil() +
                (GameConfig.introTime / GameConfig.fixedDt).ceil() +
                4,
          );
        }
        expect(match.phase, MatchPhase.playing, reason: 'round $round');

        match.soldiers[0].pos = const Vec2(20, 60);
        match.soldiers[0].aim = Vec2.right;
        match.soldiers[1].pos = const Vec2(50, 60);

        advance(match, 1, p1: const PlayerInput(fire: true));
        advance(match, 40, p1: const PlayerInput(fire: true));
        expect(match.soldiers[1].alive, isFalse, reason: 'round $round');
        expect(match.scores[0], round + 1);
      }

      expect(match.matchWinner, 0);
      advance(
        match,
        (GameConfig.roundOverTime / GameConfig.fixedDt).ceil() + 2,
      );
      expect(match.phase, MatchPhase.matchOver);
      final List<GameEvent> events = match.takeEvents();
      expect(events.whereType<MatchEnded>().single.winner, 0);
    });

    test('soldiers cannot leave the arena', () {
      final Match match = openMatch();
      skipIntro(match);
      match.soldiers[0].pos = const Vec2(14, 60);
      advance(match, 200, p1: const PlayerInput(move: Vec2.left));
      expect(match.soldiers[0].pos.x, greaterThan(8));
      expect(
        match.level.isSolidAt(match.soldiers[0].pos.x, match.soldiers[0].pos.y),
        isFalse,
      );
    });

    test('deterministic simulation for a scripted input log', () {
      Match simulate() {
        final Match match = openMatch(baseSeed: 77);
        skipIntro(match);
        for (int i = 0; i < 600; i++) {
          final double phase = i * 0.05;
          final PlayerInput p1 = PlayerInput(
            move: Vec2(math.cos(phase), math.sin(phase)),
            fire: i % 40 < 20,
          );
          final PlayerInput p2 = PlayerInput(
            move: Vec2(-math.sin(phase), math.cos(phase)),
            fire: i % 55 < 18,
          );
          match.update(GameConfig.fixedDt, p1, p2);
        }
        return match;
      }

      final Match a = simulate();
      final Match b = simulate();
      expect(a.scores, b.scores);
      expect(a.soldiers[0].pos, b.soldiers[0].pos);
      expect(a.soldiers[1].pos, b.soldiers[1].pos);
      expect(a.bullets.length, b.bullets.length);
      expect(a.roundNumber, b.roundNumber);
    });
  });
}
