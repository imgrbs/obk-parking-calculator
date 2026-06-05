export interface Bill {
  id: string;
  amount: number;
}

export interface Tier {
  id: number;
  minSpend: number;
  rewardHours: number;
}

export interface CarAllocation {
  carId: string;
  tier: Tier | null;
  bills: Bill[];
  totalAmount: number;
}

export interface OptimizationResult {
  allocations: CarAllocation[];
  unusedBills: Bill[];
  totalHours: number;
}
