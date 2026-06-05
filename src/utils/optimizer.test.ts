import { describe, it, expect } from 'vitest';
import { optimizeParking } from './optimizer';
import type { Bill } from '../types';

describe('optimizeParking', () => {
  it('Scenario A: Single Car Optimization', () => {
    const bills: Bill[] = [
      { id: '1', amount: 1500 },
      { id: '2', amount: 500 },
    ];
    const result = optimizeParking(bills);
    
    expect(result.totalHours).toBe(6); // Tier 2
    expect(result.allocations.length).toBe(1);
    expect(result.allocations[0].tier?.id).toBe(2);
  });

  it('Scenario B: Multi-Car Split Optimization', () => {
    const bills: Bill[] = [
      { id: '1', amount: 1200 },
      { id: '2', amount: 300 },
      { id: '3', amount: 400 },
      { id: '4', amount: 200 },
      { id: '5', amount: 400 },
    ];
    const result = optimizeParking(bills);
    
    // Total sum is 2500. 
    // Best split: Car 1 (2000) -> 6 hours, Car 2 (500) -> 4 hours. Total 10 hours.
    expect(result.totalHours).toBe(10);
    expect(result.allocations.length).toBe(2);
    expect(result.allocations.some(a => a.tier?.id === 2)).toBe(true);
    expect(result.allocations.some(a => a.tier?.id === 1)).toBe(true);
  });

  it('should handle large amounts for Tier 3', () => {
    const bills: Bill[] = [
      { id: '1', amount: 6000 },
    ];
    const result = optimizeParking(bills);
    
    expect(result.totalHours).toBe(8); // Tier 3
    expect(result.allocations[0].tier?.id).toBe(3);
  });

  it('should handle unused bills correctly', () => {
    const bills: Bill[] = [
      { id: '1', amount: 300 },
    ];
    const result = optimizeParking(bills);
    
    expect(result.totalHours).toBe(0);
    expect(result.allocations.length).toBe(0);
    expect(result.unusedBills.length).toBe(1);
  });

  it('Performance: should calculate 50 bills within 200ms', () => {
    const bills: Bill[] = Array.from({ length: 50 }, (_, i) => ({
      id: i.toString(),
      amount: Math.floor(Math.random() * 1000) + 1,
    }));
    
    const start = performance.now();
    optimizeParking(bills);
    const end = performance.now();
    
    const duration = end - start;
    console.log(`Optimization for 50 bills took ${duration.toFixed(2)}ms`);
    expect(duration).toBeLessThan(200);
  });
});
