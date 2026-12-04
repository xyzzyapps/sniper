import 'package:sniper/src/render/framebuffer.dart';

/// Hand-authored 3x5 PICO-8 style bitmap font.
///
/// Uppercase only; lowercase input is converted. Unknown glyphs render as `?`.
abstract final class BitmapFont {
  static const int glyphWidth = 3;
  static const int glyphHeight = 5;
  static const int spacing = 1;

  static const Map<String, List<String>> glyphs = <String, List<String>>{
    ' ': <String>['...', '...', '...', '...', '...'],
    'A': <String>['###', '#.#', '###', '#.#', '#.#'],
    'B': <String>['##.', '#.#', '##.', '#.#', '##.'],
    'C': <String>['###', '#..', '#..', '#..', '###'],
    'D': <String>['##.', '#.#', '#.#', '#.#', '##.'],
    'E': <String>['###', '#..', '##.', '#..', '###'],
    'F': <String>['###', '#..', '##.', '#..', '#..'],
    'G': <String>['###', '#..', '#.#', '#.#', '###'],
    'H': <String>['#.#', '#.#', '###', '#.#', '#.#'],
    'I': <String>['###', '.#.', '.#.', '.#.', '###'],
    'J': <String>['..#', '..#', '..#', '#.#', '###'],
    'K': <String>['#.#', '#.#', '##.', '#.#', '#.#'],
    'L': <String>['#..', '#..', '#..', '#..', '###'],
    'M': <String>['#.#', '###', '###', '#.#', '#.#'],
    'N': <String>['##.', '#.#', '#.#', '#.#', '#.#'],
    'O': <String>['###', '#.#', '#.#', '#.#', '###'],
    'P': <String>['###', '#.#', '###', '#..', '#..'],
    'Q': <String>['###', '#.#', '#.#', '###', '..#'],
    'R': <String>['###', '#.#', '##.', '#.#', '#.#'],
    'S': <String>['###', '#..', '###', '..#', '###'],
    'T': <String>['###', '.#.', '.#.', '.#.', '.#.'],
    'U': <String>['#.#', '#.#', '#.#', '#.#', '###'],
    'V': <String>['#.#', '#.#', '#.#', '#.#', '.#.'],
    'W': <String>['#.#', '#.#', '###', '###', '#.#'],
    'X': <String>['#.#', '#.#', '.#.', '#.#', '#.#'],
    'Y': <String>['#.#', '#.#', '.#.', '.#.', '.#.'],
    'Z': <String>['###', '..#', '.#.', '#..', '###'],
    '0': <String>['###', '#.#', '#.#', '#.#', '###'],
    '1': <String>['.#.', '##.', '.#.', '.#.', '###'],
    '2': <String>['###', '..#', '###', '#..', '###'],
    '3': <String>['###', '..#', '.##', '..#', '###'],
    '4': <String>['#.#', '#.#', '###', '..#', '..#'],
    '5': <String>['###', '#..', '###', '..#', '###'],
    '6': <String>['###', '#..', '###', '#.#', '###'],
    '7': <String>['###', '..#', '.#.', '.#.', '.#.'],
    '8': <String>['###', '#.#', '###', '#.#', '###'],
    '9': <String>['###', '#.#', '###', '..#', '###'],
    ':': <String>['...', '.#.', '...', '.#.', '...'],
    '.': <String>['...', '...', '...', '...', '.#.'],
    ',': <String>['...', '...', '...', '.#.', '#..'],
    '-': <String>['...', '...', '###', '...', '...'],
    '_': <String>['...', '...', '...', '...', '###'],
    '/': <String>['..#', '..#', '.#.', '#..', '#..'],
    '%': <String>['#.#', '..#', '.#.', '#..', '#.#'],
    '!': <String>['.#.', '.#.', '.#.', '...', '.#.'],
    '?': <String>['###', '..#', '.#.', '...', '.#.'],
    '+': <String>['...', '.#.', '###', '.#.', '...'],
    '=': <String>['...', '###', '...', '###', '...'],
    '*': <String>['...', '#.#', '.#.', '#.#', '...'],
    "'": <String>['.#.', '.#.', '...', '...', '...'],
    '(': <String>['..#', '.#.', '.#.', '.#.', '..#'],
    ')': <String>['#..', '.#.', '.#.', '.#.', '#..'],
    '<': <String>['..#', '.#.', '#..', '.#.', '..#'],
    '>': <String>['#..', '.#.', '..#', '.#.', '#..'],
    '#': <String>['#.#', '###', '#.#', '###', '#.#'],
    '"': <String>['#.#', '#.#', '...', '...', '...'],
  };

  static List<String> _glyphFor(String char) => glyphs[char] ?? glyphs['?']!;

  /// Draws [text] with the top-left corner at ([x], [y]).
  static void draw(
    Framebuffer fb,
    String text,
    int x,
    int y,
    int color, {
    int scale = 1,
    int spacing = spacing,
  }) {
    int cursorX = x;
    int cursorY = y;
    for (final int rune in text.toUpperCase().runes) {
      if (rune == 10) {
        cursorX = x;
        cursorY += (glyphHeight + spacing * 2) * scale;
        continue;
      }
      final List<String> glyph = _glyphFor(String.fromCharCode(rune));
      for (int row = 0; row < glyphHeight; row++) {
        for (int col = 0; col < glyphWidth; col++) {
          if (glyph[row][col] == '#') {
            fb.fillRect(
              cursorX + col * scale,
              cursorY + row * scale,
              scale,
              scale,
              color,
            );
          }
        }
      }
      cursorX += (glyphWidth + spacing) * scale;
    }
  }

  /// Pixel width of the widest line.
  static int widthOf(String text, {int scale = 1, int spacing = spacing}) {
    int widest = 0;
    for (final String line in text.split('\n')) {
      if (line.length > widest) widest = line.length;
    }
    if (widest == 0) return 0;
    return widest * (glyphWidth + spacing) * scale - spacing * scale;
  }

  /// Pixel height including newlines.
  static int heightOf(String text, {int scale = 1, int spacing = spacing}) {
    final int lines = text.split('\n').length;
    return lines * glyphHeight * scale + (lines - 1) * spacing * 2 * scale;
  }

  /// Horizontally centres a single line on the framebuffer.
  static void drawCentered(
    Framebuffer fb,
    String text,
    int y,
    int color, {
    int scale = 1,
    int spacing = spacing,
  }) {
    final int x =
        (fb.width - widthOf(text, scale: scale, spacing: spacing)) ~/ 2;
    draw(fb, text, x, y, color, scale: scale, spacing: spacing);
  }

  /// Centred text with a 1px dark drop shadow for readability over terrain.
  static void drawCenteredShadow(
    Framebuffer fb,
    String text,
    int y,
    int color, {
    int scale = 1,
    int shadowColor = 0,
  }) {
    final int x = (fb.width - widthOf(text, scale: scale)) ~/ 2;
    draw(fb, text, x + 1, y + 1, shadowColor, scale: scale);
    draw(fb, text, x, y, color, scale: scale);
  }

  /// Draws text right-aligned so its last pixel ends at [right].
  static void drawRight(
    Framebuffer fb,
    String text,
    int right,
    int y,
    int color, {
    int scale = 1,
  }) {
    final int x = right - widthOf(text, scale: scale);
    draw(fb, text, x, y, color, scale: scale);
  }
}
