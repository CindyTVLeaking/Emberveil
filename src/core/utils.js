/* src/core/utils.js - Utility Functions */
const Utils = {
    rand(seed) {
        // Simple seeded RNG
        const x = Math.sin(seed++) * 10000;
        return x - Math.floor(x);
    },
    
    lerp(a, b, t) { return a + (b - a) * t; },
    
    dist(x1, y1, x2, y2) { return Math.sqrt((x2-x1)**2 + (y2-y1)**2); },
    
    clamp(val, min, max) { return Math.max(min, Math.min(max, val)); }
};
