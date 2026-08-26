/* src/core/game.js - Main Game Loop & State Management */
const Game = {
    canvas: null, ctx: null, lastTime: 0, accumulator: 0,
    state: 'menu', // menu, playing, paused, charCreate
    player: null, world: null, entities: [], input: {},
    
    init() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
        
        // Setup input handlers
        Input.init(this.canvas);
        
        // Start loop
        requestAnimationFrame((t) => this.loop(t));
    },
    
    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    },
    
    showMainMenu() {
        this.state = 'menu';
        document.getElementById('mainMenu').style.display = 'block';
        document.getElementById('charCreateScreen').style.display = 'none';
        document.getElementById('hud').style.display = 'none';
    },
    
    showCharCreate() {
        this.state = 'charCreate';
        document.getElementById('mainMenu').style.display = 'none';
        document.getElementById('charCreateScreen').style.display = 'flex';
    },
    
    startNew(charData) {
        this.state = 'playing';
        document.getElementById('charCreateScreen').style.display = 'none';
        document.getElementById('hud').style.display = 'block';
        
        // Create player with gear slots
        this.player = {
            x: 400, y: 300, vx: 0, vy: 0,
            hp: 100, maxHp: 100, mp: 50, maxMp: 50, xp: 0, level: 1,
            profession: charData.profession, skinIndex: charData.skinIndex,
            hairColor: charData.hairColor, accentColor: charData.accentColor,
            gear: { weapon: null, head: null, chest: null, gloves: null, boots: null },
            combo: 0, comboTimer: 0, iframes: 0,
            mouseX: 0, mouseY: 0, scale: 1, attackSpeed: 1
        };
        
        // Generate world
        this.world = World.generate(5, 5);
        this.entities = [];
        
        // Spawn training dummies
        for (let i = 0; i < 3; i++) {
            this.entities.push({
                type: 'dummy', x: 400 + i * 80, y: 500,
                hp: 100, maxHp: 100, dead: false
            });
        }
    },
    
    loadGame() {
        const save = Save.load();
        if (save) {
            this.player = save.player;
            this.world = save.world;
            this.state = 'playing';
            document.getElementById('mainMenu').style.display = 'none';
            document.getElementById('hud').style.display = 'block';
        } else {
            alert('No save found!');
        }
    },
    
    showSettings() { alert('Settings: Quality, Controls, Audio - Coming Soon!'); },
    showCredits() { alert('Emberveil: Veil of Cinders\nA Hyper Action RPG\nBuilt with pure JavaScript & Canvas 2D'); },
    
    loop(timestamp) {
        const dt = Math.min((timestamp - this.lastTime) / 1000, 0.1);
        this.lastTime = timestamp;
        
        if (this.state === 'playing') {
            this.update(dt);
            this.render();
        }
        
        requestAnimationFrame((t) => this.loop(t));
    },
    
    update(dt) {
        // Player movement
        const speed = 300;
        this.player.vx = 0; this.player.vy = 0;
        if (Input.keys['w'] || Input.keys['arrowup']) this.player.vy = -speed;
        if (Input.keys['s'] || Input.keys['arrowdown']) this.player.vy = speed;
        if (Input.keys['a'] || Input.keys['arrowleft']) this.player.vx = -speed;
        if (Input.keys['d'] || Input.keys['arrowright']) this.player.vx = speed;
        
        this.player.x += this.player.vx * dt;
        this.player.y += this.player.vy * dt;
        
        // Update mouse position
        this.player.mouseX = Input.mouseX + Config.cameraX;
        this.player.mouseY = Input.mouseY + Config.cameraY;
        
        // Combo timer
        if (this.player.comboTimer > 0) {
            this.player.comboTimer -= dt;
            if (this.player.comboTimer <= 0) this.player.combo = 0;
        }
        
        // I-frames
        if (this.player.iframes > 0) this.player.iframes -= dt;
        
        // Camera follow
        Config.cameraX = this.player.x - this.canvas.width / 2;
        Config.cameraY = this.player.y - this.canvas.height / 2;
        
        // Update entities
        this.entities.forEach(e => {
            if (e.type === 'dummy' && e.dead) {
                // Respawn dummy
                if (Math.random() < 0.01) { e.hp = e.maxHp; e.dead = false; }
            }
        });
        
        // Particles
        Draw.renderParticles(this.ctx, dt);
    },
    
    render() {
        const ctx = this.ctx;
        ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Render world tiles
        if (this.world) {
            const startCol = Math.floor(Config.cameraX / Config.tileSize);
            const endCol = startCol + (this.canvas.width / Config.tileSize) + 1;
            const startRow = Math.floor(Config.cameraY / Config.tileSize);
            const endRow = startRow + (this.canvas.height / Config.tileSize) + 1;
            
            for (let c = startCol; c <= endCol; c++) {
                for (let r = startRow; r <= endRow; r++) {
                    if (this.world.tiles[c] && this.world.tiles[c][r]) {
                        const tile = this.world.tiles[c][r];
                        const neighbors = {
                            tl: this.world.tiles[c-1]?.[r-1]?.type,
                            tr: this.world.tiles[c+1]?.[r-1]?.type,
                            br: this.world.tiles[c+1]?.[r+1]?.type,
                            bl: this.world.tiles[c-1]?.[r+1]?.type
                        };
                        Draw.drawTile(ctx, tile, 
                            Math.floor(c * Config.tileSize - Config.cameraX),
                            Math.floor(r * Config.tileSize - Config.cameraY),
                            Config.tileSize, neighbors);
                    }
                }
            }
        }
        
        // Render entities
        this.entities.forEach(e => {
            if (!e.dead) {
                ctx.fillStyle = '#8B4513';
                ctx.fillRect(e.x - Config.cameraX - 15, e.y - Config.cameraY - 20, 30, 40);
                // HP bar
                ctx.fillStyle = '#f00';
                ctx.fillRect(e.x - Config.cameraX - 15, e.y - Config.cameraY - 30, 30, 5);
                ctx.fillStyle = '#0f0';
                ctx.fillRect(e.x - Config.cameraX - 15, e.y - Config.cameraY - 30, 30 * (e.hp / e.maxHp), 5);
            }
        });
        
        // Render player
        if (this.player) {
            Draw.drawPlayer(ctx, this.player, Date.now() / 1000);
        }
        
        // Post-processing
        Draw.applyPostProcessing(ctx, Config.quality.postProcess ? 0.5 : 0);
        
        // Update HUD bars
        this.updateHUD();
    },
    
    updateHUD() {
        if (!this.player) return;
        const hpPct = (this.player.hp / this.player.maxHp) * 100;
        const mpPct = (this.player.mp / this.player.maxMp) * 100;
        document.querySelector('#hpBar .bar-fill').style.width = hpPct + '%';
        document.querySelector('#mpBar .bar-fill').style.width = mpPct + '%';
    }
};
