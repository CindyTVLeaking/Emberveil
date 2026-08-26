/* Emberveil — World Generation */
class World {
  constructor() {
    this.seed = CONFIG.SEED_DEFAULT;
    this.rng = new SeededRNG(this.seed);
    this.regions = [];
    this.regionSize = CONFIG.REGION_SIZE;
    this.gridSize = CONFIG.WORLD_REGIONS;
    this.currentRegionX = 2;
    this.currentRegionY = 2;
    this.spawnX = 50;
    this.spawnY = 50;
    this.tiles = [];
    this.props = [];
    this.enemies = [];
    this.checkpoints = [];
    this.defeatedBosses = [];
    this.openedChests = [];
    this.timeOfDay = 0.5; // 0-1, 0.5 = noon
    this.biome = 'village';
  }

  generate(seed) {
    this.seed = seed;
    this.rng = new SeededRNG(seed);
    
    // Generate region grid
    for (let y = 0; y < this.gridSize; y++) {
      this.regions[y] = [];
      for (let x = 0; x < this.gridSize; x++) {
        this.regions[y][x] = this.generateRegion(x, y);
      }
    }
    
    // Load initial region
    this.loadRegion(this.currentRegionX, this.currentRegionY);
  }

  generateRegion(regionX, regionY) {
    const regionSeed = this.seed + regionX * 1000 + regionY;
    const rng = new SeededRNG(regionSeed);
    
    // Determine biome based on distance from center
    const distFromCenter = Math.sqrt(
      Math.pow(regionX - 2, 2) + Math.pow(regionY - 2, 2)
    );
    
    let biome = 'village';
    if (regionX === 2 && regionY === 2) {
      biome = 'village';
    } else if (distFromCenter < 2) {
      biome = rng.pick(['forest', 'forest', 'ruins']);
    } else if (distFromCenter < 3.5) {
      biome = rng.pick(['forest', 'ruins', 'cave', 'wastes']);
    } else {
      biome = rng.pick(['wastes', 'wastes', 'cave']);
    }
    
    // Generate tiles
    const tiles = [];
    for (let y = 0; y < this.regionSize; y++) {
      tiles[y] = [];
      for (let x = 0; x < this.regionSize; x++) {
        tiles[y][x] = this.generateTile(x, y, biome, rng);
      }
    }
    
    // Generate props
    const props = this.generateProps(tiles, biome, rng);
    
    // Generate enemies
    const enemies = this.generateEnemies(biome, rng);
    
    return { biome, tiles, props, enemies };
  }

  generateTile(x, y, biome, rng) {
    let tile = {
      walkable: true,
      type: 'ground'
    };
    
    // Add some obstacles
    if (rng.chance(0.08)) {
      tile.walkable = false;
      tile.type = rng.pick(['tree', 'rock', 'wall']);
    }
    
    // Village has paths
    if (biome === 'village') {
      const distToCenter = Math.sqrt(Math.pow(x - 50, 2) + Math.pow(y - 50, 2));
      if (distToCenter < 30 || rng.chance(0.15)) {
        tile.type = 'path';
      }
    }
    
    // Caves have more walls
    if (biome === 'cave') {
      // Simple cellular automata for caves
      const noise = rng.next();
      if (noise < 0.35) {
        tile.walkable = false;
        tile.type = 'cave_wall';
      }
    }
    
    return tile;
  }

  generateProps(tiles, biome, rng) {
    const props = [];
    
    for (let y = 0; y < this.regionSize; y++) {
      for (let x = 0; x < this.regionSize; x++) {
        if (!tiles[y][x].walkable) continue;
        
        // Resource nodes
        if (rng.chance(0.02)) {
          props.push({
            x: x * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2,
            y: y * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2,
            type: rng.pick(['ore_node', 'wood_node', 'herb_node']),
            harvested: false,
            respawns: true
          });
        }
        
        // Chests
        if (rng.chance(0.005)) {
          props.push({
            x: x * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2,
            y: y * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2,
            type: 'chest',
            opened: false,
            loot: null
          });
        }
        
        // Campfires (checkpoints)
        if (rng.chance(0.008)) {
          props.push({
            x: x * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2,
            y: y * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2,
            type: 'campfire',
            lit: true,
            isCheckpoint: true
          });
          this.checkpoints.push({
            x: x * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2,
            y: y * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE/2
          });
        }
      }
    }
    
    // Add NPCs in village
    if (biome === 'village') {
      props.push(
        { x: 40 * CONFIG.TILE_SIZE, y: 45 * CONFIG.TILE_SIZE, type: 'npc', name: 'Elder', dialogue: ['Welcome to Havenbrook.', 'The wilderness is dangerous.'] },
        { x: 60 * CONFIG.TILE_SIZE, y: 50 * CONFIG.TILE_SIZE, type: 'npc', name: 'Merchant', dialogue: ['Care to trade?', 'I have fine goods.'] },
        { x: 55 * CONFIG.TILE_SIZE, y: 55 * CONFIG.TILE_SIZE, type: 'npc', name: 'Guard', dialogue: ['Stay vigilant.', 'Report any suspicious activity.'] }
      );
    }
    
    return props;
  }

  generateEnemies(biome, rng) {
    const enemies = [];
    const count = biome === 'village' ? 0 : rng.range(5, 15);
    
    const enemyTypesByBiome = {
      forest: ['chaser', 'ranged', 'charger'],
      ruins: ['specter', 'wraith', 'brute'],
      cave: ['golem', 'bomber', 'chaser'],
      wastes: ['bomber', 'brute', 'wraith'],
      village: []
    };
    
    const types = enemyTypesByBiome[biome] || ['chaser'];
    
    for (let i = 0; i < count; i++) {
      const x = rng.range(10, this.regionSize - 10) * CONFIG.TILE_SIZE;
      const y = rng.range(10, this.regionSize - 10) * CONFIG.TILE_SIZE;
      const type = rng.pick(types);
      
      // Chance for elite
      const isElite = rng.chance(0.1);
      const eliteAffix = isElite ? rng.pick(Object.keys(ELITE_AFFIXES)) : null;
      
      enemies.push({ type, x, y, isElite, eliteAffix });
    }
    
    // Boss spawn in far regions
    const distFromCenter = Math.sqrt(
      Math.pow(this.currentRegionX - 2, 2) + Math.pow(this.currentRegionY - 2, 2)
    );
    
    if (distFromCenter > 3 && rng.chance(0.3)) {
      const bossType = distFromCenter > 4 ? 'sovereign' : distFromCenter > 3.5 ? 'colossus' : 'thorn';
      enemies.push({
        type: 'boss',
        bossType,
        x: this.regionSize / 2 * CONFIG.TILE_SIZE,
        y: this.regionSize / 2 * CONFIG.TILE_SIZE
      });
    }
    
    return enemies;
  }

  loadRegion(x, y) {
    if (x < 0 || x >= this.gridSize || y < 0 || y >= this.gridSize) return;
    
    this.currentRegionX = x;
    this.currentRegionY = y;
    
    const region = this.regions[y][x];
    if (!region) {
      region = this.generateRegion(x, y);
      this.regions[y][x] = region;
    }
    
    this.tiles = region.tiles;
    this.props = region.props;
    this.biome = region.biome;
    
    // Spawn enemies
    game.entities = game.entities.filter(e => e instanceof Player);
    region.enemies.forEach(e => {
      if (e.type === 'boss') {
        if (!this.defeatedBosses.includes(e.bossType)) {
          game.spawnBoss(e.bossType, e.x, e.y);
        }
      } else {
        game.spawnEnemy(e.type, e.x, e.y, e.isElite, e.eliteAffix);
      }
    });
    
    // Update music
    AudioSys.playMusic(this.biome);
  }

  update(dt) {
    // Day/night cycle
    this.timeOfDay += dt / CONFIG.DAY_DURATION;
    if (this.timeOfDay > 1) this.timeOfDay -= 1;
  }

  isNight() {
    return this.timeOfDay < 0.25 || this.timeOfDay > 0.75;
  }

  isSolid(tileX, tileY) {
    if (tileX < 0 || tileX >= this.regionSize || tileY < 0 || tileY >= this.regionSize) {
      return true; // World bounds
    }
    const tile = this.tiles[tileY]?.[tileX];
    return tile ? !tile.walkable : true;
  }

  getLastCheckpoint() {
    if (this.checkpoints.length > 0) {
      return this.checkpoints[this.checkpoints.length - 1];
    }
    return { x: this.spawnX * CONFIG.TILE_SIZE, y: this.spawnY * CONFIG.TILE_SIZE };
  }

  render(ctx, camera) {
    // Draw visible tiles with high-fidelity blending
    const startTileX = Math.floor(camera.x / CONFIG.TILE_SIZE);
    const startTileY = Math.floor(camera.y / CONFIG.TILE_SIZE);
    const endTileX = startTileX + Math.ceil(1920 / CONFIG.TILE_SIZE) + 2;
    const endTileY = startTileY + Math.ceil(1080 / CONFIG.TILE_SIZE) + 2;
    
    for (let y = startTileY; y < endTileY; y++) {
      for (let x = startTileX; x < endTileX; x++) {
        const tile = this.tiles[y]?.[x];
        if (!tile) continue;
        
        const screenX = x * CONFIG.TILE_SIZE - camera.x + 960;
        const screenY = y * CONFIG.TILE_SIZE - camera.y + 540;
        
        // Use new high-fidelity tile renderer with blending
        const neighbors = [];
        if (this.tiles[y-1]?.[x]) neighbors.push('n');
        if (this.tiles[y+1]?.[x]) neighbors.push('s');
        if (this.tiles[y]?.[x-1]) neighbors.push('w');
        if (this.tiles[y]?.[x+1]) neighbors.push('e');
        
        let tileType = 'grass';
        if (tile.type === 'path') tileType = 'dirt';
        if (tile.type === 'rock' || tile.type === 'cave_wall') tileType = 'stone';
        if (tile.type === 'tree') tileType = 'grass';
        if (tile.type === 'wall') tileType = 'stone';
        
        Draw.drawTile(ctx, tileType, screenX, screenY, CONFIG.TILE_SIZE, neighbors);
      }
    }
    
    // Draw props
    this.props.forEach(prop => {
      if (prop.harvested || prop.opened) return;
      
      const screenX = prop.x - camera.x + 960;
      const screenY = prop.y - camera.y + 540;
      
      switch (prop.type) {
        case 'ore_node':
          Draw.circle(ctx, screenX, screenY, 20, '#8b4513', '#cd853f', 3);
          break;
        case 'wood_node':
          Draw.rect(ctx, screenX - 10, screenY - 20, 20, 40, '#8b4513');
          break;
        case 'herb_node':
          Draw.circle(ctx, screenX, screenY, 10, '#228b22');
          break;
        case 'chest':
          Draw.rect(ctx, screenX - 15, screenY - 10, 30, 20, '#ffd700', '#b8860b', 2);
          break;
        case 'campfire':
          Draw.circle(ctx, screenX, screenY, 15, '#ff4500');
          if (prop.lit) {
            Draw.drawLight(ctx, screenX, screenY, 100, 0.8);
          }
          break;
        case 'npc':
          // Handled by NPC entity
          break;
      }
    });
  }
}
