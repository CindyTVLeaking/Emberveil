/* Emberveil — Seeded Random Number Generator */
class SeededRNG {
  constructor(seed) {
    this.seed = seed >>> 0;
  }

  // Mulberry32 PRNG
  next() {
    let t = this.seed += 0x6D2B79F5;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Range [min, max]
  range(min, max) {
    return min + Math.floor(this.next() * (max - min + 1));
  }

  // Float range [min, max)
  floatRange(min, max) {
    return min + this.next() * (max - min);
  }

  // Pick from array
  pick(array) {
    return array[Math.floor(this.next() * array.length)];
  }

  // Shuffle array (in-place)
  shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  // Chance check (0-1)
  chance(probability) {
    return this.next() < probability;
  }

  // Reset to seed
  reset() {
    this.seed = this.seed >>> 0;
  }
}

// Global seeded RNG instance
let g_rng = new SeededRNG(CONFIG.SEED_DEFAULT);

function setSeed(seed) {
  g_rng = new SeededRNG(seed);
  CONFIG.SEED_DEFAULT = seed;
}

function rand() {
  return g_rng.next();
}

function randRange(min, max) {
  return g_rng.range(min, max);
}

function randFloat(min, max) {
  return g_rng.floatRange(min, max);
}

function randPick(array) {
  return g_rng.pick(array);
}

function randChance(probability) {
  return g_rng.chance(probability);
}

// Hash string to seed
function hashString(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return Math.abs(hash) >>> 0;
}
