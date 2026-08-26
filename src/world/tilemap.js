/* Emberveil — Tilemap (stub for compatibility) */
const TileMap = {
  tiles: [],
  width: 100,
  height: 100,
  
  getTile(x, y) {
    return this.tiles[y]?.[x] || null;
  },
  
  setTile(x, y, tile) {
    if (!this.tiles[y]) this.tiles[y] = [];
    this.tiles[y][x] = tile;
  },
  
  isWalkable(x, y) {
    const tile = this.getTile(x, y);
    return tile ? tile.walkable : false;
  }
};
