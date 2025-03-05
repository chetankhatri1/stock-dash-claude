// Configuration file for the application
export const API_URL = 'http://localhost:5001';

// Financial metrics categories and descriptions
export const METRIC_CATEGORIES = {
  profitability: {
    name: 'Profitability Ratios',
    description: 'Measure a company\'s ability to generate profits relative to revenue, assets, equity, etc.',
    metrics: {
      grossMargin: {
        name: 'Gross Margin',
        description: 'The percent of revenue that exceeds the cost of goods sold.',
        format: 'percentage'
      },
      operatingMargin: {
        name: 'Operating Margin',
        description: 'The percent of revenue that remains after operating expenses are paid.',
        format: 'percentage'
      },
      netProfitMargin: {
        name: 'Net Profit Margin',
        description: 'The percent of revenue that remains as net income.',
        format: 'percentage'
      },
      returnOnAssets: {
        name: 'Return on Assets (ROA)',
        description: 'Measures how efficiently a company uses its assets to generate profits.',
        format: 'percentage'
      },
      returnOnEquity: {
        name: 'Return on Equity (ROE)',
        description: 'Measures how efficiently a company uses its shareholders\' equity to generate profits.',
        format: 'percentage'
      }
    }
  },
  liquidity: {
    name: 'Liquidity Ratios',
    description: 'Assess a company\'s ability to pay off its short-term debts.',
    metrics: {
      currentRatio: {
        name: 'Current Ratio',
        description: 'Measures a company\'s ability to pay short-term obligations.',
        format: 'decimal'
      },
      quickRatio: {
        name: 'Quick Ratio',
        description: 'A more stringent measure of liquidity that excludes inventory from current assets.',
        format: 'decimal'
      },
      cashRatio: {
        name: 'Cash Ratio',
        description: 'Measures a company\'s ability to cover its short-term liabilities with cash and cash equivalents.',
        format: 'decimal'
      }
    }
  },
  solvency: {
    name: 'Solvency Ratios',
    description: 'Measure a company\'s ability to meet its long-term debts.',
    metrics: {
      debtToEquityRatio: {
        name: 'Debt to Equity Ratio',
        description: 'Measures the relationship between a company\'s debt and equity financing.',
        format: 'decimal'
      },
      interestCoverageRatio: {
        name: 'Interest Coverage Ratio',
        description: 'Measures a company\'s ability to pay interest on its debt.',
        format: 'decimal'
      }
    }
  },
  valuation: {
    name: 'Valuation Ratios',
    description: 'Help assess whether a stock is over or undervalued.',
    metrics: {
      priceToEarnings: {
        name: 'P/E Ratio',
        description: 'The ratio of a company\'s share price to its earnings per share.',
        format: 'decimal'
      },
      priceToBook: {
        name: 'P/B Ratio',
        description: 'The ratio of a company\'s share price to its book value per share.',
        format: 'decimal'
      },
      priceToSales: {
        name: 'P/S Ratio',
        description: 'The ratio of a company\'s share price to its revenue per share.',
        format: 'decimal'
      },
      enterpriseValueToEBITDA: {
        name: 'EV/EBITDA',
        description: 'Enterprise Value to Earnings Before Interest, Taxes, Depreciation, and Amortization.',
        format: 'decimal'
      },
      pegRatio: {
        name: 'PEG Ratio',
        description: 'Price/Earnings to Growth ratio. A lower ratio may indicate that a stock is undervalued.',
        format: 'decimal'
      }
    }
  },
  efficiency: {
    name: 'Efficiency Ratios',
    description: 'Measure how effectively a company uses its assets and manages its operations.',
    metrics: {
      assetTurnoverRatio: {
        name: 'Asset Turnover Ratio',
        description: 'Measures how efficiently a company uses its assets to generate revenue.',
        format: 'decimal'
      },
      inventoryTurnoverRatio: {
        name: 'Inventory Turnover Ratio',
        description: 'Measures how many times a company\'s inventory is sold and replaced over a period.',
        format: 'decimal'
      },
      receivablesTurnoverRatio: {
        name: 'Receivables Turnover Ratio',
        description: 'Measures how efficiently a company collects revenue from customers.',
        format: 'decimal'
      }
    }
  },
  market: {
    name: 'Market Performance',
    description: 'Metrics that reflect how the stock is performing in the market.',
    metrics: {
      earningsPerShare: {
        name: 'Earnings Per Share (EPS)',
        description: 'The portion of a company\'s profit allocated to each outstanding share of common stock.',
        format: 'currency'
      },
      dividendYield: {
        name: 'Dividend Yield',
        description: 'The annual dividend payment as a percentage of the stock price.',
        format: 'percentage'
      },
      beta: {
        name: 'Beta',
        description: 'Measures a stock\'s volatility compared to the overall market.',
        format: 'decimal'
      }
    }
  },
  growth: {
    name: 'Growth Metrics',
    description: 'Measure the rate at which a company is growing.',
    metrics: {
      revenueGrowthYOY: {
        name: 'Revenue Growth (YoY)',
        description: 'The year-over-year percentage change in a company\'s revenue.',
        format: 'percentage'
      },
      earningsGrowthYOY: {
        name: 'Earnings Growth (YoY)',
        description: 'The year-over-year percentage change in a company\'s earnings.',
        format: 'percentage'
      },
      freeCashFlowGrowthYOY: {
        name: 'Free Cash Flow Growth (YoY)',
        description: 'The year-over-year percentage change in a company\'s free cash flow.',
        format: 'percentage'
      }
    }
  }
};