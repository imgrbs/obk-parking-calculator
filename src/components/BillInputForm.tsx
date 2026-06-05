import React, { useState } from 'react';

interface BillInputFormProps {
  onAddBill: (amount: number) => void;
}

const BillInputForm: React.FC<BillInputFormProps> = ({ onAddBill }) => {
  const [amount, setAmount] = useState<string>('');
  const [error, setError] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);

    if (isNaN(numAmount) || numAmount <= 0) {
      setError('Please enter a valid positive amount.');
      return;
    }

    onAddBill(numAmount);
    setAmount('');
    setError('');
  };

  return (
    <form onSubmit={handleSubmit} className="bill-input-form">
      <div className="input-group">
        <input
          type="number"
          placeholder="Enter bill amount (THB)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          step="0.01"
          min="0"
        />
        <button type="submit">Add Bill</button>
      </div>
      {error && <p className="error-message">{error}</p>}
    </form>
  );
};

export default BillInputForm;
