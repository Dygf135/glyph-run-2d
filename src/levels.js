// Gameplay & level preset constants (preserve exported names)
export const GAME_CONFIG = {
  arenaRadius: 440,
  playerSpeed: 6.6,
  tickMs: 16,
};

export const LEVELS = [
  { id: 1, name: 'Grid Zero', orbs: 11, orbSpeed: 3.1, spawnRate: 1.2 },
  { id: 2, name: 'Astral Loop', orbs: 15, orbSpeed: 3.8, spawnRate: 1.4 },
  { id: 3, name: 'Phase Edge', orbs: 19, orbSpeed: 4.5, spawnRate: 1.75 },
  { id: 4, name: 'Edge Pulse', orbs: 23, orbSpeed: 5.0, spawnRate: 1.95 },
  { id: 5, name: 'Glyph Apex', orbs: 27, orbSpeed: 5.4, spawnRate: 2.1 },
];
