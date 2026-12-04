/// The fixed PICO-8 palette used for every pixel in the game.
///
/// Pixel data is stored as palette indices (0-15), never as raw colors, which
/// keeps the framebuffer tiny and makes every visual Photoshop-style deliberate.
abstract final class PicoPalette {
  static const int black = 0;
  static const int darkBlue = 1;
  static const int darkPurple = 2;
  static const int darkGreen = 3;
  static const int brown = 4;
  static const int darkGrey = 5;
  static const int lightGrey = 6;
  static const int white = 7;
  static const int red = 8;
  static const int orange = 9;
  static const int yellow = 10;
  static const int green = 11;
  static const int blue = 12;
  static const int lavender = 13;
  static const int pink = 14;
  static const int peach = 15;

  static const int count = 16;

  /// Standard PICO-8 RGB values, 0xRRGGBB.
  static const List<int> rgb = <int>[
    0x000000, // 0 black
    0x1D2B53, // 1 dark blue
    0x7E2553, // 2 dark purple
    0x008751, // 3 dark green
    0xAB5236, // 4 brown
    0x5F574F, // 5 dark grey
    0xC2C3C7, // 6 light grey
    0xFFF1E8, // 7 white
    0xFF004D, // 8 red
    0xFFA300, // 9 orange
    0xFFEC27, // 10 yellow
    0x00E436, // 11 green
    0x29ADFF, // 12 blue
    0x83769C, // 13 lavender
    0xFF77A8, // 14 pink
    0xFFCCAA, // 15 peach
  ];

  static const List<String> names = <String>[
    'black',
    'dark blue',
    'dark purple',
    'dark green',
    'brown',
    'dark grey',
    'light grey',
    'white',
    'red',
    'orange',
    'yellow',
    'green',
    'blue',
    'lavender',
    'pink',
    'peach',
  ];

  /// Converts the palette to packed 0xAABBGGRR words for fast ImageData writes.
  static List<int> get rgba32 => _rgba32;
  static final List<int> _rgba32 = List<int>.generate(count, (int i) {
    final int c = rgb[i];
    final int r = (c >> 16) & 0xFF;
    final int g = (c >> 8) & 0xFF;
    final int b = c & 0xFF;
    return 0xFF000000 | (b << 16) | (g << 8) | r;
  }, growable: false);
}
