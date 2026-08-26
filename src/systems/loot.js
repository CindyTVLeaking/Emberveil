/* Emberveil — Loot System */
const LootSystem = {
  dropTable: {
    common: ['wood', 'stone', 'herb'],
    uncommon: ['iron_ore', 'crystal'],
    rare: ['gold_ore'],
    epic: ['dragon_scale'],
    legendary: ['void_shard']
  },

  generateLoot(enemyLevel, rarityIndex = 0) {
    const roll = rand();
    let tier;
    
    if (roll < 0.5) tier = 'common';
    else if (roll < 0.75) tier = 'uncommon';
    else if (roll < 0.9) tier = 'rare';
    else if (roll < 0.98) tier = 'epic';
    else tier = 'legendary';
    
    const items = this.dropTable[tier];
    if (!items || items.length === 0) return null;
    
    const itemId = randPick(items);
    const qty = randRange(1, Math.max(1, enemyLevel / 5));
    
    return { itemId, qty };
  },

  generateEquipment(level, slot) {
    const tier = Math.min(5, Math.ceil(level / 5));
    const rarityRoll = rand();
    let rarityIndex = 0;
    
    if (rarityRoll > 0.98) rarityIndex = 4; // Legendary
    else if (rarityRoll > 0.9) rarityIndex = 3; // Epic
    else if (rarityRoll > 0.7) rarityIndex = 2; // Rare
    else if (rarityRoll > 0.4) rarityIndex = 1; // Uncommon
    
    const item = generateRandomItem(tier, rarityIndex);
    if (item && item.type === 'weapon' || item.type === 'armor') {
      return item;
    }
    return null;
  },

  createLootEntity(x, y, itemId, qty) {
    return {
      x, y,
      itemId,
      qty,
      lifetime: 60, // despawn after 60 seconds
      magnetRange: 100
    };
  },

  pickup(loot, player) {
    const item = ITEMS[loot.itemId];
    if (!item) return false;
    
    if (game.inventory) {
      game.inventory.addItem(loot.itemId, loot.qty);
      AudioSys.playSFX('pickup', 880, 0.1);
      return true;
    }
    return false;
  }
};
