/* Emberveil — Synthesized Audio System */
const AudioSys = {
  ctx: null,
  enabled: true,
  musicVolume: CONFIG.MUSIC_VOLUME,
  sfxVolume: CONFIG.SFX_VOLUME,
  currentMusic: null,
  musicOscillators: [],

  init() {
    try {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
      this.enabled = CONFIG.AUDIO_ENABLED;
    } catch (e) {
      console.warn('WebAudio not available');
      this.enabled = false;
    }
  },

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  },

  // Generate sound effects with oscillators
  playSFX(type, pitch = 440, duration = 0.1, vol = 1) {
    if (!this.enabled || !this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);

    switch (type) {
      case 'hit':
        osc.type = 'square';
        osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(pitch * 0.5, this.ctx.currentTime + duration);
        break;
      case 'crit':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(pitch * 1.5, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(pitch * 2, this.ctx.currentTime + duration * 0.5);
        break;
      case 'dodge':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(600, this.ctx.currentTime + duration);
        break;
      case 'skill':
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(pitch * 1.5, this.ctx.currentTime + duration);
        break;
      case 'dash':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(200, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, this.ctx.currentTime + duration);
        break;
      case 'pickup':
        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, this.ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(1760, this.ctx.currentTime + 0.15);
        break;
      case 'damage':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(150, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, this.ctx.currentTime + duration);
        break;
      case 'death':
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(200, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.5);
        break;
      default:
        osc.type = 'sine';
        osc.frequency.setValueAtTime(pitch, this.ctx.currentTime);
    }

    gain.gain.setValueAtTime(vol * this.sfxVolume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + duration);

    osc.start(this.ctx.currentTime);
    osc.stop(this.ctx.currentTime + duration);
  },

  // Simple procedural music
  playMusic(biome = 'default') {
    if (!this.enabled || !this.ctx) return;
    
    this.stopMusic();

    const baseFreqs = {
      'forest': [220, 277, 330, 440],
      'ruins': [165, 196, 247, 330],
      'cave': [130, 165, 196, 261],
      'wastes': [110, 138, 165, 220],
      'village': [261, 329, 392, 523],
      'boss': [110, 164, 220, 330],
      'default': [196, 247, 294, 392]
    };

    const freqs = baseFreqs[biome] || baseFreqs['default'];
    const tempo = biome === 'boss' ? 0.3 : 0.5;

    let noteIndex = 0;
    const playNote = () => {
      if (!this.currentMusic) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.type = biome === 'boss' ? 'sawtooth' : 'sine';
      const freq = freqs[noteIndex % freqs.length];
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
      
      gain.gain.setValueAtTime(0.1 * this.musicVolume, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + tempo);

      osc.start(this.ctx.currentTime);
      osc.stop(this.ctx.currentTime + tempo);

      noteIndex++;
      this.musicTimer = setTimeout(playNote, tempo * 1000);
    };

    this.currentMusic = true;
    playNote();
  },

  stopMusic() {
    this.currentMusic = null;
    if (this.musicTimer) {
      clearTimeout(this.musicTimer);
      this.musicTimer = null;
    }
  },

  setMusicVolume(vol) {
    this.musicVolume = Math.max(0, Math.min(1, vol));
  },

  setSFXVolume(vol) {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
  },

  toggle() {
    this.enabled = !this.enabled;
    if (!this.enabled) {
      this.stopMusic();
    }
    return this.enabled;
  }
};
