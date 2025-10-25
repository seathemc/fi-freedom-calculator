import React from 'react';
import { FinancialData } from '../utils/fiCalculations';

interface FinancialInputFormProps {
  data: FinancialData;
  onChange: (data: FinancialData) => void;
}

const FinancialInputForm: React.FC<FinancialInputFormProps> = ({ data, onChange }) => {
  const handleChange = (field: keyof FinancialData, value: number) => {
    onChange({
      ...data,
      [field]: value,
    });
  };

  const handlePercentageChange = (field: keyof FinancialData, value: number) => {
    // Convert percentage input to decimal
    onChange({
      ...data,
      [field]: value / 100,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">Your Financial Information</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Age
          </label>
          <input
            type="number"
            value={data.currentAge}
            onChange={(e) => handleChange('currentAge', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Target Retirement Age
          </label>
          <input
            type="number"
            value={data.retirementAge}
            onChange={(e) => handleChange('retirementAge', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Financial Data */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Current Net Worth ($)
          </label>
          <input
            type="number"
            value={data.currentNetWorth}
            onChange={(e) => handleChange('currentNetWorth', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Annual Income ($)
          </label>
          <input
            type="number"
            value={data.annualIncome}
            onChange={(e) => handleChange('annualIncome', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Annual Expenses ($)
          </label>
          <input
            type="number"
            value={data.annualExpenses}
            onChange={(e) => handleChange('annualExpenses', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Savings Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={(data.currentSavingsRate * 100).toFixed(1)}
            onChange={(e) => handlePercentageChange('currentSavingsRate', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        {/* Investment Assumptions */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Expected Return Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={(data.expectedReturnRate * 100).toFixed(1)}
            onChange={(e) => handlePercentageChange('expectedReturnRate', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Inflation Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={(data.inflationRate * 100).toFixed(1)}
            onChange={(e) => handlePercentageChange('inflationRate', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Safe Withdrawal Rate (%)
          </label>
          <input
            type="number"
            step="0.1"
            value={(data.safeWithdrawalRate * 100).toFixed(1)}
            onChange={(e) => handlePercentageChange('safeWithdrawalRate', parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-gray-600">
          <strong>Tip:</strong> The 4% rule (Safe Withdrawal Rate) is a common guideline for sustainable retirement withdrawals.
          Your FI number is calculated as 25x your annual expenses.
        </p>
      </div>
    </div>
  );
};

export default FinancialInputForm;
