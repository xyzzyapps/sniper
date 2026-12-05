import 'dart:js_interop';
import 'dart:typed_data';

import 'package:sniper/src/core/config.dart';
import 'package:sniper/src/core/palette.dart';
import 'package:sniper/src/render/framebuffer.dart';
import 'package:web/web.dart' as web;

/// Owns the 320x240 canvas and expands the indexed framebuffer to RGBA once
/// per rendered frame. CSS handles the integer nearest-neighbour upscale.
class CanvasView {
  CanvasView(this.canvas)
    : context = canvas.getContext('2d')! as web.CanvasRenderingContext2D {
    canvas.width = GameConfig.screenWidth;
    canvas.height = GameConfig.screenHeight;
    context.imageSmoothingEnabled = false;
    _image = context.createImageData(
      GameConfig.screenWidth.toJS,
      GameConfig.screenHeight,
    );
    _bytes = _image.data.toDart;
    _paletteBytes = Uint8List(256);
    for (int i = 0; i < MiniPalette.count; i++) {
      final int color = MiniPalette.rgba32[i];
      _paletteBytes[i * 4] = color & 0xFF;
      _paletteBytes[i * 4 + 1] = (color >> 8) & 0xFF;
      _paletteBytes[i * 4 + 2] = (color >> 16) & 0xFF;
      _paletteBytes[i * 4 + 3] = (color >> 24) & 0xFF;
    }
  }

  final web.HTMLCanvasElement canvas;
  final web.CanvasRenderingContext2D context;

  late final web.ImageData _image;
  late final Uint8ClampedList _bytes;
  late final Uint8List _paletteBytes;

  void present(Framebuffer framebuffer) {
    final Uint8List pixels = framebuffer.pixels;
    for (int i = 0; i < pixels.length; i++) {
      final int paletteOffset = pixels[i] * 4;
      final int out = i * 4;
      _bytes[out] = _paletteBytes[paletteOffset];
      _bytes[out + 1] = _paletteBytes[paletteOffset + 1];
      _bytes[out + 2] = _paletteBytes[paletteOffset + 2];
      _bytes[out + 3] = _paletteBytes[paletteOffset + 3];
    }
    context.putImageData(_image, 0, 0);
  }
}
