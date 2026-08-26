/* Emberveil — NPC Entity */
class NPC extends Entity {
  constructor(x, y, type, name, dialogue) {
    super(x, y);
    this.npcType = type;
    this.name = name || 'Villager';
    this.dialogue = dialogue || ['Hello there!', 'Stay safe out there.'];
    this.currentLine = 0;
    this.size = 25;
  }

  update(dt, world, player) {
    // Simple idle animation
    this.animFrame = Math.sin(Date.now() * 0.003) * 2;
  }

  interact(player) {
    const line = this.dialogue[this.currentLine % this.dialogue.length];
    this.currentLine++;
    return line;
  }

  render(ctx, camera) {
    if (!this.isInView(camera)) return;
    
    ctx.save();
    ctx.translate(this.x - camera.x + 960, this.y - camera.y + 540);
    
    // Draw NPC (simple humanoid)
    Draw.drawBody(ctx, '#8b7355', 1);
    
    // Name tag
    ctx.fillStyle = '#ffd700';
    ctx.font = 'bold 14px ' + CONFIG.FONT_MAIN;
    ctx.textAlign = 'center';
    ctx.fillText(this.name, 0, -40);
    
    // Interaction indicator
    if (player && player.distanceTo(this) < 60) {
      ctx.fillStyle = '#fff';
      ctx.font = '12px ' + CONFIG.FONT_MAIN;
      ctx.fillText('[F] Talk', 0, 35);
    }
    
    ctx.restore();
  }
}
