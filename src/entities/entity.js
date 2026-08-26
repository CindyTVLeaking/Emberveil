/* Emberveil — Base Entity Class */
class Entity {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.vx = 0;
    this.vy = 0;
    this.size = 20;
    this.dead = false;
    this.iframes = 0;
  }

  update(dt, world, player) {}

  render(ctx, camera) {}

  takeDamage(amount, fromX, fromY) {
    if (this.iframes > 0) return false;
    
    // Apply knockback
    const angle = Math.atan2(this.y - fromY, this.x - fromX);
    this.vx += Math.cos(angle) * CONFIG.KNOCKBACK_BASE;
    this.vy += Math.sin(angle) * CONFIG.KNOCKBACK_BASE;
    
    return true;
  }

  distanceTo(other) {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    return Math.sqrt(dx * dx + dy * dy);
  }

  collidesWith(other) {
    const dx = this.x - other.x;
    const dy = this.y - other.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < (this.size + other.size) / 2;
  }

  isInView(camera, margin = 50) {
    const bounds = camera.getBounds(1920, 1080);
    return this.x > bounds.x - margin &&
           this.x < bounds.x + bounds.width + margin &&
           this.y > bounds.y - margin &&
           this.y < bounds.y + bounds.height + margin;
  }
}
