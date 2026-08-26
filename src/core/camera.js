/* Emberveil — Camera System */
class Camera {
  constructor() {
    this.x = 0;
    this.y = 0;
    this.zoom = 1;
    this.shakeIntensity = 0;
    this.shakeDuration = 0;
    this.targetX = 0;
    this.targetY = 0;
    this.smoothing = 0.1;
  }

  follow(target, canvasWidth, canvasHeight) {
    this.targetX = target.x - canvasWidth / 2 / this.zoom;
    this.targetY = target.y - canvasHeight / 2 / this.zoom;
    
    // Smooth camera movement
    this.x += (this.targetX - this.x) * this.smoothing;
    this.y += (this.targetY - this.y) * this.smoothing;
  }

  apply(ctx, canvasWidth, canvasHeight) {
    ctx.save();
    
    // Apply zoom from center
    ctx.translate(canvasWidth / 2, canvasHeight / 2);
    ctx.scale(this.zoom, this.zoom);
    ctx.translate(-canvasWidth / 2, -canvasHeight / 2);
    
    // Apply shake
    let shakeX = 0, shakeY = 0;
    if (this.shakeDuration > 0) {
      shakeX = (Math.random() - 0.5) * 2 * this.shakeIntensity;
      shakeY = (Math.random() - 0.5) * 2 * this.shakeIntensity;
      this.shakeDuration -= 1/60;
      if (this.shakeDuration <= 0) {
        this.shakeIntensity = 0;
      }
    }
    
    ctx.translate(-this.x + shakeX, -this.y + shakeY);
  }

  reset(ctx, canvasWidth, canvasHeight) {
    ctx.restore();
  }

  shake(intensity, duration) {
    this.shakeIntensity = intensity;
    this.shakeDuration = duration;
  }

  setZoom(zoom) {
    this.zoom = Math.max(0.5, Math.min(2, zoom));
  }

  getBounds(canvasWidth, canvasHeight) {
    return {
      x: this.x,
      y: this.y,
      width: canvasWidth / this.zoom,
      height: canvasHeight / this.zoom
    };
  }

  isInView(x, y, margin = 100, canvasWidth, canvasHeight) {
    const bounds = this.getBounds(canvasWidth, canvasHeight);
    return x > bounds.x - margin && 
           x < bounds.x + bounds.width + margin &&
           y > bounds.y - margin && 
           y < bounds.y + bounds.height + margin;
  }
}
