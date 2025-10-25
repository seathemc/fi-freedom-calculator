import React, { useState, useEffect } from 'react';
import './App.css';
import { FinancialProfile } from './utils/enhancedFICalculations';
import EnhancedInputForm from './components/EnhancedInputForm';
import EnhancedDashboard from './components/EnhancedDashboard';
import ScenarioProjectionChart from './components/ScenarioProjectionChart';
import ProjectionTable from './components/ProjectionTable';
import AssetAllocationView from './components/AssetAllocationView';
import NylasFreedom from './components/NylasFreedom';

function AppEnhanced() {
  // Default financial profile matching PRD example
  const defaultProfile: FinancialProfile = {
    currentAge: 35,
    targetRetirementAge: 45,
    currentNetWorth: 50000,
    annualIncome: 240000,
    annualExpenses: 160000,
    safeWithdrawalRate: 0.04, // 4%
  };

  // Input profile (editable in Input tab)
  const [inputProfile, setInputProfile] = useState<FinancialProfile>(defaultProfile);

  // Active profile (used for calculations after hitting "Run")
  const [activeProfile, setActiveProfile] = useState<FinancialProfile>(defaultProfile);

  const [activeTab, setActiveTab] = useState<'nyla' | 'input' | 'dashboard' | 'allocation' | 'chart' | 'table'>('nyla');
  const [hasRun, setHasRun] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);

  // Load saved data from localStorage on mount
  useEffect(() => {
    const savedInput = localStorage.getItem('fiEnhancedProfileInput');
    const savedActive = localStorage.getItem('fiEnhancedProfileActive');

    if (savedInput) {
      try {
        setInputProfile(JSON.parse(savedInput));
      } catch (e) {
        console.error('Failed to load saved input data', e);
      }
    }

    if (savedActive) {
      try {
        setActiveProfile(JSON.parse(savedActive));
        setHasRun(true);
      } catch (e) {
        console.error('Failed to load saved active data', e);
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('fiEnhancedProfileInput', JSON.stringify(inputProfile));
  }, [inputProfile]);

  useEffect(() => {
    localStorage.setItem('fiEnhancedProfileActive', JSON.stringify(activeProfile));
  }, [activeProfile]);

  // Handle "Run Scenario" button
  const handleRunScenario = () => {
    setIsCalculating(true);

    // Simulate calculation time for better UX
    setTimeout(() => {
      setActiveProfile({ ...inputProfile });
      setHasRun(true);
      setIsCalculating(false);
      setActiveTab('nyla'); // Auto-switch to Nyla's Freedom after running
    }, 800); // 800ms to show the loading state
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              This is us' FIRE independence
            </h1>
            <p className="text-muted-foreground mt-1">
              Model your family's path to financial independence with 4 investment strategies
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">

        {/* Tab Navigation */}
        <div className="mb-6">
          <nav className="inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground">
            <button
              onClick={() => setActiveTab('nyla')}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                activeTab === 'nyla'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'hover:bg-background/50'
              }`}
            >
              ✨ Nyla's Freedom
            </button>
            <button
              onClick={() => setActiveTab('input')}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                activeTab === 'input'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'hover:bg-background/50'
              }`}
            >
              ⚙️ Inputs
            </button>
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                activeTab === 'dashboard'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'hover:bg-background/50'
              }`}
            >
              📊 Dashboard
            </button>
            <button
              onClick={() => setActiveTab('allocation')}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                activeTab === 'allocation'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'hover:bg-background/50'
              }`}
            >
              🥧 Allocation
            </button>
            <button
              onClick={() => setActiveTab('chart')}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                activeTab === 'chart'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'hover:bg-background/50'
              }`}
            >
              📈 Chart
            </button>
            <button
              onClick={() => setActiveTab('table')}
              className={`inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                activeTab === 'table'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'hover:bg-background/50'
              }`}
            >
              📋 Table
            </button>
          </nav>
        </div>

        {/* Content based on active tab */}
        {activeTab === 'nyla' && (
          hasRun ? (
            <NylasFreedom profile={activeProfile} nylasCurrentAge={0} />
          ) : (
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">✨</div>
              <h3 className="text-2xl font-semibold tracking-tight mb-2">Welcome to Nyla's Freedom</h3>
              <p className="text-sm text-muted-foreground mb-6">
                To see Nyla's milestone dashboard, go to the Inputs tab, enter your financial information, and click "Run Scenario".
              </p>
              <button
                onClick={() => setActiveTab('input')}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
              >
                Go to Inputs
              </button>
            </div>
          )
        )}

        {activeTab === 'input' && (
          <div className="space-y-6">
            {/* Run Scenario Button - MOVED TO TOP */}
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
              <div className="flex items-center justify-between gap-4">
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold tracking-tight mb-2">
                    {hasRun ? 'Update Your Scenario' : 'Calculate Your FIRE Plan'}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {isCalculating
                      ? 'Calculating projections across all 4 investment strategies...'
                      : 'Enter your financial details below, then click Run to see your personalized FIRE projections.'}
                  </p>
                </div>
                <button
                  onClick={handleRunScenario}
                  disabled={isCalculating}
                  className={`inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none h-11 px-8 ${
                    isCalculating
                      ? 'bg-muted text-muted-foreground'
                      : 'bg-primary text-primary-foreground hover:bg-primary/90'
                  }`}
                >
                  {isCalculating ? (
                    <div className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-4 w-4"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span>Calculating...</span>
                    </div>
                  ) : (
                    <span>Run Scenario</span>
                  )}
                </button>
              </div>
              {hasRun && !isCalculating && (
                <div className="mt-4 rounded-md border border-blue-200 bg-blue-50 px-4 py-3">
                  <p className="text-sm text-blue-800">
                    ✓ Last calculated successfully! Make changes below and run again to update results.
                  </p>
                </div>
              )}
            </div>

            {/* Input Form */}
            <EnhancedInputForm profile={inputProfile} onChange={setInputProfile} />
          </div>
        )}

        {activeTab === 'dashboard' && (
          hasRun ? (
            <EnhancedDashboard profile={activeProfile} />
          ) : (
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">📊</div>
              <h3 className="text-2xl font-semibold tracking-tight mb-2">No Scenario Running Yet</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Go to the Inputs tab, enter your financial information, and click "Run Scenario" to see your dashboard.
              </p>
              <button
                onClick={() => setActiveTab('input')}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
              >
                Go to Inputs
              </button>
            </div>
          )
        )}

        {activeTab === 'allocation' && <AssetAllocationView />}

        {activeTab === 'chart' && (
          hasRun ? (
            <ScenarioProjectionChart profile={activeProfile} />
          ) : (
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">📈</div>
              <h3 className="text-2xl font-semibold tracking-tight mb-2">No Scenario Running Yet</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Go to the Inputs tab, enter your financial information, and click "Run Scenario" to see your projections.
              </p>
              <button
                onClick={() => setActiveTab('input')}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
              >
                Go to Inputs
              </button>
            </div>
          )
        )}

        {activeTab === 'table' && (
          hasRun ? (
            <ProjectionTable profile={activeProfile} />
          ) : (
            <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-12 text-center">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-2xl font-semibold tracking-tight mb-2">No Scenario Running Yet</h3>
              <p className="text-sm text-muted-foreground mb-6">
                Go to the Inputs tab, enter your financial information, and click "Run Scenario" to see your year-by-year projections.
              </p>
              <button
                onClick={() => setActiveTab('input')}
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
              >
                Go to Inputs
              </button>
            </div>
          )
        )}

        {/* Footer */}
        <footer className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p className="mb-2">
            <span className="font-medium">4 Investment Strategies:</span> Conservative (6%) • Moderate (12.6%) •
            Aggressive (15.05%) • Moonshot (17.55%)
          </p>
          <p className="text-xs mt-2">
            Built with inspiration from the Maybe Finance open-source project. This tool provides educational estimates only.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default AppEnhanced;
