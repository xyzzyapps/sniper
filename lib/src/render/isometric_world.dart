import 'dart:math' as math;

import 'package:sniper/src/core/bullet.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/los.dart';
import 'package:sniper/src/core/match.dart';
import 'package:sniper/src/core/palette.dart';
import 'package:sniper/src/core/particle.dart';
import 'package:sniper/src/core/soldier.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:sniper/src/render/framebuffer.dart';
import 'package:sniper/src/render/sprite.dart';
import 'package:sniper/src/render/sprites.dart';

/// True 2:1 isometric world renderer.
///
/// World coordinates stay in the same 128x112 pixel arena used by the
/// simulation. They are projected with:
///
///   screenX = originX + (x - y) * 0.5
///   screenY = originY + (x + y) * 0.25 - z
///
/// Depth sorting uses world (x + y), so cover and soldiers occlude correctly
/// as the camera looks from the south.
class IsometricWorld {
  IsometricWorld(this.fb);

  final Framebuffer fb;

  static const double scaleX = 0.5;
  static const double scaleY = 0.34;
  static const double originX = 62;
  static const double originY = 32;

  static const double wallHeight = 6;
  static const double borderHeight = 3;
  static const double rockHeight = 3;

  int _ox = 0;
  int _oy = 0;

  int _px(double x, double y) => (originX + _ox + (x - y) * scaleX).round();

  int _py(double x, double y, [double z = 0]) =>
      (originY + _oy + (x + y) * scaleY - z).round();

  Vec2 _screenAim(Vec2 aim) =>
      Vec2(aim.x - aim.y, (aim.x + aim.y) * (scaleY / scaleX)).normalized();

  void drawMatch(Match match, {int shakeX = 0, int shakeY = 0}) {
    _ox = shakeX;
    _oy = shakeY;
    _drawBackground();
    _drawGround(match.level);
    _drawDecor(match.level);
    _drawWorld(match.level, match.soldiers);
    _drawBullets(match);
    _drawParticles(match);
  }

  void drawTitle(Level level, List<Soldier> soldiers) {
    _ox = 0;
    _oy = 0;
    _drawBackground();
    _drawGround(level);
    _drawDecor(level);
    _drawWorld(level, soldiers, drawReloadBars: false);
  }

  // ---------------------------------------------------------------------------
  // Ground and background
  // ---------------------------------------------------------------------------

  void _drawBackground() {
    fb.fillRect(
      0,
      GameConfig.hudHeight,
      GameConfig.screenWidth,
      GameConfig.screenHeight - GameConfig.hudHeight,
      PicoPalette.black,
    );

    // Sparse hashed dark-blue dots give the empty corners a deliberate
    // diorama feel without a regular visible grid.
    for (int y = GameConfig.hudHeight; y < GameConfig.screenHeight; y++) {
      for (int x = 0; x < GameConfig.screenWidth; x++) {
        final int h = (x * 73856093) ^ (y * 19349663);
        if (h % 61 == 0) fb.pset(x, y, PicoPalette.darkBlue);
      }
    }

    // Arena drop shadow.
    _ox += 2;
    _oy += 3;
    final List<int> xs = <int>[
      _px(0, 0),
      _px(128, 0),
      _px(128, 112),
      _px(0, 112),
    ];
    final List<int> ys = <int>[
      _py(0, 0),
      _py(128, 0),
      _py(128, 112),
      _py(0, 112),
    ];
    _ox -= 2;
    _oy -= 3;
    fb.fillPolygon(xs, ys, PicoPalette.black);
  }

  void _drawGround(Level level) {
    final List<int> xs = <int>[
      _px(0, 0),
      _px(128, 0),
      _px(128, 112),
      _px(0, 112),
    ];
    final List<int> ys = <int>[
      _py(0, 0),
      _py(128, 0),
      _py(128, 112),
      _py(0, 112),
    ];
    fb.fillPolygon(xs, ys, PicoPalette.yellow);

    final int minX = xs.reduce(math.min);
    final int maxX = xs.reduce(math.max);
    final int minY = ys.reduce(math.min);
    final int maxY = ys.reduce(math.max);
    final int seed = level.layoutSeed;

    for (int sy = minY; sy <= maxY; sy++) {
      for (int sx = minX; sx <= maxX; sx++) {
        final double u = (sx - (originX + _ox)) / scaleX;
        final double v = (sy - (originY + _oy)) / scaleY;
        final double wx = (u + v) / 2;
        final double wy = (v - u) / 2;
        if (wx < 0 || wy < 0 || wx >= 128 || wy >= 112) continue;
        final int h =
            (wx.floor() * 73856093) ^
            (wy.floor() * 19349663) ^
            (seed * 83492791);
        if (h % 13 == 0) {
          fb.pset(sx, sy, PicoPalette.black);
        } else if (h % 167 == 0) {
          fb.pset(sx, sy, PicoPalette.brown);
        }
      }
    }

    for (int i = 0; i < 4; i++) {
      final int j = (i + 1) % 4;
      fb.line(xs[i], ys[i], xs[j], ys[j], PicoPalette.darkGrey);
    }
  }

  void _drawDecor(Level level) {
    for (final Decor decor in level.decor) {
      final int x = _px(decor.pos.x, decor.pos.y);
      final int y = _py(decor.pos.x, decor.pos.y);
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
          fb.pset(x, y - 1, PicoPalette.darkGrey);
        case DecorKind.crater:
          fb.hline(x - 2, x + 2, y, PicoPalette.black);
          fb.hline(x - 1, x + 1, y - 1, PicoPalette.brown);
          fb.pset(x - 2, y, PicoPalette.darkGrey);
          fb.pset(x + 2, y, PicoPalette.darkGrey);
        case DecorKind.bones:
          fb.pset(x, y, PicoPalette.white);
          fb.pset(x + 1, y, PicoPalette.lightGrey);
          fb.pset(x, y - 1, PicoPalette.white);
        case DecorKind.debris:
          fb.pset(x, y, PicoPalette.darkGrey);
          fb.pset(x + 1, y, PicoPalette.brown);
          fb.pset(x, y - 1, PicoPalette.lightGrey);
        case DecorKind.track:
          fb.pset(x, y, PicoPalette.brown);
          fb.pset(x + 1, y, PicoPalette.darkGrey);
          fb.pset(x + 2, y, PicoPalette.brown);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Depth-sorted world
  // ---------------------------------------------------------------------------

  void _drawWorld(
    Level level,
    List<Soldier> soldiers, {
    bool drawReloadBars = true,
  }) {
    final List<_IsoDrawable> drawables = <_IsoDrawable>[];

    for (int ty = 0; ty < level.height; ty++) {
      for (int tx = 0; tx < level.width; tx++) {
        final Tile tile = level.tileAt(tx, ty);
        if (tile == Tile.floor) continue;
        final double depth = (tx + ty + 1) * 8.0;
        if (tile == Tile.wall) {
          final bool border =
              tx == 0 ||
              ty == 0 ||
              tx == level.width - 1 ||
              ty == level.height - 1;
          drawables.add(
            _IsoDrawable(
              depth,
              0,
              tx.toDouble(),
              () => _drawWallBlock(
                tx,
                ty,
                height: border ? borderHeight : wallHeight,
                border: border,
              ),
            ),
          );
        } else if (tile == Tile.rock) {
          drawables.add(
            _IsoDrawable(depth, 0, tx.toDouble(), () => _drawRockBlock(tx, ty)),
          );
        } else if (tile == Tile.tree) {
          drawables.add(
            _IsoDrawable(depth, 1, tx.toDouble(), () => _drawTree(tx, ty)),
          );
        }
      }
    }

    for (final Soldier soldier in soldiers) {
      drawables.add(
        _IsoDrawable(
          soldier.pos.x + soldier.pos.y,
          2,
          soldier.pos.x,
          () => _drawSoldier(soldier),
        ),
      );
    }

    drawables.sort((_IsoDrawable a, _IsoDrawable b) {
      final int byDepth = a.depth.compareTo(b.depth);
      if (byDepth != 0) return byDepth;
      final int byOrder = a.order.compareTo(b.order);
      if (byOrder != 0) return byOrder;
      return a.tie.compareTo(b.tie);
    });

    for (final _IsoDrawable drawable in drawables) {
      drawable.draw();
    }

    if (drawReloadBars) {
      for (final Soldier soldier in soldiers) {
        if (!soldier.alive) continue;
        _drawReloadBar(soldier);
        _drawTeamMarker(soldier);
      }
    }
  }

  // ---------------------------------------------------------------------------
  // Cover blocks
  // ---------------------------------------------------------------------------

  void _drawWallBlock(
    int tx,
    int ty, {
    required double height,
    required bool border,
  }) {
    final double x0 = tx * 8.0;
    final double y0 = ty * 8.0;
    final double x1 = x0 + 8;
    final double y1 = y0 + 8;

    // Ruined tops vary a little between neighbouring blocks.
    final double h = border
        ? height
        : height + ((((tx * 7 + ty * 13) & 3) - 1) * 0.7);

    // Base corners.
    final int p10x = _px(x1, y0), p10y = _py(x1, y0);
    final int p11x = _px(x1, y1), p11y = _py(x1, y1);
    final int p01x = _px(x0, y1), p01y = _py(x0, y1);

    // Top corners.
    final int t00x = _px(x0, y0), t00y = _py(x0, y0, h);
    final int t10x = _px(x1, y0), t10y = _py(x1, y0, h);
    final int t11x = _px(x1, y1), t11y = _py(x1, y1, h);
    final int t01x = _px(x0, y1), t01y = _py(x0, y1, h);

    // Ground shadow, offset slightly south-east.
    _fillQuad(
      p01x + 1,
      p01y + 1,
      p11x + 1,
      p11y + 1,
      p11x + 3,
      p11y + 3,
      p01x + 3,
      p01y + 3,
      PicoPalette.black,
    );

    final int topColor = border ? PicoPalette.darkBlue : PicoPalette.darkGrey;
    final int southColor = border ? PicoPalette.darkBlue : PicoPalette.darkGrey;
    final int eastColor = border ? PicoPalette.black : PicoPalette.darkBlue;

    // South face (world y + 1), then east face (world x + 1).
    _fillQuad(p01x, p01y, p11x, p11y, t11x, t11y, t01x, t01y, southColor);
    _fillQuad(p11x, p11y, p10x, p10y, t10x, t10y, t11x, t11y, eastColor);
    _fillQuad(t00x, t00y, t10x, t10y, t11x, t11y, t01x, t01y, topColor);

    // Brick seams, windows and moss.
    if (!border) {
      _faceSeam(x0, y1, x1, y1, h, 0.33);
      _faceSeam(x0, y1, x1, y1, h, 0.66);
      _faceSeam(x1, y1, x1, y0, h, 0.33);
      _faceSeam(x1, y1, x1, y0, h, 0.66);
      _verticalSeam((x0 + x1) / 2, y1, h);
      _verticalSeam(x1, (y0 + y1) / 2, h);
      if (((tx * 7 + ty * 13) & 3) == 0) {
        _psetWorld(x0 + 5, y1, h * 0.45, PicoPalette.lightGrey);
      }
      if (((tx * 3 + ty * 5) & 3) == 0) {
        final double wx = (x0 + x1) / 2;
        final int lx = _px(wx, y1);
        final int ly = _py(wx, y1, h * 0.6);
        fb.fillRect(lx - 1, ly, 2, 1, PicoPalette.black);
        fb.pset(lx - 1, ly - 1, PicoPalette.lightGrey);
      }
      if (((tx + ty * 2) & 3) == 1) {
        fb.pset(p01x + 1, p01y - 1, PicoPalette.darkGreen);
      }
    }

    // Top highlight on the two back edges and a notched front edge.
    fb.line(t00x, t00y, t01x, t01y, PicoPalette.lightGrey);
    fb.line(t00x, t00y, t10x, t10y, PicoPalette.lightGrey);
    if (!border && ((tx + ty) & 1) == 0) {
      fb.pset((t01x + t11x) ~/ 2, (t01y + t11y) ~/ 2, PicoPalette.black);
    }

    // Outlines.
    fb.line(t00x, t00y, t10x, t10y, PicoPalette.black);
    fb.line(t10x, t10y, t11x, t11y, PicoPalette.black);
    fb.line(t11x, t11y, t01x, t01y, PicoPalette.black);
    fb.line(t01x, t01y, t00x, t00y, PicoPalette.black);
    fb.line(p01x, p01y, t01x, t01y, PicoPalette.black);
    fb.line(p11x, p11y, t11x, t11y, PicoPalette.black);
    fb.line(p10x, p10y, t10x, t10y, PicoPalette.black);
    fb.line(p01x, p01y, p11x, p11y, PicoPalette.black);
    fb.line(p11x, p11y, p10x, p10y, PicoPalette.black);

    // Base rubble for tall ruins.
    if (!border) {
      fb.pset(p11x, p11y + 1, PicoPalette.darkGrey);
      fb.pset(p01x, p01y + 1, PicoPalette.black);
      fb.pset(p10x, p10y + 1, PicoPalette.black);
    }
  }

  void _drawRockBlock(int tx, int ty) {
    final double x0 = tx * 8.0;
    final double y0 = ty * 8.0;
    final int p01x = _px(x0, y0 + 8), p01y = _py(x0, y0 + 8);
    final int p11x = _px(x0 + 8, y0 + 8), p11y = _py(x0 + 8, y0 + 8);
    final int p10x = _px(x0 + 8, y0), p10y = _py(x0 + 8, y0);
    final int t00x = _px(x0, y0), t00y = _py(x0, y0, rockHeight);
    final int t10x = _px(x0 + 8, y0), t10y = _py(x0 + 8, y0, rockHeight);
    final int t11x = _px(x0 + 8, y0 + 8),
        t11y = _py(x0 + 8, y0 + 8, rockHeight);
    final int t01x = _px(x0, y0 + 8), t01y = _py(x0, y0 + 8, rockHeight);

    _fillQuad(
      p01x,
      p01y,
      p11x,
      p11y,
      t11x,
      t11y,
      t01x,
      t01y,
      PicoPalette.darkGrey,
    );
    _fillQuad(
      p11x,
      p11y,
      p10x,
      p10y,
      t10x,
      t10y,
      t11x,
      t11y,
      PicoPalette.darkBlue,
    );
    _fillQuad(
      t00x,
      t00y,
      t10x,
      t10y,
      t11x,
      t11y,
      t01x,
      t01y,
      PicoPalette.darkGrey,
    );
    fb.line(t00x, t00y, t01x, t01y, PicoPalette.lightGrey);
    fb.line(t00x, t00y, t10x, t10y, PicoPalette.lightGrey);
    fb.line(t11x, t11y, t01x, t01y, PicoPalette.black);
    fb.line(t11x, t11y, t10x, t10y, PicoPalette.black);
    fb.pset(t11x, t11y - 1, PicoPalette.lightGrey);
    if (((tx * 5 + ty * 3) & 1) == 0) {
      fb.pset((t00x + t11x) ~/ 2, (t00y + t11y) ~/ 2, PicoPalette.darkGreen);
    }
  }

  void _drawTree(int tx, int ty) {
    final double cx = tx * 8.0 + 4;
    final double cy = ty * 8.0 + 4;
    final int x = _px(cx, cy);
    final int y = _py(cx, cy);
    _drawShadow(x, y + 2, 11);
    _blitScaled(SpriteLibrary.tree, x, y, 0.8);
  }

  // ---------------------------------------------------------------------------
  // Soldiers and effects
  // ---------------------------------------------------------------------------

  void _drawSoldier(Soldier soldier) {
    final int cx = _px(soldier.pos.x, soldier.pos.y);
    final int cy = _py(soldier.pos.x, soldier.pos.y);
    if (!soldier.alive) {
      _drawCorpse(soldier, cx, cy);
      return;
    }

    final List<int> remap = SpriteLibrary.remapFor(soldier.player);
    final int primary = soldier.player == 0
        ? PicoPalette.blue
        : PicoPalette.red;
    final Vec2 screenAim = _screenAim(soldier.aim);

    _drawShadow(cx, cy + 2, 11);

    final int bob = soldier.moving && math.sin(soldier.walkPhase) > 0.35
        ? -1
        : 0;

    _drawLegs(soldier, cx, cy, primary);

    final Sprite body = _bodyFor(soldier.aim);
    final bool flip = screenAim.x < -0.15;
    fb.blit(body, cx - 4, cy - 13 + bob, flipX: flip, remap: remap);

    _drawGun(soldier, cx, cy, screenAim);

    if (soldier.muzzle > 0) {
      final int mx = (cx + screenAim.x * 11.5).round();
      final int my = (cy - 9 + screenAim.y * 11.5).round();
      fb.fillRect(mx - 1, my - 1, 3, 3, PicoPalette.orange);
      fb.pset(mx, my, PicoPalette.white);
      fb.pset(mx - 2, my, PicoPalette.red);
      fb.pset(mx + 2, my, PicoPalette.red);
      fb.pset(mx, my - 2, PicoPalette.red);
      fb.pset(mx, my + 2, PicoPalette.red);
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

  void _drawGun(Soldier soldier, int cx, int cy, Vec2 screenAim) {
    final Vec2 perp = Vec2(-screenAim.y, screenAim.x);
    final Vec2 chest = Vec2(cx.toDouble(), (cy - 9).toDouble());
    final Vec2 grip = chest + screenAim * 6.0;
    final Vec2 muzzle = chest + screenAim * 11.5;
    final int primary = soldier.player == 0
        ? PicoPalette.blue
        : PicoPalette.red;

    _line(chest - Vec2(0, 1), grip, PicoPalette.black);
    _line(chest + Vec2(1, -1), grip + Vec2(1, 0), primary);

    _line(chest + screenAim * 3.4, muzzle, PicoPalette.black);
    _gunSegment(chest, screenAim, perp, 4.0, 6.4, PicoPalette.brown);
    _gunSegment(chest, screenAim, perp, 6.2, 9.2, PicoPalette.lightGrey);
    _gunSegment(chest, screenAim, perp, 9.0, 11.5, PicoPalette.lightGrey);

    final Vec2 tip = chest + screenAim * 11.2 + perp;
    fb.pset(tip.x.round(), tip.y.round(), PicoPalette.white);
    final Vec2 hand = chest + screenAim * 6.0 + perp;
    fb.fillRect(hand.x.round() - 1, hand.y.round(), 2, 1, PicoPalette.peach);
    fb.pset(muzzle.x.round(), muzzle.y.round(), PicoPalette.black);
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

  void _drawTeamMarker(Soldier soldier) {
    final int cx = _px(soldier.pos.x, soldier.pos.y);
    final int cy = _py(soldier.pos.x, soldier.pos.y);
    final int y = cy - 22;
    if (y - 1 < GameConfig.hudHeight) return;
    final int primary = soldier.player == 0
        ? PicoPalette.blue
        : PicoPalette.red;
    fb.pset(cx, y - 1, PicoPalette.black);
    fb.fillRect(cx - 1, y, 3, 1, primary);
    fb.pset(cx, y + 1, primary);
  }

  void _drawReloadBar(Soldier soldier) {
    final int cx = _px(soldier.pos.x, soldier.pos.y);
    final int cy = _py(soldier.pos.x, soldier.pos.y);
    final int y = cy - 16;
    if (y < GameConfig.hudHeight) return;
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

  void _drawShadow(int cx, int cy, int width) {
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
    _drawShadow(cx, cy + 2, 11);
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

  void _drawBullets(Match match) {
    for (final Bullet bullet in match.bullets) {
      final int x = _px(bullet.pos.x, bullet.pos.y);
      final int y = _py(bullet.pos.x, bullet.pos.y);
      final Vec2 screenVel = Vec2(
        bullet.vel.x - bullet.vel.y,
        (bullet.vel.x + bullet.vel.y) * (scaleY / scaleX),
      ).normalized();
      for (int i = 1; i <= 4; i++) {
        final int tx = (x - screenVel.x * i).round();
        final int ty = (y - screenVel.y * i).round();
        fb.pset(tx, ty, i <= 2 ? PicoPalette.orange : PicoPalette.yellow);
      }
      fb.fillRect(x - 1, y - 1, 2, 2, PicoPalette.white);
    }
  }

  void _drawParticles(Match match) {
    for (final Particle particle in match.particles) {
      if (particle.dead) continue;
      final double ratio = particle.life / particle.maxLife;
      if (ratio < 0.3 &&
          ((particle.pos.x.round() + particle.pos.y.round()) & 1) == 0) {
        continue;
      }
      final int x = _px(particle.pos.x, particle.pos.y);
      final int y = _py(particle.pos.x, particle.pos.y);
      fb.fillRect(x, y, particle.size, particle.size, particle.color);
    }
  }

  // ---------------------------------------------------------------------------
  // Debug
  // ---------------------------------------------------------------------------

  void drawDebugGrid(Match match) {
    _ox = 0;
    _oy = 0;
    for (int tx = 0; tx <= 16; tx++) {
      fb.line(
        _px(tx * 8.0, 0),
        _py(tx * 8.0, 0),
        _px(tx * 8.0, 112),
        _py(tx * 8.0, 112),
        PicoPalette.darkBlue,
      );
    }
    for (int ty = 0; ty <= 14; ty++) {
      fb.line(
        _px(0, ty * 8.0),
        _py(0, ty * 8.0),
        _px(128, ty * 8.0),
        _py(128, ty * 8.0),
        PicoPalette.darkBlue,
      );
    }

    final Soldier a = match.soldiers[0];
    final Soldier b = match.soldiers[1];
    final bool clear = hasLineOfSight(match.level, a.pos, b.pos);
    fb.line(
      _px(a.pos.x, a.pos.y),
      _py(a.pos.x, a.pos.y),
      _px(b.pos.x, b.pos.y),
      _py(b.pos.x, b.pos.y),
      clear ? PicoPalette.green : PicoPalette.red,
    );
  }

  // ---------------------------------------------------------------------------
  // Small drawing helpers
  // ---------------------------------------------------------------------------

  void _blitScaled(Sprite sprite, int centerX, int feetY, double scale) {
    final int width = (sprite.width * scale).round();
    final int height = (sprite.height * scale).round();
    final int left = centerX - width ~/ 2;
    final int top = feetY - height;
    for (int dy = 0; dy < height; dy++) {
      final int sy = (dy / scale).floor().clamp(0, sprite.height - 1);
      for (int dx = 0; dx < width; dx++) {
        final int sx = (dx / scale).floor().clamp(0, sprite.width - 1);
        final int color = sprite.colorAt(sx, sy);
        if (color == Sprite.transparent) continue;
        fb.pset(left + dx, top + dy, color);
      }
    }
  }

  void _fillQuad(
    int x0,
    int y0,
    int x1,
    int y1,
    int x2,
    int y2,
    int x3,
    int y3,
    int color,
  ) {
    fb.fillPolygon(<int>[x0, x1, x2, x3], <int>[y0, y1, y2, y3], color);
  }

  void _line(Vec2 a, Vec2 b, int color) {
    fb.line(a.x.round(), a.y.round(), b.x.round(), b.y.round(), color);
  }

  void _psetWorld(double x, double y, double z, int color) {
    fb.pset(_px(x, y), _py(x, y, z), color);
  }

  void _faceSeam(
    double ax,
    double ay,
    double bx,
    double by,
    double height,
    double fraction,
  ) {
    final int x0 = _px(ax, ay);
    final int y0 = _py(ax, ay, height * fraction);
    final int x1 = _px(bx, by);
    final int y1 = _py(bx, by, height * fraction);
    fb.line(x0, y0, x1, y1, PicoPalette.black);
  }

  void _verticalSeam(double x, double y, double height) {
    final int x0 = _px(x, y);
    final int y0 = _py(x, y);
    final int x1 = _px(x, y);
    final int y1 = _py(x, y, height);
    fb.line(x0, y0, x1, y1, PicoPalette.black);
  }
}

class _IsoDrawable {
  _IsoDrawable(this.depth, this.order, this.tie, this.draw);

  final double depth;
  final int order;
  final double tie;
  final void Function() draw;
}
