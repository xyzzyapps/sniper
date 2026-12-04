import 'dart:typed_data';

/// Compact pixel art stored as palette indices.
///
/// Pixels with value [transparent] are skipped by [Framebuffer.blit].
class Sprite {
  Sprite(this.width, this.height, this.pixels);

  /// Parses hex-digit rows. `.` means transparent.
  factory Sprite.fromRows(List<String> rows) {
    if (rows.isEmpty) {
      throw ArgumentError('Sprite needs at least one row');
    }
    final int width = rows.first.length;
    final Uint8List data = Uint8List(width * rows.length);
    for (int y = 0; y < rows.length; y++) {
      final String row = rows[y];
      if (row.length != width) {
        throw ArgumentError('Sprite rows must share one width');
      }
      for (int x = 0; x < width; x++) {
        final String char = row[x];
        if (char == '.') {
          data[y * width + x] = transparent;
        } else {
          data[y * width + x] = int.parse(char, radix: 16);
        }
      }
    }
    return Sprite(width, rows.length, data);
  }

  static const int transparent = 255;

  final int width;
  final int height;
  final Uint8List pixels;

  int colorAt(int x, int y) {
    if (x < 0 || y < 0 || x >= width || y >= height) return transparent;
    return pixels[y * width + x];
  }
}
