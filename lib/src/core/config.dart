/// Global tuning constants for SNIPER.
///
/// The game renders a fixed 320x240 miniature framebuffer, the native
/// resolution of the `diorama-pixel` art direction. The top [hudHeight] pixels
/// are reserved for the paper score strip; the arena below is exactly
/// [arenaTilesX] x [arenaTilesY] tiles of [tileSize] pixels.
abstract final class GameConfig {
  // Display.
  static const int screenWidth = 320;
  static const int screenHeight = 240;
  static const int hudHeight = 32;

  // Arena.
  static const int tileSize = 8;
  static const int arenaTilesX = 24;
  static const int arenaTilesY = 20;
  static const int arenaWidth = arenaTilesX * tileSize;
  static const int arenaHeight = arenaTilesY * tileSize;

  // Simulation.
  static const int ticksPerSecond = 60;
  static const double fixedDt = 1.0 / ticksPerSecond;
  static const double playerSpeed = 40.0;
  static const double playerRadius = 2.5;
  static const double bulletSpeed = 180.0;
  static const double bulletRadius = 1.1;
  static const double bulletLife = 1.8;
  static const double reloadTime = 1.5;
  static const double muzzleFlashTime = 0.09;

  /// Maximum angular error (radians) at which a shot snaps onto an opponent
  /// with a clear line of sight. Roughly 19.5 degrees: inside the 22.5-degree
  /// gap of an eight-direction aim, but not a guaranteed hit for every angle.
  static const double aimAssistAngle = 0.34;
  static const double roundTime = 90.0;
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
