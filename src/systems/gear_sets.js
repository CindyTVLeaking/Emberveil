/* Emberveil — Gear Sets System */

// Equipment Set definitions
const GEAR_SETS = {
  // Tier 1 Sets (Level 1-10)
  'emberborn': {
    id: 'emberborn',
    name: 'Emberborn',
    tier: 1,
    minLevel: 1,
    description: 'Forged in the sacred flames of Havenbrook\'s eternal forge.',
    pieces: ['weapon', 'armor', 'gloves'],
    bonuses: {
      2: { stats: { fireDamage: 10 }, description: '+10 Fire Damage' },
      3: { stats: { fireDamage: 20, damage: 5 }, description: '+20 Fire Damage, +5% Damage' }
    },
    lore: 'The first heroes to defend Havenbrook wore these flame-kissed arms.'
  },
  
  'drakeguard': {
    id: 'drakeguard',
    name: 'Drakeguard',
    tier: 2,
    minLevel: 10,
    description: 'Crafted from the scales and bones of ancient drakes.',
    pieces: ['weapon', 'armor', 'helm', 'boots'],
    bonuses: {
      2: { stats: { critChance: 5, defense: 15 }, description: '+5% Crit Chance, +15 Defense' },
      3: { stats: { critChance: 10, dragonDamage: 25 }, description: '+10% Crit Chance, +25% Dragon Damage' },
      4: { stats: { critChance: 15, dragonDamage: 40, damage: 10 }, description: '+15% Crit Chance, +40% Dragon Damage, +10% Damage' }
    },
    lore: 'Dragon hunters of old believed wearing their prey granted power over them.'
  },
  
  'voidwalker': {
    id: 'voidwalker',
    name: 'Voidwalker',
    tier: 3,
    minLevel: 20,
    description: 'Infused with essence from the Hollow Citadel itself.',
    pieces: ['weapon', 'armor', 'gloves', 'boots', 'amulet'],
    bonuses: {
      2: { stats: { voidDamage: 15, mpBonus: 30 }, description: '+15 Void Damage, +30 MP' },
      3: { stats: { voidDamage: 30, mpBonus: 60, mpRegen: 3 }, description: '+30 Void Damage, +60 MP, +3 MP/sec' },
      4: { stats: { voidDamage: 45, mpBonus: 100, mpRegen: 5, damage: 8 }, description: '+45 Void Damage, +100 MP, +5 MP/sec, +8% Damage' },
      5: { stats: { voidDamage: 60, mpBonus: 150, mpRegen: 8, damage: 15, voidResist: 30 }, description: 'Complete Set: +60 Void Damage, +150 MP, +8 MP/sec, +15% Damage, +30% Void Resist' }
    },
    lore: 'Only those who have stared into the void and survived can wield this power.'
  },
  
  'ascendant': {
    id: 'ascendant',
    name: 'Ascendant',
    tier: 4,
    minLevel: 30,
    description: 'Blessed by the light of the Ascension Gate.',
    pieces: ['weapon', 'armor', 'gloves', 'boots', 'helm', 'amulet'],
    bonuses: {
      2: { stats: { allStats: 10, damage: 8 }, description: '+10 All Stats, +8% Damage' },
      3: { stats: { allStats: 20, damage: 12, defense: 25 }, description: '+20 All Stats, +12% Damage, +25 Defense' },
      4: { stats: { allStats: 30, damage: 18, defense: 40, critDamage: 25 }, description: '+30 All Stats, +18% Damage, +40 Defense, +25% Crit Damage' },
      5: { stats: { allStats: 45, damage: 25, defense: 60, critDamage: 40, hpRegen: 8 }, description: '+45 All Stats, +25% Damage, +60 Defense, +40% Crit Damage, +8 HP/sec' },
      6: { 
        stats: { allStats: 60, damage: 35, defense: 80, critDamage: 60, hpRegen: 12, mpRegen: 6, allResist: 20 },
        description: 'Complete Set: Transcendent Power - All bonuses increased by 50%'
      }
    },
    lore: 'The ultimate achievement of mortal craftsmanship, touched by divine power.'
  },
  
  // Class-specific sets
  'archon_lightbringer': {
    id: 'archon_lightbringer',
    name: 'Lightbringer',
    tier: 4,
    minLevel: 25,
    class: 'archon',
    description: 'The sacred armor of the Archon paragons.',
    pieces: ['weapon', 'armor', 'gloves', 'amulet'],
    bonuses: {
      2: { stats: { lightDamage: 25, virtueGain: 15 }, description: '+25 Light Damage, +15% Virtue Gain' },
      3: { stats: { lightDamage: 50, virtueGain: 30, damage: 12 }, description: '+50 Light Damage, +30% Virtue Gain, +12% Damage' },
      4: { stats: { lightDamage: 75, virtueGain: 50, damage: 20, critChance: 10 }, description: 'Complete: +75 Light Damage, +50% Virtue Gain, +20% Damage, +10% Crit Chance' }
    },
    lore: 'Worn by Archons who became living conduits of pure light.'
  },
  
  'darktemplar_shadowbound': {
    id: 'darktemplar_shadowbound',
    name: 'Shadowbound',
    tier: 4,
    minLevel: 25,
    class: 'darktemplar',
    description: 'Armor forged in the deepest shadows.',
    pieces: ['weapon', 'armor', 'helm', 'boots'],
    bonuses: {
      2: { stats: { darkDamage: 25, legendChance: 15 }, description: '+25 Dark Damage, +15% Legend Proc Chance' },
      3: { stats: { darkDamage: 50, legendChance: 30, critDamage: 25 }, description: '+50 Dark Damage, +30% Legend Proc, +25% Crit Damage' },
      4: { stats: { darkDamage: 75, legendChance: 50, critDamage: 40, lifesteal: 8 }, description: 'Complete: +75 Dark Damage, +50% Legend Proc, +40% Crit Damage, +8% Lifesteal' }
    },
    lore: 'The darkness embraces those who surrender to it completely.'
  },
  
  'zealot_battlefury': {
    id: 'zealot_battlefury',
    name: 'Battlefury',
    tier: 4,
    minLevel: 25,
    class: 'zealot',
    description: 'Weapons that hunger for battle.',
    pieces: ['weapon', 'armor', 'gloves', 'belt'],
    bonuses: {
      2: { stats: { furyGain: 20, attackSpeed: 10 }, description: '+20% Fury Gain, +10% Attack Speed' },
      3: { stats: { furyGain: 40, attackSpeed: 20, damage: 15 }, description: '+40% Fury Gain, +20% Attack Speed, +15% Damage' },
      4: { stats: { furyGain: 60, attackSpeed: 30, damage: 25, critChance: 12 }, description: 'Complete: +60% Fury Gain, +30% Attack Speed, +25% Damage, +12% Crit Chance' }
    },
    lore: 'In endless battle, the Zealots found perfection.'
  },
  
  'machinist_steelstorm': {
    id: 'machinist_steelstorm',
    name: 'Steelstorm',
    tier: 4,
    minLevel: 25,
    class: 'machinist',
    description: 'Advanced weaponry of mechanical precision.',
    pieces: ['weapon', 'armor', 'gloves', 'gadget'],
    bonuses: {
      2: { stats: { turretDamage: 25, turretHealth: 30 }, description: '+25% Turret Damage, +30% Turret Health' },
      3: { stats: { turretDamage: 50, turretHealth: 60, turretCount: 1 }, description: '+50% Turret Damage, +60% Turret Health, +1 Max Turret' },
      4: { stats: { turretDamage: 75, turretHealth: 100, turretCount: 2, damage: 15 }, description: 'Complete: +75% Turret Damage, +100% Turret Health, +2 Max Turrets, +15% Damage' }
    },
    lore: 'Engineering meets destruction in perfect harmony.'
  },
  
  'primal_wildheart': {
    id: 'primal_wildheart',
    name: 'Wildheart',
    tier: 4,
    minLevel: 25,
    class: 'primal',
    description: 'Bonded with the spirit of the primal beasts.',
    pieces: ['weapon', 'armor', 'totem', 'amulet'],
    bonuses: {
      2: { stats: { beastDamage: 25, bondStrength: 15 }, description: '+25% Beast Damage, +15% Bond Strength' },
      3: { stats: { beastDamage: 50, bondStrength: 30, beastHealth: 40 }, description: '+50% Beast Damage, +30% Bond Strength, +40% Beast Health' },
      4: { stats: { beastDamage: 75, bondStrength: 50, beastHealth: 80, transformDuration: 50 }, description: 'Complete: +75% Beast Damage, +50% Bond Strength, +80% Beast Health, +50% Transform Duration' }
    },
    lore: 'The boundary between hunter and beast dissolves.'
  },
  
  'ghost_phantomedge': {
    id: 'ghost_phantomedge',
    name: 'Phantom Edge',
    tier: 4,
    minLevel: 25,
    class: 'ghost',
    description: 'Armor that exists between realms.',
    pieces: ['weapon', 'armor', 'cloak', 'boots'],
    bonuses: {
      2: { stats: { cloakEfficiency: 20, backstabDamage: 30 }, description: '+20% Cloak Efficiency, +30% Backstab Damage' },
      3: { stats: { cloakEfficiency: 40, backstabDamage: 60, critChance: 10 }, description: '+40% Cloak Efficiency, +60% Backstab Damage, +10% Crit Chance' },
      4: { stats: { cloakEfficiency: 60, backstabDamage: 100, critChance: 20, invisibilityDuration: 50 }, description: 'Complete: +60% Cloak Efficiency, +100% Backstab Damage, +20% Crit Chance, +50% Invisibility Duration' }
    },
    lore: 'Seen only when it chooses to be.'
  },
  
  'hightemplar_celestial': {
    id: 'hightemplar_celestial',
    name: 'Celestial Judgment',
    tier: 4,
    minLevel: 25,
    class: 'hightemplar',
    description: 'Channeling the power of celestial bodies.',
    pieces: ['weapon', 'armor', 'orb', 'helm'],
    bonuses: {
      2: { stats: { attunementGain: 20, celestialDamage: 25 }, description: '+20% Attunement Gain, +25 Celestial Damage' },
      3: { stats: { attunementGain: 40, celestialDamage: 50, cooldownReduction: 10 }, description: '+40% Attunement Gain, +50 Celestial Damage, +10% Cooldown Reduction' },
      4: { stats: { attunementGain: 60, celestialDamage: 75, cooldownReduction: 20, celestialDuration: 50 }, description: 'Complete: +60% Attunement Gain, +75 Celestial Damage, +20% Cooldown Reduction, +50% Celestial Duration' }
    },
    lore: 'The stars themselves answer their call.'
  },
  
  'wraith_soulreaper': {
    id: 'wraith_soulreaper',
    name: 'Soul Reaper',
    tier: 4,
    minLevel: 25,
    class: 'wraith',
    description: 'Weapons that harvest souls.',
    pieces: ['weapon', 'armor', 'scythe', 'amulet'],
    bonuses: {
      2: { stats: { phantomDamage: 25, soulGain: 20 }, description: '+25% Phantom Damage, +20% Soul Gain' },
      3: { stats: { phantomDamage: 50, soulGain: 40, phantomCount: 1 }, description: '+50% Phantom Damage, +40% Soul Gain, +1 Max Phantom' },
      4: { stats: { phantomDamage: 75, soulGain: 60, phantomCount: 3, lifeForceGain: 30 }, description: 'Complete: +75% Phantom Damage, +60% Soul Gain, +3 Max Phantoms, +30% Life Force Gain' }
    },
    lore: 'Death is not an end, but a beginning.'
  },
  
  'defiler_plaguebringer': {
    id: 'defiler_plaguebringer',
    name: 'Plaguebringer',
    tier: 4,
    minLevel: 25,
    class: 'defiler',
    description: 'Corrupted by the shroud\'s darkest power.',
    pieces: ['weapon', 'armor', 'focus', 'boots'],
    bonuses: {
      2: { stats: { shroudDamage: 25, corruptionGain: 20 }, description: '+25 Shroud Damage, +20% Corruption Gain' },
      3: { stats: { shroudDamage: 50, corruptionGain: 40, dotDamage: 30 }, description: '+50 Shroud Damage, +40% Corruption Gain, +30% DoT Damage' },
      4: { stats: { shroudDamage: 75, corruptionGain: 60, dotDamage: 60, shroudDuration: 50 }, description: 'Complete: +75 Shroud Damage, +60% Corruption Gain, +60% DoT Damage, +50% Shroud Duration' }
    },
    lore: 'From corruption comes ultimate power.'
  }
};

// Set bonus calculation
const SetSystem = {
  // Get equipped set pieces for a player
  getEquippedSets(player) {
    const sets = {};
    
    if (!player.equipment) return sets;
    
    // Check each piece
    for (const slot in player.equipment) {
      const item = player.equipment[slot];
      if (item && item.setId) {
        if (!sets[item.setId]) {
          sets[item.setId] = {
            setId: item.setId,
            pieces: [],
            count: 0
          };
        }
        sets[item.setId].pieces.push(slot);
        sets[item.setId].count++;
      }
    }
    
    return sets;
  },
  
  // Get active set bonuses for player
  getActiveBonuses(player) {
    const equippedSets = this.getEquippedSets(player);
    const bonuses = [];
    
    for (const setId in equippedSets) {
      const setData = GEAR_SETS[setId];
      if (!setData) continue;
      
      const setInfo = equippedSets[setId];
      const pieceCount = setInfo.count;
      
      // Check each bonus tier
      for (let i = 1; i <= pieceCount; i++) {
        if (setData.bonuses[i]) {
          bonuses.push({
            setId: setId,
            setName: setData.name,
            tier: i,
            bonus: setData.bonuses[i],
            description: setData.bonuses[i].description
          });
        }
      }
    }
    
    return bonuses;
  },
  
  // Apply set bonuses to stats
  applySetBonuses(player, stats) {
    const bonuses = this.getActiveBonuses(player);
    
    bonuses.forEach(bonus => {
      if (bonus.bonus.stats) {
        for (const stat in bonus.bonus.stats) {
          const value = bonus.bonus.stats[stat];
          
          // Percentage stats
          if (stat.includes('Damage') || stat.includes('Chance') || stat.includes('Speed') || stat.includes('Gain')) {
            stats[stat] = (stats[stat] || 0) + value;
          } else {
            // Flat stats
            stats[stat] = (stats[stat] || 0) + value;
          }
        }
      }
    });
    
    return stats;
  },
  
  // Render set bonus UI
  renderSetUI(ctx, player, x, y) {
    const equippedSets = this.getEquippedSets(player);
    const lineHeight = 20;
    let offsetY = y;
    
    ctx.font = '14px ' + CONFIG.FONT_MAIN;
    
    for (const setId in equippedSets) {
      const setData = GEAR_SETS[setId];
      if (!setData) continue;
      
      const setInfo = equippedSets[setId];
      
      // Set name
      ctx.fillStyle = '#ffd700';
      ctx.fillText(setData.name, x, offsetY);
      offsetY += lineHeight;
      
      // Pieces equipped
      ctx.fillStyle = '#aaa';
      ctx.fillText(`Pieces: ${setInfo.pieces.join(', ')}`, x, offsetY);
      offsetY += lineHeight;
      
      // Active bonuses
      for (let i = 1; i <= setInfo.count; i++) {
        if (setData.bonuses[i]) {
          const isActive = i <= setInfo.count;
          ctx.fillStyle = isActive ? '#00ff00' : '#555';
          ctx.fillText(`${i}-piece: ${setData.bonuses[i].description}`, x + 10, offsetY);
          offsetY += lineHeight;
        }
      }
      
      offsetY += 10;
    }
  },
  
  // Get set info for tooltip
  getSetTooltip(itemId) {
    const item = ITEMS[itemId];
    if (!item || !item.setId) return null;
    
    const setData = GEAR_SETS[item.setId];
    if (!setData) return null;
    
    return {
      setName: setData.name,
      tier: setData.tier,
      pieces: setData.pieces,
      bonuses: setData.bonuses,
      lore: setData.lore
    };
  }
};

// Helper to assign set ID to item
function createSetItem(baseItemId, setId) {
  const baseItem = ITEMS[baseItemId];
  if (!baseItem) return null;
  
  const item = JSON.parse(JSON.stringify(baseItem));
  item.setId = setId;
  
  const setData = GEAR_SETS[setId];
  if (setData) {
    item.setName = setData.name;
    item.setTier = setData.tier;
  }
  
  return item;
}
