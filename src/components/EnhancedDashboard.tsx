import React from 'react';
import {
  FinancialProfile,
  calculateAllScenarios,
  calculateSavingsRate,
  calculateAnnualSavings,
  calculateRequiredMonthlySavings,
  formatCurrency,
  formatPercentage,
  formatCompactNumber,
} from '../utils/enhancedFICalculations';

interface EnhancedDashboardProps {
  profile: FinancialProfile;
}

const EnhancedDashboard: React.FC<EnhancedDashboardProps> = ({ profile }) => {
  // Calculate results for all 4 scenarios
  const scenarioResults = calculateAllScenarios(profile);

  // Use Conservative scenario as primary for dashboard
  const primaryResults = scenarioResults[0]; // Conservative

  const savingsRate = calculateSavingsRate(profile.annualIncome, profile.annualExpenses);
  const annualSavings = calculateAnnualSavings(profile.annualIncome, profile.annualExpenses);
  const monthlySavings = annualSavings / 12;
  const requiredMonthlySavings = calculateRequiredMonthlySavings(profile, primaryResults.scenario);
  const progressToFIRE = (profile.currentNetWorth / (profile.annualExpenses / profile.safeWithdrawalRate)) * 100;

  // Key Metric Card Component
  const MetricCard: React.FC<{
    title: string;
    value: string;
    subtitle?: string;
    icon: string;
    color: string;
  }> = ({ title, value, subtitle, icon, color }) => (
    <div className={`rounded-lg border bg-card text-card-foreground shadow-sm p-6 border-l-4 ${color}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-muted-foreground mb-1">{title}</p>
          <p className="text-3xl font-bold mb-1">{value}</p>
          {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
        </div>
        <div className="text-4xl opacity-20">{icon}</div>
      </div>
    </div>
  );

  // Progress Bar Component
  const ProgressBar: React.FC<{
    label: string;
    current: number;
    target: number;
    description: string;
  }> = ({ label, current, target, description }) => {
    const progress = Math.min((current / target) * 100, 100);
    const isComplete = current >= target;
    const remaining = Math.max(target - current, 0);

    return (
      <div className="bg-muted/50 rounded-lg p-4 border">
        <div className="flex justify-between items-center mb-2">
          <div>
            <span className="font-medium">{label}</span>
            <span className="text-sm text-muted-foreground ml-2">({description})</span>
          </div>
          <div className="text-sm font-medium">
            {isComplete ? (
              <span className="text-green-600">✓ Complete</span>
            ) : (
              <span className="text-muted-foreground">{formatCompactNumber(remaining)} to go</span>
            )}
          </div>
        </div>
        <div className="relative w-full h-6 bg-muted rounded-full overflow-hidden">
          <div
            className={`h-full transition-all duration-500 ${
              isComplete ? 'bg-green-500' : progress > 50 ? 'bg-primary' : 'bg-muted-foreground'
            }`}
            style={{ width: `${progress}%` }}
          />
          <div className="absolute inset-0 flex items-center justify-center text-xs font-medium">
            {progress.toFixed(1)}% • {formatCompactNumber(current)} / {formatCompactNumber(target)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-8">
        <h1 className="text-4xl font-bold tracking-tight mb-2">Your FIRE Journey Dashboard</h1>
        <p className="text-xl text-muted-foreground">
          {primaryResults.yearsToFIRE === Infinity
            ? 'Adjust your savings to reach FIRE'
            : primaryResults.yearsToFIRE === 0
            ? '🎉 You are financially independent!'
            : `${primaryResults.yearsToFIRE.toFixed(1)} years until financial independence (Conservative scenario)`}
        </p>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Current Net Worth"
          value={formatCompactNumber(profile.currentNetWorth)}
          subtitle={`${progressToFIRE.toFixed(1)}% to FIRE`}
          icon="💰"
          color="border-blue-500"
        />
        <MetricCard
          title="FIRE Target"
          value={formatCompactNumber(profile.annualExpenses / profile.safeWithdrawalRate)}
          subtitle={`${1 / profile.safeWithdrawalRate}x annual expenses`}
          icon="🎯"
          color="border-blue-600"
        />
        <MetricCard
          title="Years to FIRE"
          value={primaryResults.yearsToFIRE === Infinity ? '∞' : primaryResults.yearsToFIRE.toFixed(1)}
          subtitle={
            primaryResults.yearsToFIRE !== Infinity
              ? `FIRE by age ${primaryResults.ageAtFIRE.toFixed(0)}`
              : 'Increase savings'
          }
          icon="⏱️"
          color="border-slate-600"
        />
        <MetricCard
          title="Savings Rate"
          value={formatPercentage(savingsRate)}
          subtitle={`${formatCurrency(monthlySavings, 0)}/month`}
          icon="📊"
          color="border-slate-700"
        />
      </div>

      {/* Portfolio Summary */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <h2 className="text-2xl font-semibold tracking-tight mb-4">Portfolio Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Total Portfolio Value</p>
            <p className="text-2xl font-bold">{formatCompactNumber(profile.currentNetWorth)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Monthly Contribution</p>
            <p className="text-2xl font-bold">{formatCurrency(monthlySavings, 0)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Annual Savings</p>
            <p className="text-2xl font-bold">{formatCurrency(annualSavings, 0)}</p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground mb-1">Required Monthly</p>
            <p className="text-2xl font-bold">
              {formatCurrency(requiredMonthlySavings, 0)}
            </p>
            <p className="text-xs text-muted-foreground">To reach FIRE by {profile.targetRetirementAge}</p>
          </div>
        </div>
      </div>

      {/* FIRE Milestones */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <h2 className="text-2xl font-semibold tracking-tight mb-6">FIRE Milestones</h2>
        <div className="space-y-4">
          {primaryResults.milestones.map((milestone) => (
            <ProgressBar
              key={milestone.name}
              label={milestone.name}
              current={profile.currentNetWorth}
              target={milestone.targetAmount}
              description={milestone.description}
            />
          ))}
        </div>
      </div>

      {/* 4 Scenario Comparison */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <h2 className="text-2xl font-semibold tracking-tight mb-6">Investment Scenario Comparison</h2>
        <p className="text-muted-foreground mb-6">
          Compare 4 different investment strategies to see how they affect your path to FIRE
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Scenario</th>
                <th className="px-4 py-3 text-right font-medium">Return (Nominal)</th>
                <th className="px-4 py-3 text-right font-medium">Return (Real)</th>
                <th className="px-4 py-3 text-right font-medium">Years to FIRE</th>
                <th className="px-4 py-3 text-right font-medium">FIRE Age</th>
                <th className="px-4 py-3 text-right font-medium">Portfolio @ Year 10</th>
                <th className="px-4 py-3 text-right font-medium">Portfolio @ Year 20</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {scenarioResults.map((result, index) => {
                const year10 = result.projections[Math.min(10, result.projections.length - 1)];
                const year20 = result.projections[Math.min(20, result.projections.length - 1)];

                return (
                  <tr
                    key={result.scenario.name}
                    className={`hover:bg-muted/50 ${index === 0 ? 'bg-muted/30' : ''}`}
                  >
                    <td className="px-4 py-3">
                      <div>
                        <p className="font-medium">{result.scenario.name}</p>
                        <p className="text-xs text-muted-foreground">{result.scenario.description}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatPercentage(result.scenario.nominalReturn)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatPercentage(result.scenario.realReturn)}
                    </td>
                    <td className="px-4 py-3 text-right font-medium">
                      {result.yearsToFIRE === Infinity ? '∞' : result.yearsToFIRE.toFixed(1)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {result.yearsToFIRE === Infinity ? 'N/A' : result.ageAtFIRE.toFixed(0)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatCompactNumber(year10.nominalValue)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      {formatCompactNumber(year20.nominalValue)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Scenario Details */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {scenarioResults.map((result) => (
            <div key={result.scenario.name} className="bg-muted/50 rounded-lg p-4 border">
              <h3 className="font-semibold mb-2">{result.scenario.name}</h3>
              <p className="text-xs text-muted-foreground mb-3 italic">{result.scenario.philosophy}</p>
              <div className="space-y-1 text-xs">
                <p className="font-medium">
                  Asset Mix:
                </p>
                {result.scenario.assetClasses.map((asset) => (
                  <p key={asset.name} className="text-muted-foreground pl-2">
                    {asset.allocation.toFixed(1)}% {asset.name}
                  </p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Insights */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <h2 className="text-2xl font-semibold tracking-tight mb-4">Quick Insights</h2>
        <ul className="space-y-3">
          <li className="flex items-start">
            <span className="text-blue-600 mr-3 text-xl">💡</span>
            <div>
              <p className="font-medium">
                Scenario Impact: The difference between Conservative and Moonshot scenarios is{' '}
                {(scenarioResults[0].yearsToFIRE - scenarioResults[3].yearsToFIRE).toFixed(1)} years
              </p>
              <p className="text-sm text-muted-foreground">
                Higher returns significantly accelerate your path to FIRE, but come with increased risk
              </p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-blue-500 mr-3 text-xl">📈</span>
            <div>
              <p className="font-medium">
                {savingsRate >= 0.5
                  ? 'Excellent! Your 50%+ savings rate puts you on an aggressive FIRE path'
                  : savingsRate >= 0.3
                  ? 'Good progress! Your savings rate is solid for reaching FIRE'
                  : 'Consider increasing your savings rate to accelerate your FIRE journey'}
              </p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-slate-600 mr-3 text-xl">🎯</span>
            <div>
              <p className="font-medium">
                {requiredMonthlySavings > monthlySavings
                  ? `You need to save an additional ${formatCurrency(
                      requiredMonthlySavings - monthlySavings,
                      0
                    )}/month to reach FIRE by age ${profile.targetRetirementAge}`
                  : `You're on track! Continue saving ${formatCurrency(monthlySavings, 0)}/month`}
              </p>
            </div>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default EnhancedDashboard;
