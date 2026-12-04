/// Muted 16-colour miniature palette inspired by the diorama-pixel art
/// direction: warm paper, umber, stone, sage, straw, dusty blue and faded
/// brick. Pixel data is stored as palette indices, never raw colours.
abstract final class MiniPalette {
  static const int ink = 0;
  static const int umber = 1;
  static const int warmGrey = 2;
  static const int stone = 3;
  static const int cream = 4;
  static const int paper = 5;
  static const int oliveDark = 6;
  static const int olive = 7;
  static const int sage = 8;
  static const int paleSage = 9;
  static const int straw = 10;
  static const int blueDark = 11;
  static const int blue = 12;
  static const int brickDark = 13;
  static const int brick = 14;
  static const int clay = 15;

  static const int count = 16;

  /// Standard miniature palette, 0xRRGGBB.
  static const List<int> rgb = <int>[
    0x2A2420, // 0 ink
    0x4A3A2E, // 1 umber
    0x776B5C, // 2 warm grey
    0xA8987E, // 3 stone
    0xF3EAD8, // 4 cream (page)
    0xE4D8C1, // 5 paper (cards)
    0x444D2E, // 6 olive dark
    0x68713F, // 7 olive
    0x8A9566, // 8 sage
    0xB4BD91, // 9 pale sage
    0xD8B56A, // 10 straw
    0x3B4F5A, // 11 dusty blue dark
    0x75939C, // 12 dusty blue
    0x744335, // 13 faded brick dark
    0xA8553F, // 14 faded brick
    0xC47A5C, // 15 clay
  ];

  static const List<String> names = <String>[
    'ink',
    'umber',
    'warm grey',
    'stone',
    'cream',
    'paper',
    'olive dark',
    'olive',
    'sage',
    'pale sage',
    'straw',
    'dusty blue dark',
    'dusty blue',
    'faded brick dark',
    'faded brick',
    'clay',
  ];

  // Legacy semantic aliases used by older renderer paths. New code should
  // prefer the descriptive names above.
  static const int black = ink;
  static const int darkBlue = umber;
  static const int darkPurple = brickDark;
  static const int darkGreen = oliveDark;
  static const int brown = umber;
  static const int darkGrey = warmGrey;
  static const int lightGrey = stone;
  static const int white = cream;
  static const int red = brick;
  static const int orange = straw;
  static const int yellow = sage;
  static const int green = sage;
  static const int lavender = warmGrey;
  static const int pink = clay;
  static const int peach = stone;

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
