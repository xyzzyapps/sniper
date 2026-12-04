import 'package:sniper/src/core/ai.dart';
import 'package:sniper/src/core/config.dart';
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

void main() {
  group('AiController', () {
    test('fires after a reaction delay when it has a clean shot', () {
      final Level level = openArena();
      final Soldier self = Soldier(
        player: 1,
        pos: const Vec2(108, 60),
        aim: Vec2.left,
      );
      final Soldier enemy = Soldier(
        player: 0,
        pos: const Vec2(20, 60),
        aim: Vec2.right,
      );
      final AiController ai = AiController();

      bool fired = false;
      for (int i = 0; i < 40; i++) {
        final PlayerInput input = ai.update(
          level: level,
          self: self,
          enemy: enemy,
          dt: GameConfig.fixedDt,
        );
        expect(input.aim, isNotNull);
        if (input.fire) fired = true;
      }
      expect(fired, isTrue);
    });

    test('returns no input when either soldier is dead', () {
      final Level level = openArena();
      final Soldier self = Soldier(
        player: 1,
        pos: const Vec2(108, 60),
        aim: Vec2.left,
      );
      final Soldier enemy = Soldier(
        player: 0,
        pos: const Vec2(20, 60),
        aim: Vec2.right,
      );
      enemy.alive = false;
      final AiController ai = AiController();
      final PlayerInput input = ai.update(
        level: level,
        self: self,
        enemy: enemy,
        dt: GameConfig.fixedDt,
      );
      expect(input.fire, isFalse);
      expect(input.hasMove, isFalse);
      expect(input.aim, isNull);
    });

    test('paths around a wall toward a firing position', () {
      final Level level = levelFromRows(
        <String>[
          '################',
          '#..............#',
          '#..............#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#..............#',
          '#..............#',
          '################',
        ],
        spawnA: const Vec2(20, 60),
        spawnB: const Vec2(108, 60),
      );
      final Soldier self = Soldier(
        player: 1,
        pos: const Vec2(30, 60),
        aim: Vec2.left,
      );
      final Soldier enemy = Soldier(
        player: 0,
        pos: const Vec2(100, 60),
        aim: Vec2.right,
      );
      final AiController ai = AiController();

      bool moved = false;
      for (int i = 0; i < 60; i++) {
        final PlayerInput input = ai.update(
          level: level,
          self: self,
          enemy: enemy,
          dt: GameConfig.fixedDt,
        );
        if (input.hasMove) moved = true;
      }
      expect(moved, isTrue);
    });

    test('eventually kills an idle opponent on clean ground', () {
      final Match match = Match(
        baseSeed: 3,
        levelFactory: (int seed) => openArena(),
      );
      final AiController ai = AiController();

      // Skip the round intro.
      for (
        int i = 0;
        i < (GameConfig.introTime / GameConfig.fixedDt).ceil() + 2;
        i++
      ) {
        match.update(GameConfig.fixedDt, PlayerInput.none, PlayerInput.none);
      }
      expect(match.phase, MatchPhase.playing);

      for (int i = 0; i < 60 * 10 && match.scores[1] == 0; i++) {
        final PlayerInput cpu = ai.update(
          level: match.level,
          self: match.soldiers[1],
          enemy: match.soldiers[0],
          dt: GameConfig.fixedDt,
        );
        match.update(GameConfig.fixedDt, PlayerInput.none, cpu);
      }

      expect(match.scores[1], greaterThanOrEqualTo(1));
    });

    test('never navigates through solid tiles', () {
      final Level level = levelFromRows(
        <String>[
          '################',
          '#..............#',
          '#..............#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#....#.........#',
          '#..............#',
          '#..............#',
          '################',
        ],
        spawnA: const Vec2(20, 60),
        spawnB: const Vec2(108, 60),
      );
      final Match match = Match(baseSeed: 9, levelFactory: (int seed) => level);
      final AiController ai = AiController();

      for (
        int i = 0;
        i < (GameConfig.introTime / GameConfig.fixedDt).ceil() + 2;
        i++
      ) {
        match.update(GameConfig.fixedDt, PlayerInput.none, PlayerInput.none);
      }

      for (int i = 0; i < 60 * 8; i++) {
        if (!match.soldiers[1].alive) break;
        final PlayerInput cpu = ai.update(
          level: match.level,
          self: match.soldiers[1],
          enemy: match.soldiers[0],
          dt: GameConfig.fixedDt,
        );
        match.update(GameConfig.fixedDt, PlayerInput.none, cpu);
        expect(
          level.isSolidAt(match.soldiers[1].pos.x, match.soldiers[1].pos.y),
          isFalse,
        );
      }
    });
  });
}
