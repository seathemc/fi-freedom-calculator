import React, { useState, useEffect } from 'react';
import './App.css';
import { FinancialData, calculateFIResults } from './utils/fiCalculations';
import FinancialInputForm from './components/FinancialInputForm';
import FIDashboard from './components/FIDashboard';
import WealthProjectionChart from './components/WealthProjectionChart';
import ScenarioComparison from './components/ScenarioComparison';

function App() {
  // Default financial data
  const [financialData, setFinancialData] = useState<FinancialData>({
    currentAge: 30,
    retirementAge: 65,
    currentNetWorth: 50000,
    annualIncome: 80000,
    annualExpenses: 40000,
    currentSavingsRate: 0.30, // 30%
    expectedReturnRate: 0.07, // 7%
    inflationRate: 0.03, // 3%
    safeWithdrawalRate: 0.04, // 4%
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'projections' | 'scenarios'>('dashboard');

  // Calculate FI results whenever data changes
  const fiResults = calculateFIResults(financialData);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('fiCalculatorData');
    if (saved) {
      try {
        setFinancialData(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved data', e);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('fiCalculatorData', JSON.stringify(financialData));
  }, [financialData]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            FI Freedom Calculator
          </h1>
          <p className="text-gray-600">
            Plan your path to financial independence with powerful scenario modeling
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8 border-b border-gray-300">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === 'dashboard'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('projections')}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === 'projections'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              Wealth Projection
            </button>
            <button
              onClick={() => setActiveTab('scenarios')}
              className={`pb-4 px-1 border-b-2 font-medium transition-colors ${
                activeTab === 'scenarios'
                  ? 'border-blue-600 text-blue-600'
                  : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
              }`}
            >
              What-If Scenarios
            </button>
          </nav>
        </div>

        {/* Input Form - Always visible */}
        <div className="mb-8">
          <FinancialInputForm data={financialData} onChange={setFinancialData} />
        </div>

        {/* Content based on active tab */}
        {activeTab === 'dashboard' && (
          <FIDashboard results={fiResults} savingsRate={financialData.currentSavingsRate} />
        )}

        {activeTab === 'projections' && (
          <WealthProjectionChart results={fiResults} />
        )}

        {activeTab === 'scenarios' && (
          <ScenarioComparison baseData={financialData} />
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-sm text-gray-600">
          <p>
            Built with inspiration from the Maybe Finance open-source project.
          </p>
          <p className="mt-2">
            Disclaimer: This tool provides educational estimates only. Consult a financial advisor for personalized advice.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
