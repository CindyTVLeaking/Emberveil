/* Emberveil — Boss Entity */
class Boss extends Entity {
  constructor(type, x, y) {
    super(x, y);
    const template = createBoss(type, x, y);
    Object.assign(this, template);
    this.attackRange = this.size + 40;
    this.aggro = true;
  }

  update(dt, world, player) {
    if (this.dead) return;
    
    // Update phase
    const hpPercent = this.currentHp / this.maxHp;
    let targetPhase = 0;
    for (let i = this.phases.length - 1; i >= 0; i--) {
      if (hpPercent <= this.phases[i].hpPercent) {
        targetPhase = i;
      }
    }
    this.phaseIndex = targetPhase;
    
    // Animation pulse
    this.animFrame += dt * 5;
    
    // Attack logic
    this.attackTimer -= dt;
    if (this.attackTimer <= 0 && player && !player.dead) {
      this.performAttack(player);
    }
    
    // Move toward player slowly
    if (player) {
      const dx = player.x - this.x;
      const dy = player.y - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist > this.attackRange) {
        const angle = Math.atan2(dy, dx);
        this.x += Math.cos(angle) * this.speed * dt;
        this.y += Math.sin(angle) * this.speed * dt;
      }
    }
    
    // Check death
    if (this.currentHp <= 0) {
      this.dead = true;
      this.onDeath();
    }
    
    // I-frames
    if (this.iframes > 0) this.iframes -= dt;
  }

  performAttack(player) {
    const phase = this.phases[this.phaseIndex];
    const availableAttacks = phase.attacks;
    const attackType = randPick(availableAttacks);
    
    this.currentAttack = attackType;
    this.telegraphTimer = 1.5; // Warning time
    
    setTimeout(() => {
      if (this.dead) return;
      
      switch (attackType) {
        case 'vine_whip':
        case 'slam':
        case 'void_strike':
          // Cone/line attack in front of boss
          this.doConeAttack(player);
          break;
          
        case 'thorn_spike':
        case 'meteor':
        case 'shadow_orb':
          // Targeted circle AoE
          this.doCircleAttack(player);
          break;
          
        case 'root_grab':
        case 'fire_breath':
        case 'blink_attack':
          // Line attack
          this.doLineAttack(player);
          break;
          
        case 'seed_burst':
        case 'eruption':
        case 'void_eruption':
          // Multiple circles around arena
          this.doBurstAttack();
          break;
          
        case 'summon_minions':
          // Spawn enemies
          for (let i = 0; i < 3; i++) {
            const angle = (i / 3) * Math.PI * 2;
            const ex = this.x + Math.cos(angle) * 100;
            const ey = this.y + Math.sin(angle) * 100;
            game.spawnEnemy('specter', ex, ey);
          }
          break;
      }
      
      this.attackTimer = randFloat(2, 4);
    }, this.telegraphTimer * 1000);
    
    this.attackTimer = randFloat(3, 5);
  }

  doConeAttack(player) {
    const angle = Math.atan2(player.y - this.y, player.x - this.x);
    
    // Telegraph
    DrawTelegraph('cone', this.x, this.y, angle, 200, true);
    
    setTimeout(() => {
      // Hit check
      game.entities.forEach(e => {
        if (e.dead || e === this) return;
        const dx = e.x - this.x;
        const dy = e.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const eAngle = Math.atan2(dy, dx);
        const angleDiff = Math.abs(eAngle - angle);
        
        if (dist < 200 && angleDiff < Math.PI / 6) {
          e.takeDamage(this.damage, this.x, this.y);
        }
      });
      
      AudioSys.playSFX('hit', 150, 0.3);
      game.camera.shake(8, 0.3);
    }, 1500);
  }

  doCircleAttack(player) {
    const tx = player.x;
    const ty = player.y;
    
    // Telegraph
    setTimeout(() => {
      // Impact
      game.entities.forEach(e => {
        if (e.dead) return;
        const dist = Math.sqrt((e.x - tx) ** 2 + (e.y - ty) ** 2);
        if (dist < 80) {
          e.takeDamage(this.damage, tx, ty);
        }
      });
      
      AudioSys.playSFX('hit', 100, 0.4);
      game.camera.shake(10, 0.4);
    }, 1500);
  }

  doLineAttack(player) {
    const angle = Math.atan2(player.y - this.y, player.x - this.x);
    const length = 300;
    
    setTimeout(() => {
      game.entities.forEach(e => {
        if (e.dead) return;
        const dx = e.x - this.x;
        const dy = e.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const eAngle = Math.atan2(dy, dx);
        const angleDiff = Math.abs(eAngle - angle);
        
        if (dist < length && angleDiff < 0.3) {
          e.takeDamage(this.damage, this.x, this.y);
        }
      });
      
      AudioSys.playSFX('hit', 120, 0.3);
    }, 1500);
  }

  doBurstAttack() {
    const positions = [];
    for (let i = 0; i < 5; i++) {
      positions.push({
        x: this.x + randFloat(-150, 150),
        y: this.y + randFloat(-150, 150)
      });
    }
    
    setTimeout(() => {
      positions.forEach(pos => {
        game.entities.forEach(e => {
          if (e.dead) return;
          const dist = Math.sqrt((e.x - pos.x) ** 2 + (e.y - pos.y) ** 2);
          if (dist < 60) {
            e.takeDamage(this.damage * 0.8, pos.x, pos.y);
          }
        });
      });
      
      AudioSys.playSFX('hit', 100, 0.5);
      game.camera.shake(12, 0.5);
    }, 1500);
  }

  onDeath() {
    AudioSys.playSFX('death', 100, 0.8);
    game.camera.shake(15, 0.5);
    
    // Drop loot
    if (this.drops) {
      this.drops.forEach(drop => {
        if (randChance(drop.chance)) {
          const qty = drop.qtyMax ? randRange(drop.qtyMin, drop.qtyMax) : 1;
          game.inventory.addItem(drop.itemId, qty);
        }
      });
    }
    
    // Give exp and gold
    if (game.player) {
      game.player.gainExp(this.exp);
      game.player.gainGold(randRange(this.goldMin, this.goldMax));
    }
    
    // Death particles
    for (let i = 0; i < 50; i++) {
      game.addParticle({
        x: this.x,
        y: this.y,
        vx: randFloat(-300, 300),
        vy: randFloat(-300, 300),
        size: randFloat(5, 15),
        color: '#ff00ff',
        shape: 'circle',
        life: 1,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.life -= dt;
        }
      });
    }
  }

  render(ctx, camera) {
    if (!this.isInView(camera, 100)) return;
    
    ctx.save();
    ctx.translate(this.x - camera.x + 960, this.y - camera.y + 540);
    
    // Draw boss with high-fidelity renderer and phase effects
    Draw.drawBoss(ctx, this.id, 0, 0, this.scale || 1.5, this.phaseIndex);
    
    // Boss health bar (large)
    const barWidth = 300;
    const barHeight = 20;
    const hpPercent = this.currentHp / this.maxHp;
    
    ctx.fillStyle = '#333';
    ctx.fillRect(-barWidth/2, -this.size - 40, barWidth, barHeight);
    
    // Phase colors
    const gradient = ctx.createLinearGradient(-barWidth/2, 0, barWidth/2, 0);
    gradient.addColorStop(0, '#ff0000');
    gradient.addColorStop(0.5, '#ff8800');
    gradient.addColorStop(1, '#ffff00');
    ctx.fillStyle = gradient;
    ctx.fillRect(-barWidth/2, -this.size - 40, barWidth * hpPercent, barHeight);
    
    // Border
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(-barWidth/2, -this.size - 40, barWidth, barHeight);
    
    // Name
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 16px ' + CONFIG.FONT_MAIN;
    ctx.textAlign = 'center';
    ctx.fillText(`${this.name} (Phase ${this.phaseIndex + 1})`, 0, -this.size - 50);
    
    ctx.restore();
  }
}

// Helper for telegraphs (would be integrated into effects system)
function DrawTelegraph(type, x, y, angle, size, warning) {
  // This would draw to a temporary layer
  // For now, just a placeholder
}
