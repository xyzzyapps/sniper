import 'package:sniper/src/core/ai.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/match.dart';
import 'package:sniper/src/core/player_input.dart';
import 'package:test/test.dart';

void main() {
  group('Soak', () {
    test('AI vs AI stays valid across many generated arenas', () {
      int totalHits = 0;
      for (int seed = 0; seed < 8; seed++) {
        final Match match = Match(baseSeed: 9000 + seed);
        final AiController blueAi = AiController(seed: 100 + seed);
        final AiController redAi = AiController(seed: 200 + seed);

        for (int tick = 0; tick < 60 * 120; tick++) {
          if (match.phase == MatchPhase.matchOver) break;

          final PlayerInput p1 = blueAi.update(
            level: match.level,
            self: match.soldiers[0],
            enemy: match.soldiers[1],
            dt: GameConfig.fixedDt,
          );
          final PlayerInput p2 = redAi.update(
            level: match.level,
            self: match.soldiers[1],
            enemy: match.soldiers[0],
            dt: GameConfig.fixedDt,
          );
          match.update(GameConfig.fixedDt, p1, p2);

          if (tick % 10 == 0) {
            for (int i = 0; i < 2; i++) {
              final pos = match.soldiers[i].pos;
              expect(pos.x, greaterThan(0));
              expect(pos.y, greaterThan(0));
              expect(pos.x, lessThan(GameConfig.arenaWidth.toDouble()));
              expect(pos.y, lessThan(GameConfig.arenaHeight.toDouble()));
              expect(
                match.level.isSolidAt(pos.x, pos.y),
                isFalse,
                reason: 'seed=$seed tick=$tick player=$i pos=$pos',
              );
            }
          }
        }

        totalHits += match.scores[0] + match.scores[1];
        expect(
          match.phase,
          anyOf(MatchPhase.playing, MatchPhase.matchOver),
          reason: 'seed=$seed round=${match.roundNumber}',
        );
        expect(match.roundNumber, greaterThanOrEqualTo(1));
      }
      expect(totalHits, greaterThan(0), reason: 'the AI should land hits');
    });

    test('AI vs AI replay is deterministic on a generated arena', () {
      Match run(int seed) {
        final Match match = Match(baseSeed: seed);
        final AiController blueAi = AiController(seed: 11);
        final AiController redAi = AiController(seed: 22);
        for (int tick = 0; tick < 4000; tick++) {
          if (match.phase == MatchPhase.matchOver) break;
          final PlayerInput p1 = blueAi.update(
            level: match.level,
            self: match.soldiers[0],
            enemy: match.soldiers[1],
            dt: GameConfig.fixedDt,
          );
          final PlayerInput p2 = redAi.update(
            level: match.level,
            self: match.soldiers[1],
            enemy: match.soldiers[0],
            dt: GameConfig.fixedDt,
          );
          match.update(GameConfig.fixedDt, p1, p2);
        }
        return match;
      }

      final Match a = run(555);
      final Match b = run(555);
      expect(a.roundNumber, b.roundNumber);
      expect(a.scores, b.scores);
      expect(a.soldiers[0].pos, b.soldiers[0].pos);
      expect(a.soldiers[1].pos, b.soldiers[1].pos);
      expect(a.bullets.length, b.bullets.length);
    });
  });
}
