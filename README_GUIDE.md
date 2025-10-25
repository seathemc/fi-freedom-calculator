# FI Freedom Calculator - Your Financial Independence Planning Tool

A powerful, interactive web application for planning your path to financial independence with advanced scenario modeling capabilities.

## 🎯 Features

### Core Functionality
- **FI Number Calculation**: Automatically calculates your Financial Independence number using the 4% rule (25x annual expenses)
- **Coast FI**: Determines when you can stop saving and let your investments grow to reach FI
- **Years to FI**: Projects when you'll achieve financial independence based on your current trajectory
- **Interactive Dashboard**: Real-time visualization of key FI metrics

### What-If Scenario Modeling
The centerpiece of this tool - compare multiple financial scenarios side-by-side:
- **Savings Rate Variations**: See how increasing/decreasing your savings rate affects your FI timeline
- **Investment Return Scenarios**: Model different market return expectations (conservative, moderate, aggressive)
- **Expense Adjustments**: Compare Lean FI, Regular FI, and Fat FI scenarios
- **Visual Comparisons**: Interactive charts showing multiple scenarios overlaid for easy comparison

### Visualizations
- **Wealth Projection Chart**: See your net worth grow over time with reference lines for FI and Coast FI milestones
- **Multi-Scenario Comparison**: Compare up to 6 different scenarios simultaneously
- **Interactive Charts**: Powered by Recharts with tooltips and detailed information

### FI Milestones
- **Lean FI** (50% of regular expenses)
- **Regular FI** (100% of current expenses)
- **Fat FI** (150% of regular expenses)
- **Coast FI** (when you can stop saving)
- **Barista FI** (work part-time while investments grow)

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
The app is already set up and running! Access it at:
- **Local**: http://localhost:3000
- **Network**: http://192.168.0.152:3000

### Usage

1. **Enter Your Financial Information**:
   - Current age and target retirement age
   - Current net worth
   - Annual income and expenses
   - Savings rate (automatically calculated or manually adjusted)
   - Investment assumptions (return rate, inflation, safe withdrawal rate)

2. **View Your Dashboard**:
   - See your FI number and years to FI
   - Track progress toward Coast FI
   - Review FI milestones (Lean, Regular, Fat FI)

3. **Explore Wealth Projections**:
   - Navigate to the "Wealth Projection" tab
   - See your net worth projected over time
   - View FI and Coast FI reference lines

4. **Model What-If Scenarios**:
   - Navigate to the "What-If Scenarios" tab
   - Create custom scenarios by adjusting:
     - Savings rate (+/- %)
     - Expected return rate (+/- %)
     - Annual expenses (+/- %)
   - Use quick templates:
     - **Aggressive Savings**: +10% savings rate
     - **Lean FIRE**: -30% expenses
     - **Conservative Returns**: -2% return rate
   - Compare multiple scenarios side-by-side
   - View detailed metrics table

5. **Data Persistence**:
   - Your data is automatically saved to browser localStorage
   - Changes persist across sessions

## 📊 Understanding the Calculations

### FI Number
Your FI number is calculated using the 4% rule:
```
FI Number = Annual Expenses / Safe Withdrawal Rate (0.04)
FI Number = Annual Expenses × 25
```

### Coast FI
The amount needed now to reach your FI number by retirement age without additional contributions:
```
Coast FI = FI Number / (1 + Return Rate)^Years Until Retirement
```

### Years to FI
Calculated using compound growth with regular contributions:
```
Net Worth grows each year by:
New Value = Previous Value × (1 + Return Rate) + Annual Savings
```

### Savings Rate
```
Savings Rate = (Annual Income - Annual Expenses) / Annual Income
```

## 🛠 Technology Stack

- **Frontend**: React with TypeScript
- **Styling**: Tailwind CSS v3
- **Charts**: Recharts (React + D3.js)
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: Browser localStorage

## 📁 Project Structure

```
fi-freedom-calculator/
├── src/
│   ├── components/
│   │   ├── FinancialInputForm.tsx       # Input form for financial data
│   │   ├── FIDashboard.tsx             # Main dashboard with key metrics
│   │   ├── WealthProjectionChart.tsx   # Wealth over time visualization
│   │   └── ScenarioComparison.tsx      # What-if scenario modeling
│   ├── utils/
│   │   └── fiCalculations.ts           # Core FI calculation logic
│   ├── App.tsx                         # Main application component
│   └── index.css                       # Global styles with Tailwind
├── tailwind.config.js                  # Tailwind configuration
└── package.json                        # Dependencies and scripts
```

## 🎨 Customization

### Adjusting Default Values
Edit `App.tsx` to change the default financial data:
```typescript
const [financialData, setFinancialData] = useState<FinancialData>({
  currentAge: 30,              // Your age
  retirementAge: 65,           // Target retirement age
  currentNetWorth: 50000,      // Current assets
  annualIncome: 80000,         // Yearly income
  annualExpenses: 40000,       // Yearly expenses
  currentSavingsRate: 0.30,    // 30% savings rate
  expectedReturnRate: 0.07,    // 7% annual return
  inflationRate: 0.03,         // 3% inflation
  safeWithdrawalRate: 0.04,    // 4% withdrawal rate
});
```

### Adding New Scenarios
The scenario comparison tool allows you to:
- Create unlimited custom scenarios
- Adjust savings rate, return rate, and expenses independently
- Name scenarios for easy identification
- Remove scenarios you no longer need

## 💡 Tips for Using the Tool

1. **Be Conservative**: Use realistic return rates (6-8% for stocks) rather than optimistic projections
2. **Test Multiple Scenarios**: Don't rely on a single projection - model various outcomes
3. **Focus on Coast FI First**: It's a more achievable milestone that reduces financial pressure
4. **Adjust for Inflation**: Consider that your expenses will grow over time
5. **Experiment with Savings Rate**: Small increases in savings rate can significantly reduce years to FI
6. **Regular Updates**: Update your data quarterly or annually to track progress

## 🚦 Commands

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test
```

## 📝 Inspired By

This tool was built with inspiration from the **Maybe Finance** open-source personal finance platform. It focuses specifically on the FI/FIRE (Financial Independence, Retire Early) planning and scenario modeling aspects.

## ⚠️ Disclaimer

This tool provides educational estimates only and should not be considered financial advice. Actual investment returns, inflation rates, and personal circumstances will vary. Please consult with a qualified financial advisor for personalized financial planning.

## 🤝 Contributing

Feel free to fork this project and customize it for your needs! Some ideas for enhancements:
- Export scenarios to PDF/CSV
- Add inflation-adjusted projections
- Include tax considerations
- Add more FI milestones (e.g., Semi-FIRE, Geographic Arbitrage)
- Integration with actual financial data sources

## 📄 License

This project is open-source and available for personal use and modification.

---

**Happy Planning! May your path to financial independence be swift and fulfilling! 🎯💰🏖️**
