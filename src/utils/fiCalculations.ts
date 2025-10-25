/**
 * Financial Independence Calculation Utilities
 */

export interface FinancialData {
  currentAge: number;
  retirementAge: number;
  currentNetWorth: number;
  annualIncome: number;
  annualExpenses: number;
  currentSavingsRate: number; // as decimal (e.g., 0.30 for 30%)
  expectedReturnRate: number; // as decimal (e.g., 0.07 for 7%)
  inflationRate: number; // as decimal (e.g., 0.03 for 3%)
  safeWithdrawalRate: number; // as decimal (e.g., 0.04 for 4%)
}

export interface FIResults {
  fiNumber: number; // Amount needed to be FI (25x annual expenses)
  coastFINumber: number; // Amount needed to coast to FI
  yearsToFI: number;
  ageAtFI: number;
  monthlyContribution: number;
  projectedNetWorth: number[];
  ages: number[];
  coastFIAge: number | null;
}

/**
 * Calculate the FI number using the 4% rule (25x annual expenses)
 */
export const calculateFINumber = (annualExpenses: number, safeWithdrawalRate: number = 0.04): number => {
  return annualExpenses / safeWithdrawalRate;
};

/**
 * Calculate Coast FI number - amount needed to let investments grow without additional contributions
 */
export const calculateCoastFI = (
  retirementAge: number,
  currentAge: number,
  fiNumber: number,
  expectedReturnRate: number
): number => {
  const yearsUntilRetirement = retirementAge - currentAge;
  return fiNumber / Math.pow(1 + expectedReturnRate, yearsUntilRetirement);
};

/**
 * Calculate years to FI based on savings rate and current wealth
 */
export const calculateYearsToFI = (data: FinancialData): number => {
  const {
    currentNetWorth,
    annualIncome,
    annualExpenses,
    currentSavingsRate,
    expectedReturnRate,
    safeWithdrawalRate,
  } = data;

  const fiNumber = calculateFINumber(annualExpenses, safeWithdrawalRate);
  const annualSavings = annualIncome * currentSavingsRate;

  // If already at FI
  if (currentNetWorth >= fiNumber) {
    return 0;
  }

  // Calculate years to FI using compound growth formula
  // FV = PV(1 + r)^n + PMT * [((1 + r)^n - 1) / r]
  // Solving for n (years)

  if (annualSavings === 0) {
    // No savings, only growth of current net worth
    if (currentNetWorth <= 0) return Infinity;
    return Math.log(fiNumber / currentNetWorth) / Math.log(1 + expectedReturnRate);
  }

  // Using iterative approach for accuracy
  let years = 0;
  let currentValue = currentNetWorth;
  const maxYears = 100; // Prevent infinite loops

  while (currentValue < fiNumber && years < maxYears) {
    currentValue = currentValue * (1 + expectedReturnRate) + annualSavings;
    years++;
  }

  return years >= maxYears ? Infinity : years;
};

/**
 * Project net worth over time
 */
export const projectNetWorth = (data: FinancialData, years: number): number[] => {
  const {
    currentNetWorth,
    annualIncome,
    currentSavingsRate,
    expectedReturnRate,
  } = data;

  const annualSavings = annualIncome * currentSavingsRate;
  const projection: number[] = [currentNetWorth];

  for (let year = 1; year <= years; year++) {
    const previousValue = projection[year - 1];
    const newValue = previousValue * (1 + expectedReturnRate) + annualSavings;
    projection.push(newValue);
  }

  return projection;
};

/**
 * Calculate when Coast FI is reached
 */
export const calculateCoastFIAge = (data: FinancialData): number | null => {
  const coastFINumber = calculateCoastFI(
    data.retirementAge,
    data.currentAge,
    calculateFINumber(data.annualExpenses, data.safeWithdrawalRate),
    data.expectedReturnRate
  );

  if (data.currentNetWorth >= coastFINumber) {
    return data.currentAge;
  }

  const annualSavings = data.annualIncome * data.currentSavingsRate;
  if (annualSavings === 0) return null;

  let currentValue = data.currentNetWorth;
  let age = data.currentAge;

  while (currentValue < coastFINumber && age < 100) {
    currentValue = currentValue * (1 + data.expectedReturnRate) + annualSavings;
    age++;
  }

  return age >= 100 ? null : age;
};

/**
 * Calculate comprehensive FI results
 */
export const calculateFIResults = (data: FinancialData): FIResults => {
  const fiNumber = calculateFINumber(data.annualExpenses, data.safeWithdrawalRate);
  const coastFINumber = calculateCoastFI(
    data.retirementAge,
    data.currentAge,
    fiNumber,
    data.expectedReturnRate
  );
  const yearsToFI = calculateYearsToFI(data);
  const ageAtFI = data.currentAge + yearsToFI;
  const monthlyContribution = (data.annualIncome * data.currentSavingsRate) / 12;

  // Project for next 50 years or until age 100
  const projectionYears = Math.min(50, 100 - data.currentAge);
  const projectedNetWorth = projectNetWorth(data, projectionYears);
  const ages = Array.from({ length: projectionYears + 1 }, (_, i) => data.currentAge + i);

  const coastFIAge = calculateCoastFIAge(data);

  return {
    fiNumber,
    coastFINumber,
    yearsToFI,
    ageAtFI,
    monthlyContribution,
    projectedNetWorth,
    ages,
    coastFIAge,
  };
};

/**
 * Compare multiple scenarios
 */
export interface Scenario extends FinancialData {
  name: string;
}

export const compareScenarios = (scenarios: Scenario[]): Map<string, FIResults> => {
  const results = new Map<string, FIResults>();

  scenarios.forEach(scenario => {
    results.set(scenario.name, calculateFIResults(scenario));
  });

  return results;
};

/**
 * Format currency
 */
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

/**
 * Format percentage
 */
export const formatPercentage = (decimal: number): string => {
  return `${(decimal * 100).toFixed(1)}%`;
};
