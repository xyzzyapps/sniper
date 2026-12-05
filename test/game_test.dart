import 'package:sniper/src/app/game.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/match.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:sniper/src/input/input_state.dart';
import 'package:test/test.dart';

void main() {
  group('Game', () {
    test('starts on the title screen with a generated preview', () {
      final Game game = Game(seed: 42);
      expect(game.screen, GameScreen.title);
      expect(game.preview.width, GameConfig.arenaTilesX);
      expect(game.preview.height, GameConfig.arenaTilesY);
    });

    test('selects CPU mode and starts a match', () {
      final Game game = Game(seed: 42);
      game.update(
        GameConfig.fixedDt,
        const InputState(selectCpu: true, selectTwoPlayers: false),
      );
      expect(game.mode, GameMode.vsCpu);

      game.update(GameConfig.fixedDt, const InputState(startPressed: true));
      expect(game.screen, GameScreen.playing);
      expect(game.match, isNotNull);
      expect(game.match!.phase, MatchPhase.intro);
    });

    test('two-player mode is the default', () {
      final Game game = Game(seed: 42);
      expect(game.mode, GameMode.twoPlayers);
      game.update(GameConfig.fixedDt, const InputState(selectTwoPlayers: true));
      expect(game.mode, GameMode.twoPlayers);
    });

    test('pause freezes the match until resumed', () {
      final Game game = Game(seed: 5);
      game.update(GameConfig.fixedDt, const InputState(startPressed: true));
      game.update(GameConfig.fixedDt, const InputState(pausePressed: true));
      expect(game.screen, GameScreen.paused);

      final int before = game.match!.soldiers[0].pos.x.toInt();
      game.update(GameConfig.fixedDt, const InputState(p1Move: Vec2.right));
      expect(game.match!.soldiers[0].pos.x.toInt(), before);

      game.update(GameConfig.fixedDt, const InputState(pausePressed: true));
      expect(game.screen, GameScreen.playing);
    });

    test('reseed on results starts a fresh match', () {
      final Game game = Game(seed: 100);
      game.update(GameConfig.fixedDt, const InputState(startPressed: true));
      final int before = game.seed;
      game.screen = GameScreen.results;
      game.update(GameConfig.fixedDt, const InputState(reseedPressed: true));
      expect(game.seed, isNot(before));
      expect(game.screen, GameScreen.playing);
      expect(game.match, isNotNull);
    });

    test('reseed on the title changes the preview seed', () {
      final Game game = Game(seed: 100);
      final int before = game.seed;
      game.update(GameConfig.fixedDt, const InputState(reseedPressed: true));
      expect(game.seed, isNot(before));
    });

    test('input edge merging survives frames with no simulation step', () {
      const InputState pending = InputState(startPressed: true);
      const InputState current = InputState(
        p1Move: Vec2.right,
        p2Fire: true,
        selectCpu: true,
        debugPressed: true,
      );
      final InputState merged = pending.mergeEdges(current);
      expect(merged.p1Move, Vec2.right);
      expect(merged.p2Fire, isTrue);
      expect(merged.startPressed, isTrue);
      expect(merged.selectCpu, isTrue);
      expect(merged.debugPressed, isTrue);

      final InputState heldOnly = merged.withoutEdges();
      expect(heldOnly.p1Move, Vec2.right);
      expect(heldOnly.p2Fire, isTrue);
      expect(heldOnly.startPressed, isFalse);
      expect(heldOnly.selectCpu, isFalse);
      expect(heldOnly.debugPressed, isFalse);
    });

    test('camera defaults to isometric and toggles with V', () {
      final Game game = Game(seed: 12);
      expect(game.camera, CameraMode.isometric);
      game.update(GameConfig.fixedDt, const InputState(viewPressed: true));
      expect(game.camera, CameraMode.oblique);
      game.update(GameConfig.fixedDt, const InputState(viewPressed: true));
      expect(game.camera, CameraMode.isometric);
    });

    test('debug and mute toggles are edge triggered', () {
      final Game game = Game();
      expect(game.debug, isFalse);
      game.update(GameConfig.fixedDt, const InputState(debugPressed: true));
      expect(game.debug, isTrue);
      game.update(GameConfig.fixedDt, const InputState(mutePressed: true));
      expect(game.muted, isTrue);
      game.update(GameConfig.fixedDt, const InputState());
      expect(game.debug, isTrue);
      expect(game.muted, isTrue);
    });
  });
}
