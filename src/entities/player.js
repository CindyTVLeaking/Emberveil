/* Emberveil — Player Entity */
class Player extends Entity {
  constructor(x, y, profession, colors) {
    super(x, y);
    this.profession = profession;
    this.colors = colors || { body: '#4a90d9', accent: '#ffd700', skin: '#ffdbac', hair: '#8b4513' };
    
    // Stats
    this.level = 1;
    this.exp = 0;
    this.expToLevel = 100;
    this.maxHp = CONFIG.PLAYER_BASE_HP;
    this.maxMp = CONFIG.PLAYER_BASE_MP;
    this.hp = this.maxHp;
    this.mp = this.maxMp;
    this.gold = 0;
    
    // Combat stats
    this.damage = 10;
    this.defense = 5;
    this.critChance = 5;
    this.critDamage = 150;
    this.attackSpeed = 1.0;
    this.moveSpeed = CONFIG.PLAYER_BASE_SPEED;
    
    // Combat state
    this.comboIndex = 0;
    this.comboTimer = 0;
    this.isAttacking = false;
    this.attackCooldown = 0;
    this.isDashing = false;
    this.dashTimer = 0;
    this.dashCooldown = 0;
    this.isDodging = false;
    this.dodgeTimer = 0;
    this.dodgeCooldown = 0;
    this.iframes = 0;
    
    // Buffs
    this.buffs = [];
    
    // Skills cooldowns
    this.skillCooldowns = { Q: 0, E: 0, R: 0, F: 0 };
    
    // Equipment
    this.equipment = {
      weapon: null,
      armor: null,
      gloves: null,
      boots: null,
      hat: null
    };
    
    // Animation
    this.animFrame = 0;
    this.facing = 0;
    
    this.size = 30;
  }

  update(dt, world, entities) {
    // Update timers
    if (this.attackCooldown > 0) this.attackCooldown -= dt;
    if (this.dashCooldown > 0) this.dashCooldown -= dt;
    if (this.dodgeCooldown > 0) this.dodgeCooldown -= dt;
    if (this.iframes > 0) this.iframes -= dt;
    if (this.comboTimer > 0) {
      this.comboTimer -= dt;
      if (this.comboTimer <= 0) this.comboIndex = 0;
    }
    
    // Handle dashing
    if (this.isDashing) {
      this.dashTimer -= dt;
      if (this.dashTimer <= 0) {
        this.isDashing = false;
      } else {
        // Continue dash movement
        const angle = Math.atan2(Input.mouse.y - (this.y - game.camera.y + 540), Input.mouse.x - (this.x - game.camera.x + 960));
        this.x += Math.cos(angle) * CONFIG.PLAYER_DASH_SPEED * dt;
        this.y += Math.sin(angle) * CONFIG.PLAYER_DASH_SPEED * dt;
      }
      return;
    }
    
    // Handle dodging
    if (this.isDodging) {
      this.dodgeTimer -= dt;
      if (this.dodgeTimer <= 0) {
        this.isDodging = false;
      }
    }
    
    // Movement
    if (!this.isDashing && !this.isDodging) {
      const move = Input.getMovement();
      if (move.x !== 0 || move.y !== 0) {
        let speed = this.moveSpeed;
        if (Input.isKeyDown('ShiftLeft')) speed *= 1.5; // Sprint
        
        this.x += move.x * speed * dt;
        this.y += move.y * speed * dt;
        
        // Update facing direction
        this.facing = Math.atan2(move.y, move.x);
        this.animFrame += dt * 10;
      }
      
      // World collision
      if (world) {
        const tileX = Math.floor(this.x / CONFIG.TILE_SIZE);
        const tileY = Math.floor(this.y / CONFIG.TILE_SIZE);
        if (world.isSolid(tileX, tileY)) {
          // Push back
          const centerX = tileX * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE / 2;
          const centerY = tileY * CONFIG.TILE_SIZE + CONFIG.TILE_SIZE / 2;
          const angle = Math.atan2(this.y - centerY, this.x - centerX);
          this.x += Math.cos(angle) * 5;
          this.y += Math.sin(angle) * 5;
        }
      }
    }
    
    // Apply velocity (knockback)
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    this.vx *= 0.9;
    this.vy *= 0.9;
    
    // Handle input
    this.handleInput(dt, world, entities);
    
    // Regen
    if (this.hp < this.maxHp) {
      this.hp = Math.min(this.maxHp, this.hp + 0.5 * dt);
    }
    if (this.mp < this.maxMp) {
      this.mp = Math.min(this.maxMp, this.mp + 1 * dt);
    }
    
    // Check death
    if (this.hp <= 0) {
      this.dead = true;
    }
  }

  handleInput(dt, world, entities) {
    // Basic attack (LMB)
    if (Input.mouseJustPressed.left && this.attackCooldown <= 0 && !this.isDodging) {
      this.performCombo();
    }
    
    // Dash Strike (RMB)
    if (Input.mouseJustPressed.right && this.dashCooldown <= 0 && !this.isDodging) {
      this.performDashStrike(entities);
    }
    
    // Dodge (Space)
    if (Input.isKeyJustPressed('Space') && this.dodgeCooldown <= 0 && !this.isDashing) {
      this.performDodge();
    }
    
    // Skills
    if (Input.isKeyJustPressed('KeyQ') && this.skillCooldowns.Q <= 0 && this.mp >= 10) {
      this.useSkill('Q');
    }
    if (Input.isKeyJustPressed('KeyE') && this.skillCooldowns.E <= 0 && this.mp >= 10) {
      this.useSkill('E');
    }
    if (Input.isKeyJustPressed('KeyR') && this.skillCooldowns.R <= 0 && this.mp >= 10) {
      this.useSkill('R');
    }
    if (Input.isKeyJustPressed('KeyF')) {
      this.useSkill('F');
    }
    
    // Weapon swap
    if (Input.isKeyJustPressed('KeyX')) {
      // Could swap weapon sets here
    }
    
    // Use potion
    if (Input.isKeyJustPressed('Digit1')) {
      this.usePotion('health');
    }
    if (Input.isKeyJustPressed('Digit2')) {
      this.usePotion('mana');
    }
  }

  performCombo() {
    this.comboIndex = (this.comboIndex % 3) + 1;
    this.comboTimer = CONFIG.COMBO_WINDOW;
    this.isAttacking = true;
    this.attackCooldown = 0.3;
    
    const ability = ABILITIES[`basic_combo_${this.comboIndex}`];
    if (!ability) return;
    
    // Calculate damage
    let damage = this.damage * ability.damage;
    const isCrit = randChance(this.critChance / 100);
    if (isCrit) damage *= this.critDamage / 100;
    
    // Find targets in range
    const angle = this.facing;
    const targets = game.entities.filter(e => {
      if (e.dead) return false;
      const dx = e.x - this.x;
      const dy = e.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const targetAngle = Math.atan2(dy, dx);
      const angleDiff = Math.abs(targetAngle - angle);
      return dist < ability.range && angleDiff < 0.5;
    });
    
    // Hit enemies
    targets.forEach(enemy => {
      this.dealDamage(enemy, damage, isCrit);
      enemy.vx += Math.cos(angle) * ability.knockback * 0.5;
      enemy.vy += Math.sin(angle) * ability.knockback * 0.5;
    });
    
    // Gain mana
    this.mp = Math.min(this.maxMp, this.mp + ability.manaGain);
    
    // Effects
    AudioSys.playSFX('hit', 400, 0.1);
    game.hitStop(0.05);
    
    setTimeout(() => { this.isAttacking = false; }, ability.speed * 1000);
  }

  performDashStrike(entities) {
    this.isDashing = true;
    this.dashTimer = CONFIG.PLAYER_DASH_DURATION;
    this.dashCooldown = CONFIG.PLAYER_DASH_COOLDOWN;
    this.iframes = CONFIG.PLAYER_IFRAME_DURATION;
    
    const mouseWorldX = Input.mouse.x + game.camera.x - 960;
    const mouseWorldY = Input.mouse.y + game.camera.y - 540;
    const angle = Math.atan2(mouseWorldY - this.y, mouseWorldX - this.x);
    
    // Check for enemies in path
    entities.forEach(enemy => {
      if (enemy.dead) return;
      const dx = enemy.x - this.x;
      const dy = enemy.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const hitAngle = Math.atan2(dy, dx);
      if (Math.abs(hitAngle - angle) < 0.3 && dist < 150) {
        setTimeout(() => {
          this.dealDamage(enemy, this.damage * 0.8, false);
        }, 100);
      }
    });
    
    AudioSys.playSFX('dash', 200, 0.15);
  }

  performDodge() {
    this.isDodging = true;
    this.dodgeTimer = CONFIG.PLAYER_DODGE_DURATION;
    this.dodgeCooldown = CONFIG.PLAYER_DODGE_COOLDOWN;
    this.iframes = CONFIG.PLAYER_IFRAME_DURATION;
    
    const move = Input.getMovement();
    if (move.x === 0 && move.y === 0) {
      // Dodge toward mouse
      const mouseWorldX = Input.mouse.x + game.camera.x - 960;
      const mouseWorldY = Input.mouse.y + game.camera.y - 540;
      const angle = Math.atan2(mouseWorldY - this.y, mouseWorldX - this.x);
      move.x = Math.cos(angle);
      move.y = Math.sin(angle);
    }
    
    this.x += move.x * 100;
    this.y += move.y * 100;
    
    AudioSys.playSFX('dodge', 300, 0.1);
  }

  useSkill(slot) {
    const abilities = getClassAbilities(this.profession);
    const ability = abilities.find(a => a.slot === slot);
    if (!ability || this.skillCooldowns[slot] > 0) return;
    if (ability.manaCost && this.mp < ability.manaCost) return;
    
    this.mp -= ability.manaCost;
    this.skillCooldowns[slot] = ability.cooldown;
    
    // Execute skill effect
    switch (ability.effect) {
      case 'heal':
        this.hp = Math.min(this.maxHp, this.hp + this.maxHp * ability.healPercent);
        break;
      case 'light_damage':
      case 'fire_damage':
      case 'dark_damage':
        // AoE damage
        game.entities.forEach(e => {
          if (e.dead) return;
          const dist = Math.sqrt((e.x - this.x) ** 2 + (e.y - this.y) ** 2);
          if (dist < ability.area) {
            this.dealDamage(e, this.damage * ability.damage, false);
          }
        });
        break;
    }
    
    AudioSys.playSFX('skill', 440, 0.2);
  }

  usePotion(type) {
    if (!game.inventory) return;
    
    const itemId = type === 'health' ? 'health_potion' : 'mana_potion';
    if (game.inventory.removeItem(itemId, 1)) {
      if (type === 'health') {
        this.hp = Math.min(this.maxHp, this.hp + 50);
        AudioSys.playSFX('pickup', 880, 0.15);
      } else {
        this.mp = Math.min(this.maxMp, this.mp + 30);
        AudioSys.playSFX('pickup', 660, 0.15);
      }
    }
  }

  dealDamage(enemy, amount, isCrit) {
    // Apply defense
    const defense = enemy.defense || 0;
    const actualDamage = Math.max(1, amount - defense * 0.5);
    
    enemy.currentHp -= actualDamage;
    
    // Visual feedback
    game.addDamageNumber(Math.round(actualDamage), enemy.x, enemy.y - 20, isCrit, isCrit ? '#ff4444' : '#fff');
    
    if (isCrit) {
      AudioSys.playSFX('crit', 660, 0.15);
    } else {
      AudioSys.playSFX('hit', 400, 0.1);
    }
    
    // Check death
    if (enemy.currentHp <= 0 && !enemy.dead) {
      enemy.dead = true;
      this.gainExp(enemy.exp);
      this.gainGold(randRange(enemy.goldMin, enemy.goldMax));
      
      // Drop loot
      if (enemy.drops) {
        enemy.drops.forEach(drop => {
          if (randChance(drop.chance)) {
            const qty = drop.qtyMax ? randRange(drop.qtyMin, drop.qtyMax) : 1;
            game.inventory.addItem(drop.itemId, qty);
          }
        });
      }
    }
  }

  gainExp(amount) {
    this.exp += amount;
    while (this.exp >= this.expToLevel) {
      this.exp -= this.expToLevel;
      this.levelUp();
    }
  }

  levelUp() {
    this.level++;
    this.expToLevel = Math.floor(this.expToLevel * 1.5);
    this.maxHp += 20;
    this.maxMp += 10;
    this.hp = this.maxHp;
    this.mp = this.maxMp;
    this.damage += 2;
    this.defense += 1;
    
    game.addDamageNumber('LEVEL UP!', this.x, this.y - 40, true, '#ffd700');
    AudioSys.playSFX('pickup', 523, 0.3);
  }

  gainGold(amount) {
    this.gold += amount;
  }

  respawn(x, y) {
    this.x = x;
    this.y = y;
    this.hp = this.maxHp;
    this.mp = this.maxMp;
    this.dead = false;
    this.comboIndex = 0;
  }

  render(ctx, camera) {
    // Use new high-fidelity renderer with equipment visualization
    Draw.drawPlayer(ctx, this, camera);
    
    ctx.save();
    ctx.translate(this.x - camera.x + 960, this.y - camera.y + 540);
    
    // Draw i-frame effect
    if (this.iframes > 0) {
      ctx.globalAlpha = 0.5 + Math.sin(Date.now() * 0.02) * 0.3;
      Draw.circle(ctx, 0, 0, 25, null, '#00ffff', 2);
      ctx.globalAlpha = 1;
    }
    
    ctx.restore();
  }
}
