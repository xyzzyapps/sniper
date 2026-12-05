import 'dart:io';
import 'dart:typed_data';

import 'package:sniper/src/app/game.dart';
import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/level.dart';
import 'package:sniper/src/core/match.dart';
import 'package:sniper/src/core/palette.dart';
import 'package:sniper/src/core/player_input.dart';
import 'package:sniper/src/core/vec.dart';
import 'package:sniper/src/render/framebuffer.dart';
import 'package:sniper/src/render/scene_renderer.dart';

/// Offline visual smoke test: renders representative frames to PNG files under
/// build/preview/. Run with `dart run tool/render_preview.dart`.
void main() {
  final Directory out = Directory('build/preview');
  out.createSync(recursive: true);

  final Game titleGame = Game(seed: 20260117);
  final SceneRenderer titleRenderer = SceneRenderer();
  titleRenderer.render(titleGame, 0.4);
  _writePng(titleRenderer.fb, '${out.path}/01_title.png', scale: 3);

  final Game actionGame = Game(seed: 20260117);
  actionGame.startMatch();
  final Match match = actionGame.match!;
  _skipIntro(match);

  match.soldiers[0].pos = _freeSpot(match.level, 8, 10);
  match.soldiers[1].pos = _freeSpot(match.level, 16, 8);
  match.soldiers[0].aim = (match.soldiers[1].pos - match.soldiers[0].pos)
      .normalized();
  match.soldiers[1].aim = (match.soldiers[0].pos - match.soldiers[1].pos)
      .normalized();

  for (int i = 0; i < 4; i++) {
    match.update(
      GameConfig.fixedDt,
      const PlayerInput(fire: true),
      const PlayerInput(fire: true),
    );
  }
  final SceneRenderer actionRenderer = SceneRenderer();
  actionRenderer.render(actionGame, 2.0);
  _writePng(actionRenderer.fb, '${out.path}/02_action.png', scale: 3);

  // Paused overlay.
  actionGame.screen = GameScreen.paused;
  final SceneRenderer pausedRenderer = SceneRenderer();
  pausedRenderer.render(actionGame, 2.4);
  _writePng(pausedRenderer.fb, '${out.path}/03_paused.png', scale: 3);

  // Debug overlay.
  actionGame.screen = GameScreen.playing;
  actionGame.debug = true;
  final SceneRenderer debugRenderer = SceneRenderer();
  debugRenderer.render(actionGame, 2.6);
  _writePng(debugRenderer.fb, '${out.path}/04_debug.png', scale: 3);

  // Round-over overlay with a score.
  final Match overMatch = actionGame.match!;
  overMatch.soldiers[1].alive = false;
  overMatch.soldiers[1].pos = const Vec2(110, 80);
  overMatch.scores[0] = 1;
  overMatch.roundWinner = 0;
  overMatch.phase = MatchPhase.roundOver;
  overMatch.phaseTimer = 1.0;
  actionGame.debug = false;
  final SceneRenderer overRenderer = SceneRenderer();
  overRenderer.render(actionGame, 3.0);
  _writePng(overRenderer.fb, '${out.path}/05_round_over.png', scale: 3);

  // Match results overlay.
  overMatch.scores[0] = 3;
  overMatch.scores[1] = 1;
  overMatch.matchWinner = 0;
  overMatch.phase = MatchPhase.matchOver;
  actionGame.screen = GameScreen.results;
  final SceneRenderer resultRenderer = SceneRenderer();
  resultRenderer.render(actionGame, 3.4);
  _writePng(resultRenderer.fb, '${out.path}/06_results.png', scale: 3);

  stdout.writeln('Wrote preview frames to ${out.path}');
}

Vec2 _freeSpot(Level level, int tx, int ty) {
  for (int radius = 0; radius < 6; radius++) {
    for (int dy = -radius; dy <= radius; dy++) {
      for (int dx = -radius; dx <= radius; dx++) {
        final int x = tx + dx;
        final int y = ty + dy;
        if (x < 1 || y < 1 || x >= level.width - 1 || y >= level.height - 1) {
          continue;
        }
        if (level.isFloorTile(x, y)) return level.tileCenter(x, y);
      }
    }
  }
  return level.tileCenter(tx, ty);
}

void _skipIntro(Match match) {
  for (
    int i = 0;
    i < (GameConfig.introTime / GameConfig.fixedDt).ceil() + 2;
    i++
  ) {
    match.update(GameConfig.fixedDt, PlayerInput.none, PlayerInput.none);
  }
}

// ---------------------------------------------------------------------------
// Minimal PNG writer (no external dependencies).
// ---------------------------------------------------------------------------

void _writePng(Framebuffer fb, String path, {int scale = 1}) {
  final int width = fb.width * scale;
  final int height = fb.height * scale;
  final BytesBuilder raw = BytesBuilder(copy: false);

  for (int y = 0; y < height; y++) {
    raw.addByte(0); // filter: none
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
  header.setUint8(8, 8); // bit depth
  header.setUint8(9, 2); // color type: truecolor
  header.setUint8(10, 0);
  header.setUint8(11, 0);
  header.setUint8(12, 0);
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
