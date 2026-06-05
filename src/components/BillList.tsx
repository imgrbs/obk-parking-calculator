import React from 'react';
import type { Bill } from '../types';

interface BillListProps {
  bills: Bill[];
  onRemoveBill: (id: string) => void;
}

const BillList: React.FC<BillListProps> = ({ bills, onRemoveBill }) => {
  const totalAmount = bills.reduce((sum, bill) => sum + bill.amount, 0);

  return (
    <div className="bill-list-container">
      <h3>Bills</h3>
      {bills.length === 0 ? (
        <div className="empty-list">
          <p>No bills added yet. Add some receipts to get started!</p>
          <div className="empty-state-icon" style={{ fontSize: '2rem', marginTop: '0.5rem' }}>📄</div>
        </div>
      ) : (
        <>
          <ul className="bill-list">
            {bills.map((bill) => (
              <li key={bill.id} className="bill-item">
                <span>{bill.amount.toLocaleString()} THB</span>
                <button onClick={() => onRemoveBill(bill.id)} className="remove-btn">
                  Remove
                </button>
              </li>
            ))}
          </ul>
          <div className="bill-list-footer">
            <strong>Total: {totalAmount.toLocaleString()} THB</strong>
          </div>
        </>
      )}
    </div>
  );
};

export default BillList;
