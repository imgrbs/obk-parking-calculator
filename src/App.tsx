import { useState } from 'react'
import './styles/App.css'
import type { Bill, OptimizationResult } from './types'
import BillInputForm from './components/BillInputForm'
import BillList from './components/BillList'
import OptimizationResultContainer from './components/OptimizationResultContainer'
import { optimizeParking } from './utils/optimizer'

function App() {
  const [bills, setBills] = useState<Bill[]>([])
  const [result, setResult] = useState<OptimizationResult | null>(null)
  const [isCalculating, setIsCalculating] = useState(false)

  const handleAddBill = (amount: number) => {
    const newBill: Bill = {
      id: crypto.randomUUID(),
      amount,
    }
    setBills((prev) => [...prev, newBill])
    setResult(null) // Reset result when bills change
  }

  const handleRemoveBill = (id: string) => {
    setBills((prev) => prev.filter((bill) => bill.id !== id))
    setResult(null) // Reset result when bills change
  }

  const handleCalculate = () => {
    if (bills.length === 0) return
    setIsCalculating(true)
    
    // Simulate a brief calculation time for better UX feedback
    setTimeout(() => {
      const optimizationResult = optimizeParking(bills)
      setResult(optimizationResult)
      setIsCalculating(false)
      
      // Small delay to ensure the DOM is updated before scrolling
      setTimeout(() => {
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' })
      }, 50)
    }, 500)
  }

  return (
    <div className="App">
      <header>
        <h1>Carpark Bill-Splitter</h1>
        <p className="subtitle">Maximize your free parking hours</p>
      </header>
      
      <main className="container">
        <section className="input-section">
          <BillInputForm onAddBill={handleAddBill} />
          <BillList bills={bills} onRemoveBill={handleRemoveBill} />
          
          {bills.length > 0 && (
            <button 
              className={`calculate-button ${isCalculating ? 'loading' : ''}`} 
              onClick={handleCalculate}
              disabled={isCalculating}
            >
              {isCalculating ? 'Calculating...' : 'Calculate Optimization'}
            </button>
          )}
        </section>

        {result && !isCalculating && (
          <section id="results-section" className="results-section fade-in">
            <h2>Optimization Results</h2>
            <div className="summary-stat">
              Total Saved Hours: <strong>{result.totalHours} Hours</strong> across <strong>{result.allocations.filter(a => a.tier).length} Cars</strong>
            </div>
            <OptimizationResultContainer result={result} />
          </section>
        )}
      </main>
    </div>
  )
}

export default App
