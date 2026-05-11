// Portrait orientation for mobile
export const GAME_WIDTH = 180;
export const GAME_HEIGHT = 320;

export const PHYSICS = {
  GRAVITY: 900,
  JUMP_FORCE_X: 90,
  JUMP_FORCE_X_MAX: 160,
  JUMP_FORCE_Y: -280,
  JUMP_HOLD_BOOST: -600,
  JUMP_HOLD_DURATION: 180,
  JUMP_RELEASE_CUT: 0.4,
};

export const ROPE = {
  REST_LENGTH: 40,
  STIFFNESS: 0.5,
  DAMPING: 0.12,
  MAX_LENGTH: 90,
  SNAP_MULTIPLIER: 4,
};

export const PLATFORM = {
  MIN_WIDTH: 24,
  MAX_WIDTH: 48,
  MIN_GAP: 20,
  MAX_GAP: 45,
  HEIGHT_VARIATION: 30,
  BASE_Y: 240,
};

export const COLORS = {
  SKY_TOP: 0x1a1a2e,
  SKY_BOTTOM: 0x87ceeb,
  BUILDING_FAR: 0x3a3a5a,
  BUILDING_NEAR: 0x4a4a6a,
  ROOFTOP: 0x6b6b8a,
  ROOFTOP_TOP: 0x8888aa,
  ROOFTOP_SIDE: 0x555575,
  ASH: 0xff6b9d,
  SAM: 0x7b68ee,
  ROPE: 0xffd700,
  PIT: 0x0a0a1a,
};
