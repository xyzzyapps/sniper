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

/// Paints the whole game into a 128x128 indexed framebuffer.
///
/// The renderer is pure Dart and browser-independent; the web shell only turns
/// [fb] into RGBA pixels and scales it up.
class SceneRenderer {
  SceneRenderer({
    int width = GameConfig.screenWidth,
    int height = GameConfig.screenHeight,
  }) : fb = Framebuffer(width, height) {
    _iso = IsometricWorld(fb);
  }

  final Framebuffer fb;
  late final IsometricWorld _iso;

  static const int arenaTop = GameConfig.hudHeight;

  void render(Game game, double time) {
    fb.clear(PicoPalette.black);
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

    _drawTerrain(match.level, ox, oy);
    _drawScene(match.level, match.soldiers, ox, oy);
    _drawBullets(match, ox, oy);
    _drawParticles(match, ox, oy);
    _drawHud(game, match);
    _drawMatchOverlays(game, match, time);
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
    final int top = arenaTop + oy;
    // Overscan by a few pixels so camera shake never reveals black edges.
    fb.fillRect(
      ox - 3,
      top - 3,
      GameConfig.arenaWidth + 6,
      GameConfig.arenaHeight + 6,
      PicoPalette.yellow,
    );

    final int seed = level.layoutSeed;
    for (int y = 0; y < GameConfig.arenaHeight; y++) {
      for (int x = 0; x < GameConfig.arenaWidth; x++) {
        final int h = (x * 73856093) ^ (y * 19349663) ^ (seed * 83492791);
        if (h % 13 == 0) {
          fb.pset(x + ox, y + top, PicoPalette.black);
        } else if (h % 167 == 0) {
          fb.pset(x + ox, y + top, PicoPalette.brown);
        }
      }
    }

    fb.hline(
      ox,
      ox + GameConfig.arenaWidth - 1,
      top + GameConfig.arenaHeight - 1,
      PicoPalette.darkGrey,
    );

    for (final Decor decor in level.decor) {
      final int x = decor.pos.x.round() + ox;
      final int y = decor.pos.y.round() + top;
      switch (decor.kind) {
        case DecorKind.grass:
          fb.pset(x, y, PicoPalette.darkGreen);
          fb.pset(x, y - 1, PicoPalette.darkGreen);
          fb.pset(x + 1, y, PicoPalette.green);
        case DecorKind.flower:
          fb.pset(x, y, PicoPalette.darkGreen);
          fb.pset(x, y - 1, PicoPalette.red);
          fb.pset(x + 1, y - 1, PicoPalette.red);
          fb.pset(x + 1, y - 2, PicoPalette.yellow);
        case DecorKind.pebble:
          fb.pset(x, y, PicoPalette.darkGrey);
          fb.pset(x + 1, y, PicoPalette.lightGrey);
        case DecorKind.rubble:
          fb.pset(x, y, PicoPalette.darkGrey);
          fb.pset(x + 1, y, PicoPalette.darkGrey);
          fb.pset(x, y + 1, PicoPalette.darkGrey);
        case DecorKind.crater:
          fb.hline(x - 2, x + 2, y - 1, PicoPalette.brown);
          fb.hline(x - 3, x + 3, y, PicoPalette.black);
          fb.hline(x - 2, x + 2, y + 1, PicoPalette.darkGrey);
          fb.pset(x - 2, y - 1, PicoPalette.lightGrey);
          fb.pset(x + 3, y, PicoPalette.brown);
        case DecorKind.bones:
          fb.pset(x, y, PicoPalette.white);
          fb.pset(x + 1, y, PicoPalette.lightGrey);
          fb.pset(x, y - 1, PicoPalette.white);
          fb.pset(x + 2, y + 1, PicoPalette.lightGrey);
        case DecorKind.debris:
          fb.pset(x, y, PicoPalette.darkGrey);
          fb.pset(x + 1, y, PicoPalette.brown);
          fb.pset(x, y + 1, PicoPalette.lightGrey);
        case DecorKind.track:
          fb.pset(x, y, PicoPalette.brown);
          fb.pset(x + 1, y + 1, PicoPalette.brown);
          fb.pset(x + 2, y + 1, PicoPalette.darkGrey);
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
    final int x = tx * GameConfig.tileSize + ox;
    final int y = arenaTop + ty * GameConfig.tileSize + oy;

    fb.checker(x, y + 5, 8, 3, PicoPalette.black);

    // Low rim wall: 2px top face, 7px front face.
    fb.fillRect(x, y - 3, 8, 2, PicoPalette.darkGrey);
    for (int px = 0; px < 8; px += 2) {
      fb.pset(x + px, y - 2, PicoPalette.black);
    }
    fb.hline(x, x + 7, y - 3, PicoPalette.lightGrey);
    fb.hline(x, x + 7, y - 1, PicoPalette.black);

    fb.fillRect(x, y - 1, 8, 7, PicoPalette.darkBlue);
    fb.vline(x, y - 1, y + 5, PicoPalette.black);
    fb.vline(x + 7, y - 1, y + 5, PicoPalette.black);
    fb.hline(x, x + 7, y + 2, PicoPalette.darkGrey);
    fb.hline(x, x + 7, y + 5, PicoPalette.darkGrey);
    fb.vline(x + 3, y, y + 1, PicoPalette.darkGrey);
    fb.vline(x + 6, y + 3, y + 4, PicoPalette.darkGrey);
  }

  void _drawWallTile(Level level, int tx, int ty, int ox, int oy) {
    final int x = tx * GameConfig.tileSize + ox;
    final int y = arenaTop + ty * GameConfig.tileSize + oy;
    final bool wallAbove = _isWall(level, tx, ty - 1);
    final bool wallBelow = _isWall(level, tx, ty + 1);
    final int seed = level.layoutSeed;

    if (!wallBelow) {
      fb.checker(x, y + 5, 8, 3, PicoPalette.black);
    }

    if (!wallAbove) {
      fb.fillRect(x, y - 9, 8, 5, PicoPalette.darkGrey);
      for (int py = 0; py < 5; py++) {
        for (int px = 0; px < 8; px++) {
          if (((px + py) & 1) == 0) {
            fb.pset(x + px, y - 9 + py, PicoPalette.black);
          }
        }
      }
      fb.hline(x, x + 7, y - 9, PicoPalette.lightGrey);
      if (((tx * 7 + ty * 5 + seed) & 3) == 0) {
        fb.pset(x + 2, y - 9, PicoPalette.black);
        fb.pset(x + 3, y - 9, PicoPalette.black);
      }
      fb.hline(x, x + 7, y - 4, PicoPalette.black);
    }

    fb.fillRect(x, y - 4, 8, 10, PicoPalette.darkGrey);
    fb.vline(x, y - 4, y + 6, PicoPalette.black);
    fb.vline(x + 7, y - 4, y + 6, PicoPalette.black);
    fb.hline(x, x + 7, y - 1, PicoPalette.black);
    fb.hline(x, x + 7, y + 3, PicoPalette.black);
    fb.hline(x, x + 7, y + 6, PicoPalette.black);
    fb.vline(x + 2, y - 3, y - 2, PicoPalette.black);
    fb.vline(x + 6, y, y + 2, PicoPalette.black);
    fb.vline(x + 2, y + 4, y + 5, PicoPalette.black);
    fb.pset(x + 1, y - 3, PicoPalette.lightGrey);
    fb.pset(x + 4, y + 1, PicoPalette.lightGrey);

    if (((tx * 11 + ty * 5 + seed) & 15) == 0) {
      fb.pset(x + 5, y + 4, PicoPalette.darkGreen);
    }

    if (!wallBelow) {
      fb.pset(x, y + 7, PicoPalette.darkGrey);
      fb.pset(x + 2, y + 7, PicoPalette.black);
      fb.pset(x + 5, y + 7, PicoPalette.darkGrey);
      fb.pset(x + 7, y + 8, PicoPalette.black);
    }
  }

  void _drawRockTile(Level level, int tx, int ty, int ox, int oy) {
    final int x = tx * GameConfig.tileSize + ox;
    final int y = arenaTop + ty * GameConfig.tileSize + oy;
    final int variant =
        ((tx * 7 + ty * 13 + level.layoutSeed) & 0x7FFFFFFF) %
        SpriteLibrary.rocks.length;
    fb.checker(x + 1, y + 5, 8, 3, PicoPalette.black);
    fb.blit(SpriteLibrary.rocks[variant], x - 1, y - 1);
    if (((tx * 5 + ty * 3 + level.layoutSeed) & 7) == 0) {
      fb.pset(x + 3, y + 5, PicoPalette.darkGreen);
      fb.pset(x + 4, y + 5, PicoPalette.green);
    }
  }

  void _drawTree(int tx, int ty, int ox, int oy) {
    final int x = tx * GameConfig.tileSize + ox - 3;
    final int y = arenaTop + (ty + 1) * GameConfig.tileSize + oy - 19;
    fb.checker(x + 4, y + 16, 7, 3, PicoPalette.black);
    fb.blit(SpriteLibrary.tree, x, y);
  }

  void _drawSoldier(Soldier soldier, int ox, int oy) {
    final int cx = soldier.pos.x.round() + ox;
    final int cy = arenaTop + soldier.pos.y.round() + oy;
    if (!soldier.alive) {
      _drawCorpse(soldier, cx, cy);
      return;
    }

    final List<int> remap = SpriteLibrary.remapFor(soldier.player);
    final int primary = soldier.player == 0
        ? PicoPalette.blue
        : PicoPalette.red;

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
    fb.fillRect(x, y, 3, 4, PicoPalette.black);
    fb.fillRect(x + 1, y, 1, 3, primary);
  }

  void _drawGun(Soldier soldier, int cx, int cy) {
    final Vec2 aim = soldier.aim;
    final Vec2 perp = Vec2(-aim.y, aim.x);
    final Vec2 chest = Vec2(cx.toDouble(), (cy - 9).toDouble());
    final Vec2 grip = chest + aim * 6.0;
    final Vec2 muzzle = chest + aim * 11.5;
    final int primary = soldier.player == 0
        ? PicoPalette.blue
        : PicoPalette.red;

    // Arm reaching out to the grip.
    _gunUnderlay(
      Vec2(cx.toDouble(), (cy - 10).toDouble()),
      grip,
      PicoPalette.black,
    );
    _gunUnderlay(
      Vec2(cx + 1.0, (cy - 10).toDouble()),
      grip + Vec2(1, 0),
      primary,
    );

    // Black underlay, then the coloured gun body offset one pixel sideways.
    _gunUnderlay(chest + aim * 3.4, muzzle, PicoPalette.black);
    _gunSegment(chest, aim, perp, 4.0, 6.4, PicoPalette.brown);
    _gunSegment(chest, aim, perp, 6.2, 9.2, PicoPalette.lightGrey);
    _gunSegment(chest, aim, perp, 9.0, 11.5, PicoPalette.lightGrey);

    final Vec2 tip = chest + aim * 11.2 + perp;
    fb.pset(tip.x.round(), tip.y.round(), PicoPalette.white);
    final Vec2 hand = chest + aim * 6.0 + perp;
    fb.fillRect(hand.x.round() - 1, hand.y.round(), 2, 1, PicoPalette.peach);
    fb.pset(muzzle.x.round(), muzzle.y.round(), PicoPalette.black);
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
    fb.fillRect(mx - 1, my - 1, 3, 3, PicoPalette.orange);
    fb.pset(mx, my, PicoPalette.white);
    fb.pset(mx - 2, my, PicoPalette.red);
    fb.pset(mx + 2, my, PicoPalette.red);
    fb.pset(mx, my - 2, PicoPalette.red);
    fb.pset(mx, my + 2, PicoPalette.red);
    fb.pset(mx - 1, my - 1, PicoPalette.yellow);
    fb.pset(mx + 1, my + 1, PicoPalette.yellow);
  }

  void _drawReloadBar(Soldier soldier, int ox, int oy) {
    final int cx = soldier.pos.x.round() + ox;
    final int cy = arenaTop + soldier.pos.y.round() + oy;
    final int y = cy - 16;
    if (y < arenaTop) return;
    final int filled = (soldier.reloadProgress * 7).round().clamp(0, 7);
    if (filled <= 0) return;
    final int primary = soldier.player == 0
        ? PicoPalette.blue
        : PicoPalette.red;
    fb.fillRect(cx - 3, y + 1, 7, 1, PicoPalette.black);
    fb.fillRect(
      cx - 3,
      y,
      filled,
      1,
      soldier.ready ? primary : PicoPalette.orange,
    );
    if (soldier.ready) {
      fb.pset(cx + 3, y, PicoPalette.white);
    }
  }

  void _drawShadow(int cx, int cy, {int width = 11}) {
    final int half = width ~/ 2;
    for (int dy = -1; dy <= 1; dy++) {
      for (int dx = -half; dx <= half; dx++) {
        final double v = (dx * dx) / (half * half) + dy * dy;
        if (v <= 1.0 && ((dx + dy + cx + cy) & 1) == 0) {
          fb.pset(cx + dx, cy + dy, PicoPalette.black);
        }
      }
    }
  }

  void _drawCorpse(Soldier soldier, int cx, int cy) {
    _drawShadow(cx, cy + 2, width: 11);
    final int shade = soldier.player == 0
        ? PicoPalette.darkBlue
        : PicoPalette.darkPurple;
    final int primary = soldier.player == 0
        ? PicoPalette.blue
        : PicoPalette.red;
    fb.fillRect(cx - 5, cy - 4, 11, 5, PicoPalette.black);
    fb.fillRect(cx - 4, cy - 4, 9, 3, shade);
    fb.fillRect(cx - 3, cy - 3, 4, 1, primary);
    fb.fillRect(cx + 2, cy - 4, 3, 2, primary);
    for (int dy = -3; dy <= 2; dy++) {
      for (int dx = -6; dx <= 6; dx++) {
        if (dx * dx + dy * dy > 26) continue;
        if (((cx + dx + cy + dy) % 3) != 0) continue;
        fb.pset(cx + dx, cy + dy + 1, PicoPalette.red);
      }
    }
  }

  void _drawBullets(Match match, int ox, int oy) {
    for (final Bullet bullet in match.bullets) {
      final Vec2 direction = bullet.vel.normalized();
      final int x = bullet.pos.x.round() + ox;
      final int y = arenaTop + bullet.pos.y.round() + oy;
      for (int i = 1; i <= 4; i++) {
        final int tx = (x - direction.x * i).round();
        final int ty = (y - direction.y * i).round();
        fb.pset(tx, ty, i <= 2 ? PicoPalette.orange : PicoPalette.yellow);
      }
      fb.fillRect(x - 1, y - 1, 2, 2, PicoPalette.white);
    }
  }

  void _drawParticles(Match match, int ox, int oy) {
    for (final Particle particle in match.particles) {
      if (particle.dead) continue;
      final double ratio = particle.life / particle.maxLife;
      if (ratio < 0.3 &&
          ((particle.pos.x.round() + particle.pos.y.round()) & 1) == 0) {
        continue;
      }
      final int x = particle.pos.x.round() + ox;
      final int y = arenaTop + particle.pos.y.round() + oy;
      fb.fillRect(x, y, particle.size, particle.size, particle.color);
    }
  }

  // ---------------------------------------------------------------------------
  // HUD
  // ---------------------------------------------------------------------------

  void _drawHud(Game game, Match match) {
    fb.fillRect(0, 0, GameConfig.screenWidth, arenaTop, PicoPalette.black);

    BitmapFont.draw(fb, 'P1', 3, 3, PicoPalette.blue);
    for (int i = 0; i < GameConfig.roundsToWin; i++) {
      _drawPip(13 + i * 5, 4, PicoPalette.blue, match.scores[0] > i);
    }

    BitmapFont.drawRight(fb, 'P2', 125, 3, PicoPalette.red);
    for (int i = 0; i < GameConfig.roundsToWin; i++) {
      _drawPip(100 + i * 5, 4, PicoPalette.red, match.scores[1] > i);
    }

    final String roundText = 'R${match.roundNumber}';
    final String timeText = _formatClock(match.secondsLeft);
    final int totalWidth =
        BitmapFont.widthOf(roundText) + 3 + BitmapFont.widthOf(timeText);
    final int cx = (GameConfig.screenWidth - totalWidth) ~/ 2;
    BitmapFont.draw(fb, roundText, cx, 3, PicoPalette.yellow);
    BitmapFont.draw(
      fb,
      timeText,
      cx + BitmapFont.widthOf(roundText) + 3,
      3,
      match.secondsLeft <= 10 ? PicoPalette.red : PicoPalette.white,
    );

    final String mode = game.mode == GameMode.vsCpu ? 'CPU' : '2P';
    final String seed = (match.level.seed % 100000).toString().padLeft(5, '0');
    BitmapFont.drawCentered(fb, '$mode SEED $seed', 9, PicoPalette.darkGrey);

    fb.hline(0, GameConfig.screenWidth - 1, 15, PicoPalette.darkBlue);
  }

  void _drawPip(int x, int y, int color, bool filled) {
    if (filled) {
      fb.fillRect(x, y, 3, 3, color);
      fb.pset(x + 1, y, PicoPalette.white);
    } else {
      fb.rect(x, y, 3, 3, PicoPalette.darkGrey);
      fb.pset(x + 1, y + 1, PicoPalette.darkBlue);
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
    fb.bayer(
      0,
      0,
      GameConfig.screenWidth,
      GameConfig.screenHeight,
      0,
      threshold: 8,
    );
    _panel(6, 12, 116, 108, border: PicoPalette.lightGrey);

    final int titleX =
        (GameConfig.screenWidth - BitmapFont.widthOf('SNIPER', scale: 4)) ~/ 2;
    BitmapFont.draw(fb, 'SNIPER', titleX + 1, 21, PicoPalette.red, scale: 4);
    BitmapFont.draw(fb, 'SNIPER', titleX, 19, PicoPalette.yellow, scale: 4);

    BitmapFont.drawCentered(fb, 'COVER FIRE', 44, PicoPalette.lightGrey);
    fb.hline(34, 93, 51, PicoPalette.darkGrey);

    _modeLine('1  TWO PLAYERS', 58, game.mode == GameMode.twoPlayers);
    _modeLine('2  VS CPU', 68, game.mode == GameMode.vsCpu);

    final bool blink = ((time * 2).floor() % 2) == 0;
    BitmapFont.drawCentered(
      fb,
      'ENTER  START',
      82,
      blink ? PicoPalette.yellow : PicoPalette.white,
    );
    BitmapFont.drawCentered(
      fb,
      'R  NEW MAP    M  ${game.muted ? 'SOUND OFF' : 'SOUND ON'}',
      92,
      PicoPalette.lightGrey,
    );
    BitmapFont.drawCentered(
      fb,
      'V VIEW  ARROWS+Z WASD+SPACE',
      101,
      PicoPalette.darkGrey,
    );
    BitmapFont.drawCentered(
      fb,
      'SEED ${(game.seed % 100000).toString().padLeft(5, '0')}  '
      '${game.camera == CameraMode.isometric ? 'ISO' : '3Q'}',
      111,
      PicoPalette.darkGrey,
    );
  }

  void _modeLine(String label, int y, bool selected) {
    if (selected) {
      BitmapFont.draw(fb, '>', 26, y, PicoPalette.yellow);
      BitmapFont.draw(fb, label, 34, y, PicoPalette.yellow);
    } else {
      BitmapFont.draw(fb, label, 34, y, PicoPalette.darkGrey);
    }
  }

  void _drawRoundIntro(Match match) {
    fb.bayer(0, 44, 128, 40, 0, threshold: 14);
    _textCenterShadow(
      'ROUND ${match.roundNumber}',
      50,
      PicoPalette.yellow,
      scale: 2,
    );
    final bool fight = match.phaseTimer < 0.55;
    BitmapFont.drawCenteredShadow(
      fb,
      fight ? 'FIGHT!' : 'READY',
      70,
      fight ? PicoPalette.red : PicoPalette.white,
    );
    if (fight) fb.hline(52, 75, 78, PicoPalette.red);
  }

  void _drawRoundOver(Match match) {
    fb.bayer(0, arenaTop, 128, 112, 0, threshold: 14);
    _panel(18, 44, 92, 42);

    final int? winner = match.roundWinner;
    final String label = winner == null
        ? 'DRAW'
        : (winner == 0 ? 'BLUE WINS' : 'RED WINS');
    final int color = winner == null
        ? PicoPalette.yellow
        : (winner == 0 ? PicoPalette.blue : PicoPalette.red);

    _textCenterShadow(label, 50, color, scale: 2);
    _textCenterShadow(
      '${match.scores[0]} - ${match.scores[1]}',
      66,
      PicoPalette.white,
      scale: 2,
    );
    BitmapFont.drawCentered(
      fb,
      match.matchWinner == null ? 'NEXT ROUND' : 'MATCH OVER',
      78,
      PicoPalette.lightGrey,
    );
  }

  void _drawResults(Match match, double time) {
    fb.bayer(
      0,
      0,
      GameConfig.screenWidth,
      GameConfig.screenHeight,
      0,
      threshold: 14,
    );
    _panel(12, 36, 104, 56);
    BitmapFont.drawCentered(fb, 'MATCH OVER', 41, PicoPalette.lightGrey);

    final int winner = match.matchWinner ?? 0;
    _textCenterShadow(
      winner == 0 ? 'BLUE WINS' : 'RED WINS',
      50,
      winner == 0 ? PicoPalette.blue : PicoPalette.red,
      scale: 2,
    );
    _textCenterShadow(
      '${match.scores[0]} - ${match.scores[1]}',
      68,
      PicoPalette.white,
      scale: 2,
    );
    final bool blink = ((time * 2).floor() % 2) == 0;
    BitmapFont.drawCentered(
      fb,
      'ENTER REMATCH',
      82,
      blink ? PicoPalette.yellow : PicoPalette.white,
    );
  }

  void _drawPause() {
    fb.bayer(
      0,
      0,
      GameConfig.screenWidth,
      GameConfig.screenHeight,
      0,
      threshold: 14,
    );
    _panel(24, 44, 80, 40);
    _textCenterShadow('PAUSED', 50, PicoPalette.yellow, scale: 2);
    BitmapFont.drawCentered(fb, 'ESC RESUMES', 68, PicoPalette.white);
    BitmapFont.drawCentered(fb, 'R RESTARTS', 77, PicoPalette.lightGrey);
  }

  void _panel(int x, int y, int w, int h, {int border = PicoPalette.darkGrey}) {
    fb.fillRect(x, y, w, h, PicoPalette.black);
    fb.rect(x, y, w, h, border);
    fb.rect(x + 1, y + 1, w - 2, h - 2, PicoPalette.darkBlue);
    fb.pset(x, y, PicoPalette.yellow);
    fb.pset(x + w - 1, y, PicoPalette.yellow);
    fb.pset(x, y + h - 1, PicoPalette.yellow);
    fb.pset(x + w - 1, y + h - 1, PicoPalette.yellow);
  }

  void _textCenterShadow(String text, int y, int color, {int scale = 1}) {
    final int x =
        (GameConfig.screenWidth - BitmapFont.widthOf(text, scale: scale)) ~/ 2;
    BitmapFont.draw(fb, text, x + 1, y + 1, PicoPalette.black, scale: scale);
    BitmapFont.draw(fb, text, x, y, color, scale: scale);
  }

  // ---------------------------------------------------------------------------
  // Debug overlay
  // ---------------------------------------------------------------------------

  void _renderDebug(Game game, double time) {
    final Match? match = game.match;
    if (match == null) {
      fb.fillRect(0, 20, 80, 20, PicoPalette.black);
      BitmapFont.draw(fb, 'DBG TITLE', 2, 23, PicoPalette.green);
      BitmapFont.draw(fb, 'SEED ${game.seed}', 2, 30, PicoPalette.green);
      return;
    }

    final Soldier a = match.soldiers[0];
    final Soldier b = match.soldiers[1];
    if (game.camera == CameraMode.isometric) {
      _iso.drawDebugGrid(match);
    } else {
      for (int x = 8; x < 128; x += 8) {
        fb.vline(x, arenaTop, 127, PicoPalette.darkBlue);
      }
      for (int y = arenaTop; y < 128; y += 8) {
        fb.hline(0, 127, y, PicoPalette.darkBlue);
      }

      final bool clear = hasLineOfSight(match.level, a.pos, b.pos);
      fb.line(
        a.pos.x.round(),
        arenaTop + a.pos.y.round(),
        b.pos.x.round(),
        arenaTop + b.pos.y.round(),
        clear ? PicoPalette.green : PicoPalette.red,
      );
    }

    fb.fillRect(0, arenaTop, 88, 38, PicoPalette.black);
    BitmapFont.draw(
      fb,
      'DBG ${_phaseName(match.phase)}',
      2,
      arenaTop + 2,
      PicoPalette.green,
    );
    BitmapFont.draw(
      fb,
      'SEED ${match.level.seed}',
      2,
      arenaTop + 8,
      PicoPalette.green,
    );
    BitmapFont.draw(
      fb,
      'P1 ${a.pos.x.round()},${a.pos.y.round()} RL${a.reload.toStringAsFixed(1)}',
      2,
      arenaTop + 14,
      PicoPalette.blue,
    );
    BitmapFont.draw(
      fb,
      'P2 ${b.pos.x.round()},${b.pos.y.round()} RL${b.reload.toStringAsFixed(1)}',
      2,
      arenaTop + 20,
      PicoPalette.red,
    );
    BitmapFont.draw(
      fb,
      'T ${time.toStringAsFixed(1)}  '
      '${game.camera == CameraMode.isometric ? 'ISO' : '3Q'}',
      2,
      arenaTop + 26,
      PicoPalette.darkGrey,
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
