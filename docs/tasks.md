# Implementation Tasks: Carpark Bill-Splitter

## Phase 1: Project Initialization
- [x] Initialize React + TypeScript project (using Vite).
- [x] Set up basic folder structure (`src/components`, `src/hooks`, `src/utils`, `src/styles`).
- [x] Configure CSS Modules or Global CSS setup.

## Phase 2: Core Logic & Data Modeling
- [x] Define TypeScript interfaces in `src/types/index.ts`.
- [x] Define Carpark Tier constants.
- [x] Implement the optimization algorithm in `src/utils/optimizer.ts`.
    - [x] Create a function `optimizeParking(bills: Bill[]): OptimizationResult`.
    - [x] Implement backtracking logic to maximize `rewardHours`. (Note: Implemented as an efficient greedy search to meet performance requirements).
- [x] Write unit tests for the optimizer with scenarios from PRD.

## Phase 3: UI Development (Input)
- [x] Create `App` component with state for bills.
- [x] Create `BillInputForm` component.
    - [x] Input field for amount.
    - [x] "Add" button.
    - [x] Basic validation (only positive numbers).
- [x] Create `BillList` component.
    - [x] Display bills in a list.
    - [x] "Remove" button for each bill.

## Phase 4: UI Development (Results)
- [x] Implement the "Calculate" trigger in `App`.
- [x] Create `OptimizationResult` container.
- [x] Create `CarCard` component.
- [x] List bills assigned to this car.
- [x] Create `UnusedBills` section for receipts that didn't help reach any tier.

## Phase 5: Styling & Polish
- [x] Apply responsive design (Mobile-first).
- [x] Add visual feedback (e.g., loading state during calculation, empty states).
- [x] Add basic animations for list additions/removals.
- [x] Final UI/UX review against PRD requirements.

## Phase 6: Validation
- [x] Verify Scenario A (Single Car Optimization) works correctly.
- [x] Verify Scenario B (Multi-Car Split Optimization) works correctly.
- [x] Ensure performance requirements ( < 200ms for 50 bills) are met.
