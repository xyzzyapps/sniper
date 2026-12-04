/// Global tuning constants for SNIPER.
///
/// The game renders a fixed 128x128 PICO-8 style framebuffer. The top
/// [hudHeight] pixels are reserved for the score strip; the arena below is
/// exactly [arenaTilesX] x [arenaTilesY] tiles of [tileSize] pixels.
abstract final class GameConfig {
  // Display.
  static const int screenWidth = 128;
  static const int screenHeight = 128;
  static const int hudHeight = 16;

  // Arena.
  static const int tileSize = 8;
  static const int arenaTilesX = 16;
  static const int arenaTilesY = 14;
  static const int arenaWidth = arenaTilesX * tileSize;
  static const int arenaHeight = arenaTilesY * tileSize;

  // Simulation.
  static const int ticksPerSecond = 60;
  static const double fixedDt = 1.0 / ticksPerSecond;
  static const double playerSpeed = 31.0;
  static const double playerRadius = 2.5;
  static const double bulletSpeed = 150.0;
  static const double bulletRadius = 1.1;
  static const double bulletLife = 1.4;
  static const double reloadTime = 1.5;
  static const double muzzleFlashTime = 0.09;

  /// Maximum angular error (radians) at which a shot snaps onto an opponent
  /// with a clear line of sight. Roughly 19.5 degrees: inside the 22.5-degree
  /// gap of an eight-direction aim, but not a guaranteed hit for every angle.
  static const double aimAssistAngle = 0.34;
  static const double roundTime = 75.0;
  static const int roundsToWin = 3;

  // Flow timing.
  static const double introTime = 1.5;
  static const double roundOverTime = 2.2;

  /// Time after a kill before the round-result panel covers the arena, so the
  /// hit, corpse and blood burst remain readable.
  static const double roundOverOverlayDelay = 0.55;

  // Misc.
  static const int maxStepsPerFrame = 5;
  static const double aiMaxThinkTime = 0.35;
}
