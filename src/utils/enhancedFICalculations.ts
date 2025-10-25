/**
 * Enhanced Financial Independence Calculation Engine
 * Based on detailed PRD with weighted returns, asset allocations, and multiple scenarios
 */

// ============================================================================
// TYPES & INTERFACES
// ============================================================================

export interface AssetClass {
  name: string;
  allocation: number; // Percentage (0-100)
  expectedReturn: number; // Decimal (e.g., 0.10 for 10%)
}

export interface InvestmentScenario {
  name: string;
  description: string;
  philosophy: string;
  nominalReturn: number; // Overall expected return
  realReturn: number; // Inflation-adjusted return
  inflationRate: number;
  assetClasses: AssetClass[];
}

export interface FinancialProfile {
  currentAge: number;
  targetRetirementAge: number;
  currentNetWorth: number;
  annualIncome: number;
  annualExpenses: number;
  safeWithdrawalRate: number; // Decimal (e.g., 0.04 for 4%)
}

export interface YearProjection {
  year: number;
  age: number;
  nominalValue: number;
  realValue: number; // Inflation-adjusted
}

export interface FIREMilestone {
  name: string;
  targetAmount: number;
  currentProgress: number; // Decimal (0-1)
  isComplete: boolean;
  description: string;
}

export interface ScenarioResults {
  scenario: InvestmentScenario;
  yearsToFIRE: number;
  ageAtFIRE: number;
  projections: YearProjection[];
  milestones: FIREMilestone[];
  finalPortfolioValue: {
    nominal: number;
    real: number;
  };
}

export interface PortfolioAsset {
  assetClassName: string;
  currentValue: number;
  currentAllocation: number; // Percentage
  targetAllocation: number; // Percentage
  variance: number; // Difference from target
  rebalanceAmount: number; // Dollar amount to buy/sell
}

// ============================================================================
// PREDEFINED INVESTMENT SCENARIOS
// ============================================================================

export const CONSERVATIVE_SCENARIO: InvestmentScenario = {
  name: 'Conservative',
  description: '6% nominal, 3% real return',
  philosophy: 'Established index funds, dividend focus, minimal alternatives',
  nominalReturn: 0.06,
  realReturn: 0.03,
  inflationRate: 0.03,
  assetClasses: [
    { name: 'S&P 500', allocation: 38.1, expectedReturn: 0.10 },
    { name: 'Dividend Stocks', allocation: 19.05, expectedReturn: 0.09 },
    { name: 'Growth Stocks', allocation: 33.33, expectedReturn: 0.12 },
    { name: 'Alternatives/Crypto', allocation: 4.76, expectedReturn: 0.25 },
    { name: 'Cash/Bonds', allocation: 4.76, expectedReturn: 0.05 },
  ],
};

export const MODERATE_SCENARIO: InvestmentScenario = {
  name: 'Moderate',
  description: '12.6% nominal, 9.8% real return',
  philosophy: 'Mix of broad market and tech growth with moderate crypto',
  nominalReturn: 0.126,
  realReturn: 0.098,
  inflationRate: 0.02,
  assetClasses: [
    { name: 'S&P 500', allocation: 30, expectedReturn: 0.10 },
    { name: 'QQQ/Tech', allocation: 25, expectedReturn: 0.15 },
    { name: 'Growth Stocks', allocation: 25, expectedReturn: 0.12 },
    { name: 'Crypto', allocation: 10, expectedReturn: 0.25 },
    { name: 'Bonds/Cash', allocation: 10, expectedReturn: 0.04 },
  ],
};

export const AGGRESSIVE_SCENARIO: InvestmentScenario = {
  name: 'Aggressive',
  description: '15.05% nominal, 9.06% real return',
  philosophy: 'Growth-focused with higher risk tolerance and crypto weighting',
  nominalReturn: 0.1505,
  realReturn: 0.0906,
  inflationRate: 0.03,
  assetClasses: [
    { name: 'Growth Stocks', allocation: 40, expectedReturn: 0.13 },
    { name: 'Small-Cap Value', allocation: 20, expectedReturn: 0.14 },
    { name: 'Tech/QQQ', allocation: 20, expectedReturn: 0.16 },
    { name: 'Crypto/Alternatives', allocation: 15, expectedReturn: 0.25 },
    { name: 'Cash', allocation: 5, expectedReturn: 0.03 },
  ],
};

export const MOONSHOT_SCENARIO: InvestmentScenario = {
  name: 'Moonshot',
  description: '17.55% nominal, 14% real return',
  philosophy: 'Maximum growth, heavy crypto/alternatives weighting',
  nominalReturn: 0.1755,
  realReturn: 0.14,
  inflationRate: 0.03,
  assetClasses: [
    { name: 'High Growth Stocks', allocation: 14.29, expectedReturn: 0.14 },
    { name: 'Emerging Tech', allocation: 23.81, expectedReturn: 0.13 },
    { name: 'Growth Equities', allocation: 19.05, expectedReturn: 0.12 },
    { name: 'Crypto/High Risk', allocation: 23.81, expectedReturn: 0.25 },
    { name: 'Alternative Investments', allocation: 14.29, expectedReturn: 0.22 },
    { name: 'Cash Reserve', allocation: 4.76, expectedReturn: 0.05 },
  ],
};

export const ALL_SCENARIOS = [
  CONSERVATIVE_SCENARIO,
  MODERATE_SCENARIO,
  AGGRESSIVE_SCENARIO,
  MOONSHOT_SCENARIO,
];

// ============================================================================
// CORE CALCULATIONS
// ============================================================================

/**
 * Calculate weighted average return from asset allocation
 */
export const calculateWeightedReturn = (assetClasses: AssetClass[]): number => {
  return assetClasses.reduce((sum, asset) => {
    return sum + (asset.allocation / 100) * asset.expectedReturn;
  }, 0);
};

/**
 * Calculate real (inflation-adjusted) return
 */
export const calculateRealReturn = (nominalReturn: number, inflationRate: number): number => {
  return (1 + nominalReturn) / (1 + inflationRate) - 1;
};

/**
 * Calculate FIRE number based on expenses and safe withdrawal rate
 */
export const calculateFIRENumber = (annualExpenses: number, safeWithdrawalRate: number): number => {
  return annualExpenses / safeWithdrawalRate;
};

/**
 * Calculate savings rate
 */
export const calculateSavingsRate = (annualIncome: number, annualExpenses: number): number => {
  if (annualIncome === 0) return 0;
  return (annualIncome - annualExpenses) / annualIncome;
};

/**
 * Calculate annual savings amount
 */
export const calculateAnnualSavings = (annualIncome: number, annualExpenses: number): number => {
  return annualIncome - annualExpenses;
};

/**
 * Calculate years to FIRE for a given scenario
 */
export const calculateYearsToFIRE = (
  profile: FinancialProfile,
  scenario: InvestmentScenario
): number => {
  const fireNumber = calculateFIRENumber(profile.annualExpenses, profile.safeWithdrawalRate);
  const annualSavings = calculateAnnualSavings(profile.annualIncome, profile.annualExpenses);
  const returnRate = scenario.nominalReturn;

  if (profile.currentNetWorth >= fireNumber) return 0;
  if (annualSavings <= 0) return Infinity;

  // Iterative calculation for accuracy
  let years = 0;
  let currentValue = profile.currentNetWorth;
  const maxYears = 100;

  while (currentValue < fireNumber && years < maxYears) {
    currentValue = currentValue * (1 + returnRate) + annualSavings;
    years++;
  }

  return years >= maxYears ? Infinity : years;
};

/**
 * Project portfolio value year by year (both nominal and real)
 */
export const projectPortfolio = (
  profile: FinancialProfile,
  scenario: InvestmentScenario,
  years: number = 40
): YearProjection[] => {
  const annualSavings = calculateAnnualSavings(profile.annualIncome, profile.annualExpenses);
  const projections: YearProjection[] = [];

  let nominalValue = profile.currentNetWorth;
  let realValue = profile.currentNetWorth;

  // Year 0
  projections.push({
    year: 0,
    age: profile.currentAge,
    nominalValue,
    realValue,
  });

  // Years 1 through N
  for (let year = 1; year <= years; year++) {
    // Nominal growth
    nominalValue = nominalValue * (1 + scenario.nominalReturn) + annualSavings;

    // Real growth (using real return rate)
    realValue = realValue * (1 + scenario.realReturn) + annualSavings;

    projections.push({
      year,
      age: profile.currentAge + year,
      nominalValue,
      realValue,
    });
  }

  return projections;
};

// ============================================================================
// FIRE MILESTONES
// ============================================================================

export const calculateFIREMilestones = (
  profile: FinancialProfile,
  currentNetWorth: number
): FIREMilestone[] => {
  const fireNumber = calculateFIRENumber(profile.annualExpenses, profile.safeWithdrawalRate);
  const emergencyFund = profile.annualExpenses * 0.5; // 6 months
  const coastFI = fireNumber * 0.25;
  const flameFI = fireNumber * 0.50;
  const leanFIRE = profile.annualExpenses * 20; // 5% withdrawal rate
  const fatFIRE = profile.annualExpenses * 40; // 2.5% withdrawal rate

  const createMilestone = (
    name: string,
    target: number,
    description: string
  ): FIREMilestone => ({
    name,
    targetAmount: target,
    currentProgress: currentNetWorth / target,
    isComplete: currentNetWorth >= target,
    description,
  });

  return [
    createMilestone('Emergency Fund', emergencyFund, '6 months of expenses'),
    createMilestone('CoastFI', coastFI, '25% of FIRE target - let investments grow'),
    createMilestone('FlameFI', flameFI, '50% of FIRE target - halfway there'),
    createMilestone('LeanFIRE', leanFIRE, '20x expenses - minimal lifestyle'),
    createMilestone('Full FIRE', fireNumber, '25x expenses - financial independence'),
    createMilestone('FatFIRE', fatFIRE, '40x expenses - comfortable lifestyle'),
  ];
};

// ============================================================================
// SCENARIO ANALYSIS
// ============================================================================

/**
 * Calculate complete results for a given scenario
 */
export const calculateScenarioResults = (
  profile: FinancialProfile,
  scenario: InvestmentScenario
): ScenarioResults => {
  const yearsToFIRE = calculateYearsToFIRE(profile, scenario);
  const ageAtFIRE = profile.currentAge + yearsToFIRE;
  const projections = projectPortfolio(profile, scenario, 40);
  const milestones = calculateFIREMilestones(profile, profile.currentNetWorth);

  const finalProjection = projections[projections.length - 1];

  return {
    scenario,
    yearsToFIRE,
    ageAtFIRE,
    projections,
    milestones,
    finalPortfolioValue: {
      nominal: finalProjection.nominalValue,
      real: finalProjection.realValue,
    },
  };
};

/**
 * Calculate results for all 4 predefined scenarios
 */
export const calculateAllScenarios = (profile: FinancialProfile): ScenarioResults[] => {
  return ALL_SCENARIOS.map((scenario) => calculateScenarioResults(profile, scenario));
};

// ============================================================================
// PORTFOLIO MANAGEMENT
// ============================================================================

/**
 * Calculate rebalancing recommendations
 */
export const calculateRebalancing = (
  totalPortfolioValue: number,
  assets: Omit<PortfolioAsset, 'variance' | 'rebalanceAmount'>[]
): PortfolioAsset[] => {
  return assets.map((asset) => {
    const variance = asset.currentAllocation - asset.targetAllocation;
    const targetValue = (asset.targetAllocation / 100) * totalPortfolioValue;
    const rebalanceAmount = targetValue - asset.currentValue;

    return {
      ...asset,
      variance,
      rebalanceAmount,
    };
  });
};

/**
 * Calculate required monthly savings to reach FIRE by target age
 */
export const calculateRequiredMonthlySavings = (
  profile: FinancialProfile,
  scenario: InvestmentScenario
): number => {
  const fireNumber = calculateFIRENumber(profile.annualExpenses, profile.safeWithdrawalRate);
  const yearsToTarget = profile.targetRetirementAge - profile.currentAge;
  const monthlyReturn = scenario.nominalReturn / 12;
  const totalMonths = yearsToTarget * 12;

  if (yearsToTarget <= 0) return 0;
  if (profile.currentNetWorth >= fireNumber) return 0;

  // PMT formula: Required Payment
  const futureValue = fireNumber;
  const presentValue = -profile.currentNetWorth;
  const rate = monthlyReturn;
  const nper = totalMonths;

  if (rate === 0) {
    return (futureValue + presentValue) / nper;
  }

  const pmt =
    (futureValue - presentValue * Math.pow(1 + rate, nper)) /
    ((Math.pow(1 + rate, nper) - 1) / rate);

  return pmt;
};

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Format currency
 */
export const formatCurrency = (amount: number, decimals: number = 0): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
};

/**
 * Format percentage
 */
export const formatPercentage = (decimal: number, decimals: number = 1): string => {
  return `${(decimal * 100).toFixed(decimals)}%`;
};

/**
 * Format large numbers with K/M/B suffix
 */
export const formatCompactNumber = (num: number): string => {
  if (num >= 1000000000) return `$${(num / 1000000000).toFixed(1)}B`;
  if (num >= 1000000) return `$${(num / 1000000).toFixed(1)}M`;
  if (num >= 1000) return `$${(num / 1000).toFixed(0)}K`;
  return formatCurrency(num, 0);
};
