import 'package:sniper/src/render/sprite.dart';

/// All hand-authored pixel art used by the renderer.
///
/// Soldier sprites use abstract indices that the renderer remaps per player:
/// 0 outline, 1 primary, 2 shade, 3 highlight, 4 face, 5 dark, 6 gun outline,
/// 7 gun metal, 8 gun wood, 9 vest/pouch.
abstract final class SpriteLibrary {
  static final Sprite soldierDown = Sprite.fromRows(<String>[
    '..00000..',
    '.0222220.',
    '002233200',
    '.0044400.',
    '..01410..',
    '011111110',
    '019999910',
    '019999910',
    '011111110',
    '001111100',
  ]);

  static final Sprite soldierUp = Sprite.fromRows(<String>[
    '..00000..',
    '.0222220.',
    '002233200',
    '001111100',
    '..01110..',
    '011111110',
    '019999910',
    '019999910',
    '011111110',
    '001111100',
  ]);

  static final Sprite soldierSide = Sprite.fromRows(<String>[
    '..00000..',
    '.0222220.',
    '002233200',
    '.00144410',
    '..0114100',
    '011111110',
    '019999110',
    '019999110',
    '011111110',
    '001111100',
  ]);

  /// Large battlefield tree. Direct palette indices: 0 outline, b green,
  /// 3 dark green, 4 brown, 8 red, 6 light grey.
  static final Sprite tree = Sprite.fromRows(<String>[
    '....0000000....',
    '..00bbbbbbb00..',
    '.0bbbbbbbbbbb0.',
    '.0bb3bb8bbb3bb0',
    '0bbbbbbbbbbbbb0',
    '0bb3bbbb8bbbb30',
    '0bbb333333bbbb0',
    '0bbbbb33b33bbb0',
    '0bbbbbbbbbbbbb0',
    '0bb8bbbbbb8bbb0',
    '.0bbbbbbbbbbb0.',
    '..0bbbbbbbbb0..',
    '...0bbbbbbb0...',
    '....00bbb00....',
    '.....04840.....',
    '.....04840.....',
    '.....04840.....',
    '....0044400....',
    '.....00000.....',
  ]);

  /// Boulders are 10x9 and may overhang their 8x8 collision tile.
  static final List<Sprite> rocks = <Sprite>[
    Sprite.fromRows(<String>[
      '..0000....',
      '.055550...',
      '05565550..',
      '05665550..',
      '05655550..',
      '.05555550.',
      '..055550..',
      '...0000...',
      '..........',
    ]),
    Sprite.fromRows(<String>[
      '...0000...',
      '..055550..',
      '.05655550.',
      '055655550.',
      '055555550.',
      '.05555550.',
      '..055550..',
      '...0000...',
      '..........',
    ]),
    Sprite.fromRows(<String>[
      '..........',
      '..000000..',
      '.05565550.',
      '0565555550',
      '0555555550',
      '.05555550.',
      '..000000..',
      '..........',
      '..........',
    ]),
  ];

  /// Maps abstract soldier sprite indices to the blue player palette.
  static final List<int> blueRemap = <int>[
    0,
    12,
    1,
    7,
    15,
    0,
    0,
    6,
    4,
    5,
    10,
    11,
    12,
    13,
    14,
    15,
  ];

  /// Maps abstract soldier sprite indices to the red player palette.
  static final List<int> redRemap = <int>[
    0,
    8,
    2,
    7,
    15,
    0,
    0,
    6,
    4,
    5,
    10,
    11,
    12,
    13,
    14,
    15,
  ];

  static List<int> remapFor(int player) => player == 0 ? blueRemap : redRemap;
}
