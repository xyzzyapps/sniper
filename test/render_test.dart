import 'package:sniper/src/app/game.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/palette.dart';
import 'package:sniper/src/input/input_state.dart';
import 'package:sniper/src/render/font.dart';
import 'package:sniper/src/render/framebuffer.dart';
import 'package:sniper/src/render/scene_renderer.dart';
import 'package:sniper/src/render/sprite.dart';
import 'package:test/test.dart';

void main() {
  group('Framebuffer', () {
    test('pixels are clipped to the screen', () {
      final Framebuffer fb = Framebuffer(4, 4);
      fb.pset(-1, 0, 7);
      fb.pset(0, -1, 7);
      fb.pset(4, 0, 7);
      fb.pset(3, 3, 12);
      expect(fb.pixels.where((int c) => c != 0), <int>[12]);
      expect(fb.pget(3, 3), 12);
      expect(fb.pget(4, 4), -1);
    });

    test('fillRect clips on every edge', () {
      final Framebuffer fb = Framebuffer(4, 4);
      fb.fillRect(-2, -2, 4, 4, 5);
      expect(fb.pget(0, 0), 5);
      expect(fb.pget(1, 1), 5);
      expect(fb.pget(2, 2), 0);
      expect(fb.pixels.where((int c) => c == 5).length, 4);
    });

    test('dither fills a checkerboard', () {
      final Framebuffer fb = Framebuffer(4, 4);
      fb.checker(0, 0, 4, 4, 9);
      expect(fb.pget(0, 0), 9);
      expect(fb.pget(1, 0), 0);
      expect(fb.pget(0, 1), 0);
      expect(fb.pget(1, 1), 9);
      expect(fb.pixels.where((int c) => c == 9).length, 8);
    });

    test('polygon fill handles clipped diamonds', () {
      final Framebuffer fb = Framebuffer(8, 8);
      fb.fillPolygon(<int>[4, 8, 4, 0], <int>[0, 4, 8, 4], 7);
      expect(fb.pget(4, 0), 7);
      expect(fb.pget(4, 4), 7);
      expect(fb.pget(4, 7), 7);
      expect(fb.pget(0, 0), 0);
      expect(fb.pixels.where((int c) => c == 7).length, greaterThan(20));

      final Framebuffer clipped = Framebuffer(4, 4);
      clipped.fillPolygon(<int>[-4, 8, 8, -4], <int>[-4, -4, 8, 8], 5);
      expect(clipped.pixels.where((int c) => c == 5).length, 16);
    });

    test('bayer dithers respect coverage thresholds', () {
      final Framebuffer fb = Framebuffer(8, 8);
      fb.bayer(0, 0, 4, 4, 8, threshold: 8);
      expect(fb.pixels.where((int c) => c == 8).length, 8);
      fb.clear(0);
      fb.bayer(0, 0, 4, 4, 8, threshold: 12);
      expect(fb.pixels.where((int c) => c == 8).length, 12);

      fb.clear(0);
      fb.bayer8(0, 0, 8, 8, 9, threshold: 32);
      expect(fb.pixels.where((int c) => c == 9).length, 32);
      fb.clear(0);
      fb.bayer8(0, 0, 8, 8, 9, threshold: 56);
      expect(fb.pixels.where((int c) => c == 9).length, 56);
    });

    test('lines include both endpoints', () {
      final Framebuffer fb = Framebuffer(8, 8);
      fb.line(0, 0, 7, 7, 3);
      expect(fb.pget(0, 0), 3);
      expect(fb.pget(7, 7), 3);
      expect(fb.pget(4, 4), 3);
    });

    test('sprites blit with transparency, flip and remap', () {
      final Sprite sprite = Sprite.fromRows(<String>['.1.', '222']);
      final Framebuffer fb = Framebuffer(4, 2);
      fb.blit(
        sprite,
        0,
        0,
        remap: <int>[0, 8, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
      );
      expect(fb.pget(0, 0), 0);
      expect(fb.pget(1, 0), 8);
      expect(fb.pget(2, 0), 0);
      expect(fb.pget(1, 1), 2);

      fb.clear(0);
      fb.blit(sprite, 0, 0, flipX: true);
      expect(fb.pget(0, 0), 0);
      expect(fb.pget(1, 0), 1);
      expect(fb.pget(2, 0), 0);
    });

    test('sprite parser rejects ragged art', () {
      expect(() => Sprite.fromRows(<String>['..', '...']), throwsArgumentError);
      expect(() => Sprite.fromRows(<String>[]), throwsArgumentError);
    });
  });

  group('BitmapFont', () {
    test('measures a single line with the 1px spacing', () {
      expect(BitmapFont.widthOf('AB'), 7);
      expect(BitmapFont.widthOf('AB', scale: 2), 14);
      expect(BitmapFont.widthOf('A'), 3);
      expect(BitmapFont.widthOf(''), 0);
    });

    test('measures the widest line in multi-line text', () {
      expect(BitmapFont.widthOf('A\nABC'), 11);
      expect(BitmapFont.heightOf('A\nB'), 12);
    });

    test('draws known glyphs inside the framebuffer', () {
      final Framebuffer fb = Framebuffer(16, 8);
      BitmapFont.draw(fb, 'A', 1, 1, 10);
      expect(fb.pixels.where((int c) => c == 10).length, greaterThan(4));
      BitmapFont.drawCentered(fb, 'HI', 2, 8);
      expect(fb.pixels.where((int c) => c == 8).length, greaterThan(4));
    });
  });

  group('SceneRenderer', () {
    test('renders the title screen with a varied palette', () {
      final Game game = Game(seed: 4242);
      final SceneRenderer renderer = SceneRenderer();
      renderer.render(game, 0.5);
      final Set<int> colors = renderer.fb.pixels.toSet();
      expect(
        renderer.fb.pixels.length,
        GameConfig.screenWidth * GameConfig.screenHeight,
      );
      expect(colors.length, greaterThan(6));
      expect(colors, contains(MiniPalette.cream));
      expect(colors, contains(MiniPalette.umber));
    });

    test('renders both isometric and oblique cameras', () {
      final Game game = Game(seed: 4242);
      game.startMatch();
      final SceneRenderer renderer = SceneRenderer();

      game.camera = CameraMode.isometric;
      renderer.render(game, 1);
      expect(renderer.fb.pixels.toSet().length, greaterThan(8));
      final List<int> isoPixels = List<int>.of(renderer.fb.pixels);

      game.camera = CameraMode.oblique;
      renderer.render(game, 1);
      expect(renderer.fb.pixels.toSet().length, greaterThan(8));
      expect(renderer.fb.pixels, isNot(equals(isoPixels)));
    });

    test('renders playing, paused, debug and results frames', () {
      final Game game = Game(seed: 4242);
      final SceneRenderer renderer = SceneRenderer();

      game.update(GameConfig.fixedDt, const InputState(startPressed: true));
      renderer.render(game, 1);
      expect(renderer.fb.pixels.toSet().length, greaterThan(8));
      expect(renderer.fb.pixels[0], MiniPalette.paper, reason: 'HUD strip');

      game.update(GameConfig.fixedDt, const InputState(pausePressed: true));
      renderer.render(game, 1.5);
      expect(renderer.fb.pixels.toSet().length, greaterThan(6));

      game.update(GameConfig.fixedDt, const InputState(debugPressed: true));
      renderer.render(game, 2);
      expect(game.debug, isTrue);

      game.screen = GameScreen.results;
      renderer.render(game, 3);
      expect(renderer.fb.pixels.toSet().length, greaterThan(6));
    });
  });
}
