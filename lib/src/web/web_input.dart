import 'dart:js_interop';

import 'package:sniper/src/core/vec.dart';
import 'package:sniper/src/input/input_state.dart';
import 'package:web/web.dart' as web;

/// Keyboard bindings.
///
/// P1: arrows + Z (X also fires).
/// P2: WASD + Space.
/// Menus: 1 / 2 select mode, Enter starts, R reseeds, Esc pauses.
/// Utilities: F1 debug, M mute.
class WebInput {
  WebInput() {
    web.window.addEventListener('keydown', _onKeyDown.toJS);
    web.window.addEventListener('keyup', _onKeyUp.toJS);
    web.window.addEventListener('blur', _onBlur.toJS);
  }

  static const Set<String> _captured = <String>{
    'ArrowUp',
    'ArrowDown',
    'ArrowLeft',
    'ArrowRight',
    'Space',
    'Tab',
    'F1',
    'KeyZ',
    'KeyX',
    'KeyW',
    'KeyA',
    'KeyS',
    'KeyD',
    'Escape',
    'KeyP',
    'KeyM',
    'KeyR',
    'KeyV',
    'Enter',
    'NumpadEnter',
    'Digit1',
    'Digit2',
  };

  final Set<String> _held = <String>{};
  final Set<String> _pressed = <String>{};

  void _onKeyDown(web.KeyboardEvent event) {
    final String code = event.code;
    if (_captured.contains(code)) event.preventDefault();
    if (event.repeat) return;
    _held.add(code);
    _pressed.add(code);
  }

  void _onKeyUp(web.KeyboardEvent event) {
    _held.remove(event.code);
  }

  void _onBlur(web.Event event) {
    _held.clear();
    _pressed.clear();
  }

  InputState sample() {
    final InputState state = InputState(
      p1Move: _axis('ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'),
      p1Fire: _held.contains('KeyZ') || _held.contains('KeyX'),
      p2Move: _axis('KeyW', 'KeyS', 'KeyA', 'KeyD'),
      p2Fire: _held.contains('Space'),
      startPressed:
          _pressed.contains('Enter') ||
          _pressed.contains('NumpadEnter') ||
          _pressed.contains('KeyZ') ||
          _pressed.contains('Space'),
      selectTwoPlayers: _pressed.contains('Digit1'),
      selectCpu: _pressed.contains('Digit2'),
      pausePressed: _pressed.contains('Escape') || _pressed.contains('KeyP'),
      debugPressed: _pressed.contains('F1'),
      mutePressed: _pressed.contains('KeyM'),
      reseedPressed: _pressed.contains('KeyR'),
      viewPressed: _pressed.contains('KeyV'),
    );
    _pressed.clear();
    return state;
  }

  Vec2 _axis(String up, String down, String left, String right) {
    double x = 0;
    double y = 0;
    if (_held.contains(left)) x -= 1;
    if (_held.contains(right)) x += 1;
    if (_held.contains(up)) y -= 1;
    if (_held.contains(down)) y += 1;
    return Vec2(x, y).normalized();
  }
}
