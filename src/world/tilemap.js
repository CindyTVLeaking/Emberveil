/* src/world/tilemap.js - Tile System */
const TileMap = {
    types: {
        grass: { color: '#2d5a27', detail: true },
        dirt: { color: '#5c4033', detail: true },
        stone: { color: '#696969', detail: false },
        sand: { color: '#c2b280', detail: true },
        void: { color: '#1a0a2e', detail: false },
        ember: { color: '#8b0000', detail: true }
    },
    
    create(type, x, y) {
        return { type, ...this.types[type], x, y };
    }
};
