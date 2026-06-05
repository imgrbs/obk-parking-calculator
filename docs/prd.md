# Product Requirement Document (PRD)
## Feature: Carpark Bill-Splitting & Optimization System

| Metadata | Details |
| :--- | :--- |
| **Document Version** | v1.0.0 |
| **Status** | Draft |
| **Author** | Product Management Team |
| **Target Release** | Q3 2026 |
| **Core Feature** | Split bill following carpark criteria |

---

## 1. Feature Overview
### 1.1 Problem Statement
When customers visit a shopping mall, they often accumulate multiple individual receipts/bills from various stores. The mall offers carpark discounts based on specific spending thresholds. However, these thresholds are applied *per car* and do not stack iteratively on a single vehicle (e.g., spending 2,500 Baht on one car still only yields the 2,000 Baht tier reward). Customers currently have to manually compute how to combine and distribute their receipts among a group of friends/cars to maximize their collective free parking hours, which is confusing and inefficient.

### 1.2 Objective
To build an intelligent bill-splitting and parking optimization feature that allows users to input multiple bill amounts and automatically calculates the most cost-effective and optimal distribution of those bills across multiple cars, matching the mall’s carpark criteria perfectly.

---

## 2. User Personas & User Stories

### 2.1 User Personas
* **The Group Organizer (Primary):** Drives to the mall with friends in multiple cars. Collects all receipts at the end of the trip to distribute them optimally so everyone pays the least amount of parking fees.
* **The High Spender (Secondary):** Spends a large amount on a single or few receipts and wants to see if they can help split their excess rewards with a friend's car.

### 2.2 User Stories
1.  **As a user**, I want to input multiple separate bill amounts into the system so that I don't have to pre-calculate the total myself.
2.  **As a user**, I want the system to automatically calculate the total sum of all inputted bills.
3.  **As a user**, I want the system to recommend the absolute best distribution of these bills across multiple cars based on the mall's parking criteria, ensuring zero or minimal "wasted" expenditure.

---

## 3. Business Logic & Carpark Criteria

The system must evaluate allocations based on the official mall parking tiers. Each tier reward is valid for **one car only** and cannot be stacked on the same vehicle.

### 3.1 Tier Threshold Matrix
| Tier | Minimum Spend (THB) | Reward (Free Parking Hours) | Applicability |
| :--- | :--- | :--- | :--- |
| **Tier 1** | 500 Baht | 4 Hours | Exactly 1 Car |
| **Tier 2** | 2,000 Baht | 6 Hours | Exactly 1 Car |
| **Tier 3** | 5,000 Baht | 8 Hours | Exactly 1 Car |

### 3.2 Core Allocation Rules
* **Non-Stackability:** A single car can only utilize one tier. For example, a single car cannot claim 4 hours + 6 hours by submitting 2,500 Baht. It will simply fall into Tier 2 (6 hours), wasting 500 Baht of potential credit.
* **Optimization Goal:** The system's algorithm must prioritize maximizing **Total Combined Free Hours** or **Total Cars Covered**, redistributing individual bill components to match the thresholds precisely.

---

## 4. Functional Requirements

### 4.1 Bill Input Interface
* **FR-1.1:** The system shall provide a dynamic form allowing users to add an arbitrary number of bill items (Add Row / Delete Row).
* **FR-1.2:** Each input field must accept numerical values representing the Baht amount.
* **FR-1.3:** The system shall display a real-time running total of all entered bills.

### 4.2 Optimization & Calculation Engine
* **FR-2.1:** The system must evaluate the combined total and individual breakdowns to match them against Tier 3 (5000), Tier 2 (2000), and Tier 1 (500).
* **FR-2.2:** The system must output the optimal configuration of cars and specify which exact bills (or combinations of bills) should be assigned to Car 1, Car 2, etc.

#### Scenario Examples & Expected Outputs:

* **Scenario A (Single Car Optimization):**
    * *Input Bills:* `1500` + `500`
    * *Total Sum:* 2,000 Baht
    * *Engine Output:* Worth utilizing for **1 Car** to hit **Tier 2 (6 Hours)**.
    * *Allocation:* Car 1 = 2,000 Baht (Consisting of Bill 1 + Bill 2).

* **Scenario B (Multi-Car Split Optimization):**
    * *Input Bills:* `1200` + `300` + `400` + `200` + `400`
    * *Total Sum:* 2,500 Baht
    * *Engine Output:* Worth splitting across **2 Cars** to unlock a total of **10 Hours** of free parking.
    * *Allocation:*
        * **Car 1:** Requires 2,000 Baht to unlock Tier 2 (6 Hours). *(Combination: 1200 + 300 + 400 + 100)*
        * **Car 2:** Requires 500 Baht to unlock Tier 1 (4 Hours). *(Combination: 200 + 300 remaining balance)*
        * *Note:* If exact item splitting isn't possible due to receipt physical boundaries, the engine will suggest the closest mathematical receipt combination, or advise the user on how to pool them.

---

## 5. UI/UX Requirements
* **Step 1: Input Screen**
    * Clean list format with an "+ Add Bill" button.
    * Large "Calculate Optimal Parking" action button.
* **Step 2: Results Dashboard**
    * Visual visualizer showing card layout per Car (e.g., "Car 1: 6 Hours Free", "Car 2: 4 Hours Free").
    * Under each car card, list out the exact receipts assigned to it.
    * Show a summary stat: "Total Saved Hours: 10 Hours across 2 Cars".

---

## 6. Non-Functional Requirements
* **Performance:** The optimization calculation should take less than 200ms for up to 50 concurrent bill inputs.
* **Localization:** Currency symbols and formatting must default to Thai Baht (Baht / THB).
* **Mobile Responsiveness:** The UI must be highly optimized for mobile web/app views, as users will use this directly inside or next to their cars in the mall.