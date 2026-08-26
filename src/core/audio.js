/* src/core/audio.js - Synthesized Audio System */
const Audio = {
    ctx: null, enabled: true,
    
    init() {
        try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); }
        catch(e) { this.enabled = false; }
    },
    
    playTone(freq, type, duration, vol = 0.3) {
        if (!this.enabled || !this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type; osc.frequency.value = freq;
        gain.gain.setValueAtTime(vol, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);
        osc.connect(gain); gain.connect(this.ctx.destination);
        osc.start(); osc.stop(this.ctx.currentTime + duration);
    },
    
    playHit() { this.playTone(150 + Math.random()*50, 'square', 0.1); },
    playCrit() { this.playTone(400 + Math.random()*100, 'sawtooth', 0.2, 0.5); },
    playSkill() { this.playTone(300, 'sine', 0.3); },
    playPickup() { this.playTone(800, 'sine', 0.1); this.playTone(1200, 'sine', 0.15); }
};
