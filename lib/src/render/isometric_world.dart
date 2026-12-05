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

/// Miniature isometric world renderer.
///
/// World coordinates stay in the [GameConfig.arenaWidth] x
/// [GameConfig.arenaHeight] pixel arena used by the simulation. They are
/// projected onto a diamond diorama with:
///
///   screenX = originX + (x - y) * 0.78
///   screenY = originY + (x + y) * 0.54 - z
///
/// Depth sorting uses world (x + y), so cover and soldiers occlude correctly
/// as the camera looks from the south. The ground edge dissolves into the warm
/// paper page through an 8x8 Bayer fade, as in the diorama-pixel art direction.
class IsometricWorld {
  IsometricWorld(this.fb);

  final Framebuffer fb;

  static const double scaleX = 0.78;
  static const double scaleY = 0.54;
  static const double originX = 148;
  static const double originY = 41;

  static const double wallHeight = 18;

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
    _drawWorld(match.level, match.soldiers, bullets: match.bullets);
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
    // Warm paper page. The diorama sits on it; there is no dark void.
    fb.fillRect(
      0,
      GameConfig.hudHeight,
      GameConfig.screenWidth,
      GameConfig.screenHeight - GameConfig.hudHeight,
      MiniPalette.cream,
    );

    // Clean warm paper with only a few faint fibres.
    for (int y = GameConfig.hudHeight; y < GameConfig.screenHeight; y++) {
      for (int x = 0; x < GameConfig.screenWidth; x++) {
        final int h = (x * 73856093) ^ (y * 19349663);
        if (h % 503 == 0) fb.pset(x, y, MiniPalette.paper);
      }
    }

    // Soft cast shadow: two offset diamond layers diminishing outward.
    _ox += 4;
    _oy += 6;
    final List<int> xs = <int>[
      _px(0, 0),
      _px(GameConfig.arenaWidth.toDouble(), 0),
      _px(GameConfig.arenaWidth.toDouble(), GameConfig.arenaHeight.toDouble()),
      _px(0, GameConfig.arenaHeight.toDouble()),
    ];
    final List<int> ys = <int>[
      _py(0, 0),
      _py(GameConfig.arenaWidth.toDouble(), 0),
      _py(GameConfig.arenaWidth.toDouble(), GameConfig.arenaHeight.toDouble()),
      _py(0, GameConfig.arenaHeight.toDouble()),
    ];
    _ox -= 4;
    _oy -= 6;
    _fillDiamondDither(xs, ys, MiniPalette.paper, 10);
  }

  void _drawGround(Level level) {
    const double arenaW = GameConfig.arenaWidth * 1.0;
    const double arenaH = GameConfig.arenaHeight * 1.0;
    final List<int> xs = <int>[
      _px(0, 0),
      _px(arenaW, 0),
      _px(arenaW, arenaH),
      _px(0, arenaH),
    ];
    final List<int> ys = <int>[
      _py(0, 0),
      _py(arenaW, 0),
      _py(arenaW, arenaH),
      _py(0, arenaH),
    ];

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
        if (wx < 0 || wy < 0 || wx >= arenaW || wy >= arenaH) continue;

        // Dissolve the ground edge into the page with an organic wobble and a
        // wide 8x8 dither fade.
        final double wobble =
            math.sin(wx * 0.07 + wy * 0.05 + seed * 0.0001) * 1.8 +
            math.sin(wx * 0.031 - wy * 0.089 + seed * 0.0007) * 2.2;
        final double edge =
            math.min(math.min(wx, arenaW - wx), math.min(wy, arenaH - wy)) +
            wobble;
        if (edge < 13) {
          final int noise =
              (_hash((wx / 6).floor(), (wy / 6).floor(), seed + 13) % 17) - 8;
          final int threshold = ((edge / 13) * 64 + noise).round().clamp(0, 64);
          if (fb.bayer8At(sx, sy) >= threshold) continue;
        }

        final int cell = fb.bayer8At(sx, sy);
        final int patch = _hash((wx / 20).floor(), (wy / 20).floor(), seed) % 4;
        int color = MiniPalette.sage;
        if (cell < 14) color = MiniPalette.paleSage;
        if (patch == 0 && cell < 7) color = MiniPalette.olive;
        if (patch == 1 && cell < 4) color = MiniPalette.sage;
        if (patch == 2 && cell < 5) color = MiniPalette.straw;
        if (edge < 14 && color == MiniPalette.olive) {
          color = MiniPalette.sage;
        }
        fb.pset(sx, sy, color);
      }
    }

    // Sparse 1-2px grass blades.
    for (int sy = minY; sy <= maxY; sy++) {
      for (int sx = minX; sx <= maxX; sx++) {
        final double u = (sx - (originX + _ox)) / scaleX;
        final double v = (sy - (originY + _oy)) / scaleY;
        final double wx = (u + v) / 2;
        final double wy = (v - u) / 2;
        if (wx < 3 || wy < 3 || wx >= arenaW - 3 || wy >= arenaH - 3) continue;
        final double edge = math.min(
          math.min(wx, arenaW - wx),
          math.min(wy, arenaH - wy),
        );
        if (edge < 12) continue;
        final int h = _hash(wx.floor(), wy.floor(), seed + 31);
        if (h % 97 == 0) {
          fb.pset(sx, sy, MiniPalette.oliveDark);
          fb.pset(sx + 1, sy - 1, MiniPalette.oliveDark);
        }
      }
    }
  }

  void _drawDecor(Level level) {
    for (final Decor decor in level.decor) {
      final int x = _px(decor.pos.x, decor.pos.y);
      final int y = _py(decor.pos.x, decor.pos.y);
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
          fb.hline(x - 2, x + 2, y, MiniPalette.umber);
          fb.hline(x - 1, x + 1, y - 1, MiniPalette.warmGrey);
          fb.pset(x - 2, y, MiniPalette.stone);
          fb.pset(x + 2, y, MiniPalette.stone);
        case DecorKind.bones:
          fb.pset(x, y, MiniPalette.cream);
          fb.pset(x + 1, y, MiniPalette.stone);
          fb.pset(x, y - 1, MiniPalette.cream);
        case DecorKind.debris:
          fb.pset(x, y, MiniPalette.warmGrey);
          fb.pset(x + 1, y, MiniPalette.umber);
          fb.pset(x, y - 1, MiniPalette.stone);
        case DecorKind.track:
          fb.pset(x, y, MiniPalette.umber);
          fb.pset(x + 1, y, MiniPalette.warmGrey);
          fb.pset(x + 2, y, MiniPalette.umber);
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
    List<Bullet> bullets = const <Bullet>[],
  }) {
    final List<_IsoDrawable> drawables = <_IsoDrawable>[];

    for (int ty = 0; ty < level.height; ty++) {
      for (int tx = 0; tx < level.width; tx++) {
        final Tile tile = level.tileAt(tx, ty);
        if (tile == Tile.floor) continue;
        final double depth = (tx + ty + 1) * GameConfig.tileSize.toDouble();
        if (tile == Tile.wall) {
          // The playable border is invisible in the miniature view; the ground
          // dissolves into the page instead of ending in a hard rim.
          final bool border =
              tx == 0 ||
              ty == 0 ||
              tx == level.width - 1 ||
              ty == level.height - 1;
          if (border) continue;
          drawables.add(
            _IsoDrawable(depth, 0, tx.toDouble(), () => _drawWallBlock(tx, ty)),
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

    // Bullets join the world depth sort so cover in front hides them instead of
    // letting the trail appear to pass through a wall, rock or tree.
    for (final Bullet bullet in bullets) {
      drawables.add(
        _IsoDrawable(
          bullet.pos.x + bullet.pos.y,
          3,
          bullet.pos.x,
          () => _drawBullet(bullet),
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

  void _drawWallBlock(int tx, int ty) {
    const double tile = GameConfig.tileSize * 1.0;
    final double x0 = tx * tile;
    final double y0 = ty * tile;
    final double x1 = x0 + tile;
    final double y1 = y0 + tile;

    // Ruined tops vary a little between neighbouring blocks.
    final double h = wallHeight + ((((tx * 7 + ty * 13) & 3) - 1) * 1.1);

    // Base corners.
    final int p00x = _px(x0, y0), p00y = _py(x0, y0);
    final int p10x = _px(x1, y0), p10y = _py(x1, y0);
    final int p11x = _px(x1, y1), p11y = _py(x1, y1);
    final int p01x = _px(x0, y1), p01y = _py(x0, y1);

    // Top corners.
    final int t00x = _px(x0, y0), t00y = _py(x0, y0, h);
    final int t10x = _px(x1, y0), t10y = _py(x1, y0, h);
    final int t11x = _px(x1, y1), t11y = _py(x1, y1, h);
    final int t01x = _px(x0, y1), t01y = _py(x0, y1, h);

    // Soft cast shadow to the south-east. Two Bayer layers make a diffuse edge.
    _fillQuadDither(
      p01x + 3,
      p01y + 4,
      p11x + 3,
      p11y + 4,
      p10x + 5,
      p10y + 6,
      p00x + 5,
      p00y + 6,
      MiniPalette.umber,
      10,
    );
    _fillQuadDither(
      p01x + 5,
      p01y + 6,
      p11x + 5,
      p11y + 6,
      p10x + 7,
      p10y + 8,
      p00x + 7,
      p00y + 8,
      MiniPalette.umber,
      4,
    );

    // South face (world y + 1), then east face (world x + 1).
    _fillQuad(
      p01x,
      p01y,
      p11x,
      p11y,
      t11x,
      t11y,
      t01x,
      t01y,
      MiniPalette.stone,
    );
    _fillQuadDither(
      p01x,
      p01y,
      p11x,
      p11y,
      t11x,
      t11y,
      t01x,
      t01y,
      MiniPalette.warmGrey,
      12,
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
      MiniPalette.warmGrey,
    );
    _fillQuadDither(
      p11x,
      p11y,
      p10x,
      p10y,
      t10x,
      t10y,
      t11x,
      t11y,
      MiniPalette.blueDark,
      10,
    );

    // Top cap: warm stone with a lighter dither and a cream edge.
    _fillQuad(
      t00x,
      t00y,
      t10x,
      t10y,
      t11x,
      t11y,
      t01x,
      t01y,
      MiniPalette.stone,
    );
    _fillQuadDither(
      t00x,
      t00y,
      t10x,
      t10y,
      t11x,
      t11y,
      t01x,
      t01y,
      MiniPalette.cream,
      10,
    );

    // Brick seams, windows and moss. Two offset seams suggest courses without
    // turning the narrow face into visual noise.
    _faceSeam(x0, y1, x1, y1, h, 0.34);
    _faceSeam(x0, y1, x1, y1, h, 0.68);
    _faceSeam(x1, y1, x1, y0, h, 0.34);
    _faceSeam(x1, y1, x1, y0, h, 0.68);
    if (((tx * 7 + ty * 13) & 3) == 0) {
      _psetWorld(x0 + 5, y1, h * 0.52, MiniPalette.cream);
    }
    if (((tx * 3 + ty * 5) & 7) == 0) {
      final double wx = (x0 + x1) / 2;
      final int lx = _px(wx, y1);
      final int ly = _py(wx, y1, h * 0.62);
      fb.fillRect(lx - 1, ly - 1, 3, 2, MiniPalette.ink);
      fb.hline(lx - 1, lx + 1, ly - 2, MiniPalette.cream);
    }
    if (((tx + ty * 2) & 3) == 1) {
      fb.pset(p01x + 1, p01y - 1, MiniPalette.olive);
    }

    // Top highlight on the two back edges.
    fb.line(t00x, t00y, t01x, t01y, MiniPalette.cream);
    fb.line(t00x, t00y, t10x, t10y, MiniPalette.cream);

    // Outlines and contact darkening.
    fb.line(t00x, t00y, t10x, t10y, MiniPalette.umber);
    fb.line(t10x, t10y, t11x, t11y, MiniPalette.umber);
    fb.line(t11x, t11y, t01x, t01y, MiniPalette.umber);
    fb.line(t01x, t01y, t00x, t00y, MiniPalette.umber);
    fb.line(p01x, p01y, t01x, t01y, MiniPalette.umber);
    fb.line(p11x, p11y, t11x, t11y, MiniPalette.umber);
    fb.line(p10x, p10y, t10x, t10y, MiniPalette.umber);
    fb.line(p01x, p01y, p11x, p11y, MiniPalette.umber);
    fb.line(p11x, p11y, p10x, p10y, MiniPalette.umber);

    fb.pset(p11x, p11y + 1, MiniPalette.warmGrey);
    fb.pset(p01x, p01y + 1, MiniPalette.umber);
    fb.pset(p10x, p10y + 1, MiniPalette.umber);
    fb.pset(p11x + 1, p11y, MiniPalette.stone);
  }

  void _drawRockBlock(int tx, int ty) {
    const double tile = GameConfig.tileSize * 1.0;
    final double cx = tx * tile + tile / 2;
    final double cy = ty * tile + tile / 2;
    final int x = _px(cx, cy);
    final int y = _py(cx, cy);
    final int variant =
        ((tx * 7 + ty * 13) & 0x7FFFFFFF) % SpriteLibrary.rocks.length;
    _drawShadow(x, y + 2, 13);
    _blitScaled(SpriteLibrary.rocks[variant], x, y + 1, 1.0);
    if (((tx * 5 + ty * 3) & 1) == 0) {
      fb.pset(x - 5, y + 1, MiniPalette.olive);
      fb.pset(x + 5, y + 1, MiniPalette.oliveDark);
    }
  }

  void _drawTree(int tx, int ty) {
    const double tile = GameConfig.tileSize * 1.0;
    final double cx = tx * tile + tile / 2;
    final double cy = ty * tile + tile / 2;
    final int x = _px(cx, cy);
    final int y = _py(cx, cy);
    _drawShadow(x, y + 2, 15);
    _blitScaled(SpriteLibrary.tree, x, y, 1.0);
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
        ? MiniPalette.blue
        : MiniPalette.brick;
    final Vec2 screenAim = _screenAim(soldier.aim);

    _drawShadow(cx, cy + 2, 11);

    final int bob = soldier.moving && math.sin(soldier.walkPhase) > 0.35
        ? -1
        : 0;

    _drawLegs(soldier, cx, cy, primary);

    final Sprite body = _bodyFor(soldier.aim);
    final bool flip = screenAim.x < -0.15;
    _blitScaled(body, cx, cy - 3 + bob, 1.0, remap: remap, flipX: flip);

    _drawGun(soldier, cx, cy, screenAim);

    if (soldier.muzzle > 0) {
      final int mx = (cx + screenAim.x * 11.5).round();
      final int my = (cy - 9 + screenAim.y * 11.5).round();
      fb.fillRect(mx - 1, my - 1, 3, 3, MiniPalette.straw);
      fb.fillRect(mx, my, 1, 1, MiniPalette.cream);
      fb.pset(mx - 2, my, MiniPalette.clay);
      fb.pset(mx + 2, my, MiniPalette.clay);
      fb.pset(mx, my - 2, MiniPalette.clay);
      fb.pset(mx, my + 2, MiniPalette.clay);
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

  void _drawGun(Soldier soldier, int cx, int cy, Vec2 screenAim) {
    final Vec2 perp = Vec2(-screenAim.y, screenAim.x);
    final Vec2 chest = Vec2(cx.toDouble(), (cy - 9).toDouble());
    final Vec2 grip = chest + screenAim * 6.0;
    final Vec2 muzzle = chest + screenAim * 11.5;
    final int primary = soldier.player == 0
        ? MiniPalette.blue
        : MiniPalette.brick;

    _line(chest - Vec2(0, 1), grip, MiniPalette.ink);
    _line(chest + Vec2(1, -1), grip + Vec2(1, 0), primary);

    _line(chest + screenAim * 3.4, muzzle, MiniPalette.ink);
    _gunSegment(chest, screenAim, perp, 4.0, 6.4, MiniPalette.umber);
    _gunSegment(chest, screenAim, perp, 6.2, 9.2, MiniPalette.warmGrey);
    _gunSegment(chest, screenAim, perp, 9.0, 11.5, MiniPalette.stone);

    final Vec2 tip = chest + screenAim * 11.2 + perp;
    fb.pset(tip.x.round(), tip.y.round(), MiniPalette.cream);
    final Vec2 hand = chest + screenAim * 6.0 + perp;
    fb.fillRect(hand.x.round() - 1, hand.y.round(), 2, 1, MiniPalette.stone);
    fb.pset(muzzle.x.round(), muzzle.y.round(), MiniPalette.ink);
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
    final int y = cy - 19;
    if (y - 1 < GameConfig.hudHeight) return;
    final int primary = soldier.player == 0
        ? MiniPalette.blue
        : MiniPalette.brick;
    // A small 7x4 pennant so an occluded soldier is still readable.
    fb.fillRect(cx - 3, y, 7, 1, MiniPalette.ink);
    fb.fillRect(cx - 2, y + 1, 5, 1, primary);
    fb.fillRect(cx - 1, y + 2, 3, 1, primary);
    fb.pset(cx, y + 3, primary);
    fb.pset(cx, y, MiniPalette.cream);
  }

  void _drawReloadBar(Soldier soldier) {
    final int cx = _px(soldier.pos.x, soldier.pos.y);
    final int cy = _py(soldier.pos.x, soldier.pos.y);
    final int y = cy - 18;
    if (y < GameConfig.hudHeight) return;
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

  void _drawShadow(int cx, int cy, int width) {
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
    _drawShadow(cx, cy + 2, 11);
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

  void _drawBullet(Bullet bullet) {
    final int x = _px(bullet.pos.x, bullet.pos.y);
    final int y = _py(bullet.pos.x, bullet.pos.y);
    final Vec2 screenVel = Vec2(
      bullet.vel.x - bullet.vel.y,
      (bullet.vel.x + bullet.vel.y) * (scaleY / scaleX),
    ).normalized();
    for (int i = 1; i <= 6; i++) {
      final int tx = (x - screenVel.x * i).round();
      final int ty = (y - screenVel.y * i).round();
      fb.fillRect(tx, ty, 2, 2, i <= 3 ? MiniPalette.straw : MiniPalette.cream);
    }
    fb.fillRect(x - 1, y - 1, 3, 3, MiniPalette.cream);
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
    const double tile = GameConfig.tileSize * 1.0;
    const double arenaW = GameConfig.arenaWidth * 1.0;
    const double arenaH = GameConfig.arenaHeight * 1.0;
    for (int tx = 0; tx <= match.level.width; tx++) {
      fb.line(
        _px(tx * tile, 0),
        _py(tx * tile, 0),
        _px(tx * tile, arenaH),
        _py(tx * tile, arenaH),
        MiniPalette.warmGrey,
      );
    }
    for (int ty = 0; ty <= match.level.height; ty++) {
      fb.line(
        _px(0, ty * tile),
        _py(0, ty * tile),
        _px(arenaW, ty * tile),
        _py(arenaW, ty * tile),
        MiniPalette.warmGrey,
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
      clear ? MiniPalette.olive : MiniPalette.brick,
    );
  }

  // ---------------------------------------------------------------------------
  // Small drawing helpers
  // ---------------------------------------------------------------------------

  void _blitScaled(
    Sprite sprite,
    int centerX,
    int feetY,
    double scale, {
    List<int>? remap,
    bool flipX = false,
  }) {
    final int width = (sprite.width * scale).round();
    final int height = (sprite.height * scale).round();
    final int left = centerX - width ~/ 2;
    final int top = feetY - height;
    for (int dy = 0; dy < height; dy++) {
      final int sy = (dy / scale).floor().clamp(0, sprite.height - 1);
      for (int dx = 0; dx < width; dx++) {
        final int sx = (dx / scale).floor().clamp(0, sprite.width - 1);
        final int raw = sprite.colorAt(sx, sy);
        if (raw == Sprite.transparent) continue;
        final int color = remap == null ? raw : remap[raw & 0x0F];
        final int px = left + (flipX ? width - 1 - dx : dx);
        fb.pset(px, top + dy, color);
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

  int _hash(int x, int y, int seed) {
    int h = (x * 374761393) ^ (y * 668265263) ^ (seed * 1442695041);
    h = (h ^ (h >> 13)) * 1274126177;
    return (h ^ (h >> 16)) & 0x7FFFFFFF;
  }

  void _fillDiamondDither(
    List<int> xs,
    List<int> ys,
    int color,
    int threshold,
  ) {
    final int minX = xs.reduce(math.min);
    final int maxX = xs.reduce(math.max);
    final int minY = ys.reduce(math.min);
    final int maxY = ys.reduce(math.max);
    for (int sy = minY; sy <= maxY; sy++) {
      for (int sx = minX; sx <= maxX; sx++) {
        if (!_pointInQuad(sx + 0.5, sy + 0.5, xs, ys)) continue;
        if (fb.bayer8At(sx, sy) < threshold) fb.pset(sx, sy, color);
      }
    }
  }

  void _fillQuadDither(
    int x0,
    int y0,
    int x1,
    int y1,
    int x2,
    int y2,
    int x3,
    int y3,
    int color,
    int threshold,
  ) {
    final List<int> xs = <int>[x0, x1, x2, x3];
    final List<int> ys = <int>[y0, y1, y2, y3];
    final int minX = xs.reduce(math.min);
    final int maxX = xs.reduce(math.max);
    final int minY = ys.reduce(math.min);
    final int maxY = ys.reduce(math.max);
    for (int sy = minY; sy <= maxY; sy++) {
      for (int sx = minX; sx <= maxX; sx++) {
        if (!_pointInQuad(sx + 0.5, sy + 0.5, xs, ys)) continue;
        if (fb.bayer8At(sx, sy) < threshold) fb.pset(sx, sy, color);
      }
    }
  }

  bool _pointInQuad(double px, double py, List<int> xs, List<int> ys) {
    int sign = 0;
    for (int i = 0; i < 4; i++) {
      final int j = (i + 1) & 3;
      final double cross =
          (xs[j] - xs[i]) * (py - ys[i]) - (ys[j] - ys[i]) * (px - xs[i]);
      if (cross == 0) continue;
      final int s = cross > 0 ? 1 : -1;
      if (sign == 0) {
        sign = s;
      } else if (s != sign) {
        return false;
      }
    }
    return true;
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
    fb.line(x0, y0, x1, y1, MiniPalette.umber);
  }
}

class _IsoDrawable {
  _IsoDrawable(this.depth, this.order, this.tie, this.draw);

  final double depth;
  final int order;
  final double tie;
  final void Function() draw;
}
