/* src/core/config.js - Game Configuration & Tuning */
const Config = {
    // Core Settings
    fps: 60, timeStep: 1/60, maxParticles: 500,
    
    // Combat Tuning (Lost Ark Style)
    hitStopDuration: 0.15, slowMoFactor: 0.3, comboWindow: 2.0,
    inputBufferTime: 0.2, dashDistance: 150, dashSpeed: 800,
    iFrameDuration: 0.4, knockbackBase: 50, staggerThreshold: 100,
    
    // Camera
    cameraSmooth: 0.15, cameraLead: 0.3, shakeDecay: 0.9,
    
    // World
    tileSize: 48, regionSize: 50, viewDistance: 15,
    
    // Particles Global Array
    particles: [],
    
    // Camera Position (updated by game loop)
    cameraX: 0, cameraY: 0,
    
    // Quality Settings
    quality: { particles: 'high', lighting: true, postProcess: true },
    
    // Rarity Multipliers
    rarityMult: { common: 1.0, uncommon: 1.2, rare: 1.5, epic: 2.0, legendary: 3.0, mythic: 5.0 }
};
