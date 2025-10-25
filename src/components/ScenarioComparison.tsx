import React, { useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { FinancialData, calculateFIResults, formatCurrency } from '../utils/fiCalculations';

interface ScenarioComparisonProps {
  baseData: FinancialData;
}

interface Scenario {
  name: string;
  color: string;
  data: FinancialData;
}

const ScenarioComparison: React.FC<ScenarioComparisonProps> = ({ baseData }) => {
  const [scenarios, setScenarios] = useState<Scenario[]>([
    { name: 'Current Plan', color: '#3b82f6', data: baseData },
  ]);

  const [newScenarioName, setNewScenarioName] = useState('');
  const [savingsRateAdjustment, setSavingsRateAdjustment] = useState(0);
  const [returnRateAdjustment, setReturnRateAdjustment] = useState(0);
  const [expensesAdjustment, setExpensesAdjustment] = useState(0);

  const colors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

  const addScenario = () => {
    if (!newScenarioName) return;

    const adjustedData: FinancialData = {
      ...baseData,
      currentSavingsRate: Math.max(
        0,
        Math.min(1, baseData.currentSavingsRate + savingsRateAdjustment / 100)
      ),
      expectedReturnRate: Math.max(
        0,
        baseData.expectedReturnRate + returnRateAdjustment / 100
      ),
      annualExpenses: Math.max(
        0,
        baseData.annualExpenses * (1 + expensesAdjustment / 100)
      ),
    };

    const newScenario: Scenario = {
      name: newScenarioName,
      color: colors[scenarios.length % colors.length],
      data: adjustedData,
    };

    setScenarios([...scenarios, newScenario]);
    setNewScenarioName('');
    setSavingsRateAdjustment(0);
    setReturnRateAdjustment(0);
    setExpensesAdjustment(0);
  };

  const removeScenario = (index: number) => {
    if (index === 0) return; // Don't remove base scenario
    setScenarios(scenarios.filter((_, i) => i !== index));
  };

  // Calculate results for all scenarios
  const scenarioResults = scenarios.map((scenario) => ({
    name: scenario.name,
    color: scenario.color,
    results: calculateFIResults(scenario.data),
    data: scenario.data,
  }));

  // Prepare chart data
  const maxProjectionLength = Math.max(
    ...scenarioResults.map((s) => s.results.projectedNetWorth.length)
  );

  const chartData = Array.from({ length: maxProjectionLength }, (_, i) => {
    const age = baseData.currentAge + i;
    const dataPoint: any = { age };

    scenarioResults.forEach((scenario) => {
      dataPoint[scenario.name] = scenario.results.projectedNetWorth[i] || null;
    });

    return dataPoint;
  });

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-300 rounded-lg shadow-lg">
          <p className="font-bold text-gray-800 mb-2">Age: {payload[0].payload.age}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              {entry.name}: {formatCurrency(entry.value)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">
          What-If Scenario Comparison
        </h3>

        {/* Scenario Builder */}
        <div className="bg-gray-50 rounded-lg p-6 mb-6">
          <h4 className="font-semibold text-gray-800 mb-4">Create New Scenario</h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Scenario Name
              </label>
              <input
                type="text"
                value={newScenarioName}
                onChange={(e) => setNewScenarioName(e.target.value)}
                placeholder="e.g., Aggressive Savings"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Savings Rate Change (%)
              </label>
              <input
                type="number"
                step="1"
                value={savingsRateAdjustment}
                onChange={(e) => setSavingsRateAdjustment(parseFloat(e.target.value) || 0)}
                placeholder="e.g., +10 for 10% more"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Return Rate Change (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={returnRateAdjustment}
                onChange={(e) => setReturnRateAdjustment(parseFloat(e.target.value) || 0)}
                placeholder="e.g., +2 for 2% more"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Expenses Change (%)
              </label>
              <input
                type="number"
                step="1"
                value={expensesAdjustment}
                onChange={(e) => setExpensesAdjustment(parseFloat(e.target.value) || 0)}
                placeholder="e.g., -20 for 20% less"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <button
            onClick={addScenario}
            disabled={!newScenarioName}
            className="w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium"
          >
            Add Scenario
          </button>
        </div>

        {/* Scenario Comparison Chart */}
        <div className="mb-6">
          <h4 className="font-semibold text-gray-800 mb-4">Net Worth Projection Comparison</h4>
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="age"
                label={{ value: 'Age', position: 'insideBottom', offset: -5 }}
                stroke="#6b7280"
              />
              <YAxis
                label={{ value: 'Net Worth ($)', angle: -90, position: 'insideLeft' }}
                stroke="#6b7280"
                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />

              {scenarioResults.map((scenario) => (
                <Line
                  key={scenario.name}
                  type="monotone"
                  dataKey={scenario.name}
                  stroke={scenario.color}
                  strokeWidth={3}
                  dot={false}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Scenario Comparison Table */}
        <div className="overflow-x-auto">
          <h4 className="font-semibold text-gray-800 mb-4">Scenario Metrics</h4>
          <table className="w-full text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-gray-700">Scenario</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Savings Rate</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Return Rate</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">FI Number</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Years to FI</th>
                <th className="px-4 py-3 text-right font-medium text-gray-700">Age at FI</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {scenarioResults.map((scenario, index) => (
                <tr key={scenario.name} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center">
                      <div
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: scenario.color }}
                      ></div>
                      <span className="font-medium">{scenario.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-right">
                    {(scenario.data.currentSavingsRate * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-right">
                    {(scenario.data.expectedReturnRate * 100).toFixed(1)}%
                  </td>
                  <td className="px-4 py-3 text-right">
                    {formatCurrency(scenario.results.fiNumber)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {scenario.results.yearsToFI === Infinity
                      ? '∞'
                      : scenario.results.yearsToFI.toFixed(1)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {scenario.results.yearsToFI === Infinity
                      ? 'N/A'
                      : scenario.results.ageAtFI.toFixed(0)}
                  </td>
                  <td className="px-4 py-3 text-right">
                    {index > 0 && (
                      <button
                        onClick={() => removeScenario(index)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Remove
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Scenario Templates */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h4 className="font-semibold text-gray-800 mb-4">Quick Scenario Templates</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => {
              setNewScenarioName('Aggressive Savings (+10%)');
              setSavingsRateAdjustment(10);
              setReturnRateAdjustment(0);
              setExpensesAdjustment(0);
            }}
            className="p-4 border-2 border-green-500 rounded-lg hover:bg-green-50 text-left"
          >
            <div className="font-medium text-gray-900">Aggressive Savings</div>
            <div className="text-sm text-gray-600">+10% savings rate</div>
          </button>

          <button
            onClick={() => {
              setNewScenarioName('Lean FIRE (-30% expenses)');
              setSavingsRateAdjustment(0);
              setReturnRateAdjustment(0);
              setExpensesAdjustment(-30);
            }}
            className="p-4 border-2 border-orange-500 rounded-lg hover:bg-orange-50 text-left"
          >
            <div className="font-medium text-gray-900">Lean FIRE</div>
            <div className="text-sm text-gray-600">-30% expenses</div>
          </button>

          <button
            onClick={() => {
              setNewScenarioName('Conservative Returns (-2%)');
              setSavingsRateAdjustment(0);
              setReturnRateAdjustment(-2);
              setExpensesAdjustment(0);
            }}
            className="p-4 border-2 border-blue-500 rounded-lg hover:bg-blue-50 text-left"
          >
            <div className="font-medium text-gray-900">Conservative Returns</div>
            <div className="text-sm text-gray-600">-2% return rate</div>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ScenarioComparison;
