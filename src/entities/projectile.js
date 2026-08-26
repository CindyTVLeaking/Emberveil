/* Emberveil — Projectile Entity */
class Projectile extends Entity {
  constructor(x, y, vx, vy, damage, owner, type = 'basic') {
    super(x, y);
    this.vx = vx;
    this.vy = vy;
    this.damage = damage;
    this.owner = owner; // 'player' or 'enemy'
    this.type = type;
    this.speed = Math.sqrt(vx * vx + vy * vy);
    this.lifetime = 3;
    this.size = 8;
    
    switch (type) {
      case 'arrow':
        this.size = 6;
        this.color = '#8b4513';
        break;
      case 'fireball':
        this.size = 12;
        this.color = '#ff4500';
        break;
      case 'ice_shard':
        this.size = 8;
        this.color = '#00ffff';
        break;
      case 'shadow_orb':
        this.size = 10;
        this.color = '#4b0082';
        break;
      default:
        this.color = '#fff';
    }
  }

  update(dt, world, player) {
    // Move
    this.x += this.vx * dt;
    this.y += this.vy * dt;
    
    // Lifetime
    this.lifetime -= dt;
    if (this.lifetime <= 0) {
      this.dead = true;
      return;
    }
    
    // World collision
    if (world) {
      const tileX = Math.floor(this.x / CONFIG.TILE_SIZE);
      const tileY = Math.floor(this.y / CONFIG.TILE_SIZE);
      if (world.isSolid(tileX, tileY)) {
        this.dead = true;
        return;
      }
    }
    
    // Hit detection
    if (this.owner === 'player') {
      // Check enemy hits
      game.entities.forEach(e => {
        if (e.dead || e instanceof Player) return;
        if (this.collidesWith(e)) {
          this.onHit(e);
        }
      });
    } else {
      // Check player hit
      if (player && !player.dead && this.collidesWith(player)) {
        this.onHit(player);
      }
    }
  }

  onHit(target) {
    this.dead = true;
    
    if (target.takeDamage) {
      target.takeDamage(this.damage, this.x, this.y);
    } else if (target.hp !== undefined) {
      // Direct HP modification for player
      target.hp -= this.damage;
      target.iframes = 0.1;
    }
    
    // Impact effect
    for (let i = 0; i < 5; i++) {
      game.addParticle({
        x: this.x,
        y: this.y,
        vx: randFloat(-100, 100),
        vy: randFloat(-100, 100),
        size: randFloat(2, 5),
        color: this.color,
        shape: 'circle',
        life: 1,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.life -= dt * 3;
        }
      });
    }
    
    AudioSys.playSFX('hit', 400, 0.08);
  }

  render(ctx, camera) {
    if (!this.isInView(camera)) return;
    
    ctx.save();
    ctx.translate(this.x - camera.x + 960, this.y - camera.y + 540);
    
    // Draw projectile based on type
    switch (this.type) {
      case 'arrow':
        const angle = Math.atan2(this.vy, this.vx);
        ctx.rotate(angle);
        Draw.line(ctx, -10, 0, 10, 0, this.color, 2);
        Draw.polygon(ctx, [{x: 10, y: 0}, {x: 5, y: -3}, {x: 5, y: 3}], this.color);
        break;
        
      case 'fireball':
        Draw.circle(ctx, 0, 0, this.size, `rgba(255, 69, 0, 0.8)`, '#ff4500', 2);
        // Trail
        for (let i = 1; i < 4; i++) {
          const trailX = -this.vx * i * 0.02;
          const trailY = -this.vy * i * 0.02;
          Draw.circle(ctx, trailX, trailY, this.size * (1 - i/4), `rgba(255, 69, 0, ${0.5 - i*0.1})`);
        }
        break;
        
      case 'ice_shard':
        Draw.polygon(ctx, [
          {x: -8, y: 0}, {x: 0, y: -6}, {x: 8, y: 0}, {x: 0, y: 6}
        ], 'rgba(0, 255, 255, 0.7)', '#00ffff', 2);
        break;
        
      default:
        Draw.circle(ctx, 0, 0, this.size, this.color);
    }
    
    ctx.restore();
  }
}
