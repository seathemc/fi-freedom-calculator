import React from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
} from 'recharts';
import { FIResults, formatCurrency } from '../utils/fiCalculations';

interface WealthProjectionChartProps {
  results: FIResults;
}

const WealthProjectionChart: React.FC<WealthProjectionChartProps> = ({ results }) => {
  const { ages, projectedNetWorth, fiNumber, coastFINumber } = results;

  // Prepare chart data
  const chartData = ages.map((age, index) => ({
    age,
    netWorth: projectedNetWorth[index],
    fiNumber,
    coastFINumber,
  }));

  // Custom tooltip
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-4 border border-gray-300 rounded-lg shadow-lg">
          <p className="font-bold text-gray-800">Age: {payload[0].payload.age}</p>
          <p className="text-blue-600">
            Net Worth: {formatCurrency(payload[0].payload.netWorth)}
          </p>
          <p className="text-green-600">FI Number: {formatCurrency(fiNumber)}</p>
          <p className="text-orange-600">
            Coast FI: {formatCurrency(coastFINumber)}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h3 className="text-2xl font-bold text-gray-800 mb-6">Wealth Projection Over Time</h3>

      <ResponsiveContainer width="100%" height={400}>
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="colorNetWorth" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
          </defs>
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

          {/* FI Number line */}
          <ReferenceLine
            y={fiNumber}
            stroke="#10b981"
            strokeWidth={2}
            strokeDasharray="5 5"
            label={{
              value: 'FI Number',
              position: 'right',
              fill: '#10b981',
              fontSize: 12,
            }}
          />

          {/* Coast FI line */}
          <ReferenceLine
            y={coastFINumber}
            stroke="#f59e0b"
            strokeWidth={2}
            strokeDasharray="5 5"
            label={{
              value: 'Coast FI',
              position: 'right',
              fill: '#f59e0b',
              fontSize: 12,
            }}
          />

          {/* Net Worth Area */}
          <Area
            type="monotone"
            dataKey="netWorth"
            stroke="#3b82f6"
            strokeWidth={3}
            fill="url(#colorNetWorth)"
            name="Projected Net Worth"
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-500 rounded mr-2"></div>
          <span className="text-gray-700">Your Projected Net Worth</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-1 bg-green-500 mr-2"></div>
          <span className="text-gray-700">FI Number (Financial Independence)</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-1 bg-orange-500 mr-2"></div>
          <span className="text-gray-700">Coast FI Number</span>
        </div>
      </div>
    </div>
  );
};

export default WealthProjectionChart;
