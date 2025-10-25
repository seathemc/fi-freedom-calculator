import React from 'react';
import { FIResults, formatCurrency, formatPercentage } from '../utils/fiCalculations';

interface FIDashboardProps {
  results: FIResults;
  savingsRate: number;
}

const FIDashboard: React.FC<FIDashboardProps> = ({ results, savingsRate }) => {
  const { fiNumber, coastFINumber, yearsToFI, ageAtFI, monthlyContribution, coastFIAge } = results;

  const MetricCard: React.FC<{
    title: string;
    value: string;
    subtitle?: string;
    color: string;
    icon: string;
  }> = ({ title, value, subtitle, color, icon }) => (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${color}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 mb-1">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mb-1">{value}</p>
          {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
        <div className="text-4xl opacity-20">{icon}</div>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg shadow-lg p-8 text-white">
        <h1 className="text-4xl font-bold mb-2">Your Path to Financial Independence</h1>
        <p className="text-xl opacity-90">
          {yearsToFI === Infinity
            ? 'Adjust your savings rate to reach FI'
            : yearsToFI === 0
            ? 'Congratulations! You are financially independent! 🎉'
            : `You're ${yearsToFI.toFixed(1)} years away from financial freedom`}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <MetricCard
          title="FI Number"
          value={formatCurrency(fiNumber)}
          subtitle="Amount needed for full financial independence"
          color="border-green-500"
          icon="🎯"
        />

        <MetricCard
          title="Years to FI"
          value={yearsToFI === Infinity ? '∞' : yearsToFI.toFixed(1)}
          subtitle={
            yearsToFI !== Infinity && yearsToFI > 0
              ? `FI by age ${ageAtFI.toFixed(0)}`
              : 'Already at FI!'
          }
          color="border-blue-500"
          icon="⏱️"
        />

        <MetricCard
          title="Monthly Investment"
          value={formatCurrency(monthlyContribution)}
          subtitle={`Savings rate: ${formatPercentage(savingsRate)}`}
          color="border-purple-500"
          icon="💰"
        />

        <MetricCard
          title="Coast FI Number"
          value={formatCurrency(coastFINumber)}
          subtitle="Amount to let investments grow without contributions"
          color="border-orange-500"
          icon="🏖️"
        />

        <MetricCard
          title="Coast FI Age"
          value={coastFIAge ? coastFIAge.toString() : 'N/A'}
          subtitle={
            coastFIAge
              ? coastFIAge <= results.ages[0]
                ? 'You can coast now!'
                : `${coastFIAge - results.ages[0]} years until Coast FI`
              : 'Increase savings to reach Coast FI'
          }
          color="border-teal-500"
          icon="🌴"
        />

        <MetricCard
          title="Projected Net Worth"
          value={formatCurrency(
            results.projectedNetWorth[Math.min(Math.floor(yearsToFI), results.projectedNetWorth.length - 1)]
          )}
          subtitle={`At age ${ageAtFI.toFixed(0)}`}
          color="border-indigo-500"
          icon="📈"
        />
      </div>

      {/* FI Milestones */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">FI Milestones</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Lean FI (50% expenses)</p>
              <p className="text-sm text-gray-600">{formatCurrency(fiNumber * 0.5)}</p>
            </div>
            <div className="text-2xl">🏃</div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Regular FI (100% expenses)</p>
              <p className="text-sm text-gray-600">{formatCurrency(fiNumber)}</p>
            </div>
            <div className="text-2xl">🎯</div>
          </div>

          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
            <div>
              <p className="font-medium text-gray-900">Fat FI (150% expenses)</p>
              <p className="text-sm text-gray-600">{formatCurrency(fiNumber * 1.5)}</p>
            </div>
            <div className="text-2xl">🏰</div>
          </div>
        </div>
      </div>

      {/* Quick Tips */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Tips to Accelerate FI</h3>
        <ul className="space-y-2 text-gray-700">
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            <span>Increase your savings rate by reducing expenses or increasing income</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            <span>Invest consistently in low-cost index funds</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            <span>Aim for Coast FI first - it's more achievable and reduces pressure</span>
          </li>
          <li className="flex items-start">
            <span className="text-green-500 mr-2">✓</span>
            <span>Every 1% increase in savings rate can reduce years to FI significantly</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default FIDashboard;
