import React from 'react';
import type { CarAllocation } from '../types';

interface CarCardProps {
  allocation: CarAllocation;
}

const CarCard: React.FC<CarCardProps> = ({ allocation }) => {
  return (
    <div className="car-card">
      <div className="car-card-header">
        <h3>{allocation.carId}</h3>
        {allocation.tier ? (
          <span className="tier-badge">
            Tier {allocation.tier.id}: {allocation.tier.rewardHours} Hours
          </span>
        ) : (
          <span className="tier-badge no-tier">No Tier Reached</span>
        )}
      </div>
      
      <div className="car-card-body">
        <p className="total-amount">
          Total Spent: <strong>{allocation.totalAmount.toLocaleString()} THB</strong>
        </p>
        
        <div className="bill-list-mini">
          <h4>Bills:</h4>
          <ul>
            {allocation.bills.map((bill) => (
              <li key={bill.id}>
                {bill.amount.toLocaleString()} THB
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
