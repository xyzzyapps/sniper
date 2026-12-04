import 'package:sniper/src/core/vec.dart';

/// Snapshot of all controls for one frame.
///
/// Held state drives movement and fire; the `*Pressed` flags are true only on
/// the frame a key went down, which keeps menus edge-triggered.
class InputState {
  const InputState({
    this.p1Move = Vec2.zero,
    this.p1Fire = false,
    this.p2Move = Vec2.zero,
    this.p2Fire = false,
    this.startPressed = false,
    this.selectTwoPlayers = false,
    this.selectCpu = false,
    this.pausePressed = false,
    this.debugPressed = false,
    this.mutePressed = false,
    this.reseedPressed = false,
    this.viewPressed = false,
  });

  static const InputState empty = InputState();

  final Vec2 p1Move;
  final bool p1Fire;
  final Vec2 p2Move;
  final bool p2Fire;

  final bool startPressed;
  final bool selectTwoPlayers;
  final bool selectCpu;
  final bool pausePressed;
  final bool debugPressed;
  final bool mutePressed;
  final bool reseedPressed;
  final bool viewPressed;

  /// Combines pending edge-triggered actions from a previous frame with the
  /// current held state. Used when a frame contains no fixed simulation step.
  InputState mergeEdges(InputState current) => InputState(
    p1Move: current.p1Move,
    p1Fire: current.p1Fire,
    p2Move: current.p2Move,
    p2Fire: current.p2Fire,
    startPressed: startPressed || current.startPressed,
    selectTwoPlayers: selectTwoPlayers || current.selectTwoPlayers,
    selectCpu: selectCpu || current.selectCpu,
    pausePressed: pausePressed || current.pausePressed,
    debugPressed: debugPressed || current.debugPressed,
    mutePressed: mutePressed || current.mutePressed,
    reseedPressed: reseedPressed || current.reseedPressed,
    viewPressed: viewPressed || current.viewPressed,
  );

  /// Same held controls with every one-shot action cleared. Used for the
  /// second and later simulation steps inside a single rendered frame.
  InputState withoutEdges() => InputState(
    p1Move: p1Move,
    p1Fire: p1Fire,
    p2Move: p2Move,
    p2Fire: p2Fire,
  );
}
