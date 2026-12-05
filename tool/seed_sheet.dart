import 'dart:io';
import 'dart:typed_data';

import 'package:sniper/src/app/game.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/palette.dart';
import 'package:sniper/src/core/player_input.dart';
import 'package:sniper/src/render/framebuffer.dart';
import 'package:sniper/src/render/scene_renderer.dart';

/// Renders a contact sheet of seeded arenas for visual regression checks.
///
/// Run with `dart run tool/seed_sheet.dart`. The output is
/// build/preview/seed_sheet.png.
void main() {
  const List<int> seeds = <int>[1, 2, 3, 4, 5, 6, 7, 8];
  const int columns = 2;
  const int frameWidth = GameConfig.screenWidth;
  const int frameHeight = GameConfig.screenHeight;
  const int rows = 4;

  final Framebuffer sheet = Framebuffer(
    columns * frameWidth,
    rows * frameHeight,
  );
  final SceneRenderer renderer = SceneRenderer();

  for (int i = 0; i < seeds.length; i++) {
    final int seed = seeds[i];
    final Game game = Game(seed: seed);
    game.startMatch();
    final match = game.match!;
    for (
      int t = 0;
      t < (GameConfig.introTime / GameConfig.fixedDt).ceil() + 2;
      t++
    ) {
      match.update(GameConfig.fixedDt, PlayerInput.none, PlayerInput.none);
    }
    match.soldiers[0].aim = (match.soldiers[1].pos - match.soldiers[0].pos)
        .normalized();
    match.soldiers[1].aim = (match.soldiers[0].pos - match.soldiers[1].pos)
        .normalized();
    renderer.render(game, 2.0);

    final int col = i % columns;
    final int row = i ~/ columns;
    for (int y = 0; y < frameHeight; y++) {
      for (int x = 0; x < frameWidth; x++) {
        sheet.pset(
          col * frameWidth + x,
          row * frameHeight + y,
          renderer.fb.pixels[y * frameWidth + x],
        );
      }
    }
  }

  Directory('build/preview').createSync(recursive: true);
  _writePng(sheet, 'build/preview/seed_sheet.png', scale: 1);
  stdout.writeln('Wrote build/preview/seed_sheet.png');
}

// Minimal PNG writer, duplicated from render_preview.dart to keep the tools
// independently runnable.

void _writePng(Framebuffer fb, String path, {int scale = 1}) {
  final int width = fb.width * scale;
  final int height = fb.height * scale;
  final BytesBuilder raw = BytesBuilder(copy: false);

  for (int y = 0; y < height; y++) {
    raw.addByte(0);
    final int sourceY = y ~/ scale;
    for (int x = 0; x < width; x++) {
      final int sourceX = x ~/ scale;
      final int index = fb.pixels[sourceY * fb.width + sourceX];
      final int rgb = MiniPalette.rgb[index];
      raw.addByte((rgb >> 16) & 0xFF);
      raw.addByte((rgb >> 8) & 0xFF);
      raw.addByte(rgb & 0xFF);
    }
  }

  final List<int> compressed = ZLibEncoder(level: 9).convert(raw.toBytes());
  final BytesBuilder png = BytesBuilder(copy: false);
  png.add(<int>[137, 80, 78, 71, 13, 10, 26, 10]);

  final ByteData header = ByteData(13);
  header.setUint32(0, width);
  header.setUint32(4, height);
  header.setUint8(8, 8);
  header.setUint8(9, 2);
  _writeChunk(png, 'IHDR', header.buffer.asUint8List());
  _writeChunk(png, 'IDAT', Uint8List.fromList(compressed));
  _writeChunk(png, 'IEND', Uint8List(0));

  File(path).writeAsBytesSync(png.toBytes());
}

void _writeChunk(BytesBuilder out, String type, Uint8List data) {
  final Uint8List typeBytes = Uint8List.fromList(type.codeUnits);
  final ByteData length = ByteData(4)..setUint32(0, data.length);
  out.add(length.buffer.asUint8List());
  out.add(typeBytes);
  out.add(data);

  final List<int> crcInput = <int>[...typeBytes, ...data];
  final ByteData crc = ByteData(4)..setUint32(0, _crc32(crcInput));
  out.add(crc.buffer.asUint8List());
}

int _crc32(List<int> bytes) {
  int crc = 0xFFFFFFFF;
  for (final int byte in bytes) {
    crc ^= byte;
    for (int i = 0; i < 8; i++) {
      crc = (crc & 1) != 0 ? (crc >> 1) ^ 0xEDB88320 : crc >> 1;
    }
  }
  return crc ^ 0xFFFFFFFF;
}
