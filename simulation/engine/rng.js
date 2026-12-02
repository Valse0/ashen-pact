/**
 * Seeded PRNG (Mulberry32) for fully reproducible simulation runs.
 */
class RNG {
  constructor(seed) {
    this.seed = seed;
  }

  next() {
    let t = this.seed += 0x6D2B79F5;
    Math.imul;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  // Integer between min and max inclusive
  int(min, max) {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
}

module.exports = { RNG };
