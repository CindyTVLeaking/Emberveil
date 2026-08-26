/* Emberveil — Enhanced Items & Crafting System */

// Weapon Tiers (5 tiers)
const WEAPON_TIERS = {
  T1: { name: 'Apprentice', minLevel: 1, damageMult: 1.0, affixCount: [0, 1] },
  T2: { name: 'Journeyman', minLevel: 5, damageMult: 1.5, affixCount: [1, 2] },
  T3: { name: 'Expert', minLevel: 10, damageMult: 2.2, affixCount: [2, 3] },
  T4: { name: 'Master', minLevel: 15, damageMult: 3.0, affixCount: [2, 4] },
  T5: { name: 'Legendary', minLevel: 20, damageMult: 4.0, affixCount: [3, 5] }
};

// Armor Tiers (5 tiers)
const ARMOR_TIERS = {
  T1: { name: 'Cloth/Leather', minLevel: 1, defenseBase: 5, hpBonus: 10 },
  T2: { name: 'Studded/Mail', minLevel: 5, defenseBase: 12, hpBonus: 25 },
  T3: { name: 'Chain/Scale', minLevel: 10, defenseBase: 25, hpBonus: 50 },
  T4: { name: 'Plate', minLevel: 15, defenseBase: 45, hpBonus: 100 },
  T5: { name: 'Dragon/Mythic', minLevel: 20, defenseBase: 70, hpBonus: 200 }
};

// Expanded weapons database by tier
const ENHANCED_WEAPONS = {
  // Swords
  'bronze_sword': { id: 'bronze_sword', name: 'Bronze Sword', type: 'weapon', subtype: 'sword', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 8, attackSpeed: 1.0, critChance: 3 }, sockets: 0 },
  'iron_sword': { id: 'iron_sword', name: 'Iron Sword', type: 'weapon', subtype: 'sword', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 10, attackSpeed: 1.0, critChance: 5 }, sockets: 0 },
  'steel_sword': { id: 'steel_sword', name: 'Steel Sword', type: 'weapon', subtype: 'sword', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { damage: 18, attackSpeed: 1.0, critChance: 6 }, sockets: 1 },
  'mithril_blade': { id: 'mithril_blade', name: 'Mithril Blade', type: 'weapon', subtype: 'sword', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { damage: 32, attackSpeed: 1.1, critChance: 8 }, sockets: 2 },
  'adamant_sword': { id: 'adamant_sword', name: 'Adamant Sword', type: 'weapon', subtype: 'sword', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { damage: 50, attackSpeed: 1.1, critChance: 10 }, sockets: 2 },
  'dragonbane': { id: 'dragonbane', name: 'Dragonbane', type: 'weapon', subtype: 'sword', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { damage: 75, attackSpeed: 1.2, critChance: 12 }, sockets: 3 },
  
  // Staves
  'wooden_staff': { id: 'wooden_staff', name: 'Wooden Staff', type: 'weapon', subtype: 'staff', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 6, attackSpeed: 0.8, critChance: 5, mpBonus: 15 }, sockets: 0 },
  'oak_staff': { id: 'oak_staff', name: 'Oak Staff', type: 'weapon', subtype: 'staff', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 8, attackSpeed: 0.8, critChance: 6, mpBonus: 20 }, sockets: 0 },
  'crystal_staff': { id: 'crystal_staff', name: 'Crystal Staff', type: 'weapon', subtype: 'staff', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { damage: 15, attackSpeed: 0.8, critChance: 8, mpBonus: 35 }, sockets: 1 },
  'archon_staff': { id: 'archon_staff', name: 'Archon Staff', type: 'weapon', subtype: 'staff', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { damage: 28, attackSpeed: 0.9, critChance: 10, mpBonus: 50 }, sockets: 2 },
  'celestial_staff': { id: 'celestial_staff', name: 'Celestial Staff', type: 'weapon', subtype: 'staff', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { damage: 45, attackSpeed: 0.9, critChance: 12, mpBonus: 75 }, sockets: 2 },
  'void_staff': { id: 'void_staff', name: 'Void Staff', type: 'weapon', subtype: 'staff', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { damage: 68, attackSpeed: 1.0, critChance: 15, mpBonus: 100 }, sockets: 3 },
  
  // Daggers
  'rusty_dagger': { id: 'rusty_dagger', name: 'Rusty Dagger', type: 'weapon', subtype: 'dagger', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 6, attackSpeed: 1.4, critChance: 10 }, sockets: 0 },
  'steel_dagger': { id: 'steel_dagger', name: 'Steel Dagger', type: 'weapon', subtype: 'dagger', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 8, attackSpeed: 1.4, critChance: 12 }, sockets: 0 },
  'shadow_dagger': { id: 'shadow_dagger', name: 'Shadow Dagger', type: 'weapon', subtype: 'dagger', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { damage: 14, attackSpeed: 1.5, critChance: 15 }, sockets: 1 },
  'assassin_blade': { id: 'assassin_blade', name: 'Assassin\'s Blade', type: 'weapon', subtype: 'dagger', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { damage: 24, attackSpeed: 1.5, critChance: 18 }, sockets: 2 },
  'void_dagger': { id: 'void_dagger', name: 'Void Dagger', type: 'weapon', subtype: 'dagger', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { damage: 38, attackSpeed: 1.6, critChance: 20 }, sockets: 2 },
  'soul_reaver': { id: 'soul_reaver', name: 'Soul Reaver', type: 'weapon', subtype: 'dagger', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { damage: 55, attackSpeed: 1.7, critChance: 22 }, sockets: 3 },
  
  // Bows
  'short_bow': { id: 'short_bow', name: 'Short Bow', type: 'weapon', subtype: 'bow', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 7, attackSpeed: 1.2, critChance: 8, range: 300 }, sockets: 0 },
  'longbow': { id: 'longbow', name: 'Longbow', type: 'weapon', subtype: 'bow', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 10, attackSpeed: 1.1, critChance: 10, range: 350 }, sockets: 0 },
  'hunter_bow': { id: 'hunter_bow', name: 'Hunter\'s Bow', type: 'weapon', subtype: 'bow', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { damage: 18, attackSpeed: 1.2, critChance: 12, range: 400 }, sockets: 1 },
  'windrunner': { id: 'windrunner', name: 'Windrunner', type: 'weapon', subtype: 'bow', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { damage: 30, attackSpeed: 1.3, critChance: 15, range: 450 }, sockets: 2 },
  'stormcaller': { id: 'stormcaller', name: 'Stormcaller', type: 'weapon', subtype: 'bow', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { damage: 48, attackSpeed: 1.3, critChance: 18, range: 500 }, sockets: 2 },
  'phoenix_bow': { id: 'phoenix_bow', name: 'Phoenix Bow', type: 'weapon', subtype: 'bow', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { damage: 70, attackSpeed: 1.4, critChance: 20, range: 550 }, sockets: 3 },
  
  // Two-handed weapons
  'iron_axe': { id: 'iron_axe', name: 'Iron Axe', type: 'weapon', subtype: 'axe', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { damage: 14, attackSpeed: 0.7, critChance: 4 }, sockets: 0 },
  'war_hammer': { id: 'war_hammer', name: 'War Hammer', type: 'weapon', subtype: 'hammer', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { damage: 25, attackSpeed: 0.6, critChance: 5, stagger: 20 }, sockets: 1 },
  'battle_axe': { id: 'battle_axe', name: 'Battle Axe', type: 'weapon', subtype: 'axe', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { damage: 42, attackSpeed: 0.7, critChance: 7, stagger: 30 }, sockets: 2 },
  'colossus_hammer': { id: 'colossus_hammer', name: 'Colossus Hammer', type: 'weapon', subtype: 'hammer', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { damage: 65, attackSpeed: 0.6, critChance: 8, stagger: 45 }, sockets: 2 },
  'worldbreaker': { id: 'worldbreaker', name: 'Worldbreaker', type: 'weapon', subtype: 'hammer', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { damage: 95, attackSpeed: 0.7, critChance: 10, stagger: 60 }, sockets: 3 }
};

// Armor pieces by tier
const ENHANCED_ARMOR = {
  // Chest armor
  'cloth_chest': { id: 'cloth_chest', name: 'Apprentice Robes', type: 'armor', slot: 'chest', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 5, hpBonus: 20, mpBonus: 15 }, sockets: 0 },
  'leather_chest': { id: 'leather_chest', name: 'Scout\'s Vest', type: 'armor', slot: 'chest', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 8, hpBonus: 30, speedBonus: 3 }, sockets: 0 },
  'chain_chest': { id: 'chain_chest', name: 'Chain Hauberk', type: 'armor', slot: 'chest', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { defense: 18, hpBonus: 50 }, sockets: 1 },
  'plate_chest': { id: 'plate_chest', name: 'Knight\'s Plate', type: 'armor', slot: 'chest', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { defense: 35, hpBonus: 80, slowDebuff: -3 }, sockets: 2 },
  'dragon_chest': { id: 'dragon_chest', name: 'Dragon Scale Mail', type: 'armor', slot: 'chest', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { defense: 55, hpBonus: 120, fireResist: 15 }, sockets: 2 },
  'mythic_chest': { id: 'mythic_chest', name: 'Mythic Aegis', type: 'armor', slot: 'chest', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { defense: 80, hpBonus: 200, allResist: 10 }, sockets: 3 },
  
  // Helmets
  'cloth_helm': { id: 'cloth_helm', name: 'Apprentice Hood', type: 'armor', slot: 'helm', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 2, hpBonus: 10, mpBonus: 10 }, sockets: 0 },
  'leather_helm': { id: 'leather_helm', name: 'Leather Cap', type: 'armor', slot: 'helm', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 3, hpBonus: 12, visionRange: 5 }, sockets: 0 },
  'iron_helm': { id: 'iron_helm', name: 'Iron Helm', type: 'armor', slot: 'helm', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { defense: 8, hpBonus: 25 }, sockets: 1 },
  'winged_helm': { id: 'winged_helm', name: 'Winged Helm', type: 'armor', slot: 'helm', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { defense: 15, hpBonus: 40, speedBonus: 2 }, sockets: 1 },
  'dragon_helm': { id: 'dragon_helm', name: 'Dragon Bone Helm', type: 'armor', slot: 'helm', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { defense: 25, hpBonus: 60, dragonResist: 20 }, sockets: 2 },
  'crown_helm': { id: 'crown_helm', name: 'Crown of Kings', type: 'armor', slot: 'helm', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { defense: 35, hpBonus: 100, allStats: 5 }, sockets: 2 },
  
  // Gloves
  'cloth_gloves': { id: 'cloth_gloves', name: 'Silk Gloves', type: 'armor', slot: 'gloves', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 1, attackSpeed: 2 }, sockets: 0 },
  'leather_gloves': { id: 'leather_gloves', name: 'Fingerless Gloves', type: 'armor', slot: 'gloves', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 2, critChance: 2 }, sockets: 0 },
  'chain_gloves': { id: 'chain_gloves', name: 'Chain Gloves', type: 'armor', slot: 'gloves', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { defense: 5, attackSpeed: 3 }, sockets: 1 },
  'plate_gloves': { id: 'plate_gloves', name: 'Gauntlets', type: 'armor', slot: 'gloves', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { defense: 10, damage: 3 }, sockets: 1 },
  'dragon_gloves': { id: 'dragon_gloves', name: 'Dragon Grip', type: 'armor', slot: 'gloves', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { defense: 18, damage: 6, critDamage: 10 }, sockets: 2 },
  'titan_gloves': { id: 'titan_gloves', name: 'Titan Grips', type: 'armor', slot: 'gloves', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { defense: 25, damage: 10, critDamage: 15 }, sockets: 2 },
  
  // Boots
  'cloth_boots': { id: 'cloth_boots', name: 'Soft Slippers', type: 'armor', slot: 'boots', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 1, speedBonus: 3 }, sockets: 0 },
  'leather_boots': { id: 'leather_boots', name: 'Traveler\'s Boots', type: 'armor', slot: 'boots', tier: 1, rarityIndex: 0, minLevel: 1, baseStats: { defense: 2, speedBonus: 5 }, sockets: 0 },
  'iron_boots': { id: 'iron_boots', name: 'Iron Greaves', type: 'armor', slot: 'boots', tier: 2, rarityIndex: 1, minLevel: 5, baseStats: { defense: 6, speedBonus: 2, hpBonus: 15 }, sockets: 1 },
  'winged_boots': { id: 'winged_boots', name: 'Winged Boots', type: 'armor', slot: 'boots', tier: 3, rarityIndex: 2, minLevel: 10, baseStats: { defense: 12, speedBonus: 8, dodgeChance: 2 }, sockets: 1 },
  'dragon_boots': { id: 'dragon_boots', name: 'Dragon Talon Boots', type: 'armor', slot: 'boots', tier: 4, rarityIndex: 3, minLevel: 15, baseStats: { defense: 20, speedBonus: 10, fireWalk: true }, sockets: 2 },
  'phase_boots': { id: 'phase_boots', name: 'Phase Walkers', type: 'armor', slot: 'boots', tier: 5, rarityIndex: 4, minLevel: 20, baseStats: { defense: 28, speedBonus: 15, phaseChance: 5 }, sockets: 2 }
};

// Crafting materials
const CRAFTING_MATERIALS = {
  // Basic materials
  'wood_common': { id: 'wood_common', name: 'Common Wood', tier: 1, type: 'material', value: 1 },
  'wood_hard': { id: 'wood_hard', name: 'Hardwood', tier: 2, type: 'material', value: 5 },
  'wood_ironwood': { id: 'wood_ironwood', name: 'Ironwood', tier: 3, type: 'material', value: 15 },
  'wood_ghostwood': { id: 'wood_ghostwood', name: 'Ghostwood', tier: 4, type: 'material', value: 40 },
  'wood_worldtree': { id: 'wood_worldtree', name: 'Worldtree Fragment', tier: 5, type: 'material', value: 100 },
  
  'ore_copper': { id: 'ore_copper', name: 'Copper Ore', tier: 1, type: 'material', value: 2 },
  'ore_iron': { id: 'ore_iron', name: 'Iron Ore', tier: 1, type: 'material', value: 5 },
  'ore_silver': { id: 'ore_silver', name: 'Silver Ore', tier: 2, type: 'material', value: 12 },
  'ore_gold': { id: 'ore_gold', name: 'Gold Ore', tier: 2, type: 'material', value: 25 },
  'ore_mithril': { id: 'ore_mithril', name: 'Mithril Ore', tier: 3, type: 'material', value: 50 },
  'ore_adamant': { id: 'ore_adamant', name: 'Adamantite Ore', tier: 4, type: 'material', value: 120 },
  'ore_dragonite': { id: 'ore_dragonite', name: 'Dragonite Ore', tier: 5, type: 'material', value: 300 },
  
  'leather_ragged': { id: 'leather_ragged', name: 'Ragged Leather', tier: 1, type: 'material', value: 2 },
  'leather_thick': { id: 'leather_thick', name: 'Thick Hide', tier: 2, type: 'material', value: 10 },
  'leather_scale': { id: 'leather_scale', name: 'Scaled Hide', tier: 3, type: 'material', value: 30 },
  'leather_dragon': { id: 'leather_dragon', name: 'Dragon Hide', tier: 4, type: 'material', value: 80 },
  'leather_void': { id: 'leather_void', name: 'Void Leather', tier: 5, type: 'material', value: 200 },
  
  'cloth_linen': { id: 'cloth_linen', name: 'Linen Cloth', tier: 1, type: 'material', value: 1 },
  'cloth_silk': { id: 'cloth_silk', name: 'Silk Cloth', tier: 2, type: 'material', value: 8 },
  'cloth_mooncloth': { id: 'cloth_mooncloth', name: 'Mooncloth', tier: 3, type: 'material', value: 25 },
  'cloth_sunweave': { id: 'cloth_sunweave', name: 'Sunweave', tier: 4, type: 'material', value: 60 },
  'cloth_voidweave': { id: 'cloth_voidweave', name: 'Voidweave', tier: 5, type: 'material', value: 150 },
  
  // Crystals and essences
  'crystal_weak': { id: 'crystal_weak', name: 'Weak Crystal Shard', tier: 1, type: 'material', value: 5 },
  'crystal_strong': { id: 'crystal_strong', name: 'Strong Crystal', tier: 2, type: 'material', value: 20 },
  'crystal_radiant': { id: 'crystal_radiant', name: 'Radiant Crystal', tier: 3, type: 'material', value: 60 },
  'crystal_prismatic': { id: 'crystal_prismatic', name: 'Prismatic Crystal', tier: 4, type: 'material', value: 150 },
  'crystal_void': { id: 'crystal_void', name: 'Void Crystal', tier: 5, type: 'material', value: 400 },
  
  'essence_fire': { id: 'essence_fire', name: 'Essence of Fire', tier: 3, type: 'essence', value: 50 },
  'essence_ice': { id: 'essence_ice', name: 'Essence of Ice', tier: 3, type: 'essence', value: 50 },
  'essence_lightning': { id: 'essence_lightning', name: 'Essence of Lightning', tier: 3, type: 'essence', value: 50 },
  'essence_light': { id: 'essence_light', name: 'Essence of Light', tier: 4, type: 'essence', value: 100 },
  'essence_dark': { id: 'essence_dark', name: 'Essence of Darkness', tier: 4, type: 'essence', value: 100 },
  'essence_void': { id: 'essence_void', name: 'Essence of Void', tier: 5, type: 'essence', value: 250 },
  
  // Special materials
  'dragon_scale': { id: 'dragon_scale', name: 'Dragon Scale', tier: 4, type: 'special', value: 100 },
  'dragon_bone': { id: 'dragon_bone', name: 'Dragon Bone', tier: 4, type: 'special', value: 120 },
  'dragon_blood': { id: 'dragon_blood', name: 'Dragon Blood', tier: 5, type: 'special', value: 300 },
  'void_shard': { id: 'void_shard', name: 'Void Shard', tier: 4, type: 'special', value: 150 },
  'ancient_core': { id: 'ancient_core', name: 'Ancient Core', tier: 5, type: 'special', value: 500 },
  'hero_emblem': { id: 'hero_emblem', name: 'Hero\'s Emblem', tier: 5, type: 'quest', value: 1000 }
};

// Crafting recipes
const CRAFTING_RECIPES = {
  // Weapon recipes by tier
  'craft_iron_sword': {
    id: 'craft_iron_sword',
    result: 'iron_sword',
    resultQty: 1,
    craftTime: 5,
    requiredLevel: 1,
    profession: 'blacksmithing',
    professionLevel: 1,
    materials: [
      { itemId: 'ore_iron', qty: 10 },
      { itemId: 'wood_common', qty: 5 },
      { itemId: 'crystal_weak', qty: 1 }
    ],
    exp: 25
  },
  'craft_steel_sword': {
    id: 'craft_steel_sword',
    result: 'steel_sword',
    resultQty: 1,
    craftTime: 15,
    requiredLevel: 5,
    profession: 'blacksmithing',
    professionLevel: 10,
    materials: [
      { itemId: 'ore_iron', qty: 20 },
      { itemId: 'ore_silver', qty: 10 },
      { itemId: 'wood_hard', qty: 10 },
      { itemId: 'crystal_strong', qty: 2 }
    ],
    exp: 75
  },
  'craft_mithril_blade': {
    id: 'craft_mithril_blade',
    result: 'mithril_blade',
    resultQty: 1,
    craftTime: 30,
    requiredLevel: 10,
    profession: 'blacksmithing',
    professionLevel: 25,
    materials: [
      { itemId: 'ore_mithril', qty: 25 },
      { itemId: 'ore_silver', qty: 20 },
      { itemId: 'wood_ironwood', qty: 15 },
      { itemId: 'crystal_radiant', qty: 3 },
      { itemId: 'essence_light', qty: 1 }
    ],
    exp: 200
  },
  'craft_adamant_sword': {
    id: 'craft_adamant_sword',
    result: 'adamant_sword',
    resultQty: 1,
    craftTime: 60,
    requiredLevel: 15,
    profession: 'blacksmithing',
    professionLevel: 50,
    materials: [
      { itemId: 'ore_adamant', qty: 30 },
      { itemId: 'ore_mithril', qty: 25 },
      { itemId: 'ore_gold', qty: 20 },
      { itemId: 'wood_ghostwood', qty: 20 },
      { itemId: 'crystal_prismatic', qty: 5 },
      { itemId: 'essence_light', qty: 3 }
    ],
    exp: 500
  },
  'craft_dragonbane': {
    id: 'craft_dragonbane',
    result: 'dragonbane',
    resultQty: 1,
    craftTime: 120,
    requiredLevel: 20,
    profession: 'blacksmithing',
    professionLevel: 75,
    materials: [
      { itemId: 'ore_dragonite', qty: 40 },
      { itemId: 'ore_adamant', qty: 35 },
      { itemId: 'dragon_scale', qty: 10 },
      { itemId: 'dragon_bone', qty: 5 },
      { itemId: 'crystal_void', qty: 8 },
      { itemId: 'essence_fire', qty: 5 },
      { itemId: 'essence_light', qty: 5 }
    ],
    exp: 1500
  },
  
  // Armor recipes
  'craft_chain_chest': {
    id: 'craft_chain_chest',
    result: 'chain_chest',
    resultQty: 1,
    craftTime: 20,
    requiredLevel: 5,
    profession: 'armorsmithing',
    professionLevel: 15,
    materials: [
      { itemId: 'ore_iron', qty: 30 },
      { itemId: 'leather_thick', qty: 15 },
      { itemId: 'crystal_strong', qty: 2 }
    ],
    exp: 100
  },
  'craft_plate_chest': {
    id: 'craft_plate_chest',
    result: 'plate_chest',
    resultQty: 1,
    craftTime: 45,
    requiredLevel: 10,
    profession: 'armorsmithing',
    professionLevel: 35,
    materials: [
      { itemId: 'ore_mithril', qty: 35 },
      { itemId: 'leather_scale', qty: 25 },
      { itemId: 'crystal_radiant', qty: 4 },
      { itemId: 'essence_light', qty: 2 }
    ],
    exp: 350
  },
  'craft_dragon_chest': {
    id: 'craft_dragon_chest',
    result: 'dragon_chest',
    resultQty: 1,
    craftTime: 90,
    requiredLevel: 15,
    profession: 'armorsmithing',
    professionLevel: 60,
    materials: [
      { itemId: 'ore_adamant', qty: 45 },
      { itemId: 'dragon_scale', qty: 15 },
      { itemId: 'leather_dragon', qty: 20 },
      { itemId: 'crystal_prismatic', qty: 6 },
      { itemId: 'essence_fire', qty: 4 }
    ],
    exp: 1000
  },
  'craft_mythic_chest': {
    id: 'craft_mythic_chest',
    result: 'mythic_chest',
    resultQty: 1,
    craftTime: 180,
    requiredLevel: 20,
    profession: 'armorsmithing',
    professionLevel: 85,
    materials: [
      { itemId: 'ore_dragonite', qty: 60 },
      { itemId: 'dragon_scale', qty: 25 },
      { itemId: 'dragon_blood', qty: 5 },
      { itemId: 'ancient_core', qty: 3 },
      { itemId: 'crystal_void', qty: 10 },
      { itemId: 'essence_void', qty: 5 }
    ],
    exp: 3000
  },
  
  // Enhancement materials (for upgrading gear)
  'enhancement_stone_t1': {
    id: 'enhancement_stone_t1',
    name: 'Minor Enhancement Stone',
    tier: 1,
    type: 'enhancement',
    successRate: 100,
    value: 10
  },
  'enhancement_stone_t2': {
    id: 'enhancement_stone_t2',
    name: 'Lesser Enhancement Stone',
    tier: 2,
    type: 'enhancement',
    successRate: 90,
    value: 25
  },
  'enhancement_stone_t3': {
    id: 'enhancement_stone_t3',
    name: 'Enhancement Stone',
    tier: 3,
    type: 'enhancement',
    successRate: 80,
    value: 60
  },
  'enhancement_stone_t4': {
    id: 'enhancement_stone_t4',
    name: 'Greater Enhancement Stone',
    tier: 4,
    type: 'enhancement',
    successRate: 70,
    value: 150
  },
  'enhancement_stone_t5': {
    id: 'enhancement_stone_t5',
    name: 'Superior Enhancement Stone',
    tier: 5,
    type: 'enhancement',
    successRate: 60,
    value: 400
  },
  'protection_stone': {
    id: 'protection_stone',
    name: 'Protection Stone',
    type: 'enhancement',
    effect: 'prevent_downgrade_on_fail',
    value: 200
  },
  'blessing_stone': {
    id: 'blessing_stone',
    name: 'Blessing Stone',
    type: 'enhancement',
    effect: 'increase_success_rate_10',
    value: 150
  }
};

// Gear enhancement system
const EnhancementSystem = {
  // Enhance an item (+1 to +10)
  enhanceItem(item, stoneId, protectionStone = false, blessingStone = false) {
    if (!item || item.enhancement >= 10) return { success: false, reason: 'Already max enhanced' };
    
    const stone = CRAFTING_MATERIALS[stoneId];
    if (!stone || stone.type !== 'enhancement') {
      return { success: false, reason: 'Invalid enhancement stone' };
    }
    
    // Check stone tier matches item tier
    const itemTier = item.tier;
    const stoneTier = stone.tier;
    if (stoneTier < itemTier) {
      return { success: false, reason: 'Stone tier too low for this item' };
    }
    
    // Calculate success rate
    let successRate = stone.successRate;
    
    // Apply penalty for higher enhancement levels
    const enhancementPenalty = item.enhancement * 5;
    successRate -= enhancementPenalty;
    
    // Apply blessing stone bonus
    if (blessingStone) {
      successRate += 10;
    }
    
    successRate = Math.max(10, Math.min(95, successRate));
    
    // Roll for success
    const roll = randRange(1, 100);
    const success = roll <= successRate;
    
    if (success) {
      item.enhancement++;
      
      // Apply enhancement bonuses
      const bonusMult = 0.05 * item.enhancement; // 5% per level
      
      if (item.baseStats) {
        for (const stat in item.baseStats) {
          if (typeof item.baseStats[stat] === 'number') {
            item.baseStats[stat] = Math.floor(item.baseStats[stat] * (1 + bonusMult));
          }
        }
      }
      
      return { 
        success: true, 
        enhancement: item.enhancement,
        message: `Successfully enhanced to +${item.enhancement}!`
      };
    } else {
      // On failure
      if (protectionStone) {
        return { 
          success: false, 
          enhancement: item.enhancement,
          message: 'Enhancement failed, but Protection Stone prevented downgrade.'
        };
      } else if (item.enhancement >= 6) {
        // Chance to downgrade on high levels
        item.enhancement = Math.max(0, item.enhancement - 1);
        return { 
          success: false, 
          enhancement: item.enhancement,
          downgraded: true,
          message: `Enhancement failed! Item downgraded to +${item.enhancement}.`
        };
      } else {
        return { 
          success: false, 
          enhancement: item.enhancement,
          message: 'Enhancement failed.'
        };
      }
    }
  },
  
  // Get enhancement bonus display
  getEnhancementBonus(item) {
    if (!item || item.enhancement <= 0) return '';
    return `+${item.enhancement}`;
  },
  
  // Get enhancement color
  getEnhancementColor(level) {
    if (level <= 3) return '#00ff00'; // Green
    if (level <= 6) return '#0070dd'; // Blue
    if (level <= 8) return '#a335ee'; // Purple
    return '#ff8000'; // Orange
  }
};

// Merge into ITEMS database
Object.assign(ITEMS, ENHANCED_WEAPONS);
Object.assign(ITEMS, ENHANCED_ARMOR);
Object.assign(ITEMS, CRAFTING_MATERIALS);
Object.assign(ITEMS, CRAFTING_RECIPES);
