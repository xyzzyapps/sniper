import 'dart:math' as math;

import 'package:sniper/src/app/game.dart';
import 'package:sniper/src/core/bullet.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/los.dart';
import 'package:sniper/src/core/match.dart';
import 'package:sniper/src/core/palette.dart';
import 'package:sniper/src/core/particle.dart';
import 'package:sniper/src/core/soldier.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:sniper/src/render/font.dart';
import 'package:sniper/src/render/framebuffer.dart';
import 'package:sniper/src/render/isometric_world.dart';
import 'package:sniper/src/render/sprite.dart';
import 'package:sniper/src/render/sprites.dart';

/// Paints the whole game into a 320x240 indexed framebuffer.
///
/// The renderer is pure Dart and browser-independent; the web shell only turns
/// [fb] into RGBA pixels and scales it up. The oblique camera centres the
/// 192x160 arena on a warm paper page; the isometric camera draws the diamond
/// directly on that page.
class SceneRenderer {
  SceneRenderer({
    int width = GameConfig.screenWidth,
    int height = GameConfig.screenHeight,
  }) : fb = Framebuffer(width, height) {
    _iso = IsometricWorld(fb);
  }

  final Framebuffer fb;
  late final IsometricWorld _iso;

  /// Height of the paper score strip.
  static const int arenaTop = GameConfig.hudHeight;

  /// Top-left of the oblique playfield, centred on the page.
  static const int fieldLeft =
      (GameConfig.screenWidth - GameConfig.arenaWidth) ~/ 2;
  static const int fieldTop =
      GameConfig.hudHeight +
      (GameConfig.screenHeight -
              GameConfig.hudHeight -
              GameConfig.arenaHeight) ~/
          2;

  void render(Game game, double time) {
    fb.clear(MiniPalette.cream);
    final Match? match = game.match;
    switch (game.screen) {
      case GameScreen.title:
        _renderTitle(game, time);
      case GameScreen.playing:
      case GameScreen.paused:
      case GameScreen.results:
        if (match != null) {
          _renderMatch(game, match, time);
        } else {
          _renderTitle(game, time);
        }
    }
    if (game.debug) _renderDebug(game, time);
  }

  // ---------------------------------------------------------------------------
  // Match scene
  // ---------------------------------------------------------------------------

  void _renderMatch(Game game, Match match, double time) {
    if (game.camera == CameraMode.isometric) {
      _renderMatchIso(game, match, time);
    } else {
      _renderMatchOblique(game, match, time);
    }
  }

  void _renderMatchIso(Game game, Match match, double time) {
    final int ox = match.shake > 0.2
        ? (math.sin(time * 91.0) * match.shake).round()
        : 0;
    final int oy = match.shake > 0.2
        ? (math.cos(time * 73.0) * match.shake).round()
        : 0;

    _iso.drawMatch(match, shakeX: ox, shakeY: oy);
    _drawHud(game, match);
    _drawMatchOverlays(game, match, time);
  }

  void _renderMatchOblique(Game game, Match match, double time) {
    final int ox = match.shake > 0.2
        ? (math.sin(time * 91.0) * match.shake).round()
        : 0;
    final int oy = match.shake > 0.2
        ? (math.cos(time * 73.0) * match.shake).round()
        : 0;

    _drawPage();
    _drawTerrain(match.level, ox, oy);
    _drawScene(match.level, match.soldiers, ox, oy, bullets: match.bullets);
    _drawParticles(match, ox, oy);
    _drawHud(game, match);
    _drawMatchOverlays(game, match, time);
  }

  /// Warm paper page with a faint fibre texture and a soft board shadow.
  void _drawPage() {
    for (int y = arenaTop; y < GameConfig.screenHeight; y++) {
      for (int x = 0; x < GameConfig.screenWidth; x++) {
        final int h = (x * 73856093) ^ (y * 19349663);
        if (h % 503 == 0) fb.pset(x, y, MiniPalette.paper);
      }
    }
    fb.bayer8(
      fieldLeft + 6,
      fieldTop + 8,
      GameConfig.arenaWidth,
      GameConfig.arenaHeight,
      MiniPalette.umber,
      threshold: 12,
    );
    fb.bayer8(
      fieldLeft + 3,
      fieldTop + 4,
      GameConfig.arenaWidth,
      GameConfig.arenaHeight,
      MiniPalette.umber,
      threshold: 5,
    );
  }

  void _drawMatchOverlays(Game game, Match match, double time) {
    if (match.phase == MatchPhase.intro && game.screen == GameScreen.playing) {
      _drawRoundIntro(match);
    }
    if (match.phase == MatchPhase.roundOver &&
        game.screen != GameScreen.results &&
        match.phaseTimer <
            GameConfig.roundOverTime - GameConfig.roundOverOverlayDelay) {
      _drawRoundOver(match);
    }
    if (game.screen == GameScreen.paused) _drawPause();
    if (game.screen == GameScreen.results) _drawResults(match, time);
  }

  void _drawTerrain(Level level, int ox, int oy) {
    final int left = fieldLeft + ox;
    final int top = fieldTop + oy;
    // Overscan by a few pixels so camera shake never reveals page edges.
    fb.fillRect(
      left - 3,
      top - 3,
      GameConfig.arenaWidth + 6,
      GameConfig.arenaHeight + 6,
      MiniPalette.sage,
    );

    final int seed = level.layoutSeed;
    for (int y = 0; y < GameConfig.arenaHeight; y++) {
      for (int x = 0; x < GameConfig.arenaWidth; x++) {
        final int cell = fb.bayer8At(x + left, y + top);
        final int h = (x * 73856093) ^ (y * 19349663) ^ (seed * 83492791);
        int color = MiniPalette.sage;
        if (cell < 14) color = MiniPalette.paleSage;
        if (cell < 4) color = MiniPalette.olive;
        if (h % 211 == 0) color = MiniPalette.straw;
        fb.pset(x + left, y + top, color);
      }
    }

    // Sparse 2px grass blades.
    for (int y = 1; y < GameConfig.arenaHeight; y++) {
      for (int x = 0; x < GameConfig.arenaWidth; x++) {
        final int h = (x * 374761393) ^ (y * 668265263) ^ (seed * 1442695041);
        if (h % 113 == 0) {
          fb.pset(x + left, y + top, MiniPalette.oliveDark);
          fb.pset(x + left + 1, y + top - 1, MiniPalette.oliveDark);
        }
      }
    }

    // Thin board edge so the oblique field reads as a card on the page.
    fb.rect(
      left - 1,
      top - 1,
      GameConfig.arenaWidth + 2,
      GameConfig.arenaHeight + 2,
      MiniPalette.umber,
    );
    fb.hline(
      left,
      left + GameConfig.arenaWidth - 1,
      top + GameConfig.arenaHeight - 1,
      MiniPalette.umber,
    );

    for (final Decor decor in level.decor) {
      final int x = decor.pos.x.round() + left;
      final int y = decor.pos.y.round() + top;
      switch (decor.kind) {
        case DecorKind.grass:
          fb.pset(x, y, MiniPalette.oliveDark);
          fb.pset(x, y - 1, MiniPalette.olive);
          fb.pset(x + 1, y, MiniPalette.sage);
        case DecorKind.flower:
          fb.pset(x, y, MiniPalette.oliveDark);
          fb.pset(x, y - 1, MiniPalette.brick);
          fb.pset(x + 1, y - 1, MiniPalette.clay);
          fb.pset(x + 1, y - 2, MiniPalette.straw);
        case DecorKind.pebble:
          fb.pset(x, y, MiniPalette.warmGrey);
          fb.pset(x + 1, y, MiniPalette.stone);
        case DecorKind.rubble:
          fb.pset(x, y, MiniPalette.warmGrey);
          fb.pset(x + 1, y, MiniPalette.umber);
          fb.pset(x, y - 1, MiniPalette.stone);
        case DecorKind.crater:
          fb.hline(x - 2, x + 2, y - 1, MiniPalette.umber);
          fb.hline(x - 3, x + 3, y, MiniPalette.warmGrey);
          fb.hline(x - 2, x + 2, y + 1, MiniPalette.stone);
          fb.pset(x - 2, y - 1, MiniPalette.stone);
        case DecorKind.bones:
          fb.pset(x, y, MiniPalette.cream);
          fb.pset(x + 1, y, MiniPalette.stone);
          fb.pset(x, y - 1, MiniPalette.cream);
          fb.pset(x + 2, y + 1, MiniPalette.stone);
        case DecorKind.debris:
          fb.pset(x, y, MiniPalette.warmGrey);
          fb.pset(x + 1, y, MiniPalette.umber);
          fb.pset(x, y + 1, MiniPalette.stone);
        case DecorKind.track:
          fb.pset(x, y, MiniPalette.umber);
          fb.pset(x + 1, y + 1, MiniPalette.warmGrey);
          fb.pset(x + 2, y + 1, MiniPalette.umber);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // World objects, depth sorted
  // ---------------------------------------------------------------------------

  void _drawScene(
    Level level,
    List<Soldier> soldiers,
    int ox,
    int oy, {
    bool drawBars = true,
    List<Bullet> bullets = const <Bullet>[],
  }) {
    final List<_Drawable> drawables = <_Drawable>[];

    for (int ty = 0; ty < level.height; ty++) {
      for (int tx = 0; tx < level.width; tx++) {
        final Tile tile = level.tileAt(tx, ty);
        if (tile == Tile.wall) {
          final bool border =
              tx == 0 ||
              ty == 0 ||
              tx == level.width - 1 ||
              ty == level.height - 1;
          drawables.add(
            _Drawable(
              ty * GameConfig.tileSize + (border ? 5.0 : 6.0),
              0,
              tx.toDouble(),
              () => border
                  ? _drawBorderWallTile(level, tx, ty, ox, oy)
                  : _drawWallTile(level, tx, ty, ox, oy),
            ),
          );
        } else if (tile == Tile.rock) {
          drawables.add(
            _Drawable(
              (ty + 1) * GameConfig.tileSize.toDouble(),
              0,
              tx.toDouble(),
              () => _drawRockTile(level, tx, ty, ox, oy),
            ),
          );
        } else if (tile == Tile.tree) {
          drawables.add(
            _Drawable(
              (ty + 1) * GameConfig.tileSize.toDouble(),
              1,
              tx.toDouble(),
              () => _drawTree(tx, ty, ox, oy),
            ),
          );
        }
      }
    }

    for (final Soldier soldier in soldiers) {
      drawables.add(
        _Drawable(
          soldier.pos.y + 2,
          2,
          soldier.pos.x,
          () => _drawSoldier(soldier, ox, oy),
        ),
      );
    }

    // Bullets join the world depth sort so a wall, boulder or tree in front of
    // them hides the round instead of letting it appear to pass through.
    for (final Bullet bullet in bullets) {
      drawables.add(
        _Drawable(
          bullet.pos.y + 0.5,
          3,
          bullet.pos.x,
          () => _drawBullet(bullet, ox, oy),
        ),
      );
    }

    drawables.sort((_Drawable a, _Drawable b) {
      final int byY = a.y.compareTo(b.y);
      if (byY != 0) return byY;
      final int byOrder = a.order.compareTo(b.order);
      if (byOrder != 0) return byOrder;
      return a.tie.compareTo(b.tie);
    });

    for (final _Drawable drawable in drawables) {
      drawable.draw();
    }

    if (drawBars) {
      for (final Soldier soldier in soldiers) {
        if (soldier.alive) _drawReloadBar(soldier, ox, oy);
      }
    }
  }

  bool _isWall(Level level, int tx, int ty) {
    if (tx < 0 || ty < 0 || tx >= level.width || ty >= level.height) {
      return false;
    }
    return level.tileAt(tx, ty) == Tile.wall;
  }

  void _drawBorderWallTile(Level level, int tx, int ty, int ox, int oy) {
    final int x = fieldLeft + tx * GameConfig.tileSize + ox;
    final int y = fieldTop + ty * GameConfig.tileSize + oy;

    fb.checker(x, y + 6, 8, 2, MiniPalette.umber);

    // Low stone rim: a 3px top face and an 11px front face.
    fb.fillRect(x, y - 6, 8, 3, MiniPalette.warmGrey);
    fb.bayer8(x, y - 6, 8, 3, MiniPalette.stone, threshold: 20);
    fb.hline(x, x + 7, y - 6, MiniPalette.cream);
    fb.hline(x, x + 7, y - 3, MiniPalette.umber);

    fb.fillRect(x, y - 3, 8, 11, MiniPalette.warmGrey);
    fb.bayer8(x, y - 3, 8, 11, MiniPalette.stone, threshold: 16);
    fb.vline(x, y - 3, y + 7, MiniPalette.umber);
    fb.vline(x + 7, y - 3, y + 7, MiniPalette.umber);
    fb.hline(x, x + 7, y + 1, MiniPalette.umber);
    fb.hline(x, x + 7, y + 7, MiniPalette.umber);
    fb.vline(x + 3, y - 1, y, MiniPalette.umber);
    fb.vline(x + 6, y + 3, y + 4, MiniPalette.umber);
  }

  void _drawWallTile(Level level, int tx, int ty, int ox, int oy) {
    final int x = fieldLeft + tx * GameConfig.tileSize + ox;
    final int y = fieldTop + ty * GameConfig.tileSize + oy;
    final bool wallAbove = _isWall(level, tx, ty - 1);
    final bool wallBelow = _isWall(level, tx, ty + 1);
    final int seed = level.layoutSeed;

    if (!wallBelow) {
      fb.checker(x, y + 6, 8, 2, MiniPalette.umber);
    }

    if (!wallAbove) {
      fb.fillRect(x, y - 16, 8, 6, MiniPalette.warmGrey);
      fb.bayer8(x, y - 16, 8, 6, MiniPalette.stone, threshold: 22);
      fb.hline(x, x + 7, y - 16, MiniPalette.cream);
      if (((tx * 7 + ty * 5 + seed) & 3) == 0) {
        fb.pset(x + 2, y - 16, MiniPalette.umber);
        fb.pset(x + 3, y - 16, MiniPalette.umber);
      }
      fb.hline(x, x + 7, y - 10, MiniPalette.umber);
    }

    fb.fillRect(x, y - 10, 8, 18, MiniPalette.warmGrey);
    fb.bayer8(x, y - 10, 8, 18, MiniPalette.stone, threshold: 18);
    fb.vline(x, y - 10, y + 7, MiniPalette.umber);
    fb.vline(x + 7, y - 10, y + 7, MiniPalette.umber);
    fb.hline(x, x + 7, y - 4, MiniPalette.umber);
    fb.hline(x, x + 7, y + 2, MiniPalette.umber);
    fb.hline(x, x + 7, y + 7, MiniPalette.umber);
    fb.pset(x + 1, y - 8, MiniPalette.cream);
    fb.pset(x + 4, y - 1, MiniPalette.cream);
    fb.pset(x + 2, y + 4, MiniPalette.cream);

    if (((tx * 11 + ty * 5 + seed) & 15) == 0) {
      fb.pset(x + 5, y + 5, MiniPalette.olive);
    }

    if (!wallBelow) {
      fb.pset(x, y + 8, MiniPalette.warmGrey);
      fb.pset(x + 2, y + 8, MiniPalette.umber);
      fb.pset(x + 5, y + 8, MiniPalette.stone);
      fb.pset(x + 7, y + 9, MiniPalette.umber);
    }
  }

  void _drawRockTile(Level level, int tx, int ty, int ox, int oy) {
    final int x = fieldLeft + tx * GameConfig.tileSize + ox;
    final int y = fieldTop + ty * GameConfig.tileSize + oy;
    final int variant =
        ((tx * 7 + ty * 13 + level.layoutSeed) & 0x7FFFFFFF) %
        SpriteLibrary.rocks.length;
    fb.checker(x + 1, y + 5, 8, 3, MiniPalette.umber);
    fb.blit(SpriteLibrary.rocks[variant], x - 1, y - 1);
    if (((tx * 5 + ty * 3 + level.layoutSeed) & 7) == 0) {
      fb.pset(x + 3, y + 5, MiniPalette.olive);
      fb.pset(x + 4, y + 5, MiniPalette.sage);
    }
  }

  void _drawTree(int tx, int ty, int ox, int oy) {
    final int x = fieldLeft + tx * GameConfig.tileSize + ox - 3;
    final int y = fieldTop + (ty + 1) * GameConfig.tileSize + oy - 19;
    fb.checker(x + 4, y + 16, 7, 3, MiniPalette.umber);
    fb.blit(SpriteLibrary.tree, x, y);
  }

  void _drawSoldier(Soldier soldier, int ox, int oy) {
    final int cx = fieldLeft + soldier.pos.x.round() + ox;
    final int cy = fieldTop + soldier.pos.y.round() + oy;
    if (!soldier.alive) {
      _drawCorpse(soldier, cx, cy);
      return;
    }

    final List<int> remap = SpriteLibrary.remapFor(soldier.player);
    final int primary = soldier.player == 0
        ? MiniPalette.blue
        : MiniPalette.brick;

    _drawShadow(cx, cy + 2, width: 11);

    final int bob = soldier.moving && math.sin(soldier.walkPhase) > 0.35
        ? -1
        : 0;

    _drawLegs(soldier, cx, cy, primary);

    final Sprite body = _bodyFor(soldier.aim);
    final bool flip = soldier.aim.x < -0.3;
    fb.blit(body, cx - 4, cy - 13 + bob, flipX: flip, remap: remap);

    _drawGun(soldier, cx, cy);

    if (soldier.muzzle > 0) {
      _drawMuzzleFlash(soldier, cx, cy);
    }
  }

  Sprite _bodyFor(Vec2 aim) {
    if (aim.y > 0.4) return SpriteLibrary.soldierDown;
    if (aim.y < -0.4) return SpriteLibrary.soldierUp;
    return SpriteLibrary.soldierSide;
  }

  void _drawLegs(Soldier soldier, int cx, int cy, int primary) {
    final int step = soldier.moving
        ? (math.sin(soldier.walkPhase) > 0 ? 1 : -1)
        : 0;
    _drawLeg(cx - 4 + step, cy - 3, primary);
    _drawLeg(cx + 1 - step, cy - 3, primary);
  }

  void _drawLeg(int x, int y, int primary) {
    fb.fillRect(x, y, 3, 4, MiniPalette.ink);
    fb.fillRect(x + 1, y, 1, 3, primary);
  }

  void _drawGun(Soldier soldier, int cx, int cy) {
    final Vec2 aim = soldier.aim;
    final Vec2 perp = Vec2(-aim.y, aim.x);
    final Vec2 chest = Vec2(cx.toDouble(), (cy - 9).toDouble());
    final Vec2 grip = chest + aim * 6.0;
    final Vec2 muzzle = chest + aim * 11.5;
    final int primary = soldier.player == 0
        ? MiniPalette.blue
        : MiniPalette.brick;

    // Arm reaching out to the grip.
    _gunUnderlay(
      Vec2(cx.toDouble(), (cy - 10).toDouble()),
      grip,
      MiniPalette.ink,
    );
    _gunUnderlay(
      Vec2(cx + 1.0, (cy - 10).toDouble()),
      grip + Vec2(1, 0),
      primary,
    );

    // Ink underlay, then the coloured gun body offset one pixel sideways.
    _gunUnderlay(chest + aim * 3.4, muzzle, MiniPalette.ink);
    _gunSegment(chest, aim, perp, 4.0, 6.4, MiniPalette.umber);
    _gunSegment(chest, aim, perp, 6.2, 9.2, MiniPalette.warmGrey);
    _gunSegment(chest, aim, perp, 9.0, 11.5, MiniPalette.stone);

    final Vec2 tip = chest + aim * 11.2 + perp;
    fb.pset(tip.x.round(), tip.y.round(), MiniPalette.cream);
    final Vec2 hand = chest + aim * 6.0 + perp;
    fb.fillRect(hand.x.round() - 1, hand.y.round(), 2, 1, MiniPalette.stone);
    fb.pset(muzzle.x.round(), muzzle.y.round(), MiniPalette.ink);
  }

  void _gunUnderlay(Vec2 from, Vec2 to, int color) {
    fb.line(from.x.round(), from.y.round(), to.x.round(), to.y.round(), color);
  }

  void _gunSegment(
    Vec2 chest,
    Vec2 aim,
    Vec2 perp,
    double from,
    double to,
    int color,
  ) {
    final Vec2 a = chest + aim * from + perp;
    final Vec2 b = chest + aim * to + perp;
    fb.line(a.x.round(), a.y.round(), b.x.round(), b.y.round(), color);
  }

  void _drawMuzzleFlash(Soldier soldier, int cx, int cy) {
    final int mx = (cx + soldier.aim.x * 11.5).round();
    final int my = (cy - 9 + soldier.aim.y * 11.5).round();
    fb.fillRect(mx - 1, my - 1, 3, 3, MiniPalette.straw);
    fb.pset(mx, my, MiniPalette.cream);
    fb.pset(mx - 2, my, MiniPalette.clay);
    fb.pset(mx + 2, my, MiniPalette.clay);
    fb.pset(mx, my - 2, MiniPalette.clay);
    fb.pset(mx, my + 2, MiniPalette.clay);
  }

  void _drawReloadBar(Soldier soldier, int ox, int oy) {
    final int cx = fieldLeft + soldier.pos.x.round() + ox;
    final int cy = fieldTop + soldier.pos.y.round() + oy;
    final int y = cy - 17;
    if (y < arenaTop) return;
    final int filled = (soldier.reloadProgress * 7).round().clamp(0, 7);
    if (filled <= 0) return;
    final int primary = soldier.player == 0
        ? MiniPalette.blue
        : MiniPalette.brick;
    fb.fillRect(cx - 3, y + 1, 7, 1, MiniPalette.umber);
    fb.fillRect(
      cx - 3,
      y,
      filled,
      1,
      soldier.ready ? primary : MiniPalette.straw,
    );
    if (soldier.ready) {
      fb.pset(cx + 3, y, MiniPalette.cream);
    }
  }

  void _drawShadow(int cx, int cy, {int width = 11}) {
    final int half = width ~/ 2;
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -half; dx <= half; dx++) {
        final double v = (dx * dx) / (half * half) + dy * dy;
        if (v > 1.0) continue;
        final int px = cx + dx + 2;
        final int py = cy + dy + 1;
        final int cell = fb.bayer8At(px, py);
        if (cell < 18) {
          fb.pset(px, py, MiniPalette.umber);
        } else if (cell < 30) {
          fb.pset(px, py, MiniPalette.warmGrey);
        }
      }
    }
  }

  void _drawCorpse(Soldier soldier, int cx, int cy) {
    _drawShadow(cx, cy + 2, width: 11);
    final int shade = soldier.player == 0
        ? MiniPalette.blueDark
        : MiniPalette.brickDark;
    final int primary = soldier.player == 0
        ? MiniPalette.blue
        : MiniPalette.brick;
    fb.fillRect(cx - 5, cy - 4, 11, 5, MiniPalette.ink);
    fb.fillRect(cx - 4, cy - 4, 9, 3, shade);
    fb.fillRect(cx - 3, cy - 3, 4, 1, primary);
    fb.fillRect(cx + 2, cy - 4, 3, 2, primary);
    for (int dy = -3; dy <= 2; dy++) {
      for (int dx = -6; dx <= 6; dx++) {
        if (dx * dx + dy * dy > 26) continue;
        if (((cx + dx + cy + dy) % 3) != 0) continue;
        fb.pset(cx + dx, cy + dy + 1, MiniPalette.brick);
      }
    }
  }

  void _drawBullet(Bullet bullet, int ox, int oy) {
    final Vec2 direction = bullet.vel.normalized();
    final int x = fieldLeft + bullet.pos.x.round() + ox;
    final int y = fieldTop + bullet.pos.y.round() + oy;
    for (int i = 1; i <= 6; i++) {
      final int tx = (x - direction.x * i).round();
      final int ty = (y - direction.y * i).round();
      fb.fillRect(tx, ty, 2, 2, i <= 3 ? MiniPalette.straw : MiniPalette.cream);
    }
    fb.fillRect(x - 1, y - 1, 3, 3, MiniPalette.cream);
  }

  void _drawParticles(Match match, int ox, int oy) {
    for (final Particle particle in match.particles) {
      if (particle.dead) continue;
      final double ratio = particle.life / particle.maxLife;
      if (ratio < 0.3 &&
          ((particle.pos.x.round() + particle.pos.y.round()) & 1) == 0) {
        continue;
      }
      final int x = fieldLeft + particle.pos.x.round() + ox;
      final int y = fieldTop + particle.pos.y.round() + oy;
      fb.fillRect(x, y, particle.size, particle.size, particle.color);
    }
  }

  // ---------------------------------------------------------------------------
  // HUD
  // ---------------------------------------------------------------------------

  void _drawHud(Game game, Match match) {
    // A warm paper header strip, not an arcade black bar.
    fb.fillRect(0, 0, GameConfig.screenWidth, arenaTop, MiniPalette.paper);
    fb.hline(0, GameConfig.screenWidth - 1, arenaTop - 1, MiniPalette.umber);

    BitmapFont.draw(fb, 'P1', 6, 5, MiniPalette.blue, scale: 2);
    for (int i = 0; i < GameConfig.roundsToWin; i++) {
      _drawPip(31 + i * 10, 7, MiniPalette.blue, match.scores[0] > i);
    }

    BitmapFont.drawRight(fb, 'P2', 314, 5, MiniPalette.brick, scale: 2);
    for (int i = 0; i < GameConfig.roundsToWin; i++) {
      _drawPip(264 + i * 10, 7, MiniPalette.brick, match.scores[1] > i);
    }

    final String roundText = 'R${match.roundNumber}';
    final String timeText = _formatClock(match.secondsLeft);
    final int totalWidth =
        BitmapFont.widthOf(roundText, scale: 2) +
        5 +
        BitmapFont.widthOf(timeText, scale: 2);
    final int cx = (GameConfig.screenWidth - totalWidth) ~/ 2;
    BitmapFont.draw(fb, roundText, cx, 5, MiniPalette.ink, scale: 2);
    BitmapFont.draw(
      fb,
      timeText,
      cx + BitmapFont.widthOf(roundText, scale: 2) + 5,
      5,
      match.secondsLeft <= 10 ? MiniPalette.brick : MiniPalette.ink,
      scale: 2,
    );

    final String mode = game.mode == GameMode.vsCpu ? 'CPU' : '2P';
    final String seed = (match.level.seed % 100000).toString().padLeft(5, '0');
    BitmapFont.drawCentered(fb, '$mode  SEED $seed', 20, MiniPalette.warmGrey);
  }

  void _drawPip(int x, int y, int color, bool filled) {
    if (filled) {
      fb.fillRect(x, y, 5, 5, color);
      fb.pset(x + 2, y, MiniPalette.cream);
      fb.pset(x + 2, y + 4, MiniPalette.umber);
    } else {
      fb.rect(x, y, 5, 5, MiniPalette.warmGrey);
      fb.pset(x + 2, y + 2, MiniPalette.paper);
    }
  }

  String _formatClock(int totalSeconds) {
    final int minutes = totalSeconds ~/ 60;
    final int seconds = totalSeconds % 60;
    return '$minutes:${seconds.toString().padLeft(2, '0')}';
  }

  // ---------------------------------------------------------------------------
  // Title and overlays
  // ---------------------------------------------------------------------------

  void _renderTitle(Game game, double time) {
    if (game.camera == CameraMode.isometric) {
      _renderTitleIso(game, time);
    } else {
      _renderTitleOblique(game, time);
    }
  }

  void _renderTitleOblique(Game game, double time) {
    final Level level = game.preview;
    _drawPage();
    _drawTerrain(level, 0, 0);

    final Soldier blue = Soldier(player: 0, pos: level.spawnA, aim: Vec2.right);
    final Soldier red = Soldier(player: 1, pos: level.spawnB, aim: Vec2.left);
    blue.aim = (red.pos - blue.pos).normalized();
    red.aim = (blue.pos - red.pos).normalized();
    _drawScene(level, <Soldier>[blue, red], 0, 0, drawBars: false);

    _drawTitleChrome(game, time);
  }

  void _renderTitleIso(Game game, double time) {
    final Level level = game.preview;
    final Soldier blue = Soldier(player: 0, pos: level.spawnA, aim: Vec2.right);
    final Soldier red = Soldier(player: 1, pos: level.spawnB, aim: Vec2.left);
    blue.aim = (red.pos - blue.pos).normalized();
    red.aim = (blue.pos - red.pos).normalized();
    _iso.drawTitle(level, <Soldier>[blue, red]);
    _drawTitleChrome(game, time);
  }

  void _drawTitleChrome(Game game, double time) {
    // Fade the miniature into the page, then set a paper card on top.
    fb.bayer8(
      0,
      0,
      GameConfig.screenWidth,
      GameConfig.screenHeight,
      MiniPalette.cream,
      threshold: 56,
    );
    _panel(32, 36, 256, 168, border: MiniPalette.umber);

    final int titleX =
        (GameConfig.screenWidth - BitmapFont.widthOf('SNIPER', scale: 5)) ~/ 2;
    BitmapFont.draw(fb, 'SNIPER', titleX + 3, 53, MiniPalette.umber, scale: 5);
    BitmapFont.draw(fb, 'SNIPER', titleX, 50, MiniPalette.brick, scale: 5);

    BitmapFont.drawCentered(
      fb,
      'COVER FIRE',
      86,
      MiniPalette.warmGrey,
      scale: 2,
    );
    fb.hline(80, 240, 104, MiniPalette.umber);

    if (game.touchMode) {
      _modeLine('VS CPU', 114, true);
      BitmapFont.drawCentered(
        fb,
        'TOUCH CONTROLS',
        132,
        MiniPalette.warmGrey,
        scale: 2,
      );
    } else {
      _modeLine('1  TWO PLAYERS', 114, game.mode == GameMode.twoPlayers);
      _modeLine('2  VS CPU', 132, game.mode == GameMode.vsCpu);
    }

    final bool blink = ((time * 2).floor() % 2) == 0;
    BitmapFont.drawCentered(
      fb,
      game.touchMode ? 'TAP START' : 'ENTER  START',
      152,
      blink ? MiniPalette.brick : MiniPalette.olive,
      scale: 2,
    );
    if (game.touchMode) {
      BitmapFont.drawCentered(
        fb,
        'STICK MOVE   FIRE SHOOT',
        172,
        MiniPalette.warmGrey,
      );
      BitmapFont.drawCentered(
        fb,
        'VIEW CAMERA   NEW MAP',
        182,
        MiniPalette.warmGrey,
      );
    } else {
      BitmapFont.drawCentered(
        fb,
        'R  NEW MAP    M  ${game.muted ? 'SOUND OFF' : 'SOUND ON'}',
        172,
        MiniPalette.warmGrey,
      );
      BitmapFont.drawCentered(
        fb,
        'P1 ARROWS+Z   P2 WASD+SPACE   V VIEW',
        182,
        MiniPalette.warmGrey,
      );
    }
    BitmapFont.drawCentered(
      fb,
      'SEED ${(game.seed % 100000).toString().padLeft(5, '0')}  '
      '${game.camera == CameraMode.isometric ? 'ISO' : '3Q'}',
      192,
      MiniPalette.warmGrey,
    );
  }

  void _modeLine(String label, int y, bool selected) {
    if (selected) {
      BitmapFont.draw(fb, '>', 78, y, MiniPalette.clay, scale: 2);
      BitmapFont.draw(fb, label, 94, y, MiniPalette.olive, scale: 2);
    } else {
      BitmapFont.draw(fb, label, 94, y, MiniPalette.warmGrey, scale: 2);
    }
  }

  void _drawRoundIntro(Match match) {
    fb.bayer8(0, 96, 320, 56, MiniPalette.cream, threshold: 52);
    _textCenterShadow(
      'ROUND ${match.roundNumber}',
      104,
      MiniPalette.ink,
      scale: 3,
    );
    final bool fight = match.phaseTimer < 0.55;
    BitmapFont.drawCenteredShadow(
      fb,
      fight ? 'FIGHT!' : 'READY',
      134,
      fight ? MiniPalette.brick : MiniPalette.olive,
      scale: 2,
    );
    if (fight) fb.hline(128, 192, 144, MiniPalette.brick);
  }

  void _drawRoundOver(Match match) {
    fb.bayer8(
      0,
      arenaTop,
      GameConfig.screenWidth,
      GameConfig.screenHeight - arenaTop,
      MiniPalette.cream,
      threshold: 56,
    );
    _panel(88, 92, 144, 64);

    final int? winner = match.roundWinner;
    final String label = winner == null
        ? 'DRAW'
        : (winner == 0 ? 'BLUE WINS' : 'RED WINS');
    final int color = winner == null
        ? MiniPalette.olive
        : (winner == 0 ? MiniPalette.blue : MiniPalette.brick);

    _textCenterShadow(label, 100, color, scale: 2);
    _textCenterShadow(
      '${match.scores[0]} - ${match.scores[1]}',
      120,
      MiniPalette.ink,
      scale: 3,
    );
    BitmapFont.drawCentered(
      fb,
      match.matchWinner == null ? 'NEXT ROUND' : 'MATCH OVER',
      145,
      MiniPalette.warmGrey,
    );
  }

  void _drawResults(Match match, double time) {
    fb.bayer8(
      0,
      0,
      GameConfig.screenWidth,
      GameConfig.screenHeight,
      MiniPalette.cream,
      threshold: 56,
    );
    _panel(64, 72, 192, 96);
    BitmapFont.drawCentered(fb, 'MATCH OVER', 82, MiniPalette.warmGrey);

    final int winner = match.matchWinner ?? 0;
    _textCenterShadow(
      winner == 0 ? 'BLUE WINS' : 'RED WINS',
      98,
      winner == 0 ? MiniPalette.blue : MiniPalette.brick,
      scale: 3,
    );
    _textCenterShadow(
      '${match.scores[0]} - ${match.scores[1]}',
      124,
      MiniPalette.ink,
      scale: 3,
    );
    final bool blink = ((time * 2).floor() % 2) == 0;
    BitmapFont.drawCentered(
      fb,
      'ENTER REMATCH',
      150,
      blink ? MiniPalette.brick : MiniPalette.olive,
      scale: 2,
    );
  }

  void _drawPause() {
    fb.bayer8(
      0,
      0,
      GameConfig.screenWidth,
      GameConfig.screenHeight,
      MiniPalette.cream,
      threshold: 56,
    );
    _panel(88, 92, 144, 64);
    _textCenterShadow('PAUSED', 100, MiniPalette.ink, scale: 3);
    BitmapFont.drawCentered(fb, 'ESC RESUMES', 132, MiniPalette.warmGrey);
    BitmapFont.drawCentered(fb, 'R RESTARTS', 142, MiniPalette.warmGrey);
  }

  void _panel(int x, int y, int w, int h, {int border = MiniPalette.umber}) {
    // Soft paper-card shadow.
    fb.bayer8(x + 6, y + 8, w, h, MiniPalette.umber, threshold: 8);
    fb.bayer8(x + 3, y + 4, w, h, MiniPalette.umber, threshold: 4);

    fb.fillRect(x, y, w, h, MiniPalette.paper);
    fb.rect(x, y, w, h, border);
    fb.hline(x + 1, x + w - 2, y + 1, MiniPalette.cream);
    fb.vline(x + 1, y + 1, y + h - 2, MiniPalette.cream);
    fb.pset(x, y, MiniPalette.straw);
    fb.pset(x + w - 1, y, MiniPalette.straw);
    fb.pset(x, y + h - 1, MiniPalette.straw);
    fb.pset(x + w - 1, y + h - 1, MiniPalette.straw);
  }

  void _textCenterShadow(String text, int y, int color, {int scale = 1}) {
    final int x =
        (GameConfig.screenWidth - BitmapFont.widthOf(text, scale: scale)) ~/ 2;
    BitmapFont.draw(fb, text, x + 1, y + 1, MiniPalette.umber, scale: scale);
    BitmapFont.draw(fb, text, x, y, color, scale: scale);
  }

  // ---------------------------------------------------------------------------
  // Debug overlay
  // ---------------------------------------------------------------------------

  void _renderDebug(Game game, double time) {
    final Match? match = game.match;
    if (match == null) {
      fb.fillRect(8, 40, 150, 22, MiniPalette.paper);
      fb.rect(8, 40, 150, 22, MiniPalette.umber);
      BitmapFont.draw(fb, 'DBG TITLE', 12, 44, MiniPalette.olive);
      BitmapFont.draw(fb, 'SEED ${game.seed}', 12, 52, MiniPalette.olive);
      return;
    }

    final Soldier a = match.soldiers[0];
    final Soldier b = match.soldiers[1];
    if (game.camera == CameraMode.isometric) {
      _iso.drawDebugGrid(match);
    } else {
      for (int x = 8; x < GameConfig.arenaWidth; x += 8) {
        fb.vline(
          fieldLeft + x,
          fieldTop,
          fieldTop + GameConfig.arenaHeight - 1,
          MiniPalette.warmGrey,
        );
      }
      for (int y = 8; y < GameConfig.arenaHeight; y += 8) {
        fb.hline(
          fieldLeft,
          fieldLeft + GameConfig.arenaWidth - 1,
          fieldTop + y,
          MiniPalette.warmGrey,
        );
      }

      final bool clear = hasLineOfSight(match.level, a.pos, b.pos);
      fb.line(
        fieldLeft + a.pos.x.round(),
        fieldTop + a.pos.y.round(),
        fieldLeft + b.pos.x.round(),
        fieldTop + b.pos.y.round(),
        clear ? MiniPalette.olive : MiniPalette.brick,
      );
    }

    fb.fillRect(0, arenaTop, 180, 40, MiniPalette.paper);
    fb.rect(0, arenaTop, 180, 40, MiniPalette.umber);
    BitmapFont.draw(
      fb,
      'DBG ${_phaseName(match.phase)}',
      3,
      arenaTop + 3,
      MiniPalette.olive,
    );
    BitmapFont.draw(
      fb,
      'SEED ${match.level.seed}',
      3,
      arenaTop + 9,
      MiniPalette.olive,
    );
    BitmapFont.draw(
      fb,
      'P1 ${a.pos.x.round()},${a.pos.y.round()} RL${a.reload.toStringAsFixed(1)}',
      3,
      arenaTop + 15,
      MiniPalette.blue,
    );
    BitmapFont.draw(
      fb,
      'P2 ${b.pos.x.round()},${b.pos.y.round()} RL${b.reload.toStringAsFixed(1)}',
      3,
      arenaTop + 21,
      MiniPalette.brick,
    );
    BitmapFont.draw(
      fb,
      'T ${time.toStringAsFixed(1)}  '
      '${game.camera == CameraMode.isometric ? 'ISO' : '3Q'}',
      3,
      arenaTop + 27,
      MiniPalette.warmGrey,
    );
  }

  String _phaseName(MatchPhase phase) {
    switch (phase) {
      case MatchPhase.intro:
        return 'INTRO';
      case MatchPhase.playing:
        return 'PLAY';
      case MatchPhase.roundOver:
        return 'ROUND END';
      case MatchPhase.matchOver:
        return 'MATCH END';
    }
  }
}

class _Drawable {
  _Drawable(this.y, this.order, this.tie, this.draw);

  final double y;
  final int order;
  final double tie;
  final void Function() draw;
}
