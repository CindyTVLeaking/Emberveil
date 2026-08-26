/* Emberveil — Core Configuration */
const CONFIG = {
  VERSION: '2.7.0',
  CANVAS_WIDTH: 1920,
  CANVAS_HEIGHT: 1080,
  TILE_SIZE: 48,
  WORLD_REGIONS: 5,
  REGION_SIZE: 100,
  FPS_TARGET: 60,
  
  // Player stats
  PLAYER_BASE_HP: 100,
  PLAYER_BASE_MP: 50,
  PLAYER_BASE_SPEED: 180,
  PLAYER_DASH_SPEED: 400,
  PLAYER_DASH_DURATION: 0.15,
  PLAYER_DASH_COOLDOWN: 0.5,
  PLAYER_DODGE_DURATION: 0.2,
  PLAYER_DODGE_COOLDOWN: 0.4,
  PLAYER_IFRAME_DURATION: 0.15,
  
  // Combat
  COMBO_WINDOW: 0.8,
  HIT_STOP_MAX: 0.15,
  KNOCKBACK_BASE: 80,
  STAGGER_THRESHOLD: 50,
  
  // Classes (Professions)
  PROFESSIONS: [
    { id: 'archon', name: 'Archon', mechanic: 'Virtues' },
    { id: 'darktemplar', name: 'Dark Templar', mechanic: 'Legends' },
    { id: 'zealot', name: 'Zealot', mechanic: 'Fury' },
    { id: 'machinist', name: 'Machinist', mechanic: 'Turrets' },
    { id: 'primal', name: 'Primal', mechanic: 'Beast' },
    { id: 'ghost', name: 'Ghost', mechanic: 'Cloak' },
    { id: 'hightemplar', name: 'High Templar', mechanic: 'Attunement' },
    { id: 'wraith', name: 'Wraith', mechanic: 'Phantoms' },
    { id: 'defiler', name: 'Defiler', mechanic: 'Shroud' }
  ],
  
  // Elite Specializations (4 per profession)
  SPEC_LEVELS: [5, 8, 12, 16],
  
  // Rarity tiers
  RARITIES: ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'],
  RARITY_COLORS: ['#ffffff', '#1eff00', '#0070dd', '#a335ee', '#ff8000'],
  
  // Equipment slots
  SLOTS: ['weapon', 'armor', 'gloves', 'boots', 'hat'],
  
  // Enhancement levels
  ENHANCE_MAX: 10,
  
  // World generation
  SEED_DEFAULT: Math.floor(Math.random() * 1000000),
  DAY_DURATION: 300, // seconds
  
  // UI
  FONT_MAIN: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
  
  // Audio
  AUDIO_ENABLED: true,
  MUSIC_VOLUME: 0.4,
  SFX_VOLUME: 0.7,
  
  // Multiplayer
  NET_PORT: 8260,
  NET_SNAPSHOT_RATE: 9,
  NET_MAX_PLAYERS: 32,
  
  // Quality presets
  QUALITY: {
    LOW: { particles: 50, lights: 5, shadows: false },
    MED: { particles: 150, lights: 15, shadows: false },
    HIGH: { particles: 300, lights: 30, shadows: true }
  }
};

Object.freeze(CONFIG);
