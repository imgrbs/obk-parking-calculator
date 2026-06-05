import React from 'react';
import type { OptimizationResult } from '../types';
import CarCard from './CarCard';
import UnusedBills from './UnusedBills';

interface OptimizationResultContainerProps {
  result: OptimizationResult;
}

const OptimizationResultContainer: React.FC<OptimizationResultContainerProps> = ({ result }) => {
  return (
    <div className="optimization-result-container">
      <div className="allocations-grid">
        {result.allocations.map((allocation) => (
          <CarCard key={allocation.carId} allocation={allocation} />
        ))}
      </div>
      
      <UnusedBills bills={result.unusedBills} />
    </div>
  );
};

export default OptimizationResultContainer;
