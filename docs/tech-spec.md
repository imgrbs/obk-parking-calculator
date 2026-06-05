# Technical Specification: Carpark Bill-Splitter

## 1. Overview
A React-based Single Page Application (SPA) designed to help groups of mall visitors distribute their shopping receipts across multiple cars to maximize collective free parking hours based on specific spending tiers.

## 2. Technical Stack
- **Framework:** React 18+ (TypeScript)
- **Styling:** Vanilla CSS (CSS Modules)
- **Algorithm:** Recursive backtracking with memoization for optimal bill distribution.
- **Build Tool:** Vite (Recommended for fast development)

## 3. Data Models

### 3.1 Types
```typescript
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
  tier: Tier;
  bills: Bill[];
  totalAmount: number;
}

export interface OptimizationResult {
  allocations: CarAllocation[];
  unusedBills: Bill[];
  totalHours: number;
}
```

### 3.2 Constants (Mall Tiers)
| Tier | Min Spend | Reward Hours |
| :--- | :--- | :--- |
| Tier 1 | 500 | 4 |
| Tier 2 | 2,000 | 6 |
| Tier 3 | 5,000 | 8 |

## 4. Optimization Algorithm
The core problem is to assign each bill to at most one car such that the sum of `rewardHours` is maximized.

### 4.1 Constraints
- A bill cannot be split.
- A car can only claim **one** tier.
- A car must meet the `minSpend` of a tier to claim its reward.

### 4.2 Algorithm Strategy
Since the number of bills is typically small (< 20), we will use a **Recursive Backtracking** approach.
1. **Sort Bills:** Sort bills in descending order to prune the search space.
2. **Recursive Function:** `solve(billIndex, currentAllocations)`
   - Base case: All bills processed. Return current total hours.
   - For the current bill:
     - Try adding it to an existing car that hasn't reached Tier 3.
     - Try starting a new car with this bill.
     - Try skipping this bill (it might be optimal if it doesn't help reach a new tier and could be used elsewhere, though usually not the case if we want to maximize).
3. **Optimization:** Use memoization on the state `(billIndex, carStates)` to avoid redundant calculations.

## 5. UI Component Architecture
- **`App`**: Root component managing state for `bills` and `result`.
- **`BillManager`**:
    - `BillInput`: Controlled component for adding a bill.
    - `BillList`: Displays added bills with "remove" functionality.
- **`OptimizationDashboard`**:
    - `Summary`: Shows total amount and "Calculate" button.
    - `Results`: Grid of `CarCard` components.
- **`CarCard`**: Visualizes a car's allocation, tier reached, and reward hours.

## 6. Development Phases & Tasks
See `docs/tasks.md` for a detailed breakdown.
