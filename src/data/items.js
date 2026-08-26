/* Emberveil — Items Database */
const ITEMS = {
  // Consumables
  'health_potion': {
    id: 'health_potion',
    name: 'Health Potion',
    type: 'consumable',
    rarityIndex: 0,
    icon: 'potion_red',
    description: 'Restores 50 HP instantly.',
    effect: { type: 'heal', value: 50 },
    stackable: true,
    maxStack: 99,
    value: 10
  },
  'mana_potion': {
    id: 'mana_potion',
    name: 'Mana Potion',
    type: 'consumable',
    rarityIndex: 0,
    icon: 'potion_blue',
    description: 'Restores 30 MP instantly.',
    effect: { type: 'mana', value: 30 },
    stackable: true,
    maxStack: 99,
    value: 10
  },
  'fury_elixir': {
    id: 'fury_elixir',
    name: 'Fury Elixir',
    type: 'consumable',
    rarityIndex: 2,
    icon: 'potion_orange',
    description: 'Grants 50% damage boost for 15 seconds.',
    effect: { type: 'buff', stat: 'damage', multiplier: 1.5, duration: 15 },
    stackable: true,
    maxStack: 20,
    value: 50
  },
  
  // Weapons - Tier 1
  'iron_sword': {
    id: 'iron_sword',
    name: 'Iron Sword',
    type: 'weapon',
    subtype: 'sword',
    tier: 1,
    rarityIndex: 0,
    minLevel: 1,
    stats: { damage: 10, attackSpeed: 1.0, critChance: 5 },
    affixes: [],
    enhancement: 0,
    value: 50
  },
  'steel_blade': {
    id: 'steel_blade',
    name: 'Steel Blade',
    type: 'weapon',
    subtype: 'sword',
    tier: 2,
    rarityIndex: 1,
    minLevel: 5,
    stats: { damage: 20, attackSpeed: 1.0, critChance: 7 },
    affixes: ['fire_damage'],
    enhancement: 0,
    value: 150
  },
  'archon_staff': {
    id: 'archon_staff',
    name: 'Archon Staff',
    type: 'weapon',
    subtype: 'staff',
    tier: 3,
    rarityIndex: 2,
    minLevel: 10,
    stats: { damage: 35, attackSpeed: 0.8, critChance: 10, mpBonus: 20 },
    affixes: ['light_damage', 'mana_regen'],
    enhancement: 0,
    value: 400
  },
  'shadow_dagger': {
    id: 'shadow_dagger',
    name: 'Shadow Dagger',
    type: 'weapon',
    subtype: 'dagger',
    tier: 3,
    rarityIndex: 3,
    minLevel: 12,
    stats: { damage: 28, attackSpeed: 1.4, critChance: 20 },
    affixes: ['backstab', 'poison'],
    enhancement: 0,
    value: 600
  },
  'dragon_blade': {
    id: 'dragon_blade',
    name: 'Dragon Blade',
    type: 'weapon',
    subtype: 'sword',
    tier: 5,
    rarityIndex: 4,
    minLevel: 20,
    stats: { damage: 75, attackSpeed: 1.1, critChance: 15 },
    affixes: ['fire_damage', 'dragon_slayer', 'lifesteal'],
    enhancement: 0,
    value: 2000
  },
  
  // Armor - Tier 1-5
  'cloth_armor': {
    id: 'cloth_armor',
    name: 'Cloth Armor',
    type: 'armor',
    tier: 1,
    rarityIndex: 0,
    minLevel: 1,
    stats: { defense: 5, hpBonus: 10 },
    affixes: [],
    enhancement: 0,
    value: 30
  },
  'leather_vest': {
    id: 'leather_vest',
    name: 'Leather Vest',
    type: 'armor',
    tier: 2,
    rarityIndex: 1,
    minLevel: 5,
    stats: { defense: 12, hpBonus: 25, speedBonus: 5 },
    affixes: ['agility'],
    enhancement: 0,
    value: 100
  },
  'chain_mail': {
    id: 'chain_mail',
    name: 'Chain Mail',
    type: 'armor',
    tier: 3,
    rarityIndex: 2,
    minLevel: 10,
    stats: { defense: 25, hpBonus: 50 },
    affixes: ['strength', 'vitality'],
    enhancement: 0,
    value: 300
  },
  'plate_armor': {
    id: 'plate_armor',
    name: 'Plate Armor',
    type: 'armor',
    tier: 4,
    rarityIndex: 3,
    minLevel: 15,
    stats: { defense: 45, hpBonus: 100, slowDebuff: -5 },
    affixes: ['fortification', 'fire_resist'],
    enhancement: 0,
    value: 800
  },
  'dragon_scale_armor': {
    id: 'dragon_scale_armor',
    name: 'Dragon Scale Armor',
    type: 'armor',
    tier: 5,
    rarityIndex: 4,
    minLevel: 20,
    stats: { defense: 70, hpBonus: 200, allResist: 15 },
    affixes: ['dragon_heart', 'regeneration', 'fortification'],
    enhancement: 0,
    value: 2500
  },
  
  // Accessories
  'iron_ring': {
    id: 'iron_ring',
    name: 'Iron Ring',
    type: 'accessory',
    subtype: 'ring',
    tier: 1,
    rarityIndex: 0,
    minLevel: 1,
    stats: { strength: 2 },
    affixes: [],
    enhancement: 0,
    value: 20
  },
  'amulet_of_power': {
    id: 'amulet_of_power',
    name: 'Amulet of Power',
    type: 'accessory',
    subtype: 'amulet',
    tier: 4,
    rarityIndex: 3,
    minLevel: 15,
    stats: { damage: 15, critDamage: 25 },
    affixes: ['power', 'precision'],
    enhancement: 0,
    value: 700
  },
  
  // Materials (for crafting)
  'wood': {
    id: 'wood',
    name: 'Wood',
    type: 'material',
    rarityIndex: 0,
    description: 'Common wood from trees.',
    stackable: true,
    maxStack: 999,
    value: 1
  },
  'stone': {
    id: 'stone',
    name: 'Stone',
    type: 'material',
    rarityIndex: 0,
    description: 'Common stone from rocks.',
    stackable: true,
    maxStack: 999,
    value: 1
  },
  'iron_ore': {
    id: 'iron_ore',
    name: 'Iron Ore',
    type: 'material',
    rarityIndex: 1,
    description: 'Iron ore from deep mines.',
    stackable: true,
    maxStack: 999,
    value: 5
  },
  'gold_ore': {
    id: 'gold_ore',
    name: 'Gold Ore',
    type: 'material',
    rarityIndex: 2,
    description: 'Precious gold ore.',
    stackable: true,
    maxStack: 999,
    value: 25
  },
  'dragon_scale': {
    id: 'dragon_scale',
    name: 'Dragon Scale',
    type: 'material',
    rarityIndex: 4,
    description: 'A scale from an ancient dragon.',
    stackable: true,
    maxStack: 99,
    value: 100
  },
  'void_shard': {
    id: 'void_shard',
    name: 'Void Shard',
    type: 'material',
    rarityIndex: 4,
    description: 'A crystallized fragment of void energy.',
    stackable: true,
    maxStack: 99,
    value: 150
  },
  'herb': {
    id: 'herb',
    name: 'Healing Herb',
    type: 'material',
    rarityIndex: 0,
    description: 'A common healing herb.',
    stackable: true,
    maxStack: 999,
    value: 2
  },
  'crystal': {
    id: 'crystal',
    name: 'Magic Crystal',
    type: 'material',
    rarityIndex: 2,
    description: 'A crystal imbued with magic.',
    stackable: true,
    maxStack: 999,
    value: 15
  }
};

// Item affixes
const AFFIXES = {
  'fire_damage': { name: 'of Fire', stats: { fireDamage: 10 } },
  'ice_damage': { name: 'of Ice', stats: { iceDamage: 10 } },
  'light_damage': { name: 'of Light', stats: { lightDamage: 12 } },
  'dark_damage': { name: 'of Darkness', stats: { darkDamage: 12 } },
  'poison': { name: 'of Poison', stats: { poisonChance: 15 } },
  'lifesteal': { name: 'of Leeching', stats: { lifesteal: 5 } },
  'mana_regen': { name: 'of Regeneration', stats: { mpRegen: 2 } },
  'crit_chance': { name: 'of Precision', stats: { critChance: 5 } },
  'crit_damage': { name: 'of Brutality', stats: { critDamage: 25 } },
  'attack_speed': { name: 'of Swiftness', stats: { attackSpeed: 10 } },
  'strength': { name: 'of Strength', stats: { strength: 5 } },
  'agility': { name: 'of Agility', stats: { agility: 5 } },
  'vitality': { name: 'of Vitality', stats: { vitality: 5 } },
  'intelligence': { name: 'of Intelligence', stats: { intelligence: 5 } },
  'fortification': { name: 'Fortified', stats: { defense: 10 } },
  'fire_resist': { name: 'of Fire Resistance', stats: { fireResist: 20 } },
  'ice_resist': { name: 'of Ice Resistance', stats: { iceResist: 20 } },
  'dragon_slayer': { name: 'Dragon Slayer', stats: { dragonDamage: 25 } },
  'undead_bane': { name: 'Undead Bane', stats: { undeadDamage: 25 } },
  'backstab': { name: 'of Backstabbing', stats: { backstabMult: 50 } },
  'power': { name: 'of Power', stats: { damage: 8 } },
  'precision': { name: 'of Accuracy', stats: { hitChance: 5 } },
  'dragon_heart': { name: 'Dragon Heart', stats: { allStats: 10 } },
  'regeneration': { name: 'Regenerating', stats: { hpRegen: 5 } }
};

// Generate random item
function generateRandomItem(tier, rarityIndex) {
  const itemTemplates = Object.values(ITEMS).filter(i => i.tier === tier && i.rarityIndex === rarityIndex);
  if (itemTemplates.length === 0) return null;
  
  const template = randPick(itemTemplates);
  const item = JSON.parse(JSON.stringify(template));
  
  // Add random affixes based on rarity
  const affixCount = Math.min(rarityIndex, 3);
  const availableAffixes = Object.keys(AFFIXES);
  
  for (let i = 0; i < affixCount; i++) {
    const affixId = randPick(availableAffixes);
    if (!item.affixes.includes(affixId)) {
      item.affixes.push(affixId);
      const affix = AFFIXES[affixId];
      item.name = `${item.name} ${affix.name}`;
    }
  }
  
  return item;
}
