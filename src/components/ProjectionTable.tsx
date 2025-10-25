import React, { useState } from 'react';
import {
  FinancialProfile,
  calculateAllScenarios,
  formatCurrency,
  formatCompactNumber,
} from '../utils/enhancedFICalculations';

interface ProjectionTableProps {
  profile: FinancialProfile;
}

const ProjectionTable: React.FC<ProjectionTableProps> = ({ profile }) => {
  const [showRealValues, setShowRealValues] = useState(false);
  const [expandedYears, setExpandedYears] = useState(10); // Show first 10 years by default

  const scenarioResults = calculateAllScenarios(profile);
  const fireTarget = profile.annualExpenses / profile.safeWithdrawalRate;

  // Get max projection length
  const maxYears = Math.max(...scenarioResults.map((r) => r.projections.length));
  const yearsToShow = Math.min(expandedYears, maxYears);

  const isAboveFIRE = (value: number) => value >= fireTarget;

  return (
    <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Year-by-Year Projections</h2>
          <p className="text-muted-foreground">Detailed breakdown of portfolio growth for each scenario</p>
        </div>
        <button
          onClick={() => setShowRealValues(!showRealValues)}
          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
            showRealValues
              ? 'bg-primary text-primary-foreground'
              : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
          }`}
        >
          {showRealValues ? 'Showing: Real (Inflation-Adjusted)' : 'Showing: Nominal'}
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted sticky top-0">
            <tr>
              <th className="px-3 py-3 text-left font-medium border-r">
                Year
              </th>
              <th className="px-3 py-3 text-left font-medium border-r">
                Age
              </th>
              <th className="px-3 py-3 text-right font-medium border-r">
                Conservative
                <div className="text-xs text-muted-foreground font-normal">(6% nominal)</div>
              </th>
              <th className="px-3 py-3 text-right font-medium border-r">
                Moderate
                <div className="text-xs text-muted-foreground font-normal">(12.6% nominal)</div>
              </th>
              <th className="px-3 py-3 text-right font-medium border-r">
                Aggressive
                <div className="text-xs text-muted-foreground font-normal">(15.05% nominal)</div>
              </th>
              <th className="px-3 py-3 text-right font-medium">
                Moonshot
                <div className="text-xs text-muted-foreground font-normal">(17.55% nominal)</div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {Array.from({ length: yearsToShow }, (_, i) => {
              const year = i;
              const age = profile.currentAge + year;

              // Get values for each scenario
              const values = scenarioResults.map((result) => {
                if (year < result.projections.length) {
                  const projection = result.projections[year];
                  return showRealValues ? projection.realValue : projection.nominalValue;
                }
                return null;
              });

              const [conservative, moderate, aggressive, moonshot] = values;

              // Highlight rows where scenarios reach FIRE
              const conservativeReachesFIRE =
                conservative !== null && isAboveFIRE(conservative);
              const moderateReachesFIRE = moderate !== null && isAboveFIRE(moderate);
              const aggressiveReachesFIRE = aggressive !== null && isAboveFIRE(aggressive);
              const moonshotReachesFIRE = moonshot !== null && isAboveFIRE(moonshot);

              return (
                <tr key={year} className={`hover:bg-muted/50 ${year % 5 === 0 ? 'bg-muted/30' : ''}`}>
                  <td className="px-3 py-3 font-medium border-r">
                    {year}
                  </td>
                  <td className="px-3 py-3 border-r">{age}</td>
                  <td
                    className={`px-3 py-3 text-right border-r ${
                      conservativeReachesFIRE ? 'bg-green-100 font-semibold text-green-800' : ''
                    }`}
                  >
                    {conservative !== null ? formatCurrency(conservative, 0) : 'N/A'}
                    {conservativeReachesFIRE && <span className="ml-1">✓</span>}
                  </td>
                  <td
                    className={`px-3 py-3 text-right border-r ${
                      moderateReachesFIRE ? 'bg-green-100 font-semibold text-green-800' : ''
                    }`}
                  >
                    {moderate !== null ? formatCurrency(moderate, 0) : 'N/A'}
                    {moderateReachesFIRE && <span className="ml-1">✓</span>}
                  </td>
                  <td
                    className={`px-3 py-3 text-right border-r ${
                      aggressiveReachesFIRE ? 'bg-green-100 font-semibold text-green-800' : ''
                    }`}
                  >
                    {aggressive !== null ? formatCurrency(aggressive, 0) : 'N/A'}
                    {aggressiveReachesFIRE && <span className="ml-1">✓</span>}
                  </td>
                  <td
                    className={`px-3 py-3 text-right ${
                      moonshotReachesFIRE ? 'bg-green-100 font-semibold text-green-800' : ''
                    }`}
                  >
                    {moonshot !== null ? formatCurrency(moonshot, 0) : 'N/A'}
                    {moonshotReachesFIRE && <span className="ml-1">✓</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Load More / Show All */}
      <div className="mt-6 flex justify-center gap-4">
        {expandedYears < maxYears && (
          <>
            <button
              onClick={() => setExpandedYears(expandedYears + 10)}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-6"
            >
              Show Next 10 Years
            </button>
            <button
              onClick={() => setExpandedYears(maxYears)}
              className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6"
            >
              Show All {maxYears} Years
            </button>
          </>
        )}
        {expandedYears >= maxYears && expandedYears > 10 && (
          <button
            onClick={() => setExpandedYears(10)}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-secondary text-secondary-foreground hover:bg-secondary/80 h-10 px-6"
          >
            Collapse to 10 Years
          </button>
        )}
      </div>

      {/* Legend */}
      <div className="mt-6 p-4 bg-muted/50 rounded-lg border">
        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center">
            <div className="w-4 h-4 bg-green-100 border border-green-300 rounded mr-2"></div>
            <span>Portfolio exceeds FIRE target</span>
          </div>
          <div className="flex items-center">
            <div className="w-4 h-4 bg-muted/30 border rounded mr-2"></div>
            <span>Every 5 years highlighted</span>
          </div>
          <div className="flex items-center">
            <span className="font-medium">FIRE Target: {formatCurrency(fireTarget, 0)}</span>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-4">
        {scenarioResults.map((result, index) => (
          <div key={result.scenario.name} className="bg-muted/50 rounded-lg p-4 border">
            <h4 className="font-semibold mb-2">{result.scenario.name}</h4>
            <div className="space-y-2 text-sm">
              <div>
                <span className="text-muted-foreground">FIRE achieved at:</span>
                <p className="font-medium">
                  {result.yearsToFIRE === Infinity
                    ? 'Never'
                    : `Year ${result.yearsToFIRE.toFixed(1)} (Age ${result.ageAtFIRE.toFixed(0)})`}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Portfolio @ Year 10:</span>
                <p className="font-medium">
                  {formatCompactNumber(
                    showRealValues
                      ? result.projections[Math.min(10, result.projections.length - 1)].realValue
                      : result.projections[Math.min(10, result.projections.length - 1)].nominalValue
                  )}
                </p>
              </div>
              <div>
                <span className="text-muted-foreground">Portfolio @ Year 20:</span>
                <p className="font-medium">
                  {formatCompactNumber(
                    showRealValues
                      ? result.projections[Math.min(20, result.projections.length - 1)].realValue
                      : result.projections[Math.min(20, result.projections.length - 1)].nominalValue
                  )}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectionTable;
