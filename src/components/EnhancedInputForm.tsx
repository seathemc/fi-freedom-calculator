import React from 'react';
import { FinancialProfile } from '../utils/enhancedFICalculations';

interface EnhancedInputFormProps {
  profile: FinancialProfile;
  onChange: (profile: FinancialProfile) => void;
}

const EnhancedInputForm: React.FC<EnhancedInputFormProps> = ({ profile, onChange }) => {
  // Format number with commas
  const formatNumber = (num: number): string => {
    return num.toLocaleString('en-US');
  };

  // Parse comma-formatted string to number
  const parseFormattedNumber = (str: string): number => {
    const cleaned = str.replace(/,/g, '');
    const parsed = parseFloat(cleaned);
    return isNaN(parsed) ? 0 : parsed;
  };

  const handleChange = (field: keyof FinancialProfile, value: number) => {
    onChange({
      ...profile,
      [field]: value,
    });
  };

  const handleFormattedChange = (field: keyof FinancialProfile, formattedValue: string) => {
    const numValue = parseFormattedNumber(formattedValue);
    onChange({
      ...profile,
      [field]: numValue,
    });
  };

  const handlePercentageChange = (field: keyof FinancialProfile, value: number) => {
    onChange({
      ...profile,
      [field]: value / 100,
    });
  };

  // Calculated values
  const annualSavings = profile.annualIncome - profile.annualExpenses;
  const savingsRate = profile.annualIncome > 0 ? (annualSavings / profile.annualIncome) * 100 : 0;
  const yearsToRetirement = profile.targetRetirementAge - profile.currentAge;
  const fireNumber = profile.annualExpenses / profile.safeWithdrawalRate;

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
      <h2 className="text-2xl font-semibold tracking-tight mb-6">Financial Profile</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Personal Information */}
        <div className="md:col-span-3 border-b pb-4">
          <h3 className="text-lg font-semibold mb-4">Personal Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Current Age
              </label>
              <input
                type="number"
                value={profile.currentAge}
                onChange={(e) => handleChange('currentAge', parseFloat(e.target.value) || 0)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Target FIRE Age
              </label>
              <input
                type="number"
                value={profile.targetRetirementAge}
                onChange={(e) => handleChange('targetRetirementAge', parseFloat(e.target.value) || 0)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Years to FIRE
              </label>
              <input
                type="number"
                value={yearsToRetirement}
                disabled
                className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground mt-1">Auto-calculated</p>
            </div>
          </div>
        </div>

        {/* Financial Situation */}
        <div className="md:col-span-3 border-b pb-4">
          <h3 className="text-lg font-semibold mb-4">Current Financial Situation</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Current Net Worth ($)
              </label>
              <input
                type="text"
                value={formatNumber(profile.currentNetWorth)}
                onChange={(e) => handleFormattedChange('currentNetWorth', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="e.g., 50,000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Annual Income ($)
              </label>
              <input
                type="text"
                value={formatNumber(profile.annualIncome)}
                onChange={(e) => handleFormattedChange('annualIncome', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="e.g., 240,000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Annual Expenses ($)
              </label>
              <input
                type="text"
                value={formatNumber(profile.annualExpenses)}
                onChange={(e) => handleFormattedChange('annualExpenses', e.target.value)}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="e.g., 160,000"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Annual Savings ($)
              </label>
              <input
                type="text"
                value={formatNumber(annualSavings)}
                disabled
                className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground mt-1">Income - Expenses</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Savings Rate (%)
              </label>
              <input
                type="number"
                value={savingsRate.toFixed(1)}
                disabled
                className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground mt-1">Auto-calculated</p>
            </div>
          </div>
        </div>

        {/* FIRE Targets */}
        <div className="md:col-span-3">
          <h3 className="text-lg font-semibold mb-4">FIRE Targets & Assumptions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">
                Safe Withdrawal Rate (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={(profile.safeWithdrawalRate * 100).toFixed(1)}
                onChange={(e) =>
                  handlePercentageChange('safeWithdrawalRate', parseFloat(e.target.value) || 4)
                }
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground mt-1">Typically 4-5%</p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                FIRE Number ($)
              </label>
              <input
                type="text"
                value={formatNumber(Math.round(fireNumber))}
                disabled
                className="flex h-10 w-full rounded-md border border-input bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-900 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground mt-1">
                {(1 / profile.safeWithdrawalRate).toFixed(0)}x annual expenses
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Progress to FIRE (%)
              </label>
              <input
                type="number"
                value={((profile.currentNetWorth / fireNumber) * 100).toFixed(1)}
                disabled
                className="flex h-10 w-full rounded-md border border-input bg-muted px-3 py-2 text-sm text-muted-foreground ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground mt-1">
                Current NW / FIRE Number
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Summary */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div>
            <p className="text-muted-foreground mb-1">LeanFIRE Target</p>
            <p className="font-semibold text-foreground">
              ${formatNumber(Math.round(profile.annualExpenses * 20))}
            </p>
            <p className="text-xs text-muted-foreground">20x expenses (5% SWR)</p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Full FIRE Target</p>
            <p className="font-semibold text-blue-700">
              ${formatNumber(Math.round(fireNumber))}
            </p>
            <p className="text-xs text-muted-foreground">25x expenses (4% SWR)</p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">FatFIRE Target</p>
            <p className="font-semibold text-foreground">
              ${formatNumber(Math.round(profile.annualExpenses * 40))}
            </p>
            <p className="text-xs text-muted-foreground">40x expenses (2.5% SWR)</p>
          </div>
          <div>
            <p className="text-muted-foreground mb-1">Monthly Savings</p>
            <p className="font-semibold text-blue-700">
              ${formatNumber(Math.round(annualSavings / 12))}
            </p>
            <p className="text-xs text-muted-foreground">{savingsRate.toFixed(1)}% of income</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedInputForm;
