import React from 'react';
import type { Bill } from '../types';

interface UnusedBillsProps {
  bills: Bill[];
}

const UnusedBills: React.FC<UnusedBillsProps> = ({ bills }) => {
  if (bills.length === 0) return null;

  return (
    <div className="unused-bills">
      <h3>Unused Receipts</h3>
      <p>These receipts did not contribute to reaching any parking tiers.</p>
      <ul>
        {bills.map((bill) => (
          <li key={bill.id}>
            {bill.amount.toLocaleString()} THB
          </li>
        ))}
      </ul>
      <div className="unused-total">
        Total Unused: <strong>{bills.reduce((sum, b) => sum + b.amount, 0).toLocaleString()} THB</strong>
      </div>
    </div>
  );
};

export default UnusedBills;
