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
  ReferenceLine,
} from 'recharts';
import {
  FinancialProfile,
  calculateAllScenarios,
  formatCurrency,
  formatCompactNumber,
} from '../utils/enhancedFICalculations';

interface ScenarioProjectionChartProps {
  profile: FinancialProfile;
}

const ScenarioProjectionChart: React.FC<ScenarioProjectionChartProps> = ({ profile }) => {
  const [showRealValues, setShowRealValues] = useState(false);
  const [logScale, setLogScale] = useState(false);

  const scenarioResults = calculateAllScenarios(profile);
  const fireTarget = profile.annualExpenses / profile.safeWithdrawalRate;

  // Prepare chart data
  const maxLength = Math.max(...scenarioResults.map((r) => r.projections.length));
  const chartData = Array.from({ length: maxLength }, (_, i) => {
    const dataPoint: any = { year: i, age: profile.currentAge + i };

    scenarioResults.forEach((result) => {
      if (i < result.projections.length) {
        const projection = result.projections[i];
        dataPoint[`${result.scenario.name}`] = showRealValues
          ? projection.realValue
          : projection.nominalValue;
      }
    });

    return dataPoint;
  });

  const scenarioColors = {
    Conservative: '#94a3b8', // slate-400
    Moderate: '#3b82f6', // blue-500
    Aggressive: '#1e40af', // blue-800
    Moonshot: '#0f172a', // slate-900
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-300 rounded-lg shadow-lg">
          <p className="font-bold text-gray-800 mb-2">
            Year {payload[0].payload.year} (Age {payload[0].payload.age})
          </p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }}>
              <span className="font-medium">{entry.name}:</span> {formatCurrency(entry.value, 0)}
            </p>
          ))}
          <p className="text-gray-600 text-sm mt-2">
            FIRE Target: {formatCurrency(fireTarget, 0)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">40-Year Scenario Projections</h2>
          <p className="text-muted-foreground">
            Compare how different investment strategies affect your wealth over time
          </p>
        </div>
        <div className="flex gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowRealValues(!showRealValues)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                showRealValues
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {showRealValues ? 'Real (Inflation-Adjusted)' : 'Nominal'}
            </button>
            <button
              onClick={() => setLogScale(!logScale)}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                logScale
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {logScale ? 'Log Scale' : 'Linear'}
            </button>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={500}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="age"
            label={{ value: 'Age', position: 'insideBottom', offset: -5 }}
            stroke="#6b7280"
          />
          <YAxis
            scale={logScale ? 'log' : 'linear'}
            domain={logScale ? ['auto', 'auto'] : [0, 'auto']}
            label={{
              value: `Portfolio Value (${showRealValues ? 'Real' : 'Nominal'}) $`,
              angle: -90,
              position: 'insideLeft',
            }}
            stroke="#6b7280"
            tickFormatter={(value) => formatCompactNumber(value)}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend />

          {/* FIRE Target Reference Line */}
          <ReferenceLine
            y={fireTarget}
            stroke="#10b981"
            strokeWidth={2}
            strokeDasharray="5 5"
            label={{
              value: 'FIRE Target',
              position: 'right',
              fill: '#10b981',
              fontSize: 12,
            }}
          />

          {/* Scenario Lines */}
          <Line
            type="monotone"
            dataKey="Conservative"
            stroke={scenarioColors.Conservative}
            strokeWidth={3}
            dot={false}
            name="Conservative (6% nominal)"
          />
          <Line
            type="monotone"
            dataKey="Moderate"
            stroke={scenarioColors.Moderate}
            strokeWidth={3}
            dot={false}
            name="Moderate (12.6% nominal)"
          />
          <Line
            type="monotone"
            dataKey="Aggressive"
            stroke={scenarioColors.Aggressive}
            strokeWidth={3}
            dot={false}
            name="Aggressive (15.05% nominal)"
          />
          <Line
            type="monotone"
            dataKey="Moonshot"
            stroke={scenarioColors.Moonshot}
            strokeWidth={3}
            dot={false}
            name="Moonshot (17.55% nominal)"
          />
        </LineChart>
      </ResponsiveContainer>

      {/* Legend and Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        {scenarioResults.map((result) => {
          const finalValue = result.projections[result.projections.length - 1];
          const displayValue = showRealValues ? finalValue.realValue : finalValue.nominalValue;

          return (
            <div key={result.scenario.name} className="bg-muted/50 rounded-lg p-4 border">
              <div className="flex items-center mb-2">
                <div
                  className="w-4 h-4 rounded-full mr-2"
                  style={{
                    backgroundColor:
                      scenarioColors[result.scenario.name as keyof typeof scenarioColors],
                  }}
                />
                <span className="font-semibold">{result.scenario.name}</span>
              </div>
              <p className="text-sm text-muted-foreground mb-2">{result.scenario.description}</p>
              <div className="space-y-1 text-sm">
                <p>
                  <span className="font-medium">Years to FIRE:</span>{' '}
                  {result.yearsToFIRE === Infinity ? '∞' : result.yearsToFIRE.toFixed(1)}
                </p>
                <p>
                  <span className="font-medium">Final Value (40yr):</span>{' '}
                  {formatCompactNumber(displayValue)}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border">
        <p className="text-sm">
          <strong>Understanding the Chart:</strong> This shows how your portfolio grows over 40 years
          under each scenario. The green dashed line represents your FIRE target. Toggle between
          nominal and inflation-adjusted (real) values to see the impact of inflation on your purchasing
          power.
        </p>
      </div>
    </div>
  );
};

export default ScenarioProjectionChart;
