import 'dart:math' as math;
import 'dart:typed_data';

import 'package:sniper/src/render/sprite.dart';

/// Indexed 320x240 framebuffer. Every pixel is a miniature palette index.
///
/// All primitives clip to the screen, so renderer code can draw freely with
/// camera shake offsets without extra bounds checks.
class Framebuffer {
  Framebuffer(this.width, this.height) : pixels = Uint8List(width * height);

  final int width;
  final int height;

  /// Row-major palette indices.
  final Uint8List pixels;

  void clear(int color) {
    pixels.fillRange(0, pixels.length, color & 0xFF);
  }

  void pset(int x, int y, int color) {
    if (x < 0 || y < 0 || x >= width || y >= height) return;
    pixels[y * width + x] = color & 0xFF;
  }

  int pget(int x, int y) {
    if (x < 0 || y < 0 || x >= width || y >= height) return -1;
    return pixels[y * width + x];
  }

  void hline(int x0, int x1, int y, int color) {
    if (y < 0 || y >= height) return;
    final int a = math.min(x0, x1);
    final int b = math.max(x0, x1);
    if (b < 0 || a >= width) return;
    final int start = math.max(0, a);
    final int end = math.min(width - 1, b);
    final int row = y * width;
    for (int x = start; x <= end; x++) {
      pixels[row + x] = color & 0xFF;
    }
  }

  void vline(int x, int y0, int y1, int color) {
    if (x < 0 || x >= width) return;
    final int a = math.max(0, math.min(y0, y1));
    final int b = math.min(height - 1, math.max(y0, y1));
    for (int y = a; y <= b; y++) {
      pixels[y * width + x] = color & 0xFF;
    }
  }

  void fillRect(int x, int y, int w, int h, int color) {
    if (w <= 0 || h <= 0) return;
    final int x0 = math.max(0, x);
    final int y0 = math.max(0, y);
    final int x1 = math.min(width, x + w);
    final int y1 = math.min(height, y + h);
    if (x0 >= x1 || y0 >= y1) return;
    for (int yy = y0; yy < y1; yy++) {
      final int row = yy * width;
      for (int xx = x0; xx < x1; xx++) {
        pixels[row + xx] = color & 0xFF;
      }
    }
  }

  void rect(int x, int y, int w, int h, int color) {
    if (w <= 0 || h <= 0) return;
    hline(x, x + w - 1, y, color);
    hline(x, x + w - 1, y + h - 1, color);
    vline(x, y, y + h - 1, color);
    vline(x + w - 1, y, y + h - 1, color);
  }

  /// Bresenham line.
  void line(int x0, int y0, int x1, int y1, int color) {
    int x = x0;
    int y = y0;
    final int dx = (x1 - x0).abs();
    final int sx = x0 < x1 ? 1 : -1;
    final int dy = -(y1 - y0).abs();
    final int sy = y0 < y1 ? 1 : -1;
    int err = dx + dy;

    while (true) {
      pset(x, y, color);
      if (x == x1 && y == y1) break;
      final int e2 = 2 * err;
      if (e2 >= dy) {
        err += dy;
        x += sx;
      }
      if (e2 <= dx) {
        err += dx;
        y += sy;
      }
    }
  }

  void fillCircle(int cx, int cy, int radius, int color) {
    if (radius < 0) return;
    final int r2 = radius * radius;
    for (int y = -radius; y <= radius; y++) {
      for (int x = -radius; x <= radius; x++) {
        if (x * x + y * y <= r2) pset(cx + x, cy + y, color);
      }
    }
  }

  void circle(int cx, int cy, int radius, int color) {
    int x = radius;
    int y = 0;
    int err = 1 - radius;
    while (x >= y) {
      pset(cx + x, cy + y, color);
      pset(cx + y, cy + x, color);
      pset(cx - y, cy + x, color);
      pset(cx - x, cy + y, color);
      pset(cx - x, cy - y, color);
      pset(cx - y, cy - x, color);
      pset(cx + y, cy - x, color);
      pset(cx + x, cy - y, color);
      y++;
      if (err < 0) {
        err += 2 * y + 1;
      } else {
        x--;
        err += 2 * (y - x) + 1;
      }
    }
  }

  /// Draws a transparent sprite, optionally mirrored and palette-remapped.
  void blit(
    Sprite sprite,
    int x,
    int y, {
    bool flipX = false,
    List<int>? remap,
  }) {
    for (int sy = 0; sy < sprite.height; sy++) {
      final int dy = y + sy;
      if (dy < 0 || dy >= height) continue;
      for (int sx = 0; sx < sprite.width; sx++) {
        final int color = sprite.pixels[sy * sprite.width + sx];
        if (color == Sprite.transparent) continue;
        final int dx = x + (flipX ? sprite.width - 1 - sx : sx);
        if (dx < 0 || dx >= width) continue;
        final int mapped = remap == null ? color : remap[color & 0x0F];
        pixels[dy * width + dx] = mapped & 0xFF;
      }
    }
  }

  /// Scanline fill of a convex or concave simple polygon.
  ///
  /// The point lists must be the same length. Points outside the screen are
  /// clipped by the span drawing.
  void fillPolygon(List<int> xs, List<int> ys, int color) {
    final int n = xs.length;
    if (n < 3 || ys.length != n) return;

    int minY = ys.reduce(math.min);
    int maxY = ys.reduce(math.max);
    minY = math.max(0, minY);
    maxY = math.min(height - 1, maxY);

    final List<double> nodes = <double>[];
    for (int y = minY; y <= maxY; y++) {
      nodes.clear();
      for (int i = 0; i < n; i++) {
        final int j = (i + 1) % n;
        final int yi = ys[i];
        final int yj = ys[j];
        if ((yi <= y && yj > y) || (yj <= y && yi > y)) {
          final double t = (y - yi) / (yj - yi);
          nodes.add(xs[i] + t * (xs[j] - xs[i]));
        }
      }
      nodes.sort();
      for (int k = 0; k + 1 < nodes.length; k += 2) {
        final int x0 = nodes[k].ceil();
        final int x1 = nodes[k + 1].floor();
        if (x0 <= x1) hline(x0, x1, y, color);
      }
    }
  }

  /// Fills a checkerboard pattern. [step] of 2 gives a 50 percent dither.
  void checker(int x, int y, int w, int h, int color, {int step = 2}) {
    if (step <= 1) {
      fillRect(x, y, w, h, color);
      return;
    }
    for (int yy = 0; yy < h; yy++) {
      for (int xx = 0; xx < w; xx++) {
        if ((xx + yy) % step == 0) pset(x + xx, y + yy, color);
      }
    }
  }

  /// 4x4 ordered Bayer dither. [threshold] is the number of the 16 cells that
  /// receive [color]: 8 is 50 percent coverage, 12 is 75 percent.
  void bayer(int x, int y, int w, int h, int color, {int threshold = 8}) {
    for (int yy = 0; yy < h; yy++) {
      for (int xx = 0; xx < w; xx++) {
        final int cell = _bayer4[((y + yy) & 3) * 4 + ((x + xx) & 3)];
        if (cell < threshold) pset(x + xx, y + yy, color);
      }
    }
  }

  /// 8x8 ordered Bayer dither used by the miniature art direction.
  /// [threshold] is 0..64 cells of coverage: 32 is 50 percent, 56 is 87.5.
  void bayer8(int x, int y, int w, int h, int color, {int threshold = 32}) {
    for (int yy = 0; yy < h; yy++) {
      for (int xx = 0; xx < w; xx++) {
        final int cell = _bayer8[((y + yy) & 7) * 8 + ((x + xx) & 7)];
        if (cell < threshold) pset(x + xx, y + yy, color);
      }
    }
  }

  int bayer8At(int x, int y) => _bayer8[(y & 7) * 8 + (x & 7)];

  static const List<int> _bayer4 = <int>[
    0,
    8,
    2,
    10,
    12,
    4,
    14,
    6,
    3,
    11,
    1,
    9,
    15,
    7,
    13,
    5,
  ];

  static const List<int> _bayer8 = <int>[
    0,
    32,
    8,
    40,
    2,
    34,
    10,
    42,
    48,
    16,
    56,
    24,
    50,
    18,
    58,
    26,
    12,
    44,
    4,
    36,
    14,
    46,
    6,
    38,
    60,
    28,
    52,
    20,
    62,
    30,
    54,
    22,
    3,
    35,
    11,
    43,
    1,
    33,
    9,
    41,
    51,
    19,
    59,
    27,
    49,
    17,
    57,
    25,
    15,
    47,
    7,
    39,
    13,
    45,
    5,
    37,
    63,
    31,
    55,
    23,
    61,
    29,
    53,
    21,
  ];
}
