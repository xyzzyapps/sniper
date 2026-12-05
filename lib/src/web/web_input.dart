import 'dart:js_interop';

import 'package:sniper/src/core/vec.dart';
import 'package:sniper/src/input/input_state.dart';
import 'package:web/web.dart' as web;

/// Keyboard and touch bindings.
///
/// P1: arrows + Z (X also fires) or the virtual pad.
/// P2: WASD + Space.
/// Menus: 1 / 2 select mode, Enter starts, R reseeds, Esc pauses.
/// Utilities: F1 debug, M mute.
///
/// Touch controls are plain DOM buttons. Each button tracks pointer IDs so
/// multi-touch works: the pad can be held while the fire button is pressed.
class WebInput {
  WebInput() {
    web.window.addEventListener('keydown', _onKeyDown.toJS);
    web.window.addEventListener('keyup', _onKeyUp.toJS);
    web.window.addEventListener('blur', _onBlur.toJS);
    _bindTouchControls();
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

  final Set<String> _touchHeld = <String>{};
  final Set<String> _touchPressed = <String>{};

  /// Maps an active pointer to the touch action it is holding. Used to release
  /// the correct action when a finger lifts, even outside the button.
  final Map<int, String> _touchPointers = <int, String>{};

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
    _touchHeld.clear();
    _touchPressed.clear();
    _touchPointers.clear();
  }

  // ---------------------------------------------------------------------------
  // Touch controls
  // ---------------------------------------------------------------------------

  void _bindTouchControls() {
    _bindHeldButton('touch-up', 'up');
    _bindHeldButton('touch-down', 'down');
    _bindHeldButton('touch-left', 'left');
    _bindHeldButton('touch-right', 'right');
    _bindHeldButton('touch-fire', 'fire');

    _bindPressedButton('touch-start', 'start');
    _bindPressedButton('touch-view', 'view');
    _bindPressedButton('touch-pause', 'pause');
    _bindPressedButton('touch-mute', 'mute');
    _bindPressedButton('touch-map', 'map');

    web.window.addEventListener('pointerup', _onWindowPointerEnd.toJS);
    web.window.addEventListener('pointercancel', _onWindowPointerEnd.toJS);
    web.document.addEventListener('contextmenu', _onContextMenu.toJS);
  }

  void _bindHeldButton(String id, String action) {
    final web.Element? element = web.document.getElementById(id);
    if (element == null) return;
    element.addEventListener(
      'pointerdown',
      ((web.PointerEvent event) {
        event.preventDefault();
        _touchPointers[event.pointerId] = action;
        _touchHeld.add(action);
      }).toJS,
    );
    for (final String type in const <String>[
      'pointerup',
      'pointercancel',
      'pointerleave',
    ]) {
      element.addEventListener(type, _releaseTouchPointer.toJS);
    }
    element.addEventListener('contextmenu', _onContextMenu.toJS);
  }

  void _bindPressedButton(String id, String action) {
    final web.Element? element = web.document.getElementById(id);
    if (element == null) return;
    element.addEventListener(
      'pointerdown',
      ((web.PointerEvent event) {
        event.preventDefault();
        _touchPressed.add(action);
      }).toJS,
    );
    element.addEventListener('contextmenu', _onContextMenu.toJS);
  }

  void _onWindowPointerEnd(web.PointerEvent event) {
    _releaseTouchPointer(event);
  }

  void _releaseTouchPointer(web.PointerEvent event) {
    final String? action = _touchPointers.remove(event.pointerId);
    if (action != null) _touchHeld.remove(action);
  }

  void _onContextMenu(web.Event event) {
    if (web.document.body?.classList.contains('touch') ?? false) {
      event.preventDefault();
    }
  }

  Vec2 _touchAxis() {
    double x = 0;
    double y = 0;
    if (_touchHeld.contains('left')) x -= 1;
    if (_touchHeld.contains('right')) x += 1;
    if (_touchHeld.contains('up')) y -= 1;
    if (_touchHeld.contains('down')) y += 1;
    return Vec2(x, y).normalized();
  }

  // ---------------------------------------------------------------------------
  // Sampling
  // ---------------------------------------------------------------------------

  InputState sample() {
    final Vec2 keyboardMove = _axis(
      'ArrowUp',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
    );
    final Vec2 touchMove = _touchAxis();
    final Vec2 p1Move = touchMove.isZero ? keyboardMove : touchMove;

    final InputState state = InputState(
      p1Move: p1Move,
      p1Fire:
          _held.contains('KeyZ') ||
          _held.contains('KeyX') ||
          _touchHeld.contains('fire'),
      p2Move: _axis('KeyW', 'KeyS', 'KeyA', 'KeyD'),
      p2Fire: _held.contains('Space'),
      startPressed:
          _pressed.contains('Enter') ||
          _pressed.contains('NumpadEnter') ||
          _pressed.contains('KeyZ') ||
          _pressed.contains('Space') ||
          _touchPressed.contains('start'),
      selectTwoPlayers: _pressed.contains('Digit1'),
      selectCpu: _pressed.contains('Digit2'),
      pausePressed:
          _pressed.contains('Escape') ||
          _pressed.contains('KeyP') ||
          _touchPressed.contains('pause'),
      debugPressed: _pressed.contains('F1'),
      mutePressed: _pressed.contains('KeyM') || _touchPressed.contains('mute'),
      reseedPressed: _pressed.contains('KeyR') || _touchPressed.contains('map'),
      viewPressed: _pressed.contains('KeyV') || _touchPressed.contains('view'),
    );
    _pressed.clear();
    _touchPressed.clear();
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
