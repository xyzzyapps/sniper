import 'package:sniper/src/render/sprite.dart';

/// Hand-authored miniature pixel art.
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

  /// Miniature tree: sage/olive leaf clusters with dithered tops, a warm
  /// umber trunk and clay fruit. Direct palette indices.
  static final Sprite tree = Sprite.fromRows(<String>[
    '....0000000....',
    '..0088998800...',
    '.088999998880..',
    '.089998f899980.',
    '088998888899980',
    '088888888888880',
    '0899877777f8980',
    '088877777778880',
    '088777f22777880',
    '.0777722277780.',
    '..07777777770..',
    '...00777700....',
    '....011110.....',
    '....011110.....',
    '....011110.....',
    '....011110.....',
    '...00111100....',
    '...00111100....',
    '....000000.....',
  ]);

  /// Stone boulders are 10x9 and may overhang their 8x8 collision tile.
  static final List<Sprite> rocks = <Sprite>[
    Sprite.fromRows(<String>[
      '..0000....',
      '.033330...',
      '03343330..',
      '03433330..',
      '03333330..',
      '.03333330.',
      '..033330..',
      '...0000...',
      '..........',
    ]),
    Sprite.fromRows(<String>[
      '...0000...',
      '..033330..',
      '.03433330.',
      '033433330.',
      '033333330.',
      '.03333330.',
      '..033330..',
      '...0000...',
      '..........',
    ]),
    Sprite.fromRows(<String>[
      '..........',
      '..000000..',
      '.03343330.',
      '0343333330',
      '0333333330',
      '.03333330.',
      '..000000..',
      '..........',
      '..........',
    ]),
  ];

  /// Maps abstract soldier sprite indices to the muted blue uniform.
  static final List<int> blueRemap = <int>[
    0,
    12,
    11,
    4,
    3,
    0,
    0,
    2,
    1,
    2,
    10,
    11,
    12,
    13,
    14,
    15,
  ];

  /// Maps abstract soldier sprite indices to the faded brick uniform.
  static final List<int> redRemap = <int>[
    0,
    14,
    13,
    4,
    3,
    0,
    0,
    2,
    1,
    2,
    10,
    11,
    12,
    13,
    14,
    15,
  ];

  static List<int> remapFor(int player) => player == 0 ? blueRemap : redRemap;
}
