/* Emberveil — HUD System */
const HUD = {
  initialized: false,
  
  init(gameInstance) {
    const uiLayer = document.getElementById('ui-layer');
    
    uiLayer.innerHTML = `
      <div id="hud-bars">
        <div class="bar-container hp-bar">
          <div class="hud-fill" id="hp-fill" style="width: 100%"></div>
          <span class="bar-label" id="hp-text">100 / 100</span>
        </div>
        <div class="bar-container mp-bar">
          <div class="hud-fill" id="mp-fill" style="width: 100%"></div>
          <span class="bar-label" id="mp-text">50 / 50</span>
        </div>
        <div class="bar-container exp-bar">
          <div class="hud-fill" id="exp-fill" style="width: 0%"></div>
          <span class="bar-label" id="exp-text">Level 1</span>
        </div>
      </div>
      
      <div id="skill-bar">
        <div class="skill-icon" id="skill-q">
          <span class="skill-key">Q</span>
        </div>
        <div class="skill-icon" id="skill-e">
          <span class="skill-key">E</span>
        </div>
        <div class="skill-icon" id="skill-r">
          <span class="skill-key">R</span>
        </div>
        <div class="skill-icon" id="skill-f">
          <span class="skill-key">F</span>
        </div>
      </div>
      
      <div id="quest-tracker">
        <h3>Active Quests</h3>
        <div id="quest-list"></div>
      </div>
      
      <div id="minimap">
        <canvas id="minimap-canvas" width="150" height="150"></canvas>
      </div>
      
      <div id="compass">
        <div class="compass-arrow" id="compass-arrow"></div>
      </div>
      
      <div id="chat-container"></div>
      
      <div id="pause-menu" class="hidden">
        <h2>Paused</h2>
        <button id="btn-resume">Resume</button>
        <button id="btn-save">Save Game</button>
        <button id="btn-settings-pause">Settings</button>
        <button id="btn-main-menu">Main Menu</button>
      </div>
      
      <div id="gold-display" style="position:absolute;top:60px;right:20px;color:#ffd700;font-size:18px;">Gold: 0</div>
    `;
    
    // Setup pause menu
    document.getElementById('btn-resume').onclick = () => this.togglePause(false);
    document.getElementById('btn-save').onclick = () => game.saveGame();
    document.getElementById('btn-main-menu').onclick = () => this.toMainMenu();
    
    // Pause on ESC
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Escape') {
        this.togglePause();
      }
    });
    
    // Inventory on I or C
    window.addEventListener('keydown', (e) => {
      if (e.code === 'KeyI' || e.code === 'KeyC') {
        this.toggleInventory();
      }
    });
    
    this.initialized = true;
  },
  
  update(dt) {
    if (!game.player) return;
    
    // Update bars
    const hpPercent = (game.player.hp / game.player.maxHp) * 100;
    const mpPercent = (game.player.mp / game.player.maxMp) * 100;
    const expPercent = (game.player.exp / game.player.expToLevel) * 100;
    
    document.getElementById('hp-fill').style.width = `${Math.max(0, hpPercent)}%`;
    document.getElementById('hp-text').textContent = `${Math.ceil(game.player.hp)} / ${game.player.maxHp}`;
    
    document.getElementById('mp-fill').style.width = `${Math.max(0, mpPercent)}%`;
    document.getElementById('mp-text').textContent = `${Math.ceil(game.player.mp)} / ${game.player.maxMp}`;
    
    document.getElementById('exp-fill').style.width = `${expPercent}%`;
    document.getElementById('exp-text').textContent = `Level ${game.player.level}`;
    
    // Update gold
    document.getElementById('gold-display').textContent = `Gold: ${game.player.gold}`;
    
    // Update skill cooldowns
    ['Q', 'E', 'R', 'F'].forEach(key => {
      const el = document.getElementById(`skill-${key.toLowerCase()}`);
      const cd = game.player.skillCooldowns[key] || 0;
      if (cd > 0) {
        el.classList.add('cooldown');
        el.style.setProperty('--cooldown-percent', `${(cd / ABILITIES[`${game.profession}_${key.toLowerCase()}`]?.cooldown || 10) * 100}%`);
      } else {
        el.classList.remove('cooldown');
      }
    });
    
    // Update quests
    this.updateQuestTracker();
    
    // Update minimap
    this.renderMinimap();
    
    // Update compass
    this.updateCompass();
  },
  
  updateQuestTracker() {
    const questList = document.getElementById('quest-list');
    if (!questList || !game.quests) return;
    
    const quests = game.quests.getActiveQuests();
    if (quests.length === 0) {
      questList.innerHTML = '<p style="color:#666;font-size:13px;">No active quests</p>';
      return;
    }
    
    questList.innerHTML = quests.map(q => `
      <div class="quest-entry">
        <div class="quest-title">${q.title}</div>
        <div class="quest-objective">${q.description}</div>
      </div>
    `).join('');
  },
  
  renderMinimap() {
    const canvas = document.getElementById('minimap-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, 150, 150);
    
    if (!game.world || !game.player) return;
    
    const scale = 1.5;
    const centerX = 75;
    const centerY = 75;
    
    // Draw player
    ctx.fillStyle = '#00ff00';
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
    ctx.fill();
    
    // Draw nearby enemies
    ctx.fillStyle = '#ff0000';
    game.entities.forEach(e => {
      if (e.dead || e instanceof Player) return;
      const dx = e.x - game.player.x;
      const dy = e.y - game.player.y;
      if (Math.abs(dx) < 500 && Math.abs(dy) < 500) {
        ctx.beginPath();
        ctx.arc(centerX + dx / 100 * scale, centerY + dy / 100 * scale, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  },
  
  updateCompass() {
    const arrow = document.getElementById('compass-arrow');
    if (!arrow || !game.quests) return;
    
    const quests = game.quests.getActiveQuests();
    if (quests.length === 0) {
      arrow.style.transform = 'translate(-50%, -50%) rotate(0deg)';
      return;
    }
    
    // Point toward nearest objective (simplified)
    const angle = Date.now() * 0.001; // Would calculate actual direction
    arrow.style.transform = `translate(-50%, -50%) rotate(${angle}rad)`;
  },
  
  togglePause(forceState) {
    const menu = document.getElementById('pause-menu');
    if (!menu) return;
    
    const isHidden = menu.classList.contains('hidden');
    const shouldShow = forceState !== undefined ? forceState : isHidden;
    
    if (shouldShow) {
      menu.classList.remove('hidden');
      game.state = 'paused';
    } else {
      menu.classList.add('hidden');
      game.state = 'playing';
    }
  },
  
  toggleInventory() {
    // Would open inventory UI
    Console.log('Opening inventory...');
  },
  
  toMainMenu() {
    game.state = 'boot';
    game.setupMenus();
  },
  
  showMessage(text, type = 'system') {
    const container = document.getElementById('chat-container');
    if (!container) return;
    
    const msg = document.createElement('div');
    msg.className = `chat-message ${type}`;
    msg.textContent = text;
    container.appendChild(msg);
    container.scrollTop = container.scrollHeight;
    
    // Auto-remove after 10 seconds
    setTimeout(() => msg.remove(), 10000);
  }
};
