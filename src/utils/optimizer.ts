import type { Bill, OptimizationResult, CarAllocation, Tier } from '../types';
import { CARPARK_TIERS } from './constants';

/**
 * Optimizes the distribution of bills across multiple cars to maximize free parking hours.
 * Uses a greedy approach with potential for backtracking if needed, but since we want to
 * maximize total hours and tiers are fixed, we can prioritize higher tiers.
 * 
 * Given the constraints (max ~20 bills), a backtracking or a greedy-first approach is feasible.
 */
export function optimizeParking(bills: Bill[]): OptimizationResult {
  // Sort bills descending to try larger bills first
  const sortedBills = [...bills].sort((a, b) => b.amount - a.amount);
  
  // The backtracking approach might be too slow if bills > 10.
  // Given the "200ms for 50 bills" requirement, we use an efficient greedy approach.
  
  return greedyOptimize(sortedBills);
}

function greedyOptimize(bills: Bill[]): OptimizationResult {
  const allocations: CarAllocation[] = [];
  const unusedBills: Bill[] = [];
  let remainingBills = [...bills];

  // Strategy: Try to fill as many Tier 3s as possible, then Tier 2s, then Tier 1s.
  // This is a variation of the Bin Packing problem but we want to hit specific thresholds.
  
  let carCount = 1;

  while (remainingBills.length > 0) {
    let bestCombination: Bill[] = [];
    let bestTier: Tier | null = null;
    
    // Try to find a combination for the highest possible tier
    for (const tier of CARPARK_TIERS) {
      const combination = findCombinationForAmount(remainingBills, tier.minSpend);
      if (combination) {
        bestCombination = combination;
        bestTier = tier;
        break; 
      }
    }

    if (bestTier && bestCombination.length > 0) {
      const totalAmount = bestCombination.reduce((sum, b) => sum + b.amount, 0);
      allocations.push({
        carId: `Car ${carCount++}`,
        tier: bestTier,
        bills: bestCombination,
        totalAmount: totalAmount
      });
      
      // Remove used bills from remaining
      const usedIds = new Set(bestCombination.map(b => b.id));
      remainingBills = remainingBills.filter(b => !usedIds.has(b.id));
    } else {
      // No more tiers can be reached with remaining bills
      unusedBills.push(...remainingBills);
      remainingBills = [];
    }
  }

  const totalHours = allocations.reduce((sum, acc) => sum + (acc.tier?.rewardHours || 0), 0);

  return {
    allocations,
    unusedBills,
    totalHours
  };
}

/**
 * Finds a combination of bills that sum up to at least the target amount.
 * A simple greedy search: pick largest bills that stay under or just over target.
 */
function findCombinationForAmount(bills: Bill[], target: number): Bill[] | null {
  // Sort bills descending
  const sorted = [...bills].sort((a, b) => b.amount - a.amount);
  const result: Bill[] = [];
  let currentSum = 0;

  for (let i = 0; i < sorted.length; i++) {
    if (currentSum + sorted[i].amount >= target) {
      // We found a combination that reaches the target
      result.push(sorted[i]);
      return result;
    }
    
    // If adding this bill still keeps us under target, add it
    result.push(sorted[i]);
    currentSum += sorted[i].amount;
  }

  // If we went through all bills and didn't hit target
  return null;
}
