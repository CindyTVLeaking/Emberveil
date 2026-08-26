/* Emberveil — Enemy Entity */
class Enemy extends Entity {
  constructor(type, x, y) {
    super(x, y);
    const template = createEnemy(type, x, y);
    Object.assign(this, template);
    this.aiState = 'idle';
    this.aiTimer = 0;
    this.aggroRange = 300;
    this.attackRange = this.size + 25;
  }

  update(dt, world, player) {
    if (this.dead) return;
    
    // Update status effects
    if (this.stunned > 0) this.stunned -= dt;
    if (this.slowed > 0) this.slowed -= dt;
    if (this.burning > 0) {
      this.burning -= dt;
      this.currentHp -= this.damage * 0.1 * dt;
    }
    
    // Animation
    this.animFrame += dt * 10;
    
    // Check death
    if (this.currentHp <= 0) {
      this.dead = true;
      return;
    }
    
    // AI
    if (player && !player.dead) {
      const distToPlayer = this.distanceTo(player);
      
      // Aggro check
      if (distToPlayer < this.aggroRange) {
        this.aggro = true;
      }
      
      if (this.aggro) {
        this.updateAI(dt, player, world);
      } else {
        // Idle behavior
        this.aiTimer -= dt;
        if (this.aiTimer <= 0) {
          // Random wander
          const angle = randFloat(0, Math.PI * 2);
          this.vx = Math.cos(angle) * this.speed * 0.3;
          this.vy = Math.sin(angle) * this.speed * 0.3;
          this.aiTimer = randFloat(1, 3);
        }
      }
    }
    
    // Apply velocity
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    
    // Friction
    this.vx *= 0.95;
    this.vy *= 0.95;
    
    // World bounds
    if (world) {
      const tileX = Math.floor(this.x / CONFIG.TILE_SIZE);
      const tileY = Math.floor(this.y / CONFIG.TILE_SIZE);
      if (world.isSolid(tileX, tileY)) {
        this.vx *= -0.5;
        this.vy *= -0.5;
      }
    }
    
    // I-frames
    if (this.iframes > 0) this.iframes -= dt;
  }

  updateAI(dt, player, world) {
    const dx = player.x - this.x;
    const dy = player.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const angle = Math.atan2(dy, dx);
    
    let speed = this.speed;
    if (this.slowed > 0) speed *= 0.5;
    if (this.stunned > 0) {
      speed = 0;
    }
    
    switch (this.behavior) {
      case 'chase':
        // Move directly toward player
        if (dist > this.attackRange) {
          this.vx += Math.cos(angle) * speed * dt * 5;
          this.vy += Math.sin(angle) * speed * dt * 5;
        } else {
          // Attack
          this.tryAttack(dt, player);
        }
        break;
        
      case 'kite':
        // Keep distance and attack
        if (dist > this.attackRange + 50) {
          this.vx += Math.cos(angle) * speed * dt * 5;
          this.vy += Math.sin(angle) * speed * dt * 5;
        } else if (dist < this.attackRange - 30) {
          // Back away
          this.vx -= Math.cos(angle) * speed * dt * 5;
          this.vy -= Math.sin(angle) * speed * dt * 5;
        }
        this.tryAttack(dt, player);
        break;
        
      case 'charge':
        // Charge at player periodically
        this.aiTimer -= dt;
        if (this.aiTimer <= 0 && dist < 200) {
          // Charge!
          this.vx = Math.cos(angle) * (this.chargeSpeed || speed * 2);
          this.vy = Math.sin(angle) * (this.chargeSpeed || speed * 2);
          this.aiTimer = 2;
        } else if (dist > this.attackRange) {
          this.vx += Math.cos(angle) * speed * dt * 3;
          this.vy += Math.sin(angle) * speed * dt * 3;
        }
        break;
        
      case 'suicide':
        // Run at player and explode
        this.vx += Math.cos(angle) * speed * dt * 5;
        this.vy += Math.sin(angle) * speed * dt * 5;
        
        if (dist < this.explosionRadius) {
          // Explode!
          this.explode(player, game.entities);
          this.dead = true;
        }
        break;
        
      case 'tank':
        // Slow but tough
        if (dist > this.attackRange) {
          this.vx += Math.cos(angle) * speed * dt * 2;
          this.vy += Math.sin(angle) * speed * dt * 2;
        } else {
          this.tryAttack(dt, player);
        }
        break;
        
      case 'phase':
        // Teleport occasionally
        if (randChance(this.phaseChance * dt)) {
          this.x += randFloat(-100, 100);
          this.y += randFloat(-100, 100);
        }
        if (dist > this.attackRange) {
          this.vx += Math.cos(angle) * speed * dt * 4;
          this.vy += Math.sin(angle) * speed * dt * 4;
        }
        break;
        
      case 'teleport':
        // Teleport and attack
        this.aiTimer -= dt;
        if (this.aiTimer <= 0) {
          this.x = player.x + randFloat(-80, 80);
          this.y = player.y + randFloat(-80, 80);
          this.aiTimer = randFloat(2, 4);
        }
        if (dist < this.attackRange + 50) {
          this.tryAttack(dt, player);
        }
        break;
        
      default:
        // Default chase
        if (dist > this.attackRange) {
          this.vx += Math.cos(angle) * speed * dt * 3;
          this.vy += Math.sin(angle) * speed * dt * 3;
        } else {
          this.tryAttack(dt, player);
        }
    }
  }

  tryAttack(dt, player) {
    this.attackCooldown -= dt;
    if (this.attackCooldown <= 0) {
      // Attack player
      const dist = this.distanceTo(player);
      if (dist < this.attackRange + 20) {
        // Hit!
        if (player.iframes <= 0) {
          const damage = Math.max(1, this.damage - player.defense * 0.3);
          player.hp -= damage;
          player.iframes = 0.1;
          
          // Knockback player
          const angle = Math.atan2(player.y - this.y, player.x - this.x);
          player.vx += Math.cos(angle) * 50;
          player.vy += Math.sin(angle) * 50;
          
          AudioSys.playSFX('damage', 150, 0.1);
        }
        
        this.attackCooldown = randFloat(1, 2);
      }
    }
  }

  explode(player, entities) {
    // Area damage
    entities.forEach(e => {
      if (e === this) return;
      const dist = Math.sqrt((e.x - this.x) ** 2 + (e.y - this.y) ** 2);
      if (dist < this.explosionRadius) {
        if (e.takeDamage) {
          e.takeDamage(this.damage * 2, this.x, this.y);
        }
      }
    });
    
    // Visual
    for (let i = 0; i < 20; i++) {
      game.addParticle({
        x: this.x,
        y: this.y,
        vx: randFloat(-200, 200),
        vy: randFloat(-200, 200),
        size: randFloat(3, 8),
        color: '#ff6347',
        shape: 'circle',
        life: 1,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.life -= dt * 2;
        }
      });
    }
    
    AudioSys.playSFX('hit', 200, 0.3);
    game.camera.shake(5, 0.2);
  }

  render(ctx, camera) {
    if (!this.isInView(camera)) return;
    
    ctx.save();
    ctx.translate(this.x - camera.x + 960, this.y - camera.y + 540);
    
    // Draw enemy with high-fidelity renderer
    Draw.drawEnemy(ctx, this.id, 0, 0, this.scale || 1, this.animFrame);
    
    // Health bar
    const hpPercent = this.currentHp / this.maxHp;
    ctx.fillStyle = '#333';
    ctx.fillRect(-20, -this.size - 15, 40, 6);
    ctx.fillStyle = hpPercent > 0.5 ? '#00ff00' : hpPercent > 0.25 ? '#ffff00' : '#ff0000';
    ctx.fillRect(-20, -this.size - 15, 40 * hpPercent, 6);
    
    // Elite indicator
    if (this.eliteAffix) {
      Draw.circle(ctx, 0, 0, this.size + 5, null, '#ff00ff', 2);
    }
    
    ctx.restore();
  }
}
