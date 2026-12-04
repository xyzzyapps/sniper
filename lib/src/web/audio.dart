import 'package:sniper/src/core/events.dart';
import 'package:web/web.dart' as web;

/// Tiny procedural chiptune sound engine.
///
/// No audio files are shipped. Every sound is a short oscillator envelope, so
/// the game stays a single compiled JS bundle plus HTML.
class GameAudio {
  web.AudioContext? _context;

  /// Must be called from a user gesture before the browser allows audio.
  void unlock() {
    try {
      _context ??= web.AudioContext();
      _context!.resume();
    } catch (_) {
      _context = null;
    }
  }

  void play(GameEvent event, {required bool muted}) {
    if (muted || _context == null) return;

    if (event is ShotFired) {
      _tone(240, 0.13, type: 'sawtooth', gain: 0.055, slideTo: 52);
      _tone(90, 0.08, type: 'square', gain: 0.035, slideTo: 45);
    } else if (event is ReloadCompleted) {
      _tone(880, 0.045, gain: 0.016, slideTo: 1320);
    } else if (event is BulletHitWall) {
      _tone(150, 0.045, type: 'square', gain: 0.02, slideTo: 70);
    } else if (event is SoldierKilled) {
      _tone(520, 0.28, type: 'sawtooth', gain: 0.06, slideTo: 70);
      _tone(130, 0.16, type: 'square', gain: 0.04, slideTo: 40);
    } else if (event is RoundStarted) {
      _tone(330, 0.07, gain: 0.03);
      _tone(440, 0.1, gain: 0.03, delay: 0.11);
    } else if (event is RoundEnded) {
      if (event.winner == null) {
        _tone(220, 0.16, type: 'triangle', gain: 0.035);
        _tone(180, 0.16, type: 'triangle', gain: 0.035, delay: 0.16);
      } else {
        _tone(392, 0.09, gain: 0.03);
        _tone(523, 0.09, gain: 0.03, delay: 0.1);
        _tone(659, 0.14, gain: 0.03, delay: 0.2);
      }
    } else if (event is MatchEnded) {
      _tone(392, 0.1, gain: 0.035);
      _tone(523, 0.1, gain: 0.035, delay: 0.12);
      _tone(659, 0.1, gain: 0.035, delay: 0.24);
      _tone(784, 0.28, gain: 0.035, delay: 0.36);
    }
  }

  void _tone(
    double frequency,
    double duration, {
    String type = 'square',
    double gain = 0.03,
    double? slideTo,
    double delay = 0,
  }) {
    final web.AudioContext? context = _context;
    if (context == null) return;
    final double start = context.currentTime + delay;
    final web.OscillatorNode oscillator = context.createOscillator();
    final web.GainNode envelope = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, start);
    if (slideTo != null && slideTo > 0) {
      oscillator.frequency.exponentialRampToValueAtTime(
        slideTo,
        start + duration,
      );
    }

    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(gain, start + 0.005);
    envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    oscillator.connect(envelope);
    envelope.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.03);
  }
}
