import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import {
  CONSERVATIVE_SCENARIO,
  MODERATE_SCENARIO,
  AGGRESSIVE_SCENARIO,
  MOONSHOT_SCENARIO,
  formatPercentage,
} from '../utils/enhancedFICalculations';
import CustomAllocationEditor from './CustomAllocationEditor';

const AssetAllocationView: React.FC = () => {
  const scenarios = [
    CONSERVATIVE_SCENARIO,
    MODERATE_SCENARIO,
    AGGRESSIVE_SCENARIO,
    MOONSHOT_SCENARIO,
  ];

  // Color palettes for each scenario - blue/grey shadcn theme
  const colorPalettes = {
    Conservative: ['#cbd5e1', '#94a3b8', '#64748b', '#475569', '#334155'],
    Moderate: ['#60a5fa', '#3b82f6', '#2563eb', '#1d4ed8', '#1e40af'],
    Aggressive: ['#1e40af', '#1e3a8a', '#1e293b', '#0f172a', '#020617'],
    Moonshot: ['#475569', '#334155', '#1e293b', '#0f172a', '#020617'],
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-3">
          <p className="font-medium mb-1">{payload[0].name}</p>
          <p className="text-sm text-muted-foreground">
            Allocation: {payload[0].value.toFixed(1)}%
          </p>
          <p className="text-sm text-muted-foreground">
            Expected Return: {formatPercentage(payload[0].payload.expectedReturn)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Custom Allocation Editor */}
      <CustomAllocationEditor />

      <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold tracking-tight mb-2">Default Scenario Allocations</h2>
          <p className="text-muted-foreground">
            Each scenario achieves its target return through a specific mix of asset classes with different
            risk/reward profiles
          </p>
        </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {scenarios.map((scenario) => {
          const chartData = scenario.assetClasses.map((asset) => ({
            name: asset.name,
            value: asset.allocation,
            expectedReturn: asset.expectedReturn,
          }));

          const colors =
            colorPalettes[scenario.name as keyof typeof colorPalettes] || colorPalettes.Conservative;

          return (
            <div key={scenario.name} className="rounded-lg border bg-card shadow-sm p-6">
              <div className="mb-5">
                <h3 className="text-xl font-semibold mb-3">{scenario.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                  {scenario.philosophy}
                </p>

                {/* Returns Card */}
                <div className="grid grid-cols-2 gap-3 p-4 bg-blue-50 rounded-md border border-blue-100">
                  <div>
                    <p className="text-xs text-blue-700 mb-1.5">Nominal Return</p>
                    <p className="font-semibold text-lg text-blue-900">{formatPercentage(scenario.nominalReturn)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-blue-700 mb-1.5">Real Return</p>
                    <p className="font-semibold text-lg text-blue-900">{formatPercentage(scenario.realReturn)}</p>
                  </div>
                </div>
              </div>

              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={(entry: any) => `${entry.value.toFixed(1)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    formatter={(value, entry: any) => (
                      <span className="text-xs">
                        {value} ({formatPercentage(entry.payload.expectedReturn)})
                      </span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>

              {/* Asset Class Details */}
              <div className="mt-5">
                <h4 className="text-sm font-semibold mb-3">Asset Allocation Breakdown:</h4>
                <div className="space-y-3">
                  {scenario.assetClasses.map((asset, index) => (
                    <div key={asset.name} className="p-3 bg-muted/30 rounded-md border">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-4 h-4 rounded-full flex-shrink-0"
                            style={{ backgroundColor: colors[index % colors.length] }}
                          />
                          <span className="font-medium text-sm">{asset.name}</span>
                        </div>
                        <div className="flex gap-4 sm:gap-6 pl-7 sm:pl-0">
                          <div className="text-left sm:text-right">
                            <p className="text-xs text-muted-foreground">Allocation</p>
                            <p className="font-semibold text-sm">{asset.allocation.toFixed(1)}%</p>
                          </div>
                          <div className="text-left sm:text-right">
                            <p className="text-xs text-muted-foreground">Return</p>
                            <p className="font-semibold text-sm">{formatPercentage(asset.expectedReturn)}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

        {/* Explanation */}
        <div className="mt-6 p-4 bg-muted/50 rounded-lg border">
          <p className="text-sm">
            <strong>Understanding Asset Allocation:</strong> Each scenario uses a different mix of asset
            classes (stocks, bonds, alternatives) to achieve its target return. Higher-risk assets like growth
            stocks and alternatives offer higher expected returns but with more volatility. The weighted
            average of all asset returns equals the scenario's overall return rate.
          </p>
        </div>
      </div>
    </div>
  );
};

export default AssetAllocationView;
