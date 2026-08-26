/* src/core/draw.js - High-Fidelity Rendering Engine */
const Draw = {
    colors: {
        common: '#ffffff', uncommon: '#1eff00', rare: '#0070dd', epic: '#a335ee', legendary: '#ff8000', mythic: '#ff0000',
        set: '#00ccff', fire: '#ff4500', ice: '#00ffff', void: '#9b30ff', holy: '#ffd700', nature: '#32cd32',
        skin: ['#ffdbac', '#f1c27d', '#e0ac69', '#8d5524', '#523218', '#3b2219'],
        highlight: 'rgba(255, 255, 255, 0.6)', shadow: 'rgba(0, 0, 0, 0.4)'
    },

    darken(color, percent) {
        let num = parseInt(color.replace("#", ""), 16), amt = Math.round(2.55 * percent),
            R = (num >> 16) - amt, B = (num >> 8 & 0x00FF) - amt, G = (num & 0x0000FF) - amt;
        return "#" + (0x1000000 + (R < 255 ? R < 1 ? 0 : R : 255) * 0x10000 + (B < 255 ? B < 1 ? 0 : B : 255) * 0x100 + (G < 255 ? G < 1 ? 0 : G : 255)).toString(16).slice(1);
    },

    createGradient(ctx, type, x, y, r1, r2, color1, color2) {
        let grad;
        if (type === 'radial') grad = ctx.createRadialGradient(x, y, r1, x, y, r2);
        else grad = ctx.createLinearGradient(x - r1, y, x + r1, y);
        grad.addColorStop(0, color1); grad.addColorStop(1, color2);
        return grad;
    },

    drawPlayer(ctx, player, time) {
        ctx.save();
        ctx.translate(player.x, player.y);
        const angle = Math.atan2(player.mouseY - (player.y - Config.cameraY), player.mouseX - (player.x - Config.cameraX));
        ctx.rotate(angle);
        const scale = player.scale || 1;
        ctx.scale(scale, scale);

        if (player.iframes > 0) {
            ctx.globalAlpha = 0.4 + Math.sin(time * 20) * 0.2;
            ctx.fillStyle = this.colors.holy;
            ctx.beginPath(); ctx.arc(0, 0, 25, 0, Math.PI * 2); ctx.fill();
            ctx.globalAlpha = 1.0;
        }

        this.drawClassAura(ctx, player, time);
        const legColor = this.colors.skin[player.skinIndex] || this.colors.skin[0];
        
        // Legs
        ctx.fillStyle = legColor;
        ctx.fillRect(-8, 10, 6, 14); ctx.fillRect(2, 10, 6, 14);
        if (player.gear.boots) {
            ctx.fillStyle = this.getRarityColor(player.gear.boots.rarity);
            ctx.fillRect(-9, 22, 8, 4); ctx.fillRect(1, 22, 8, 4);
        }

        // Torso
        const torsoGrad = this.createGradient(ctx, 'linear', 0, 0, 15, legColor, this.darken(legColor, 20));
        ctx.fillStyle = torsoGrad;
        ctx.beginPath(); ctx.moveTo(-12, -10); ctx.lineTo(12, -10); ctx.lineTo(8, 12); ctx.lineTo(-8, 12); ctx.fill();

        if (player.gear.chest) {
            ctx.fillStyle = this.getRarityColor(player.gear.chest.rarity);
            ctx.beginPath(); ctx.moveTo(-13, -10); ctx.lineTo(13, -10); ctx.lineTo(10, 5); ctx.lineTo(-10, 5); ctx.fill();
            ctx.fillRect(-16, -12, 6, 8); ctx.fillRect(10, -12, 6, 8);
        }

        // Head
        ctx.fillStyle = legColor;
        ctx.beginPath(); ctx.arc(0, -18, 9, 0, Math.PI * 2); ctx.fill();
        if (player.gear.head) {
            ctx.fillStyle = this.getRarityColor(player.gear.head.rarity);
            ctx.beginPath(); ctx.arc(0, -18, 10, Math.PI, 0); ctx.fillRect(-10, -18, 20, 4);
            ctx.fillStyle = '#000'; ctx.fillRect(-8, -20, 16, 3);
        } else {
            ctx.fillStyle = player.hairColor;
            ctx.beginPath(); ctx.arc(0, -20, 10, Math.PI, 0); ctx.fill();
        }

        // Arms
        ctx.fillStyle = legColor;
        ctx.fillRect(-14, -5, 5, 12); ctx.fillRect(9, -5, 5, 12);
        if (player.gear.gloves) {
            ctx.fillStyle = this.getRarityColor(player.gear.gloves.rarity);
            ctx.fillRect(-15, 5, 7, 6); ctx.fillRect(8, 5, 7, 6);
        }

        this.drawWeapon(ctx, player, time);
        if (player.gear.weapon && player.gear.weapon.sockets) this.drawSockets(ctx, player.gear.weapon);
        ctx.restore();
    },

    drawClassAura(ctx, player, time) {
        const prof = player.profession;
        ctx.globalCompositeOperation = 'lighter';
        if (prof === 'Archon') {
            ctx.fillStyle = `rgba(255, 215, 0, ${0.3 + Math.sin(time * 5) * 0.1})`;
            ctx.beginPath(); ctx.ellipse(-15, -5, 20, 10, -0.5, 0, Math.PI * 2); ctx.ellipse(15, -5, 20, 10, 0.5, 0, Math.PI * 2); ctx.fill();
        } else if (prof === 'Ghost') {
            ctx.fillStyle = `rgba(100, 100, 255, 0.2)`;
            ctx.beginPath(); ctx.arc(0, 0, 30 + Math.sin(time * 10) * 5, 0, Math.PI * 2); ctx.fill();
        } else if (prof === 'Zealot') {
            ctx.fillStyle = `rgba(255, 69, 0, ${0.4 + Math.random() * 0.2})`;
            ctx.beginPath(); ctx.moveTo(-10, 15); ctx.lineTo(0, -10 - Math.random() * 10); ctx.lineTo(10, 15); ctx.fill();
        }
        ctx.globalCompositeOperation = 'source-over';
    },

    drawWeapon(ctx, player, time) {
        const weapon = player.gear.weapon;
        if (!weapon) return;
        const type = weapon.type || 'sword';
        const color = this.getRarityColor(weapon.rarity);
        ctx.fillStyle = color; ctx.strokeStyle = '#ccc'; ctx.lineWidth = 2;
        ctx.save(); ctx.translate(12, 5);
        const swing = Math.sin(time * (player.attackSpeed || 1) * 10) * 0.5;
        ctx.rotate(swing);

        if (type === 'sword') { ctx.fillRect(0, -15, 4, 30); ctx.fillRect(-2, -2, 8, 4); }
        else if (type === 'axe') { ctx.fillRect(0, -10, 4, 20); ctx.beginPath(); ctx.arc(10, -10, 8, 0, Math.PI * 2); ctx.fill(); }
        else if (type === 'staff') { ctx.fillRect(0, -25, 3, 50); ctx.beginPath(); ctx.arc(0, -25, 6, 0, Math.PI * 2); ctx.fillStyle = this.colors.void; ctx.fill(); }
        else if (type === 'bow') { ctx.beginPath(); ctx.arc(-10, 0, 15, -Math.PI/2, Math.PI/2); ctx.stroke(); }
        ctx.restore();
    },

    drawSockets(ctx, weapon) {
        if (!weapon.sockets) return;
        weapon.sockets.forEach((gem, i) => {
            if (!gem) return;
            ctx.fillStyle = gem.color || '#fff';
            ctx.shadowBlur = 5; ctx.shadowColor = gem.color;
            ctx.beginPath(); ctx.arc(0, -10 + (i * 8), 3, 0, Math.PI * 2); ctx.fill();
            ctx.shadowBlur = 0;
        });
    },

    getRarityColor(rarity) {
        switch(rarity) {
            case 'legendary': return this.colors.legendary; case 'epic': return this.colors.epic;
            case 'rare': return this.colors.rare; case 'uncommon': return this.colors.uncommon;
            case 'mythic': return this.colors.mythic; default: return this.colors.common;
        }
    },

    drawTile(ctx, tile, x, y, size, neighbors) {
        ctx.fillStyle = tile.color; ctx.beginPath();
        const r = 4, s = size;
        const tl = neighbors.tl !== tile.type ? r : 0, tr = neighbors.tr !== tile.type ? r : 0;
        const br = neighbors.br !== tile.type ? r : 0, bl = neighbors.bl !== tile.type ? r : 0;
        ctx.moveTo(x + tl, y); ctx.lineTo(x + s - tr, y);
        ctx.quadraticCurveTo(x + s, y, x + s, y + tr);
        ctx.lineTo(x + s, y + s - br); ctx.quadraticCurveTo(x + s, y + s, x + s - br, y + s);
        ctx.lineTo(x + bl, y + s); ctx.quadraticCurveTo(x, y + s, x, y + s - bl);
        ctx.lineTo(x, y + tl); ctx.quadraticCurveTo(x, y, x + tl, y); ctx.fill();
        if (tile.detail) {
            ctx.fillStyle = 'rgba(0,0,0,0.1)';
            for(let i=0; i<3; i++) ctx.fillRect(x + Math.random()*s, y + Math.random()*s, 2, 2);
        }
    },

    spawnParticles(x, y, count, type, color) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2, speed = Math.random() * 5 + 2;
            const life = Math.random() * 0.5 + 0.5;
            Config.particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life, maxLife: life, color, type, size: Math.random() * 4 + 2 });
        }
    },

    renderParticles(ctx, dt) {
        for (let i = Config.particles.length - 1; i >= 0; i--) {
            const p = Config.particles[i];
            p.x += p.vx; p.y += p.vy; p.vy += 0.2; p.life -= dt;
            if (p.life <= 0) { Config.particles.splice(i, 1); continue; }
            ctx.globalAlpha = p.life / p.maxLife; ctx.fillStyle = p.color;
            if (p.type === 'spark') ctx.fillRect(p.x, p.y, p.size, p.size);
            else { ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill(); }
        }
        ctx.globalAlpha = 1.0;
    },

    applyPostProcessing(ctx, intensity) {
        if (intensity <= 0) return;
        const offset = intensity * 2;
        ctx.globalCompositeOperation = 'screen'; ctx.globalAlpha = 0.3;
        ctx.drawImage(ctx.canvas, -offset, 0); ctx.drawImage(ctx.canvas, offset, 0);
        ctx.globalCompositeOperation = 'source-over'; ctx.globalAlpha = 1.0;
    }
};
