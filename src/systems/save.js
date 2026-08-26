/* Emberveil — Save/Load System */
const SaveSystem = {
  save(player, world, inventory, quests) {
    return {
      version: CONFIG.VERSION,
      timestamp: Date.now(),
      player: {
        x: player.x,
        y: player.y,
        profession: player.profession,
        colors: player.colors,
        level: player.level,
        exp: player.exp,
        hp: player.hp,
        mp: player.mp,
        gold: player.gold,
        stats: {
          damage: player.damage,
          defense: player.defense,
          critChance: player.critChance,
          critDamage: player.critDamage
        },
        equipment: player.equipment,
        skillCooldowns: player.skillCooldowns
      },
      world: {
        seed: world.seed,
        regionX: world.currentRegionX,
        regionY: world.currentRegionY,
        timeOfDay: world.timeOfDay,
        checkpoints: world.checkpoints,
        defeatedBosses: world.defeatedBosses,
        openedChests: world.openedChests
      },
      inventory: inventory.serialize(),
      quests: quests.serialize()
    };
  },

  load(data) {
    if (!data || !data.player) return false;
    
    try {
      // Restore player
      const p = game.player;
      if (p) {
        p.x = data.player.x;
        p.y = data.player.y;
        p.level = data.player.level;
        p.exp = data.player.exp;
        p.hp = data.player.hp;
        p.mp = data.player.mp;
        p.gold = data.player.gold;
        
        if (data.player.stats) {
          p.damage = data.player.stats.damage;
          p.defense = data.player.stats.defense;
          p.critChance = data.player.stats.critChance;
          p.critDamage = data.player.stats.critDamage;
        }
        
        if (data.player.equipment) {
          p.equipment = data.player.equipment;
        }
        
        if (data.player.skillCooldowns) {
          p.skillCooldowns = data.player.skillCooldowns;
        }
      }
      
      // Restore world
      if (data.world && game.world) {
        game.world.seed = data.world.seed;
        game.world.currentRegionX = data.world.regionX;
        game.world.currentRegionY = data.world.regionY;
        game.world.timeOfDay = data.world.timeOfDay;
        game.world.checkpoints = data.world.checkpoints || [];
        game.world.defeatedBosses = data.world.defeatedBosses || [];
        game.world.openedChests = data.world.openedChests || [];
      }
      
      // Restore inventory
      if (data.inventory && game.inventory) {
        game.inventory.load(data.inventory);
      }
      
      // Restore quests
      if (data.quests && game.quests) {
        game.quests.load(data.quests);
      }
      
      Console.log('Game loaded successfully.');
      return true;
    } catch (e) {
      Console.error('Failed to load save: ' + e.message);
      return false;
    }
  },

  exportSave() {
    if (!game.player) return null;
    
    const data = this.save(game.player, game.world, game.inventory, game.quests);
    return JSON.stringify(data);
  },

  importSave(jsonString) {
    try {
      const data = JSON.parse(jsonString);
      return this.load(data);
    } catch (e) {
      Console.error('Invalid save file: ' + e.message);
      return false;
    }
  },

  deleteSave() {
    localStorage.removeItem('emberveil_save');
  },

  hasSave() {
    return !!localStorage.getItem('emberveil_save');
  }
};
