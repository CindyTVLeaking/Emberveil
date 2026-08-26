/* Emberveil — Socket & Gem System */

// Socket types
const SOCKET_TYPES = {
  PRISMATIC: 'prismatic',   // Accepts any gem
  RED: 'red',               // Only red gems
  BLUE: 'blue',             // Only blue gems  
  GREEN: 'green',           // Only green gems
  YELLOW: 'yellow',         // Only yellow gems
  BOW: 'bow',               // Bow-specific
  HELM: 'helm'              // Helmet-specific
};

// Gem database
const GEMS = {
  // Red gems - Offensive
  'ruby_rudimentary': {
    id: 'ruby_rudimentary',
    name: 'Rudimentary Ruby',
    type: 'red',
    tier: 1,
    stats: { damage: 3 },
    icon: 'gem_red_1',
    value: 50
  },
  'ruby_cracked': {
    id: 'ruby_cracked',
    name: 'Cracked Ruby',
    type: 'red',
    tier: 2,
    stats: { damage: 6 },
    icon: 'gem_red_2',
    value: 150
  },
  'ruby_polished': {
    id: 'ruby_polished',
    name: 'Polished Ruby',
    type: 'red',
    tier: 3,
    stats: { damage: 12, critChance: 2 },
    icon: 'gem_red_3',
    value: 400
  },
  'ruby_flawless': {
    id: 'ruby_flawless',
    name: 'Flawless Ruby',
    type: 'red',
    tier: 4,
    stats: { damage: 20, critChance: 4, attackSpeed: 3 },
    icon: 'gem_red_4',
    value: 1000
  },
  'ruby_perfect': {
    id: 'ruby_perfect',
    name: 'Perfect Ruby',
    type: 'red',
    tier: 5,
    stats: { damage: 35, critChance: 6, attackSpeed: 5, critDamage: 10 },
    icon: 'gem_red_5',
    value: 2500
  },
  
  // Blue gems - Defensive/Utility
  'sapphire_rudimentary': {
    id: 'sapphire_rudimentary',
    name: 'Rudimentary Sapphire',
    type: 'blue',
    tier: 1,
    stats: { defense: 5 },
    icon: 'gem_blue_1',
    value: 50
  },
  'sapphire_cracked': {
    id: 'sapphire_cracked',
    name: 'Cracked Sapphire',
    type: 'blue',
    tier: 2,
    stats: { defense: 10, hpBonus: 15 },
    icon: 'gem_blue_2',
    value: 150
  },
  'sapphire_polished': {
    id: 'sapphire_polished',
    name: 'Polished Sapphire',
    type: 'blue',
    tier: 3,
    stats: { defense: 20, hpBonus: 30, hpRegen: 2 },
    icon: 'gem_blue_3',
    value: 400
  },
  'sapphire_flawless': {
    id: 'sapphire_flawless',
    name: 'Flawless Sapphire',
    type: 'blue',
    tier: 4,
    stats: { defense: 35, hpBonus: 60, hpRegen: 4, allResist: 5 },
    icon: 'gem_blue_4',
    value: 1000
  },
  'sapphire_perfect': {
    id: 'sapphire_perfect',
    name: 'Perfect Sapphire',
    type: 'blue',
    tier: 5,
    stats: { defense: 55, hpBonus: 100, hpRegen: 8, allResist: 10, slowResist: 20 },
    icon: 'gem_blue_5',
    value: 2500
  },
  
  // Green gems - Critical/Agility
  'emerald_rudimentary': {
    id: 'emerald_rudimentary',
    name: 'Rudimentary Emerald',
    type: 'green',
    tier: 1,
    stats: { critChance: 2 },
    icon: 'gem_green_1',
    value: 50
  },
  'emerald_cracked': {
    id: 'emerald_cracked',
    name: 'Cracked Emerald',
    type: 'green',
    tier: 2,
    stats: { critChance: 4, agility: 3 },
    icon: 'gem_green_2',
    value: 150
  },
  'emerald_polished': {
    id: 'emerald_polished',
    name: 'Polished Emerald',
    type: 'green',
    tier: 3,
    stats: { critChance: 7, agility: 6, moveSpeed: 3 },
    icon: 'gem_green_3',
    value: 400
  },
  'emerald_flawless': {
    id: 'emerald_flawless',
    name: 'Flawless Emerald',
    type: 'green',
    tier: 4,
    stats: { critChance: 10, agility: 10, moveSpeed: 5, dodgeChance: 2 },
    icon: 'gem_green_4',
    value: 1000
  },
  'emerald_perfect': {
    id: 'emerald_perfect',
    name: 'Perfect Emerald',
    type: 'green',
    tier: 5,
    stats: { critChance: 14, agility: 15, moveSpeed: 8, dodgeChance: 4, critDamage: 15 },
    icon: 'gem_green_5',
    value: 2500
  },
  
  // Yellow gems - Balanced/Holy
  'topaz_rudimentary': {
    id: 'topaz_rudimentary',
    name: 'Rudimentary Topaz',
    type: 'yellow',
    tier: 1,
    stats: { strength: 2, intelligence: 2 },
    icon: 'gem_yellow_1',
    value: 50
  },
  'topaz_cracked': {
    id: 'topaz_cracked',
    name: 'Cracked Topaz',
    type: 'yellow',
    tier: 2,
    stats: { strength: 4, intelligence: 4, vitality: 3 },
    icon: 'gem_yellow_2',
    value: 150
  },
  'topaz_polished': {
    id: 'topaz_polished',
    name: 'Polished Topaz',
    type: 'yellow',
    tier: 3,
    stats: { strength: 8, intelligence: 8, vitality: 6, mpBonus: 15 },
    icon: 'gem_yellow_3',
    value: 400
  },
  'topaz_flawless': {
    id: 'topaz_flawless',
    name: 'Flawless Topaz',
    type: 'yellow',
    tier: 4,
    stats: { strength: 12, intelligence: 12, vitality: 10, mpBonus: 30, mpRegen: 2 },
    icon: 'gem_yellow_4',
    value: 1000
  },
  'topaz_perfect': {
    id: 'topaz_perfect',
    name: 'Perfect Topaz',
    type: 'yellow',
    tier: 5,
    stats: { strength: 18, intelligence: 18, vitality: 15, mpBonus: 50, mpRegen: 4, allStats: 5 },
    icon: 'gem_yellow_5',
    value: 2500
  },
  
  // Prismatic gems - Rare and powerful
  'diamond_rudimentary': {
    id: 'diamond_rudimentary',
    name: 'Rudimentary Diamond',
    type: 'prismatic',
    tier: 3,
    stats: { allStats: 3, damage: 5 },
    icon: 'gem_prismatic_1',
    value: 800
  },
  'diamond_flawless': {
    id: 'diamond_flawless',
    name: 'Flawless Diamond',
    type: 'prismatic',
    tier: 4,
    stats: { allStats: 8, damage: 12, defense: 15 },
    icon: 'gem_prismatic_2',
    value: 2000
  },
  'diamond_perfect': {
    id: 'diamond_perfect',
    name: 'Perfect Diamond',
    type: 'prismatic',
    tier: 5,
    stats: { allStats: 15, damage: 20, defense: 25, critDamage: 20, hpRegen: 5 },
    icon: 'gem_prismatic_3',
    value: 5000
  }
};

// Socket container mixin for items
const SocketSystem = {
  // Add sockets to an item
  addSockets(item, count, type = SOCKET_TYPES.PRISMATIC) {
    if (!item.sockets) {
      item.sockets = [];
    }
    
    for (let i = 0; i < count; i++) {
      item.sockets.push({
        type: type,
        gem: null
      });
    }
    
    return item;
  },
  
  // Insert gem into socket
  insertGem(item, socketIndex, gemId) {
    if (!item.sockets || socketIndex >= item.sockets.length) return false;
    
    const socket = item.sockets[socketIndex];
    const gem = GEMS[gemId];
    
    if (!gem) return false;
    
    // Check socket type compatibility
    if (socket.type !== SOCKET_TYPES.PRISMATIC && socket.type !== gem.type) {
      return false; // Gem type doesn't match socket
    }
    
    // Remove existing gem if present
    if (socket.gem) {
      // Could return the old gem to inventory
      socket.gem = null;
    }
    
    socket.gem = gemId;
    this.updateItemStatsFromSockets(item);
    return true;
  },
  
  // Remove gem from socket
  removeGem(item, socketIndex) {
    if (!item.sockets || socketIndex >= item.sockets.length) return null;
    
    const socket = item.sockets[socketIndex];
    const gemId = socket.gem;
    
    if (gemId) {
      socket.gem = null;
      this.updateItemStatsFromSockets(item);
      return GEMS[gemId];
    }
    
    return null;
  },
  
  // Update item stats based on inserted gems
  updateItemStatsFromSockets(item) {
    if (!item.sockets) return;
    
    // Remove previous gem stats
    if (item.gemStats) {
      for (const stat in item.gemStats) {
        if (item.stats[stat] !== undefined) {
          item.stats[stat] -= item.gemStats[stat];
        }
      }
    }
    
    // Calculate new gem stats
    item.gemStats = {};
    item.sockets.forEach(socket => {
      if (socket.gem) {
        const gem = GEMS[socket.gem];
        if (gem && gem.stats) {
          for (const stat in gem.stats) {
            item.gemStats[stat] = (item.gemStats[stat] || 0) + gem.stats[stat];
          }
        }
      }
    });
    
    // Apply new gem stats
    for (const stat in item.gemStats) {
      if (item.stats[stat] !== undefined) {
        item.stats[stat] += item.gemStats[stat];
      } else {
        item.stats[stat] = item.gemStats[stat];
      }
    }
  },
  
  // Get total stats from all gems
  getGemStats(item) {
    const totalStats = {};
    
    if (!item.sockets) return totalStats;
    
    item.sockets.forEach(socket => {
      if (socket.gem) {
        const gem = GEMS[socket.gem];
        if (gem && gem.stats) {
          for (const stat in gem.stats) {
            totalStats[stat] = (totalStats[stat] || 0) + gem.stats[stat];
          }
        }
      }
    });
    
    return totalStats;
  },
  
  // Craft a gem (combine lower tier gems)
  craftGem(baseGemId, materials) {
    const baseGem = GEMS[baseGemId];
    if (!baseGem) return null;
    
    // Simple gem crafting recipe
    const nextTierGems = {
      'ruby_rudimentary': 'ruby_cracked',
      'ruby_cracked': 'ruby_polished',
      'ruby_polished': 'ruby_flawless',
      'ruby_flawless': 'ruby_perfect',
      'sapphire_rudimentary': 'sapphire_cracked',
      'sapphire_cracked': 'sapphire_polished',
      'sapphire_polished': 'sapphire_flawless',
      'sapphire_flawless': 'sapphire_perfect',
      'emerald_rudimentary': 'emerald_cracked',
      'emerald_cracked': 'emerald_polished',
      'emerald_polished': 'emerald_flawless',
      'emerald_flawless': 'emerald_perfect',
      'topaz_rudimentary': 'topaz_cracked',
      'topaz_cracked': 'topaz_polished',
      'topaz_polished': 'topaz_flawless',
      'topaz_flawless': 'topaz_perfect',
      'diamond_rudimentary': 'diamond_flawless',
      'diamond_flawless': 'diamond_perfect'
    };
    
    const resultGemId = nextTierGems[baseGemId];
    if (!resultGemId) return null;
    
    return GEMS[resultGemId];
  },
  
  // Render socket UI
  renderSocketUI(ctx, item, x, y) {
    if (!item.sockets) return;
    
    const socketSize = 20;
    const gap = 5;
    
    item.sockets.forEach((socket, index) => {
      const sx = x + index * (socketSize + gap);
      
      // Draw socket background
      let socketColor = '#333';
      switch (socket.type) {
        case SOCKET_TYPES.RED: socketColor = '#ff4444'; break;
        case SOCKET_TYPES.BLUE: socketColor = '#4444ff'; break;
        case SOCKET_TYPES.GREEN: socketColor = '#44ff44'; break;
        case SOCKET_TYPES.YELLOW: socketColor = '#ffff44'; break;
        case SOCKET_TYPES.PRISMATIC: socketColor = '#ff44ff'; break;
      }
      
      ctx.fillStyle = socketColor;
      ctx.globalAlpha = 0.3;
      ctx.beginPath();
      ctx.arc(sx + socketSize/2, y + socketSize/2, socketSize/2, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;
      
      // Draw gem if present
      if (socket.gem) {
        const gem = GEMS[socket.gem];
        if (gem) {
          ctx.fillStyle = socketColor;
          ctx.beginPath();
          ctx.arc(sx + socketSize/2, y + socketSize/2, socketSize/3, 0, Math.PI * 2);
          ctx.fill();
          
          // Gem shine effect
          ctx.fillStyle = '#fff';
          ctx.globalAlpha = 0.5;
          ctx.beginPath();
          ctx.arc(sx + socketSize/2 - 3, y + socketSize/2 - 3, socketSize/6, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    });
  }
};

// Helper to check if item can have sockets
function canHaveSockets(item) {
  return item && (item.type === 'weapon' || item.type === 'armor' || item.type === 'accessory');
}

// Generate random sockets for item based on rarity
function generateRandomSockets(item) {
  if (!canHaveSockets(item)) return item;
  
  const raritySocketCount = {
    0: 0,  // Common
    1: 1,  // Uncommon
    2: 2,  // Rare
    3: 3,  // Epic
    4: 4   // Legendary
  };
  
  const socketCount = raritySocketCount[item.rarityIndex] || 0;
  if (socketCount > 0) {
    // Determine socket types
    const types = Object.values(SOCKET_TYPES).filter(t => t !== SOCKET_TYPES.BOW && t !== SOCKET_TYPES.HELM);
    
    for (let i = 0; i < socketCount; i++) {
      const socketType = randPick(types);
      SocketSystem.addSockets(item, 1, socketType);
    }
  }
  
  return item;
}
