/* src/world/worldgen.js - Procedural World Generation */
const World = {
    generate(width, height, seed = Math.random() * 10000) {
        const tiles = [];
        for (let x = 0; x < width; x++) {
            tiles[x] = [];
            for (let y = 0; y < height; y++) {
                // Simple noise-based generation
                const n = this.noise(x * 0.3, y * 0.3, seed);
                let type = 'grass';
                if (n < 0.2) type = 'sand';
                else if (n > 0.7) type = 'stone';
                else if (n > 0.85) type = 'dirt';
                
                tiles[x][y] = TileMap.create(type, x, y);
            }
        }
        return { tiles, width, height, seed };
    },
    
    noise(x, y, seed) {
        const X = Math.floor(x), Y = Math.floor(y);
        const xf = x - X, yf = y - Y;
        const v = Math.sin(X * 12.9898 + Y * 78.233 + seed) * 43758.5453;
        return (v - Math.floor(v)) * (xf * yf);
    }
};
