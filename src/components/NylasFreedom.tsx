import React from 'react';
import {
  FinancialProfile,
  calculateAllScenarios,
  formatCurrency,
  formatCompactNumber,
} from '../utils/enhancedFICalculations';

interface NylasFreedomProps {
  profile: FinancialProfile;
  nylasCurrentAge?: number;
}

const NylasFreedom: React.FC<NylasFreedomProps> = ({ profile, nylasCurrentAge = 0 }) => {
  // Calculate results for all 4 scenarios
  const scenarioResults = calculateAllScenarios(profile);

  // Key milestone ages for Nyla
  const milestoneAges = [
    { age: 5, label: 'Kindergarten', emoji: '🎒', description: 'Starting school' },
    { age: 10, label: 'Elementary', emoji: '📚', description: 'Double digits!' },
    { age: 13, label: 'Teenager', emoji: '🎉', description: 'Becoming a teen' },
    { age: 16, label: 'Sweet Sixteen', emoji: '🚗', description: 'Driving age' },
    { age: 18, label: 'College/University', emoji: '🎓', description: 'Higher education' },
    { age: 21, label: 'Young Adult', emoji: '🌟', description: 'Legal adult milestone' },
    { age: 25, label: 'Quarter Century', emoji: '💼', description: 'Career building' },
  ];

  // Calculate portfolio value at each milestone age for each scenario
  const calculatePortfolioAtAge = (targetAge: number, scenarioIndex: number) => {
    const yearsFromNow = targetAge - nylasCurrentAge;

    if (yearsFromNow < 0) {
      return null; // Age already passed
    }

    const result = scenarioResults[scenarioIndex];
    const projection = result.projections.find(p => Math.floor(p.year) === yearsFromNow);

    if (projection) {
      return projection.nominalValue;
    }

    // If exact year not found, find closest year
    const closestProjection = result.projections.reduce((prev, curr) =>
      Math.abs(curr.year - yearsFromNow) < Math.abs(prev.year - yearsFromNow) ? curr : prev
    );

    return closestProjection?.nominalValue || 0;
  };

  // Milestone Card Component
  const MilestoneCard: React.FC<{
    milestone: typeof milestoneAges[0];
    scenarioIndex: number;
    scenarioName: string;
    color: string;
  }> = ({ milestone, scenarioIndex, scenarioName, color }) => {
    const portfolioValue = calculatePortfolioAtAge(milestone.age, scenarioIndex);
    const yearFromNow = milestone.age - nylasCurrentAge;
    const calendarYear = new Date().getFullYear() + yearFromNow;

    if (portfolioValue === null) {
      return null; // Don't show milestones that have passed
    }

    return (
      <div className={`rounded-lg border bg-card text-card-foreground shadow-sm p-5 border-l-4 ${color}`}>
        <div className="flex items-start justify-between mb-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-2xl">{milestone.emoji}</span>
              <h4 className="text-lg font-semibold">{milestone.label}</h4>
            </div>
            <p className="text-sm text-muted-foreground">{milestone.description}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-muted-foreground">Age {milestone.age}</p>
            <p className="text-xs text-muted-foreground">{calendarYear}</p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-baseline">
            <span className="text-sm text-muted-foreground">Portfolio Value:</span>
            <span className="text-xl font-bold">{formatCompactNumber(portfolioValue)}</span>
          </div>
          <div className="text-xs text-muted-foreground">
            {yearFromNow} {yearFromNow === 1 ? 'year' : 'years'} from now
          </div>
        </div>
      </div>
    );
  };

  const scenarioColors = [
    'border-slate-400',  // Conservative
    'border-blue-500',   // Moderate
    'border-blue-700',   // Aggressive
    'border-slate-900',  // Moonshot
  ];

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-8 bg-gradient-to-r from-blue-50 to-slate-50">
        <div className="flex items-center gap-3 mb-3">
          <span className="text-5xl">✨</span>
          <h1 className="text-4xl font-bold tracking-tight">Nyla's Freedom</h1>
        </div>
        <p className="text-xl text-muted-foreground mb-4">
          Celebrating every milestone with financial freedom
        </p>
        <p className="text-muted-foreground">
          See how your investment choices today create possibilities for Nyla's tomorrow.
          Each scenario shows the liquid assets available at her major life milestones.
        </p>
      </div>

      {/* Current Age Input */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold mb-1">Nyla's Current Age</h3>
            <p className="text-sm text-muted-foreground">
              Update this to calculate milestones from her current age
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={nylasCurrentAge}
              disabled
              className="w-24 h-12 rounded-md border border-input bg-muted px-4 text-lg font-semibold text-center ring-offset-background"
              min="0"
              max="25"
            />
            <span className="text-sm text-muted-foreground">years old</span>
          </div>
        </div>
      </div>

      {/* Scenario Tabs */}
      {scenarioResults.map((result, index) => (
        <div key={result.scenario.name} className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-2xl font-semibold tracking-tight">{result.scenario.name} Scenario</h2>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Expected Return</p>
                <p className="text-lg font-bold text-blue-600">
                  {(result.scenario.nominalReturn * 100).toFixed(1)}%
                </p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground italic">{result.scenario.philosophy}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {milestoneAges.map((milestone) => (
              <MilestoneCard
                key={milestone.age}
                milestone={milestone}
                scenarioIndex={index}
                scenarioName={result.scenario.name}
                color={scenarioColors[index]}
              />
            ))}
          </div>
        </div>
      ))}

      {/* Comparison Summary */}
      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <h2 className="text-2xl font-semibold tracking-tight mb-4">Scenario Comparison</h2>
        <p className="text-muted-foreground mb-6">
          Compare liquid assets across all scenarios at key milestone ages
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-muted">
              <tr>
                <th className="px-4 py-3 text-left font-medium">Milestone</th>
                <th className="px-4 py-3 text-right font-medium">Age</th>
                <th className="px-4 py-3 text-right font-medium">Conservative</th>
                <th className="px-4 py-3 text-right font-medium">Moderate</th>
                <th className="px-4 py-3 text-right font-medium">Aggressive</th>
                <th className="px-4 py-3 text-right font-medium">Moonshot</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {milestoneAges.map((milestone) => {
                const values = scenarioResults.map((_, idx) =>
                  calculatePortfolioAtAge(milestone.age, idx)
                );

                if (values[0] === null) return null;

                return (
                  <tr key={milestone.age} className="hover:bg-muted/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span>{milestone.emoji}</span>
                        <span className="font-medium">{milestone.label}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-right">{milestone.age}</td>
                    {values.map((value, idx) => (
                      <td key={idx} className="px-4 py-3 text-right font-semibold">
                        {value !== null ? formatCompactNumber(value) : '-'}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Information Box */}
      <div className="rounded-lg border bg-muted/50 p-6">
        <h3 className="font-semibold mb-3 flex items-center gap-2">
          <span className="text-xl">💡</span>
          Understanding Nyla's Freedom
        </h3>
        <div className="space-y-2 text-sm text-muted-foreground">
          <p>
            <strong>Portfolio Value:</strong> The total value of your investment portfolio at each milestone,
            showing how your savings grow over time with different investment strategies.
          </p>
          <p>
            <strong>Liquid Assets:</strong> These values represent accessible wealth that can be used for
            opportunities like education, experiences, or helping Nyla start her adult life.
          </p>
          <p>
            <strong>Scenario Impact:</strong> Higher-return scenarios (like Moonshot) grow wealth faster but
            come with more volatility. Conservative scenarios offer stability with slower growth.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NylasFreedom;
