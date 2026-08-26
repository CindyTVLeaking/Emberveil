/* Emberveil — HIGH FIDELITY Vector Art Drawing System */
const Draw = {
  // Premium Color Palettes
  colors: {
    common: ['#b0b0b0', '#d0d0d0'],
    magic: ['#4facfe', '#00f2fe'],
    rare: ['#a18cd1', '#fbc2eb'],
    epic: ['#ff9a9e', '#fecfef'],
    legendary: ['#f6d365', '#fda085'],
    set: ['#84fab0', '#8fd3f4'],
    dark: ['#434343', '#000000'],
    fire: ['#ff416c', '#ff4b2b'],
    ice: ['#00c6ff', '#0072ff'],
    void: ['#cc2b5e', '#753a88'],
    holy: ['#fff5e6', '#ffd700']
  },

  // Basic shapes with glow support
  circle(ctx, x, y, radius, fillStyle, strokeStyle = null, lineWidth = 1, glow = false) {
    ctx.save();
    if (glow && fillStyle) {
      ctx.shadowBlur = 15;
      ctx.shadowColor = fillStyle;
    }
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    if (fillStyle) {
      // Gradient fill for premium look
      const grad = ctx.createRadialGradient(x, y, radius * 0.2, x, y, radius);
      grad.addColorStop(0, this.lighten(fillStyle, 40));
      grad.addColorStop(1, fillStyle);
      ctx.fillStyle = grad;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  },

  ellipse(ctx, x, y, rx, ry, rotation, fillStyle, strokeStyle = null, lineWidth = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fillStyle) {
      const grad = ctx.createLinearGradient(-rx, -ry, rx, ry);
      grad.addColorStop(0, this.lighten(fillStyle, 20));
      grad.addColorStop(1, fillStyle);
      ctx.fillStyle = grad;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  },

  rect(ctx, x, y, w, h, fillStyle, strokeStyle = null, lineWidth = 1) {
    if (fillStyle) {
      const grad = ctx.createLinearGradient(x, y, x + w, y + h);
      grad.addColorStop(0, this.lighten(fillStyle, 15));
      grad.addColorStop(1, fillStyle);
      ctx.fillStyle = grad;
      ctx.fillRect(x, y, w, h);
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.strokeRect(x, y, w, h);
    }
  },

  roundedRect(ctx, x, y, w, h, r, fillStyle, strokeStyle = null, lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  },

  polygon(ctx, points, fillStyle, strokeStyle = null, lineWidth = 1) {
    if (points.length < 2) return;
    ctx.beginPath();
    ctx.moveTo(points[0].x, points[0].y);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i].x, points[i].y);
    }
    ctx.closePath();
    if (fillStyle) {
      ctx.fillStyle = fillStyle;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  },

  line(ctx, x1, y1, x2, y2, strokeStyle, lineWidth = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = strokeStyle;
    ctx.lineWidth = lineWidth;
    ctx.lineCap = 'round';
    ctx.stroke();
  },

  // Cone/telegraph with gradient
  cone(ctx, x, y, angle, radius, arcAngle, fillStyle, strokeStyle = null, lineWidth = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, radius, -arcAngle / 2, arcAngle / 2);
    ctx.closePath();
    if (fillStyle) {
      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      grad.addColorStop(0, fillStyle.replace(')', ', 0.6)').replace('rgba', 'rgba'));
      grad.addColorStop(1, fillStyle.replace(')', ', 0.1)').replace('rgba', 'rgba'));
      ctx.fillStyle = grad;
      ctx.fill();
    }
    if (strokeStyle) {
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  },

  // Get rarity color
  getRarityColor(rarity) {
    const map = {
      'common': this.colors.common[0],
      'magic': this.colors.magic[0],
      'rare': this.colors.rare[0],
      'epic': this.colors.epic[0],
      'legendary': this.colors.legendary[0],
      'set': this.colors.set[0]
    };
    return map[rarity] || this.colors.common[0];
  },

  // Lighten hex color helper
  lighten(color, percent) {
    if (!color || color.startsWith('rgba')) return color;
    try {
      const num = parseInt(color.replace("#",""),16);
      const amt = Math.round(2.55 * percent);
      const R = (num >> 16) + amt;
      const B = (num >> 8 & 0x00FF) + amt;
      const G = (num & 0x0000FF) + amt;
      return "#" + (0x1000000 + (R<255?R<1?0:R:255)*0x10000 + (B<255?B<1?0:B:255)*0x100 + (G<255?G<1?0:G:255)).toString(16).slice(1);
    } catch(e) {
      return color;
    }
  },

  // Darken hex color helper
  darken(color, percent) {
    return this.lighten(color, -percent);
  },

  // Draw weapon based on type and rarity with sockets
  drawWeapon(ctx, item, offsetX, offsetY, angle, isBack = false) {
    ctx.save();
    ctx.translate(offsetX, offsetY);
    ctx.rotate(angle + (isBack ? -0.3 : 0.3));

    const color = this.getRarityColor(item.rarity);
    const glow = item.rarity === 'legendary' || item.rarity === 'set';
    
    if (glow) {
      ctx.shadowBlur = 10;
      ctx.shadowColor = color;
    }

    const type = (item.type || '').toLowerCase();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;

    if (type.includes('sword') || type.includes('blade')) {
      // Blade
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -3);
      ctx.lineTo(25, -5);
      ctx.lineTo(25, 5);
      ctx.lineTo(0, 3);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Hilt
      ctx.fillStyle = '#gold';
      ctx.fillRect(-3, -7, 6, 14);
      // Gem in hilt
      if (item.sockets && item.sockets[0]) {
        this.circle(ctx, 0, 0, 4, item.sockets[0].color, null, 0, true);
      }
    } else if (type.includes('axe')) {
      // Head
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(12, 0, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Handle
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(-15, -3, 25, 6);
    } else if (type.includes('hammer') || type.includes('mace')) {
      // Head
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.rect(-10, -10, 20, 20);
      ctx.fill();
      ctx.stroke();
      // Handle
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(-15, -3, 15, 6);
    } else if (type.includes('staff') || type.includes('rod')) {
      // Long shaft
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(-35, -3, 70, 6);
      // Gem head
      this.circle(ctx, 35, 0, 8, color, null, 0, true);
    } else if (type.includes('bow')) {
      ctx.strokeStyle = color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, 0, 25, -Math.PI/2, Math.PI/2);
      ctx.stroke();
      // String
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, -25);
      ctx.lineTo(0, 25);
      ctx.stroke();
    } else if (type.includes('dagger')) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(0, -2);
      ctx.lineTo(15, -4);
      ctx.lineTo(15, 4);
      ctx.lineTo(0, 2);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (type.includes('wand')) {
      ctx.fillStyle = '#8B4513';
      ctx.fillRect(-20, -2, 40, 4);
      this.circle(ctx, 20, 0, 5, color, null, 0, true);
    } else {
      // Default weapon
      ctx.fillStyle = color;
      ctx.fillRect(-10, -3, 25, 6);
    }

    // Socket gems visualization
    if (item.sockets) {
      item.sockets.forEach((gem, i) => {
        if (gem) {
          const gx = 10 + (i * 6);
          this.circle(ctx, gx, 0, 3, gem.color, null, 0, true);
        }
      });
    }

    ctx.restore();
  },

  // Draw armor piece
  drawArmorPiece(ctx, item, x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const color = this.getRarityColor(item.rarity);
    const glow = item.rarity === 'legendary' || item.rarity === 'set';
    
    if (glow) {
      ctx.shadowBlur = 8;
      ctx.shadowColor = color;
    }

    const type = (item.type || '').toLowerCase();
    
    if (type.includes('helmet') || type.includes('helm') || type.includes('cap') || type.includes('hood')) {
      // Helmet shape
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, 12, 0, Math.PI * 2);
      ctx.fill();
      // Visor
      ctx.fillStyle = '#111';
      ctx.fillRect(3, -3, 8, 6);
    } else if (type.includes('chest') || type.includes('armor') || type.includes('robe') || type.includes('coat')) {
      // Chest piece
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-15, -12, 30, 24, 4);
      ctx.fill();
      // Detail lines
      ctx.strokeStyle = this.lighten(color, 20);
      ctx.lineWidth = 2;
      ctx.strokeRect(-12, -9, 24, 18);
    } else if (type.includes('glove') || type.includes('gauntlet')) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-8, -6, 16, 12, 3);
      ctx.fill();
    } else if (type.includes('boot') || type.includes('greave')) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.roundRect(-6, -10, 12, 20, 2);
      ctx.fill();
    } else if (type.includes('shield')) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(0, 0, 15, 20, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = this.lighten(color, 20);
      ctx.lineWidth = 2;
      ctx.stroke();
    }

    ctx.restore();
  },

  // High-Fidelity Player Model with Equipped Gear
  drawPlayer(ctx, entity, camera) {
    const x = entity.x - camera.x;
    const y = entity.y - camera.y;
    const angle = entity.angle;
    const scale = entity.scale || 1;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Equipment
    const weapon = entity.equipment?.weapon;
    const armor = entity.equipment?.armor;
    const helmet = entity.equipment?.helmet;
    const gloves = entity.equipment?.gloves;
    const boots = entity.equipment?.boots;

    // 1. Draw Weapon (Back layer for two-handed)
    if (weapon && (weapon.type || '').includes('staff')) {
      this.drawWeapon(ctx, weapon, -15, 0, 0, true);
    }

    // 2. Body Base
    this.drawBody(ctx, entity.skinColor || '#ffdbac', scale);

    // 3. Armor Layers
    if (armor) {
      this.drawArmorPiece(ctx, armor, 0, 0, scale);
    }

    // 4. Helmet
    if (helmet) {
      this.drawArmorPiece(ctx, helmet, 0, -22 * scale, scale);
    }

    // 5. Gloves
    if (gloves) {
      ctx.save();
      ctx.scale(scale, scale);
      this.drawArmorPiece(ctx, gloves, -20, 5, 1);
      this.drawArmorPiece(ctx, gloves, 20, 5, 1);
      ctx.restore();
    }

    // 6. Boots
    if (boots) {
      ctx.save();
      ctx.scale(scale, scale);
      this.drawArmorPiece(ctx, boots, -8, 30, 1);
      this.drawArmorPiece(ctx, boots, 8, 30, 1);
      ctx.restore();
    }

    // 7. Weapon (Front layer for one-handed)
    if (weapon && !(weapon.type || '').includes('staff')) {
      this.drawWeapon(ctx, weapon, 20, 5, 0, false);
    }

    // 8. Class-specific effects
    this.drawClassEffects(ctx, entity.profession, scale);

    // 9. Shield/Buff effects
    if (entity.shielding) {
      ctx.strokeStyle = '#00f2fe';
      ctx.lineWidth = 3;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(0, 0, 25 * scale, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    ctx.restore();
  },

  // Character body parts with better detail
  drawBody(ctx, color, scale = 1) {
    const s = scale;
    // Torso with gradient
    this.ellipse(ctx, 0, 0, 12 * s, 18 * s, 0, color, '#000', 2 * s);
    // Head
    this.circle(ctx, 0, -22 * s, 10 * s, '#ffdbac', '#000', 2 * s);
    // Legs
    this.line(ctx, -6 * s, 15 * s, -8 * s, 30 * s, '#000', 3 * s);
    this.line(ctx, 6 * s, 15 * s, 8 * s, 30 * s, '#000', 3 * s);
    // Arms
    this.line(ctx, -12 * s, -5 * s, -20 * s, 10 * s, '#000', 3 * s);
    this.line(ctx, 12 * s, -5 * s, 20 * s, 10 * s, '#000', 3 * s);
  },

  // Class-specific visual effects
  drawClassEffects(ctx, profession, scale) {
    switch (profession) {
      case 'archon':
        // Glowing wings
        this.ellipse(ctx, -15 * scale, -5 * scale, 8 * scale, 20 * scale, -0.3, 'rgba(255,215,0,0.4)', '#ffd700', 1);
        this.ellipse(ctx, 15 * scale, -5 * scale, 8 * scale, 20 * scale, 0.3, 'rgba(255,215,0,0.4)', '#ffd700', 1);
        break;
      case 'darktemplar':
        // Dark aura
        this.circle(ctx, 0, 0, 35 * scale, 'rgba(75,0,130,0.2)', '#4b0082', 2);
        break;
      case 'zealot':
        // Flame effect at feet
        this.polygon(ctx, [
          {x: -5 * scale, y: 25 * scale}, 
          {x: 0, y: 10 * scale}, 
          {x: 5 * scale, y: 25 * scale}
        ], 'rgba(255,69,0,0.5)', '#ff4500', 1);
        break;
      case 'machinist':
        // Mechanical arm detail
        this.rect(ctx, 15 * scale, 5 * scale, 10 * scale, 4 * scale, 'rgba(112,128,144,0.6)', '#505050', 1);
        break;
      case 'ghost':
        // Ethereal trail
        ctx.globalAlpha = 0.3;
        this.circle(ctx, -10 * scale, 10 * scale, 8 * scale, 'rgba(200,200,255,0.5)');
        ctx.globalAlpha = 1;
        break;
    }
  },

  // Enemy drawing with more detail
  drawEnemy(ctx, enemyType, x, y, scale = 1, animFrame = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    
    const bounce = Math.sin(animFrame * 0.15) * 2;
    
    switch (enemyType) {
      case 'chaser':
        this.circle(ctx, 0, bounce, 15, '#8b0000', '#000', 2);
        this.circle(ctx, -5, -3 + bounce, 4, '#ff0000');
        this.circle(ctx, 5, -3 + bounce, 4, '#ff0000');
        // Claws
        this.line(ctx, -10, 10 + bounce, -15, 20 + bounce, '#000', 2);
        this.line(ctx, 10, 10 + bounce, 15, 20 + bounce, '#000', 2);
        break;
      case 'ranged':
        this.rect(ctx, -12, -15 + bounce, 24, 30, '#556b2f', '#000', 2);
        this.line(ctx, 12, 0 + bounce, 25, 0 + bounce, '#8b4513', 3);
        this.circle(ctx, -8, -8 + bounce, 3, '#fff');
        break;
      case 'charger':
        this.ellipse(ctx, 0, bounce, 20, 12, 0, '#483d8b', '#000', 2);
        this.polygon(ctx, [{x: 15, y: -5 + bounce}, {x: 25, y: 0 + bounce}, {x: 15, y: 5 + bounce}], '#fff', '#000', 1);
        // Horns
        this.line(ctx, -15, -10 + bounce, -25, -15 + bounce, '#fff', 2);
        this.line(ctx, 15, -10 + bounce, 25, -15 + bounce, '#fff', 2);
        break;
      case 'bomber':
        this.circle(ctx, 0, bounce, 12, '#ff6347', '#000', 2);
        this.circle(ctx, 0, -8 + bounce, 6, '#ffa500', '#000', 1);
        // Bomb fuse
        this.line(ctx, 0, -14 + bounce, 0, -18 + bounce, '#ffa500', 2);
        this.circle(ctx, 0, -18 + bounce, 3, '#ff4500');
        break;
      case 'golem':
        this.rect(ctx, -18, -20 + bounce, 36, 40, '#696969', '#000', 3);
        this.circle(ctx, -8, -10 + bounce, 5, '#ffa500');
        this.circle(ctx, 8, -10 + bounce, 5, '#ffa500');
        // Stone cracks
        this.line(ctx, -10, -15 + bounce, -5, -5 + bounce, '#444', 2);
        this.line(ctx, 10, 10 + bounce, 15, 20 + bounce, '#444', 2);
        break;
      default:
        this.circle(ctx, 0, bounce, 15, '#808080', '#000', 2);
    }
    
    ctx.restore();
  },

  // Boss drawing with phases and effects
  drawBoss(ctx, bossType, x, y, scale = 1, phase = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    
    const pulse = 1 + Math.sin(Date.now() * 0.003) * 0.05;
    
    switch (bossType) {
      case 'thorn':
        // Thorn caller - plant boss
        this.circle(ctx, 0, 0, 50 * pulse, '#228b22', '#006400', 4);
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2 + Date.now() * 0.001;
          const tx = Math.cos(angle) * 45;
          const ty = Math.sin(angle) * 45;
          this.ellipse(ctx, tx, ty, 15, 8, angle, '#32cd32', '#006400', 2);
        }
        // Eyes
        this.circle(ctx, -15, -10, 8, '#ff0000', '#000', 2);
        this.circle(ctx, 15, -10, 8, '#ff0000', '#000', 2);
        break;
      case 'colossus':
        // Ashen Colossus
        this.rect(ctx, -40, -50, 80, 100, '#696969', '#000', 4);
        this.circle(ctx, -20, -30, 10, '#ff4500');
        this.circle(ctx, 20, -30, 10, '#ff4500');
        // Fire aura
        this.circle(ctx, 0, 0, 70 * pulse, 'rgba(255,69,0,0.2)');
        // Lava cracks
        this.line(ctx, -30, -40, -10, -20, '#ff4500', 3);
        this.line(ctx, 20, -30, 35, -10, '#ff4500', 3);
        break;
      case 'sovereign':
        // Hollow Sovereign
        this.circle(ctx, 0, 0, 45 * pulse, '#4b0082', '#000', 4);
        this.circle(ctx, 0, 0, 25, '#1a1a2e');
        // Void tendrils
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2 + Date.now() * 0.002;
          this.line(ctx, 
            Math.cos(angle) * 30, Math.sin(angle) * 30,
            Math.cos(angle) * 60, Math.sin(angle) * 60,
            '#9370db', 3
          );
        }
        // Crown
        this.polygon(ctx, [
          {x: -20, y: -40}, {x: -10, y: -55}, {x: 0, y: -45}, {x: 10, y: -55}, {x: 20, y: -40}
        ], '#ffd700', '#000', 2);
        break;
      case 'dragon':
        // Dragon Guardian
        this.ellipse(ctx, 0, 0, 60 * pulse, 30, 0, '#2f4f4f', '#000', 4);
        this.circle(ctx, -40, -15, 15, '#2f4f4f', '#000', 3);
        this.circle(ctx, -45, -18, 5, '#ff0000');
        // Wings
        this.ellipse(ctx, 10, -30, 30, 15, -0.5, '#2f4f4f', '#000', 2);
        this.ellipse(ctx, 10, 30, 30, 15, 0.5, '#2f4f4f', '#000', 2);
        break;
      case 'void':
        // Void Eternal - Final Boss
        this.circle(ctx, 0, 0, 55 * pulse, '#000000', '#4b0082', 5);
        this.circle(ctx, 0, 0, 35, '#1a0033');
        // Rotating rings
        for (let i = 0; i < 3; i++) {
          ctx.save();
          ctx.rotate(Date.now() * 0.001 * (i + 1));
          this.circle(ctx, 0, 0, 45 + i * 10, null, `hsl(${280 + i * 20}, 100%, 50%)`, 2);
          ctx.restore();
        }
        break;
    }
    
    ctx.restore();
  },

  // Telegraph indicators with gradients
  drawTelegraph(ctx, type, x, y, angle, size, warning = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    const alpha = warning ? 0.3 : 0.5;
    const color = warning ? `rgba(255,255,0,${alpha})` : `rgba(255,0,0,${alpha})`;
    const stroke = warning ? '#ffff00' : '#ff0000';
    
    switch (type) {
      case 'circle':
        this.circle(ctx, 0, 0, size, color, stroke, 3);
        break;
      case 'cone':
        this.cone(ctx, 0, 0, 0, size, Math.PI / 3, color, stroke, 3);
        break;
      case 'line':
        this.rect(ctx, -5, 0, 10, size, color, stroke, 3);
        break;
    }
    
    ctx.restore();
  },

  // Damage numbers with style
  drawDamageNumber(ctx, damage, x, y, isCrit = false, color = '#fff') {
    ctx.save();
    ctx.font = isCrit ? 'bold 28px Arial' : 'bold 18px Arial';
    ctx.fillStyle = color;
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 4;
    ctx.textAlign = 'center';
    ctx.shadowBlur = isCrit ? 10 : 0;
    ctx.shadowColor = color;
    ctx.strokeText(damage, x, y);
    ctx.fillText(damage, x, y);
    ctx.restore();
  },

  // Item icon with rarity border
  drawItemIcon(ctx, item, x, y, size = 32) {
    const rarityColor = this.getRarityColor(item.rarity);
    
    ctx.save();
    ctx.translate(x, y);
    
    // Background with gradient
    this.roundedRect(ctx, -size/2, -size/2, size, size, 4, '#2a2a2a', '#444', 2);
    
    // Rarity border glow
    if (item.rarity === 'legendary' || item.rarity === 'set') {
      ctx.shadowBlur = 8;
      ctx.shadowColor = rarityColor;
    }
    
    // Item symbol based on type
    ctx.fillStyle = rarityColor;
    ctx.strokeStyle = rarityColor;
    switch (item.type) {
      case 'weapon':
        this.line(ctx, -10, 10, 10, -10, rarityColor, 3);
        this.line(ctx, 5, -5, 12, 2, rarityColor, 3);
        break;
      case 'armor':
        this.roundedRect(ctx, -8, -10, 16, 20, 2, null, rarityColor, 2);
        break;
      case 'material':
        this.circle(ctx, 0, 0, 8, null, rarityColor, 2);
        break;
      case 'consumable':
        this.circle(ctx, 0, 0, 10, 'rgba(255,100,100,0.5)', '#ff6464', 2);
        break;
      case 'gem':
        this.circle(ctx, 0, 0, 8, item.color || rarityColor, null, 0, true);
        break;
      default:
        this.circle(ctx, 0, 0, 6, rarityColor);
    }
    
    ctx.restore();
  },

  // Particle with more shapes
  drawParticle(ctx, particle) {
    ctx.save();
    ctx.globalAlpha = particle.life;
    
    switch (particle.shape) {
      case 'circle':
        this.circle(ctx, particle.x, particle.y, particle.size, particle.color);
        break;
      case 'square':
        this.rect(ctx, particle.x - particle.size/2, particle.y - particle.size/2, particle.size, particle.size, particle.color);
        break;
      case 'spark':
        ctx.beginPath();
        ctx.moveTo(particle.x - particle.size, particle.y);
        ctx.lineTo(particle.x + particle.size, particle.y);
        ctx.moveTo(particle.x, particle.y - particle.size);
        ctx.lineTo(particle.x, particle.y + particle.size);
        ctx.strokeStyle = particle.color;
        ctx.lineWidth = 2;
        ctx.stroke();
        break;
      case 'triangle':
        this.polygon(ctx, [
          {x: particle.x, y: particle.y - particle.size},
          {x: particle.x - particle.size, y: particle.y + particle.size},
          {x: particle.x + particle.size, y: particle.y + particle.size}
        ], particle.color);
        break;
    }
    
    ctx.restore();
  },

  // Light source with better gradient
  drawLight(ctx, x, y, radius, intensity = 1) {
    ctx.save();
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
    gradient.addColorStop(0, `rgba(255,255,200,${0.3 * intensity})`);
    gradient.addColorStop(0.5, `rgba(255,255,150,${0.1 * intensity})`);
    gradient.addColorStop(1, 'rgba(255,255,100,0)');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  },

  // Lost-Ark Style Impact Effects
  drawImpact(ctx, x, y, intensity, color) {
    ctx.save();
    ctx.translate(x, y);
    
    // Shockwave rings
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.arc(0, 0, 10 + (i * 15), 0, Math.PI * 2);
      ctx.strokeStyle = color;
      ctx.globalAlpha = 0.6 - (i * 0.2);
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    // Radial lines
    ctx.rotate(Date.now() / 100);
    for (let i = 0; i < 8; i++) {
      ctx.rotate(Math.PI / 4);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(40, 0);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    
    ctx.restore();
  },

  // Dynamic Lighting Overlay
  drawLightingOverlay(ctx, lights, width, height) {
    ctx.save();
    // Create a dark overlay
    ctx.globalCompositeOperation = 'multiply';
    ctx.fillStyle = 'rgba(0, 0, 10, 0.6)';
    ctx.fillRect(0, 0, width, height);
    
    // Cut out lights
    ctx.globalCompositeOperation = 'destination-out';
    lights.forEach(light => {
      const grad = ctx.createRadialGradient(light.x, light.y, 10, light.x, light.y, light.r);
      grad.addColorStop(0, 'rgba(0,0,0,1)');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(light.x, light.y, light.r, 0, Math.PI*2);
      ctx.fill();
    });
    ctx.restore();
  },

  // High-Fidelity Environment Tiles with Blending
  drawTile(ctx, type, x, y, size, neighbors) {
    const cx = x + size / 2;
    const cy = y + size / 2;

    // Base Color
    let baseColor = '#2d5a27'; // Grass
    let detailColor = '#3e7a36';
    
    if (type === 'stone') { baseColor = '#555'; detailColor = '#666'; }
    if (type === 'dirt') { baseColor = '#5d4037'; detailColor = '#795548'; }
    if (type === 'sand') { baseColor = '#e6c288'; detailColor = '#f0d5a6'; }
    if (type === 'void') { baseColor = '#2a0a38'; detailColor = '#4a1a58'; }
    if (type === 'ember') { baseColor = '#8b0000'; detailColor = '#ff4500'; }

    // Smooth Blending Logic with rounded corners
    ctx.fillStyle = baseColor;
    ctx.beginPath();
    
    const r = 4; // Corner radius
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + size - r, y);
    ctx.quadraticCurveTo(x + size, y, x + size, y + r);
    ctx.lineTo(x + size, y + size - r);
    ctx.quadraticCurveTo(x + size, y + size, x + size - r, y + size);
    ctx.lineTo(x + r, y + size);
    ctx.quadraticCurveTo(x, y + size, x, y + size - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.fill();

    // Noise/Texture Detail
    ctx.fillStyle = detailColor;
    for(let i=0; i<4; i++) {
      const nx = x + (Math.sin(i * 132 + x) * 0.5 + 0.5) * size;
      const ny = y + (Math.cos(i * 453 + y) * 0.5 + 0.5) * size;
      ctx.beginPath();
      ctx.arc(nx, ny, 2, 0, Math.PI*2);
      ctx.fill();
    }
    
    // Border blending if neighbor is different
    if (neighbors && neighbors.length > 0) {
       ctx.strokeStyle = detailColor;
       ctx.lineWidth = 1;
       ctx.stroke();
    }
  }
};
