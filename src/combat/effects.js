/* Emberveil — Particle Effects System */
const Effects = {
  spawnHitEffect(x, y, color = '#fff', count = 10) {
    for (let i = 0; i < count; i++) {
      game.addParticle({
        x, y,
        vx: randFloat(-200, 200),
        vy: randFloat(-200, 200),
        size: randFloat(3, 8),
        color,
        shape: randPick(['circle', 'square', 'spark']),
        life: 1,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.vx *= 0.95;
          this.vy *= 0.95;
          this.life -= dt * 2;
        }
      });
    }
  },

  spawnCritEffect(x, y) {
    // Star burst effect
    for (let i = 0; i < 20; i++) {
      const angle = (i / 20) * Math.PI * 2;
      const speed = randFloat(150, 300);
      game.addParticle({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: randFloat(4, 10),
        color: '#ffd700',
        shape: 'spark',
        life: 1,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.life -= dt * 1.5;
        }
      });
    }
  },

  spawnDeathEffect(x, y, color = '#888') {
    // Explosion of particles
    for (let i = 0; i < 30; i++) {
      game.addParticle({
        x, y,
        vx: randFloat(-300, 300),
        vy: randFloat(-300, 300),
        size: randFloat(5, 15),
        color,
        shape: 'circle',
        life: 1,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.vy += 50 * dt; // gravity
          this.life -= dt;
        }
      });
    }
  },

  spawnSkillEffect(x, y, type) {
    switch (type) {
      case 'fire':
        for (let i = 0; i < 15; i++) {
          game.addParticle({
            x: x + randFloat(-30, 30),
            y: y + randFloat(-30, 30),
            vx: randFloat(-50, 50),
            vy: randFloat(-100, -200),
            size: randFloat(5, 15),
            color: randPick(['#ff4500', '#ff6347', '#ffa500']),
            shape: 'circle',
            life: 1,
            update(dt) {
              this.x += this.vx * dt;
              this.y += this.vy * dt;
              this.size *= 0.95;
              this.life -= dt * 0.8;
            }
          });
        }
        break;
        
      case 'ice':
        for (let i = 0; i < 12; i++) {
          game.addParticle({
            x: x + randFloat(-40, 40),
            y: y + randFloat(-40, 40),
            vx: randFloat(-100, 100),
            vy: randFloat(-100, 100),
            size: randFloat(4, 10),
            color: randPick(['#00ffff', '#e0ffff', '#b0ffff']),
            shape: 'square',
            life: 1,
            update(dt) {
              this.x += this.vx * dt;
              this.y += this.vy * dt;
              this.life -= dt;
            }
          });
        }
        break;
        
      case 'light':
        for (let i = 0; i < 20; i++) {
          const angle = (i / 20) * Math.PI * 2;
          game.addParticle({
            x, y,
            vx: Math.cos(angle) * 100,
            vy: Math.sin(angle) * 100,
            size: randFloat(3, 8),
            color: '#ffd700',
            shape: 'spark',
            life: 1,
            update(dt) {
              this.x += this.vx * dt;
              this.y += this.vy * dt;
              this.life -= dt * 1.2;
            }
          });
        }
        break;
        
      case 'dark':
        for (let i = 0; i < 25; i++) {
          game.addParticle({
            x: x + randFloat(-50, 50),
            y: y + randFloat(-50, 50),
            vx: randFloat(-80, 80),
            vy: randFloat(-80, 80),
            size: randFloat(4, 12),
            color: randPick(['#4b0082', '#800080', '#9370db']),
            shape: 'circle',
            life: 1,
            update(dt) {
              this.x += this.vx * dt;
              this.y += this.vy * dt;
              this.life -= dt;
            }
          });
        }
        break;
    }
  },

  spawnDashEffect(x, y, angle) {
    for (let i = 0; i < 8; i++) {
      game.addParticle({
        x: x - Math.cos(angle) * i * 15,
        y: y - Math.sin(angle) * i * 15,
        vx: 0,
        vy: 0,
        size: 20 - i * 2,
        color: `rgba(100, 200, 255, ${0.5 - i * 0.06})`,
        shape: 'circle',
        life: 0.5,
        update(dt) {
          this.life -= dt * 2;
        }
      });
    }
  },

  spawnDodgeEffect(x, y) {
    for (let i = 0; i < 6; i++) {
      game.addParticle({
        x: x + randFloat(-20, 20),
        y: y + randFloat(-20, 20),
        vx: randFloat(-50, 50),
        vy: randFloat(-50, 50),
        size: randFloat(5, 10),
        color: 'rgba(0, 255, 255, 0.6)',
        shape: 'circle',
        life: 0.4,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.life -= dt * 2.5;
        }
      });
    }
  },

  spawnLootBeam(x, y, rarity) {
    const colors = ['#fff', '#1eff00', '#0070dd', '#a335ee', '#ff8000'];
    const color = colors[rarity] || '#fff';
    
    for (let i = 0; i < 20; i++) {
      setTimeout(() => {
        game.addParticle({
          x: x + randFloat(-10, 10),
          y: y - randFloat(0, 50),
          vx: 0,
          vy: -100,
          size: randFloat(2, 5),
          color,
          shape: 'spark',
          life: 1,
          update(dt) {
            this.y += this.vy * dt;
            this.life -= dt * 0.5;
          }
        });
      }, i * 50);
    }
  },

  spawnAmbientParticles(biome, camera, count = 5) {
    const cw = 1920, ch = 1080;
    
    for (let i = 0; i < count; i++) {
      const x = camera.x + randFloat(0, cw);
      const y = camera.y + randFloat(0, ch);
      
      let color, speed;
      switch (biome) {
        case 'forest':
          color = '#228b22';
          speed = 20;
          break;
        case 'ruins':
          color = '#808080';
          speed = 15;
          break;
        case 'cave':
          color = '#4b0082';
          speed = 10;
          break;
        case 'wastes':
          color = '#ff4500';
          speed = 25;
          break;
        default:
          color = '#fff';
          speed = 15;
      }
      
      game.addParticle({
        x, y,
        vx: randFloat(-speed, speed),
        vy: randFloat(-speed, speed),
        size: randFloat(1, 3),
        color,
        shape: 'circle',
        life: 2,
        update(dt) {
          this.x += this.vx * dt;
          this.y += this.vy * dt;
          this.life -= dt * 0.5;
        }
      });
    }
  }
};
