/* Emberveil — Main Game Loop */
class Game {
  constructor() {
    this.canvas = document.getElementById('gameCanvas');
    this.ctx = this.canvas.getContext('2d');
    this.lastTime = 0;
    this.accumulator = 0;
    this.step = 1/60;
    this.state = 'boot'; // boot, menu, charCreate, playing, paused, gameOver
    this.entities = [];
    this.particles = [];
    this.damageNumbers = [];
    this.lights = [];
    this.hitStopTimer = 0;
    
    this.player = null;
    this.camera = new Camera();
    this.world = null;
    this.inventory = null;
    this.quests = null;
    
    this.fps = 0;
    this.frameCount = 0;
    this.fpsTimer = 0;
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    Input.init(this.canvas);
    AudioSys.init();
    
    this.setupMenus();
    
    // Start loop
    requestAnimationFrame((t) => this.loop(t));
  }

  resize() {
    this.canvas.width = Math.min(window.innerWidth, CONFIG.CANVAS_WIDTH);
    this.canvas.height = Math.min(window.innerHeight, CONFIG.CANVAS_HEIGHT);
    this.ctx.imageSmoothingEnabled = false;
  }

  setupMenus() {
    const uiLayer = document.getElementById('ui-layer');
    
    // Main menu button
    if (this.state === 'boot') {
      uiLayer.innerHTML = `
        <div id="main-menu" class="menu">
          <h1>EMBERVEIL</h1>
          <p class="version">v${CONFIG.VERSION}</p>
          <button id="btn-new-game">New Game</button>
          <button id="btn-continue" disabled>Continue</button>
          <button id="btn-settings">Settings</button>
          <button id="btn-credits">Credits</button>
        </div>
      `;
      
      document.getElementById('btn-new-game').onclick = () => {
        this.showCharacterCreation();
      };
      
      // Check for save
      const saveData = localStorage.getItem('emberveil_save');
      if (saveData) {
        document.getElementById('btn-continue').disabled = false;
        document.getElementById('btn-continue').onclick = () => {
          this.loadGame();
        };
      }
    }
  }

  showCharacterCreation() {
    this.state = 'charCreate';
    const uiLayer = document.getElementById('ui-layer');
    
    let selectedProfession = CONFIG.PROFESSIONS[0].id;
    const colors = { body: '#4a90d9', accent: '#ffd700', skin: '#ffdbac', hair: '#8b4513' };
    
    uiLayer.innerHTML = `
      <div id="char-create" class="menu">
        <h2>Create Your Hero</h2>
        <div class="profession-select">
          ${CONFIG.PROFESSIONS.map(p => 
            `<button class="prof-btn ${p.id === selectedProfession ? 'selected' : ''}" data-id="${p.id}">${p.name}</button>`
          ).join('')}
        </div>
        <div class="color-pickers">
          <label>Body: <input type="color" id="col-body" value="#4a90d9"></label>
          <label>Accent: <input type="color" id="col-accent" value="#ffd700"></label>
          <label>Skin: <input type="color" id="col-skin" value="#ffdbac"></label>
          <label>Hair: <input type="color" id="col-hair" value="#8b4513"></label>
        </div>
        <div id="preview-container">
          <canvas id="preview-canvas" width="200" height="300"></canvas>
        </div>
        <button id="btn-start">Start Adventure</button>
        <button id="btn-back">Back</button>
      </div>
    `;
    
    // Profession selection
    document.querySelectorAll('.prof-btn').forEach(btn => {
      btn.onclick = () => {
        document.querySelectorAll('.prof-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedProfession = btn.dataset.id;
      };
    });
    
    // Color pickers
    document.getElementById('col-body').oninput = (e) => colors.body = e.target.value;
    document.getElementById('col-accent').oninput = (e) => colors.accent = e.target.value;
    document.getElementById('col-skin').oninput = (e) => colors.skin = e.target.value;
    document.getElementById('col-hair').oninput = (e) => colors.hair = e.target.value;
    
    // Preview
    const previewCanvas = document.getElementById('preview-canvas');
    const previewCtx = previewCanvas.getContext('2d');
    
    const drawPreview = () => {
      previewCtx.clearRect(0, 0, 200, 300);
      previewCtx.fillStyle = '#1a1a2e';
      previewCtx.fillRect(0, 0, 200, 300);
      // Draw high-fidelity preview with anatomical model
      const appearance = {
        skinLight: colors.skin,
        skinDark: Draw.darken(colors.skin, 40),
        hairColor: colors.hair,
        outfitColor: colors.body,
        accentColor: colors.accent
      };
      const equipment = {}; // Start with no gear
      Draw.drawPlayer(previewCtx, 100, 150, 0, { moveSpeed: 0, dead: false, iframes: 0 }, appearance, equipment, selectedProfession);
      requestAnimationFrame(drawPreview);
    };
    drawPreview();
    
    // Start button
    document.getElementById('btn-start').onclick = () => {
      this.startGame(selectedProfession, colors);
    };
    
    document.getElementById('btn-back').onclick = () => {
      this.state = 'boot';
      this.setupMenus();
    };
  }

  startGame(profession, colors) {
    this.state = 'playing';
    document.getElementById('ui-layer').innerHTML = '';
    
    // Create world
    this.world = new World();
    this.world.generate(CONFIG.SEED_DEFAULT);
    
    // Create player
    this.player = new Player(
      this.world.spawnX * CONFIG.TILE_SIZE,
      this.world.spawnY * CONFIG.TILE_SIZE,
      profession,
      colors
    );
    
    // Systems
    this.inventory = new Inventory();
    this.quests = new QuestSystem();
    
    // Give starter items
    this.inventory.addItem(ITEMS['health_potion'], 5);
    this.inventory.addItem(ITEMS['mana_potion'], 3);
    
    // Start tutorial
    this.quests.startTutorial();
    
    // Play music
    AudioSys.playMusic('village');
    
    // Setup HUD
    HUD.init(this);
    Console.init();
  }

  loadGame() {
    const saveData = localStorage.getItem('emberveil_save');
    if (!saveData) return;
    
    try {
      const data = JSON.parse(saveData);
      SaveSystem.load(data);
      this.state = 'playing';
      document.getElementById('ui-layer').innerHTML = '';
      HUD.init(this);
      AudioSys.playMusic(this.world ? this.world.biome : 'default');
    } catch (e) {
      console.error('Failed to load save:', e);
    }
  }

  saveGame() {
    if (this.player && this.world) {
      const data = SaveSystem.save(this.player, this.world, this.inventory, this.quests);
      localStorage.setItem('emberveil_save', JSON.stringify(data));
      Console.log('Game saved.');
    }
  }

  loop(timestamp) {
    const dt = Math.min((timestamp - this.lastTime) / 1000, 0.1);
    this.lastTime = timestamp;
    
    // FPS counter
    this.frameCount++;
    this.fpsTimer += dt;
    if (this.fpsTimer >= 1) {
      this.fps = this.frameCount;
      this.frameCount = 0;
      this.fpsTimer = 0;
    }
    
    if (this.state !== 'paused') {
      this.update(dt);
    }
    
    this.render();
    
    Input.update();
    requestAnimationFrame((t) => this.loop(t));
  }

  update(dt) {
    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= dt;
      if (this.hitStopTimer <= 0) {
        dt = 0; // Skip update during hitstop
      }
    }
    
    if (this.state === 'playing') {
      // Update world
      this.world.update(dt);
      
      // Update player
      if (this.player) {
        this.player.update(dt, this.world, this.entities);
        this.camera.follow(this.player, this.canvas.width, this.canvas.height);
      }
      
      // Update entities
      this.entities.forEach(e => e.update(dt, this.world, this.player));
      this.entities = this.entities.filter(e => !e.dead);
      
      // Update particles
      this.particles.forEach(p => p.update(dt));
      this.particles = this.particles.filter(p => p.life > 0);
      
      // Update damage numbers
      this.damageNumbers.forEach(d => d.update(dt));
      this.damageNumbers = this.damageNumbers.filter(d => d.life > 0);
      
      // Combat
      Combat.update(dt, this.player, this.entities);
      
      // Check deaths
      if (this.player && this.player.hp <= 0) {
        this.handlePlayerDeath();
      }
    }
    
    // Update UI
    if (HUD.initialized) {
      HUD.update(dt);
    }
  }

  render() {
    const ctx = this.ctx;
    const cw = this.canvas.width;
    const ch = this.canvas.height;
    
    // Clear
    ctx.fillStyle = '#0a0a15';
    ctx.fillRect(0, 0, cw, ch);
    
    if (this.state !== 'playing' || !this.world) return;
    
    // Apply camera
    this.camera.apply(ctx, cw, ch);
    
    // Render world
    this.world.render(ctx, this.camera);
    
    // Render entities
    this.entities.forEach(e => {
      if (this.camera.isInView(e.x, e.y, 50, cw, ch)) {
        e.render(ctx, this.camera);
      }
    });
    
    // Render player
    if (this.player) {
      this.player.render(ctx, this.camera);
    }
    
    // Render particles
    this.particles.forEach(p => Draw.drawParticle(ctx, p));
    
    // Render damage numbers
    this.damageNumbers.forEach(d => {
      Draw.drawDamageNumber(ctx, d.value, d.x, d.y, d.isCrit, d.color);
    });
    
    // Lights (night time)
    if (this.world.isNight()) {
      this.lights.forEach(l => Draw.drawLight(ctx, l.x, l.y, l.radius, l.intensity));
      
      // Darkness overlay
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgba(0,0,10,0.7)';
      const bounds = this.camera.getBounds(cw, ch);
      ctx.fillRect(bounds.x, bounds.y, bounds.width, bounds.height);
      ctx.restore();
    }
    
    // Reset camera
    this.camera.reset(ctx, cw, ch);
    
    // Hit stop flash with impact effect
    if (this.hitStopTimer > 0) {
      ctx.fillStyle = `rgba(255,255,255,${0.3 * (1 - this.hitStopTimer / CONFIG.HIT_STOP_MAX)})`;
      ctx.fillRect(0, 0, cw, ch);
      
      // Add impact visual at player position
      if (this.player) {
        const px = this.player.x - this.camera.x + 960;
        const py = this.player.y - this.camera.y + 540;
        Draw.drawImpact(ctx, px, py, 1 - this.hitStopTimer / CONFIG.HIT_STOP_MAX, '#fff');
      }
    }
  }
  
  hitStop(duration) {
    this.hitStopTimer = Math.min(duration, CONFIG.HIT_STOP_MAX);
  }

  addParticle(particle) {
    this.particles.push(particle);
  }

  addDamageNumber(value, x, y, isCrit = false, color = '#fff') {
    this.damageNumbers.push({
      value, x, y, isCrit, color,
      life: 1,
      vy: -30,
      update(dt) {
        this.y += this.vy * dt;
        this.vy *= 0.95;
        this.life -= dt * 1.5;
      }
    });
  }

  handlePlayerDeath() {
    AudioSys.playSFX('death', 150, 0.5);
    this.camera.shake(10, 0.3);
    
    // Respawn at checkpoint
    setTimeout(() => {
      const checkpoint = this.world.getLastCheckpoint();
      this.player.respawn(checkpoint.x, checkpoint.y);
      this.player.hp = this.player.maxHp * 0.5;
    }, 1500);
  }

  spawnEnemy(type, x, y) {
    const enemy = new Enemy(type, x, y);
    this.entities.push(enemy);
    return enemy;
  }

  spawnBoss(type, x, y) {
    const boss = new Boss(type, x, y);
    this.entities.push(boss);
    return boss;
  }
}

// Global game instance
let game = null;

window.onload = () => {
  game = new Game();
  game.init();
};
