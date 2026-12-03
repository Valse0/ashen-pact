export interface RandomSource {
  nextInt(maxExclusive: number): number;
}

export function seededRandom(seed: number): RandomSource {
  let state = seed >>> 0;
  return {
    nextInt(maxExclusive: number): number {
      state = (state + 0x6d2b79f5) >>> 0;
      let value = state;
      value = Math.imul(value ^ (value >>> 15), value | 1);
      value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
      const fraction = ((value ^ (value >>> 14)) >>> 0) / 4294967296;
      return Math.floor(fraction * maxExclusive);
    },
  };
}
