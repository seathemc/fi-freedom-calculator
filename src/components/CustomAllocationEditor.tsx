import React, { useState } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { formatPercentage } from '../utils/enhancedFICalculations';

interface AssetClass {
  name: string;
  allocation: number;
  expectedReturn: number;
}

const CustomAllocationEditor: React.FC = () => {
  // Default asset classes
  const defaultAssets: AssetClass[] = [
    { name: 'S&P 500 Index', allocation: 40, expectedReturn: 0.10 },
    { name: 'Total Stock Market', allocation: 20, expectedReturn: 0.095 },
    { name: 'Bonds', allocation: 20, expectedReturn: 0.05 },
    { name: 'Real Estate (REITs)', allocation: 10, expectedReturn: 0.08 },
    { name: 'International Stocks', allocation: 10, expectedReturn: 0.09 },
  ];

  const [assets, setAssets] = useState<AssetClass[]>(defaultAssets);

  // Calculate weighted average return
  const calculateWeightedReturn = (assetList: AssetClass[]): number => {
    return assetList.reduce((sum, asset) => sum + (asset.allocation / 100) * asset.expectedReturn, 0);
  };

  // Calculate total allocation
  const totalAllocation = assets.reduce((sum, asset) => sum + asset.allocation, 0);
  const weightedReturn = calculateWeightedReturn(assets);

  // Assume 3% inflation
  const inflationRate = 0.03;
  const realReturn = weightedReturn - inflationRate;

  // Handle slider change
  const handleAllocationChange = (index: number, newValue: number) => {
    const newAssets = [...assets];
    newAssets[index].allocation = newValue;
    setAssets(newAssets);
  };

  // Reset to equal allocation
  const resetToEqual = () => {
    const equalAllocation = 100 / assets.length;
    const newAssets = assets.map((asset) => ({
      ...asset,
      allocation: equalAllocation,
    }));
    setAssets(newAssets);
  };

  // Normalize allocations to 100%
  const normalizeAllocations = () => {
    if (totalAllocation === 0) return;
    const newAssets = assets.map((asset) => ({
      ...asset,
      allocation: (asset.allocation / totalAllocation) * 100,
    }));
    setAssets(newAssets);
  };

  // Chart colors - blue/grey gradient
  const chartColors = ['#3b82f6', '#60a5fa', '#93c5fd', '#cbd5e1', '#94a3b8'];

  const chartData = assets.map((asset) => ({
    name: asset.name,
    value: asset.allocation,
    expectedReturn: asset.expectedReturn,
  }));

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
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold tracking-tight mb-2">Custom Asset Allocation</h2>
        <p className="text-muted-foreground">
          Build your own portfolio allocation and see the resulting expected returns
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left: Sliders */}
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold">Asset Allocations</h3>
            <div className="flex gap-2">
              <button
                onClick={resetToEqual}
                className="inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-8 px-3"
              >
                Equal Split
              </button>
              <button
                onClick={normalizeAllocations}
                className="inline-flex items-center justify-center rounded-md text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-8 px-3"
              >
                Normalize to 100%
              </button>
            </div>
          </div>

          <div className="space-y-5">
            {assets.map((asset, index) => (
              <div key={asset.name} className="p-4 rounded-lg border bg-muted/30">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-3">
                  <label className="text-sm font-semibold">{asset.name}</label>
                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <span className="text-xs text-muted-foreground">
                      Expected Return: {formatPercentage(asset.expectedReturn)}
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        value={asset.allocation.toFixed(1)}
                        onChange={(e) => handleAllocationChange(index, parseFloat(e.target.value) || 0)}
                        className="w-20 h-9 rounded-md border border-input bg-background px-3 text-sm text-right ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                        step="0.1"
                        min="0"
                        max="100"
                      />
                      <span className="text-sm font-medium text-muted-foreground">%</span>
                    </div>
                  </div>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="0.1"
                  value={asset.allocation}
                  onChange={(e) => handleAllocationChange(index, parseFloat(e.target.value))}
                  className="w-full h-2 bg-muted rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
              </div>
            ))}
          </div>

          {/* Total Allocation */}
          <div className="mt-6 p-4 rounded-lg border bg-muted/50">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-2">
              <span className="font-medium">Total Allocation:</span>
              <span
                className={`font-bold text-lg ${
                  Math.abs(totalAllocation - 100) < 0.1
                    ? 'text-blue-600'
                    : totalAllocation > 100
                    ? 'text-red-600'
                    : 'text-slate-600'
                }`}
              >
                {totalAllocation.toFixed(1)}%
              </span>
            </div>
            {Math.abs(totalAllocation - 100) > 0.1 && (
              <p className="text-xs text-muted-foreground">
                {totalAllocation > 100
                  ? 'Allocation exceeds 100%. Click "Normalize" to adjust.'
                  : 'Allocation is less than 100%. Adjust sliders or click "Normalize".'}
              </p>
            )}
          </div>

          {/* Expected Returns */}
          <div className="mt-4 p-4 rounded-lg border bg-blue-50">
            <h4 className="font-semibold mb-3 text-blue-900">Expected Portfolio Returns</h4>
            <div className="space-y-2">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                <span className="text-sm text-blue-800">Nominal Return:</span>
                <span className="font-bold text-blue-900">
                  {formatPercentage(weightedReturn)}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1">
                <span className="text-sm text-blue-800">Real Return (after 3% inflation):</span>
                <span className="font-bold text-blue-900">
                  {formatPercentage(realReturn)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Pie Chart */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Portfolio Visualization</h3>
          <ResponsiveContainer width="100%" height={350}>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry: any) => `${entry.value.toFixed(1)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={chartColors[index % chartColors.length]} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                verticalAlign="bottom"
                height={36}
                formatter={(value, entry: any) => (
                  <span className="text-xs">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>

          {/* Comparison with Default Scenarios */}
          <div className="mt-6 p-5 rounded-lg border bg-card shadow-sm">
            <h4 className="font-semibold text-base mb-4">Compare to Default Scenarios</h4>
            <div className="space-y-3">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 rounded-md bg-muted/30">
                <span className="font-medium">Conservative</span>
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="text-sm text-muted-foreground">6.0%</span>
                  <span
                    className={`text-sm font-semibold min-w-[60px] text-right ${
                      weightedReturn < 0.06 ? 'text-slate-600' : 'text-blue-600'
                    }`}
                  >
                    {weightedReturn >= 0.06 ? '+' : ''}
                    {formatPercentage(weightedReturn - 0.06)}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 rounded-md bg-muted/30">
                <span className="font-medium">Moderate</span>
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="text-sm text-muted-foreground">12.6%</span>
                  <span
                    className={`text-sm font-semibold min-w-[60px] text-right ${
                      weightedReturn < 0.126 ? 'text-slate-600' : 'text-blue-600'
                    }`}
                  >
                    {weightedReturn >= 0.126 ? '+' : ''}
                    {formatPercentage(weightedReturn - 0.126)}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 rounded-md bg-muted/30">
                <span className="font-medium">Aggressive</span>
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="text-sm text-muted-foreground">15.05%</span>
                  <span
                    className={`text-sm font-semibold min-w-[60px] text-right ${
                      weightedReturn < 0.1505 ? 'text-slate-600' : 'text-blue-600'
                    }`}
                  >
                    {weightedReturn >= 0.1505 ? '+' : ''}
                    {formatPercentage(weightedReturn - 0.1505)}
                  </span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 p-3 rounded-md bg-muted/30">
                <span className="font-medium">Moonshot</span>
                <div className="flex items-center justify-between sm:justify-end gap-3">
                  <span className="text-sm text-muted-foreground">17.55%</span>
                  <span
                    className={`text-sm font-semibold min-w-[60px] text-right ${
                      weightedReturn < 0.1755 ? 'text-slate-600' : 'text-blue-600'
                    }`}
                  >
                    {weightedReturn >= 0.1755 ? '+' : ''}
                    {formatPercentage(weightedReturn - 0.1755)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Explanation */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border">
        <p className="text-sm">
          <strong>How it works:</strong> Adjust the allocation sliders to customize your portfolio mix.
          The weighted average return is calculated by multiplying each asset's allocation by its expected
          return. Try different combinations to see how they compare to our default scenarios.
        </p>
      </div>
    </div>
  );
};

export default CustomAllocationEditor;
