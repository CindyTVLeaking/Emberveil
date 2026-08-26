/* Emberveil — Combat System */
const Combat = {
  update(dt, player, entities) {
    // Update skill cooldowns for player
    if (player && player.skillCooldowns) {
      for (const key in player.skillCooldowns) {
        if (player.skillCooldowns[key] > 0) {
          player.skillCooldowns[key] -= dt;
        }
      }
    }
    
    // Check entity collisions and combat
    entities.forEach(entity => {
      if (entity.dead) return;
      
      // Enemy-enemy collision avoidance
      entities.forEach(other => {
        if (other === entity || other.dead) return;
        
        const dist = entity.distanceTo(other);
        const minDist = (entity.size + other.size) / 2 + 5;
        
        if (dist < minDist) {
          const angle = Math.atan2(entity.y - other.y, entity.x - other.x);
          entity.x += Math.cos(angle) * 0.5;
          entity.y += Math.sin(angle) * 0.5;
        }
      });
    });
  },

  calculateDamage(attacker, defender, baseDamage, isSkill = false) {
    let damage = baseDamage;
    
    // Apply attacker buffs
    if (attacker.buffs) {
      attacker.buffs.forEach(buff => {
        if (buff.type === 'damage_boost') {
          damage *= buff.multiplier;
        }
      });
    }
    
    // Crit calculation
    const critChance = attacker.critChance || 5;
    const isCrit = randChance(critChance / 100);
    if (isCrit) {
      damage *= (attacker.critDamage || 150) / 100;
    }
    
    // Apply defender defense
    const defense = defender.defense || 0;
    damage = Math.max(1, damage - defense * 0.5);
    
    // Random variance (+/- 10%)
    damage *= randFloat(0.9, 1.1);
    
    return { damage: Math.round(damage), isCrit };
  },

  applyDamage(target, amount, fromX, fromY, knockback = 0) {
    if (target.iframes && target.iframes > 0) return false;
    
    if (target.currentHp !== undefined) {
      target.currentHp -= amount;
    } else if (target.hp !== undefined) {
      target.hp -= amount;
    }
    
    // Apply knockback
    if (knockback > 0) {
      const angle = Math.atan2(target.y - fromY, target.x - fromX);
      target.vx += Math.cos(angle) * knockback;
      target.vy += Math.sin(angle) * knockback;
    }
    
    // Stagger check
    if (target.staggerThreshold && amount >= target.staggerThreshold) {
      target.stunned = 1; // 1 second stun
    }
    
    return true;
  },

  checkCollision(a, b) {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    return dist < (a.size + b.size) / 2;
  },

  getTargetsInCone(sourceX, sourceY, angle, range, arcAngle, entities) {
    return entities.filter(e => {
      if (e.dead) return false;
      
      const dx = e.x - sourceX;
      const dy = e.y - sourceY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      
      if (dist > range) return false;
      
      const targetAngle = Math.atan2(dy, dx);
      let angleDiff = Math.abs(targetAngle - angle);
      
      // Normalize angle difference
      while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
      while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
      angleDiff = Math.abs(angleDiff);
      
      return angleDiff < arcAngle / 2;
    });
  },

  getTargetsInCircle(centerX, centerY, radius, entities) {
    return entities.filter(e => {
      if (e.dead) return false;
      const dx = e.x - centerX;
      const dy = e.y - centerY;
      return Math.sqrt(dx * dx + dy * dy) < radius;
    });
  },

  getTargetsInLine(startX, startY, endX, endY, width, entities) {
    return entities.filter(e => {
      if (e.dead) return false;
      
      // Distance from point to line segment
      const A = e.x - startX;
      const B = e.y - startY;
      const C = endX - startX;
      const D = endY - startY;
      
      const dot = A * C + B * D;
      const lenSq = C * C + D * D;
      let param = -1;
      
      if (lenSq !== 0) param = dot / lenSq;
      
      let xx, yy;
      
      if (param < 0) {
        xx = startX;
        yy = startY;
      } else if (param > 1) {
        xx = endX;
        yy = endY;
      } else {
        xx = startX + param * C;
        yy = startY + param * D;
      }
      
      const dx = e.x - xx;
      const dy = e.y - yy;
      return Math.sqrt(dx * dx + dy * dy) < width;
    });
  }
};
