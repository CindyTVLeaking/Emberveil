/* Emberveil — Enemies Database */
const ENEMIES = {
  // Basic enemies
  'chaser': {
    id: 'chaser',
    name: 'Shadow Stalker',
    type: 'basic',
    hp: 30,
    damage: 8,
    speed: 100,
    size: 15,
    exp: 10,
    goldMin: 5,
    goldMax: 12,
    behavior: 'chase',
    telegraphs: [],
    drops: [
      { itemId: 'herb', chance: 0.3 },
      { itemId: 'wood', chance: 0.2 }
    ]
  },
  'ranged': {
    id: 'ranged',
    name: 'Void Archer',
    type: 'basic',
    hp: 25,
    damage: 10,
    speed: 70,
    size: 14,
    exp: 12,
    goldMin: 6,
    goldMax: 15,
    behavior: 'kite',
    attackRange: 200,
    telegraphs: ['line'],
    drops: [
      { itemId: 'iron_ore', chance: 0.2 },
      { itemId: 'crystal', chance: 0.1 }
    ]
  },
  'charger': {
    id: 'charger',
    name: 'Ember Boar',
    type: 'basic',
    hp: 45,
    damage: 12,
    speed: 130,
    size: 18,
    exp: 15,
    goldMin: 8,
    goldMax: 18,
    behavior: 'charge',
    chargeSpeed: 300,
    telegraphs: ['line'],
    drops: [
      { itemId: 'stone', chance: 0.4 }
    ]
  },
  'bomber': {
    id: 'bomber',
    name: 'Blight Grenadier',
    type: 'basic',
    hp: 20,
    damage: 25,
    speed: 90,
    size: 12,
    exp: 18,
    goldMin: 10,
    goldMax: 20,
    behavior: 'suicide',
    explosionRadius: 60,
    telegraphs: ['circle'],
    drops: [
      { itemId: 'crystal', chance: 0.25 }
    ]
  },
  'golem': {
    id: 'golem',
    name: 'Stone Golem',
    type: 'elite_base',
    hp: 100,
    damage: 18,
    speed: 40,
    size: 25,
    exp: 35,
    goldMin: 20,
    goldMax: 40,
    behavior: 'tank',
    knockbackResist: 0.8,
    telegraphs: ['cone'],
    drops: [
      { itemId: 'stone', chance: 0.5 },
      { itemId: 'iron_ore', chance: 0.3 }
    ]
  },
  'specter': {
    id: 'specter',
    name: 'Void Specter',
    type: 'basic',
    hp: 35,
    damage: 15,
    speed: 110,
    size: 14,
    exp: 20,
    goldMin: 12,
    goldMax: 25,
    behavior: 'phase',
    phaseChance: 0.3,
    telegraphs: [],
    drops: [
      { itemId: 'void_shard', chance: 0.15 }
    ]
  },
  'brute': {
    id: 'brute',
    name: 'Hollow Brute',
    type: 'elite_base',
    hp: 80,
    damage: 22,
    speed: 75,
    size: 22,
    exp: 30,
    goldMin: 18,
    goldMax: 35,
    behavior: 'smash',
    staggerDamage: 30,
    telegraphs: ['circle', 'cone'],
    drops: [
      { itemId: 'iron_ore', chance: 0.35 },
      { itemId: 'gold_ore', chance: 0.1 }
    ]
  },
  'wraith': {
    id: 'wraith',
    name: 'Ashen Wraith',
    type: 'basic',
    hp: 40,
    damage: 16,
    speed: 95,
    size: 16,
    exp: 22,
    goldMin: 14,
    goldMax: 28,
    behavior: 'teleport',
    teleportChance: 0.2,
    telegraphs: ['circle'],
    drops: [
      { itemId: 'void_shard', chance: 0.12 },
      { itemId: 'crystal', chance: 0.2 }
    ]
  }
};

// Elite affixes
const ELITE_AFFIXES = {
  'frenzied': { name: 'Frenzied', stats: { speedMult: 1.3, damageMult: 1.2, hpMult: 0.8 } },
  'bulwark': { name: 'Bulwark', stats: { hpMult: 1.5, speedMult: 0.7, defense: 20 } },
  'vampiric': { name: 'Vampiric', stats: { lifesteal: 15, damageMult: 1.1 } },
  'arcane': { name: 'Arcane', stats: { damageMult: 1.25, magicResist: 30 } },
  'armored': { name: 'Armored', stats: { defense: 35, speedMult: 0.8 } },
  'swift': { name: 'Swift', stats: { speedMult: 1.4, hpMult: 0.9 } },
  'titan': { name: 'Titan', stats: { hpMult: 2.0, size: 1.3, damageMult: 1.15 } },
  'blazing': { name: 'Blazing', stats: { fireDamage: 20, damageMult: 1.1 } },
  'frozen': { name: 'Frozen', stats: { iceDamage: 20, slowOnHit: 30 } },
  'shocked': { name: 'Shocked', stats: { lightningDamage: 25, chainLightning: true } }
};

// Bosses
const BOSSES = {
  'thorn': {
    id: 'thorn',
    name: 'Thorncaller Bramis',
    type: 'boss',
    chapter: 1,
    hp: 500,
    damage: 25,
    speed: 50,
    size: 50,
    exp: 200,
    goldMin: 100,
    goldMax: 200,
    phases: [
      { hpPercent: 1.0, attacks: ['vine_whip', 'thorn_spike'] },
      { hpPercent: 0.6, attacks: ['vine_whip', 'thorn_spike', 'root_grab'] },
      { hpPercent: 0.3, attacks: ['vine_whip', 'thorn_spike', 'root_grab', 'seed_burst'] }
    ],
    telegraphs: ['circle', 'cone', 'spiral'],
    drops: [
      { itemId: 'dragon_scale', chance: 0.5 },
      { itemId: 'herb', chance: 0.8, qtyMin: 5, qtyMax: 10 }
    ],
    lootTable: ['rare_armor', 'epic_weapon'],
    lore: 'Once a guardian of the forest, now twisted by shadow corruption.'
  },
  'colossus': {
    id: 'colossus',
    name: 'Ashen Colossus',
    type: 'boss',
    chapter: 2,
    hp: 1200,
    damage: 40,
    speed: 35,
    size: 60,
    exp: 500,
    goldMin: 250,
    goldMax: 500,
    phases: [
      { hpPercent: 1.0, attacks: ['slam', 'fire_breath'] },
      { hpPercent: 0.7, attacks: ['slam', 'fire_breath', 'meteor'] },
      { hpPercent: 0.4, attacks: ['slam', 'fire_breath', 'meteor', 'eruption'] }
    ],
    telegraphs: ['circle', 'cone', 'line'],
    drops: [
      { itemId: 'dragon_scale', chance: 0.8, qtyMin: 2, qtyMax: 5 },
      { itemId: 'gold_ore', chance: 0.6, qtyMin: 10, qtyMax: 20 }
    ],
    lootTable: ['epic_armor', 'legendary_weapon'],
    lore: 'An ancient construct awakened from the volcanic depths.'
  },
  'sovereign': {
    id: 'sovereign',
    name: 'Hollow Sovereign',
    type: 'boss',
    chapter: 3,
    hp: 2500,
    damage: 60,
    speed: 45,
    size: 55,
    exp: 1000,
    goldMin: 500,
    goldMax: 1000,
    phases: [
      { hpPercent: 1.0, attacks: ['void_strike', 'shadow_orb'] },
      { hpPercent: 0.66, attacks: ['void_strike', 'shadow_orb', 'blink_attack'] },
      { hpPercent: 0.33, attacks: ['void_strike', 'shadow_orb', 'blink_attack', 'void_eruption', 'summon_minions'] }
    ],
    telegraphs: ['circle', 'cone', 'spiral', 'random'],
    drops: [
      { itemId: 'void_shard', chance: 1.0, qtyMin: 5, qtyMax: 10 },
      { itemId: 'crystal', chance: 0.9, qtyMin: 20, qtyMax: 40 }
    ],
    lootTable: ['legendary_armor', 'legendary_accessory'],
    lore: 'Ruler of the Hollow Citadel, master of time and void.'
  },
  'twin_guardians': {
    id: 'twin_guardians',
    name: 'The Twin Guardians',
    type: 'boss',
    chapter: 3,
    hp: 1800,
    damage: 50,
    speed: 60,
    size: 45,
    exp: 800,
    goldMin: 400,
    goldMax: 800,
    isDualBoss: true,
    phases: [
      { hpPercent: 1.0, attacks: ['twin_strike', 'shadow_clone'] },
      { hpPercent: 0.5, attacks: ['twin_strike', 'shadow_clone', 'void_swap', 'combined_blast'] }
    ],
    telegraphs: ['circle', 'line', 'swap'],
    drops: [
      { itemId: 'void_shard', chance: 1.0, qtyMin: 8, qtyMax: 12 },
      { itemId: 'memory_fragment', chance: 1.0, qtyMin: 2, qtyMax: 3 }
    ],
    lootTable: ['voidwalker_set'],
    lore: 'Two souls bound eternally, guarding the path to the Sovereign.'
  },
  'void_eternal': {
    id: 'void_eternal',
    name: 'The Void Eternal',
    type: 'boss',
    chapter: 4,
    hp: 5000,
    damage: 100,
    speed: 40,
    size: 80,
    exp: 5000,
    goldMin: 2000,
    goldMax: 5000,
    isFinalBoss: true,
    phases: [
      { hpPercent: 1.0, attacks: ['void_tentacle', 'darkness_wave', 'summon_voidling'] },
      { hpPercent: 0.75, attacks: ['void_tentacle', 'darkness_wave', 'summon_voidling', 'reality_tear'] },
      { hpPercent: 0.5, attacks: ['void_tentacle', 'darkness_wave', 'summon_voidling', 'reality_tear', 'void_meteor'] },
      { hpPercent: 0.25, attacks: ['void_tentacle', 'darkness_wave', 'summon_voidling', 'reality_tear', 'void_meteor', 'annihilation'] }
    ],
    telegraphs: ['circle', 'cone', 'spiral', 'random', 'full_arena'],
    drops: [
      { itemId: 'void_crystal', chance: 1.0, qtyMin: 1, qtyMax: 1 },
      { itemId: 'ancient_core', chance: 1.0, qtyMin: 3, qtyMax: 5 },
      { itemId: 'hero_emblem', chance: 1.0, qtyMin: 1, qtyMax: 1 }
    ],
    lootTable: ['ascendant_set', 'legendary_all'],
    lore: 'The source of all corruption. An ancient evil that predates creation itself.'
  },
  'dragon_guardian': {
    id: 'dragon_guardian',
    name: 'Ancient Dragon Guardian',
    type: 'boss',
    chapter: 2,
    hp: 900,
    damage: 35,
    speed: 55,
    size: 55,
    exp: 400,
    goldMin: 200,
    goldMax: 400,
    phases: [
      { hpPercent: 1.0, attacks: ['dragon_breath', 'tail_swipe', 'wing_buffet'] },
      { hpPercent: 0.5, attacks: ['dragon_breath', 'tail_swipe', 'wing_buffet', 'drake_summon'] }
    ],
    telegraphs: ['cone', 'line', 'circle'],
    drops: [
      { itemId: 'dragon_artifact', chance: 1.0, qtyMin: 1, qtyMax: 1 },
      { itemId: 'dragon_scale', chance: 0.8, qtyMin: 3, qtyMax: 6 }
    ],
    lootTable: ['drakeguard_set'],
    lore: 'Last of the ancient dragons, protector of the dragon hoard.'
  }
};

// Create enemy instance
function createEnemy(type, x, y, isElite = false, eliteAffix = null) {
  const template = ENEMIES[type];
  if (!template) return null;
  
  const enemy = {
    ...template,
    x, y,
    currentHp: template.hp,
    maxHp: template.hp,
    dead: false,
    stunned: 0,
    slowed: 0,
    burning: 0,
    frozen: 0,
    poisoned: 0,
    aggro: false,
    targetX: x,
    targetY: y,
    attackCooldown: 0,
    animFrame: 0
  };
  
  // Apply elite affix
  if (isElite && eliteAffix) {
    const affix = ELITE_AFFIXES[eliteAffix];
    if (affix) {
      enemy.eliteAffix = eliteAffix;
      enemy.name = `${affix.name} ${enemy.name}`;
      
      if (affix.stats.hpMult) enemy.maxHp *= affix.stats.hpMult;
      if (affix.stats.damageMult) enemy.damage *= affix.stats.damageMult;
      if (affix.stats.speedMult) enemy.speed *= affix.stats.speedMult;
      if (affix.stats.size) enemy.size *= affix.stats.size;
      if (affix.stats.defense) enemy.defense = affix.stats.defense;
      
      enemy.currentHp = enemy.maxHp;
    }
  }
  
  return enemy;
}

// Create boss instance
function createBoss(type, x, y) {
  const template = BOSSES[type];
  if (!template) return null;
  
  return {
    ...template,
    x, y,
    currentHp: template.hp,
    maxHp: template.hp,
    dead: false,
    phaseIndex: 0,
    currentAttack: null,
    attackTimer: 0,
    telegraphTimer: 0,
    animFrame: 0,
    stunResist: 0.5
  };
}
