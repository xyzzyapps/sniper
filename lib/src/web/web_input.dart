import 'dart:js_interop';
import 'dart:math' as math;

import 'package:sniper/src/core/vec.dart';
import 'package:sniper/src/input/input_state.dart';
import 'package:web/web.dart' as web;

/// Keyboard and touch bindings.
///
/// P1: arrows + Z (X also fires) or the virtual joystick.
/// P2: WASD + Space.
/// Menus: 1 / 2 select mode, Enter starts, R reseeds, Esc pauses.
/// Utilities: F1 debug, M mute.
///
/// The touch joystick is an analog circular pad: a single pointer anywhere on
/// the circle sets an eight-way-capable direction, and dragging the knob keeps
/// updating it. FIRE tracks its own pointer, so movement and fire can be held
/// together.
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

  /// Direction values inside this radius are treated as no input.
  static const double _stickDeadZone = 0.16;

  /// How far the knob travels as a fraction of the stick width.
  static const double _knobTravel = 0.26;

  final Set<String> _held = <String>{};
  final Set<String> _pressed = <String>{};

  final Set<String> _touchHeld = <String>{};
  final Set<String> _touchPressed = <String>{};

  /// Maps an active pointer to the touch action it is holding. Used to release
  /// the correct action when a finger lifts, even outside the button.
  final Map<int, String> _touchPointers = <int, String>{};

  web.HTMLElement? _stickElement;
  web.HTMLElement? _stickKnob;
  int? _stickPointer;
  Vec2 _stickMove = Vec2.zero;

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
    _releaseStick();
  }

  // ---------------------------------------------------------------------------
  // Touch controls
  // ---------------------------------------------------------------------------

  void _bindTouchControls() {
    _bindStick();
    _bindHeldButton('touch-fire', 'fire');

    _bindPressedButton('touch-start', 'start');
    _bindPressedButton('touch-view', 'view');
    _bindPressedButton('touch-pause', 'pause');
    _bindPressedButton('touch-mute', 'mute');
    _bindPressedButton('touch-map', 'map');

    web.window.addEventListener('pointermove', _onWindowPointerMove.toJS);
    web.window.addEventListener('pointerup', _onWindowPointerEnd.toJS);
    web.window.addEventListener('pointercancel', _onWindowPointerEnd.toJS);
    web.document.addEventListener('contextmenu', _onContextMenu.toJS);
  }

  void _bindStick() {
    final web.Element? element = web.document.getElementById('touch-stick');
    if (element == null) return;
    final web.HTMLElement stick = element as web.HTMLElement;
    _stickElement = stick;

    final web.Element? knob = web.document.getElementById('touch-knob');
    _stickKnob = knob == null ? null : knob as web.HTMLElement;

    stick.addEventListener(
      'pointerdown',
      ((web.PointerEvent event) {
        event.preventDefault();
        if (_stickPointer != null) return;
        _stickPointer = event.pointerId;
        stick.classList.add('active');
        _updateStick(event.clientX, event.clientY);
      }).toJS,
    );
    stick.addEventListener('contextmenu', _onContextMenu.toJS);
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

  void _onWindowPointerMove(web.PointerEvent event) {
    if (_stickPointer == null || event.pointerId != _stickPointer) return;
    _updateStick(event.clientX, event.clientY);
  }

  void _onWindowPointerEnd(web.PointerEvent event) {
    _releaseTouchPointer(event);
    if (event.pointerId == _stickPointer) {
      _releaseStick();
    }
  }

  void _releaseTouchPointer(web.PointerEvent event) {
    final String? action = _touchPointers.remove(event.pointerId);
    if (action != null) _touchHeld.remove(action);
  }

  void _updateStick(num clientX, num clientY) {
    final web.HTMLElement? stick = _stickElement;
    if (stick == null) return;
    final web.DOMRect rect = stick.getBoundingClientRect();
    final double half = rect.width / 2;
    if (half <= 0) return;

    final double x = clientX.toDouble();
    final double y = clientY.toDouble();
    double dx = (x - (rect.left + half)) / half;
    double dy = (y - (rect.top + half)) / half;
    final double length = math.sqrt(dx * dx + dy * dy);
    if (length < _stickDeadZone) {
      _setStick(Vec2.zero);
      return;
    }
    if (length > 1) {
      dx /= length;
      dy /= length;
    }
    _setStick(Vec2(dx, dy));
  }

  void _setStick(Vec2 move) {
    _stickMove = move;
    final web.HTMLElement? knob = _stickKnob;
    if (knob == null) return;
    final double travel =
        (_stickElement?.getBoundingClientRect().width ?? 0) * _knobTravel;
    knob.style.transform = move.isZero
        ? 'translate(0px, 0px)'
        : 'translate(${(move.x * travel).toStringAsFixed(1)}px, '
              '${(move.y * travel).toStringAsFixed(1)}px)';
  }

  void _releaseStick() {
    _stickPointer = null;
    _stickMove = Vec2.zero;
    _stickElement?.classList.remove('active');
    final web.HTMLElement? knob = _stickKnob;
    if (knob != null) knob.style.transform = 'translate(0px, 0px)';
  }

  void _onContextMenu(web.Event event) {
    if (web.document.body?.classList.contains('touch') ?? false) {
      event.preventDefault();
    }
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
    final Vec2 p1Move = _stickMove.isZero ? keyboardMove : _stickMove;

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
