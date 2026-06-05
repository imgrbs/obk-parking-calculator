import type { Tier } from '../types';

export const CARPARK_TIERS: Tier[] = [
  { id: 3, minSpend: 5000, rewardHours: 8 },
  { id: 2, minSpend: 2000, rewardHours: 6 },
  { id: 1, minSpend: 500, rewardHours: 4 },
];
