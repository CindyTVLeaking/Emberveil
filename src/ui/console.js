/* Emberveil — Developer Console */
const Console = {
  active: false,
  history: [],
  historyIndex: -1,
  adminAuthenticated: false,

  init() {
    const overlay = document.getElementById('console-overlay');
    if (!overlay) return;

    // Toggle with Enter or /
    window.addEventListener('keydown', (e) => {
      if (e.code === 'Enter' || e.code === 'Slash') {
        if (!this.active && document.activeElement.tagName !== 'INPUT') {
          e.preventDefault();
          this.toggle(true);
        }
      }
    });

    overlay.innerHTML = `
      <div id="console-output" style="height:200px;overflow-y:auto;font-family:monospace;"></div>
      <input type="text" id="console-input" placeholder="Type command..." style="width:100%;background:transparent;border:none;color:#fff;font-family:monospace;padding:5px;">
    `;

    const input = document.getElementById('console-input');
    input.addEventListener('keydown', (e) => {
      if (e.code === 'Enter') {
        const cmd = input.value.trim();
        if (cmd) {
          this.execute(cmd);
          this.history.push(cmd);
          this.historyIndex = this.history.length;
        }
        input.value = '';
      } else if (e.code === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          input.value = this.history[this.historyIndex];
        }
      } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          input.value = '';
        }
      } else if (e.code === 'Escape') {
        this.toggle(false);
      }
    });

    this.log('Console ready. Type /help for commands.');
  },

  toggle(forceState) {
    const overlay = document.getElementById('console-overlay');
    if (!overlay) return;

    const shouldShow = forceState !== undefined ? forceState : !this.active;
    this.active = shouldShow;

    if (shouldShow) {
      overlay.classList.add('active');
      document.getElementById('console-input').focus();
    } else {
      overlay.classList.remove('active');
    }
  },

  log(text, type = 'system') {
    const output = document.getElementById('console-output');
    if (!output) return;

    const line = document.createElement('div');
    line.className = `chat-message ${type}`;
    line.textContent = `> ${text}`;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  },

  error(text) {
    this.log(text, 'error');
  },

  execute(cmd) {
    this.log(cmd, 'user');

    const parts = cmd.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    switch (command) {
      case '/help':
        this.showHelp();
        break;

      case '/clear':
        document.getElementById('console-output').innerHTML = '';
        break;

      case '/save':
        game.saveGame();
        break;

      case '/god':
        if (game.player) {
          game.player.godMode = !game.player.godMode;
          this.log(`God mode: ${game.player.godMode ? 'ON' : 'OFF'}`);
        }
        break;

      case '/heal':
        if (game.player) {
          game.player.hp = game.player.maxHp;
          game.player.mp = game.player.maxMp;
          this.log('Fully healed.');
        }
        break;

      case '/refill':
        if (game.player && game.inventory) {
          game.player.hp = game.player.maxHp;
          game.player.mp = game.player.maxMp;
          game.inventory.addItem('health_potion', 5);
          game.inventory.addItem('mana_potion', 5);
          this.log('HP/MP refilled, potions added.');
        }
        break;

      case '/givegold':
        if (game.player) {
          const amount = parseInt(args[0]) || 100;
          game.player.gainGold(amount);
          this.log(`Added ${amount} gold.`);
        }
        break;

      case '/xp':
        if (game.player) {
          const amount = parseInt(args[0]) || 100;
          game.player.gainExp(amount);
          this.log(`Added ${amount} XP.`);
        }
        break;

      case '/level':
        if (game.player) {
          const levels = parseInt(args[0]) || 1;
          for (let i = 0; i < levels; i++) {
            game.player.levelUp();
          }
          this.log(`Added ${levels} level(s).`);
        }
        break;

      case '/spawn':
        const enemyId = args[0] || 'chaser';
        const count = parseInt(args[1]) || 1;
        if (game.player) {
          for (let i = 0; i < count; i++) {
            game.spawnEnemy(enemyId, game.player.x + randRange(-100, 100), game.player.y + randRange(-100, 100));
          }
          this.log(`Spawned ${count} ${enemyId}(s).`);
        }
        break;

      case '/killall':
        game.entities.forEach(e => {
          if (!(e instanceof Player)) {
            e.dead = true;
          }
        });
        this.log('All enemies killed.');
        break;

      case '/where':
        if (game.player && game.world) {
          this.log(`Position: (${Math.round(game.player.x)}, ${Math.round(game.player.y)})`);
          this.log(`Region: (${game.world.currentRegionX}, ${game.world.currentRegionY}) - ${game.world.biome}`);
        }
        break;

      case '/time':
        if (game.world) {
          const time = args[0];
          if (time === 'day') game.world.timeOfDay = 0.5;
          else if (time === 'night') game.world.timeOfDay = 0.1;
          this.log(`Time set to ${time}.`);
        }
        break;

      case '/debug':
        this.log('Debug overlay toggled (not implemented).');
        break;

      default:
        this.error(`Unknown command: ${command}`);
    }
  },

  showHelp() {
    const commands = [
      '/help - Show this help',
      '/clear - Clear console',
      '/save - Save game',
      '/god - Toggle invincibility',
      '/heal - Full heal',
      '/refill - Full HP/MP + potions',
      '/givegold [n] - Add gold',
      '/xp [n] - Add XP',
      '/level [n] - Add levels',
      '/spawn [id] [n] - Spawn enemies',
      '/killall - Kill all enemies',
      '/where - Show position',
      '/time [day|night] - Set time',
      '/debug - Toggle debug overlay'
    ];
    commands.forEach(c => this.log(c));
  }
};

// Global alias
window.Console = Console;
