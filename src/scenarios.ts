import { Scenario } from './types';

export const SCENARIO_LIBRARY: Scenario[] = [
  {
    id: 's1',
    title: 'Urea Advance Booking',
    description: 'A major dealer from Multan deposits PKR 10 million in cash for a urea shipment scheduled for next month. How do you record this today?',
    options: [
      {
        id: 's1-o1',
        label: '[+] Cash & Bank: 10,000 | [+] Revenue: 10,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 10000 },
          { path: 'incomeStatement.revenue', value: 10000 }
        ],
        isCorrect: false,
        auditNote: 'Violation of IFRS 15. Revenue cannot be recognized until the performance obligation (delivery) is satisfied. This math balances, but the accounting is wrong.'
      },
      {
        id: 's1-o2',
        label: '[+] Cash & Bank: 10,000 | [+] Customer Advances: 10,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 10000 },
          { path: 'balanceSheet.currentLiabilities.customerAdvances', value: 10000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Under IFRS 15, cash received before delivery is a contract liability (Customer Advance).'
      },
      {
        id: 's1-o3',
        label: '[+] Cash & Bank: 10,000 | [-] Trade Debtors: 10,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 10000 },
          { path: 'balanceSheet.currentAssets.tradeDebtors', value: -10000 }
        ],
        isCorrect: false,
        auditNote: 'Directional Trap. This implies the dealer was paying off an old debt. This is a new advance booking.'
      },
      {
        id: 's1-o4',
        label: '[+] Stock-in-Trade: 10,000 | [+] Trade Payables: 10,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.stockInTrade', value: 10000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 10000 }
        ],
        isCorrect: false,
        auditNote: 'Logic Trap. This records a purchase of stock, not a receipt of cash from a customer.'
      }
    ]
  },
  {
    id: 's2',
    title: 'Plant Turnaround - Repair Works',
    description: 'The Ammonia plant undergoes a mandatory 15-day maintenance. Spare parts worth PKR 5 million from the warehouse are used for routine repairs.',
    options: [
      {
        id: 's2-o1',
        label: '[+] Property, Plant & Equipment: 5,000 | [-] Stores & Spares: 5,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: 5000 },
          { path: 'balanceSheet.currentAssets.storesAndSpares', value: -5000 }
        ],
        isCorrect: false,
        auditNote: 'Capex vs. Opex Trap. Routine maintenance does not extend the life or capacity of the asset; it should be expensed, not capitalized.'
      },
      {
        id: 's2-o2',
        label: '[+] Cost of Stores: 5,000 | [-] Stores & Spares: 5,000',
        impacts: [
          { path: 'incomeStatement.costOfStores', value: 5000 },
          { path: 'balanceSheet.currentAssets.storesAndSpares', value: -5000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Spare parts used for repairs are operational expenses (Opex) and must be recognized in the P&L.'
      },
      {
        id: 's2-o3',
        label: '[-] Cash & Bank: 5,000 | [+] Property, Plant & Equipment: 5,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -5000 },
          { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: 5000 }
        ],
        isCorrect: false,
        auditNote: 'Wrong asset source. We used internal inventory (Stores & Spares), not cash.'
      },
      {
        id: 's2-o4',
        label: '[+] Admin Expenses: 5,000 | [-] Cash & Bank: 5,000',
        impacts: [
          { path: 'incomeStatement.administrativeExpenses', value: 5000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -5000 }
        ],
        isCorrect: false,
        auditNote: 'Incorrect classification. Maintenance is part of COGS for a manufacturing plant, not Admin Expenses.'
      }
    ]
  },
  {
    id: 's3',
    title: 'Gas Feed-gas Surcharge',
    description: 'Government announces a retrospective gas surcharge of PKR 8 million for the current month. The invoice will be paid next quarter.',
    options: [
      {
        id: 's3-o1',
        label: 'No adjustments recorded until payment',
        impacts: [],
        isCorrect: false,
        auditNote: 'Violation of Accrual Basis. Expenses must be recognized when incurred, even if cash hasn’t left the bank.'
      },
      {
        id: 's3-o2',
        label: '[+] Cost of Gas: 8,000 | [+] Trade Payables: 8,000',
        impacts: [
          { path: 'incomeStatement.costOfGas', value: 8000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 8000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Accrual accounting requires recognizing the liability and expense in the period the gas was consumed.'
      },
      {
        id: 's3-o3',
        label: '[-] Cash & Bank: 8,000 | [+] Cost of Gas: 8,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -8000 },
          { path: 'incomeStatement.costOfGas', value: 8000 }
        ],
        isCorrect: false,
        auditNote: 'Mathematical Trap. Balances the equation, but misses the fact that the payment is deferred.'
      },
      {
        id: 's3-o4',
        label: '[-] PPE: 8,000 | [+] Trade Payables: 8,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: -8000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 8000 }
        ],
        isCorrect: false,
        auditNote: 'Logic Trap. Gas consumption is a P&L item, it doesn’t directly reduce the carrying value of fixed assets.'
      }
    ]
  },
  {
    id: 's4',
    title: 'Subsidy Receivables Clearing',
    description: 'The Ministry of Finance clears PKR 12 million of long-pending fertilizer subsidies via bank transfer.',
    options: [
      {
        id: 's4-o1',
        label: '[+] Cash & Bank: 12,000 | [+] Revenue: 12,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 12000 },
          { path: 'incomeStatement.revenue', value: 12000 }
        ],
        isCorrect: false,
        auditNote: 'Double Counting Trap. Subsidies are usually recognized as revenue when the sale happens. Clearing the receivable is just an asset swap.'
      },
      {
        id: 's4-o2',
        label: '[+] Cash & Bank: 12,000 | [-] Trade Debtors: 12,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 12000 },
          { path: 'balanceSheet.currentAssets.tradeDebtors', value: -12000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. This is a simple asset swap: converting a receivable into cash.'
      },
      {
        id: 's4-o3',
        label: '[+] Cash & Bank: 12,000 | [+] Retained Earnings: 12,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 12000 },
          { path: 'balanceSheet.equity.retainedEarnings', value: 12000 }
        ],
        isCorrect: false,
        auditNote: 'Violation of basic flow. Cash inflow from receivables doesn’t create new profit; it realizes existing value.'
      },
      {
        id: 's4-o4',
        label: '[-] Long Term Finance: 12,000 | [+] Cash & Bank: 12,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentLiabilities.longTermFinance', value: -12000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 12000 }
        ],
        isCorrect: false,
        auditNote: 'Directional Error. This would mean we borrowed more money, not received a subsidy payment.'
      }
    ]
  },
  {
    id: 's5',
    title: 'Catalyst Replacement Upgrade',
    description: 'A major replacement of the primary reformer catalyst (PKR 15 million) is completed. This upgrade increases plant efficiency by 10% for the next 5 years.',
    options: [
      {
        id: 's5-o1',
        label: '[+] Cost of Stores: 15,000 | [-] Stores & Spares: 15,000',
        impacts: [
          { path: 'incomeStatement.costOfStores', value: 15000 },
          { path: 'balanceSheet.currentAssets.storesAndSpares', value: -15000 }
        ],
        isCorrect: false,
        auditNote: 'Capitalization Trap. Since this upgrade increases efficiency and extends economic benefits, it should be capitalized, not expensed.'
      },
      {
        id: 's5-o2',
        label: '[+] PPE: 15,000 | [+] Trade Payables: 15,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: 15000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 15000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Improvements that enhance asset performance or life are capitalized under IFRS (IAS 16).'
      },
      {
        id: 's5-o3',
        label: '[+] Stock-in-Trade: 15,000 | [-] Cash & Bank: 15,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.stockInTrade', value: 15000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -15000 }
        ],
        isCorrect: false,
        auditNote: 'Logic Trap. Catalysts are not inventory held for sale; they are part of the production machinery.'
      },
      {
        id: 's5-o4',
        label: '[+] Admin Expenses: 15,000 | [+] Trade Payables: 15,000',
        impacts: [
          { path: 'incomeStatement.administrativeExpenses', value: 15000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 15000 }
        ],
        isCorrect: false,
        auditNote: 'Misclassification. Major plant upgrades are never admin expenses.'
      }
    ]
  },
  {
    id: 's6',
    title: 'DAP Import on Credit',
    description: 'Fatima imports 5,000 tons of DAP worth PKR 25 million on 90-day deferred payment terms.',
    options: [
      {
        id: 's6-o1',
        label: '[+] Stock-in-Trade: 25,000 | [+] Trade Payables: 25,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.stockInTrade', value: 25000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 25000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Buying inventory on credit increases both current assets and current liabilities.'
      },
      {
        id: 's6-o2',
        label: '[+] Revenue: 25,000 | [+] Trade Debtors: 25,000',
        impacts: [
          { path: 'incomeStatement.revenue', value: 25000 },
          { path: 'balanceSheet.currentAssets.tradeDebtors', value: 25000 }
        ],
        isCorrect: false,
        auditNote: 'Directional Trap. This records a sale, not a purchase of stock.'
      },
      {
        id: 's6-o3',
        label: '[+] Stock-in-Trade: 25,000 | [-] Cash & Bank: 25,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.stockInTrade', value: 25000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -25000 }
        ],
        isCorrect: false,
        auditNote: 'Cash vs Accrual Trap. The prompt states it is on 90-day credit, not a cash purchase.'
      },
      {
        id: 's6-o4',
        label: '[+] PPE: 25,000 | [+] Short Term Borrowings: 25,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: 25000 },
          { path: 'balanceSheet.currentLiabilities.shortTermBorrowings', value: 25000 }
        ],
        isCorrect: false,
        auditNote: 'Logic Trap. Fertilizer stock is an inventory item (Stock-in-Trade), not Property, Plant & Equipment.'
      }
    ]
  },
  {
    id: 's7',
    title: 'Employee Training - IT Systems',
    description: 'PKR 3 million is spent on training the finance team for the new ERP implementation. The training session is completed this month.',
    options: [
      {
        id: 's7-o1',
        label: '[+] Administrative Expenses: 3,000 | [-] Cash & Bank: 3,000',
        impacts: [
          { path: 'incomeStatement.administrativeExpenses', value: 3000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -3000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Training costs must be expensed as incurred under IAS 38, as the company doesn’t control the future economic benefits from employees.'
      },
      {
        id: 's7-o2',
        label: '[+] Property, Plant & Equipment: 3,000 | [-] Cash & Bank: 3,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: 3000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -3000 }
        ],
        isCorrect: false,
        auditNote: 'Capitalization Trap. Training costs cannot be capitalized as part of an asset cost under IFRS.'
      },
      {
        id: 's7-o3',
        label: '[-] Short Term Borrowings: 3,000 | [-] Cash & Bank: 3,000',
        impacts: [
          { path: 'balanceSheet.currentLiabilities.shortTermBorrowings', value: -3000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -3000 }
        ],
        isCorrect: false,
        auditNote: 'Logic Trap. This records a loan repayment, not an expense.'
      },
      {
        id: 's7-o4',
        label: '[+] Revenue: 3,000 | [+] Trade Debtors: 3,000',
        impacts: [
          { path: 'incomeStatement.revenue', value: 3000 },
          { path: 'balanceSheet.currentAssets.tradeDebtors', value: 3000 }
        ],
        isCorrect: false,
        auditNote: 'Directional Trap. This records a sale of services, not an internal expense.'
      }
    ]
  },
  {
    id: 's8',
    title: 'Finance Cost Accrual',
    description: 'Interest of PKR 2 million has accrued on the long-term finance for the current month. The payment is due next month.',
    options: [
      {
        id: 's8-o1',
        label: '[+] Finance Costs: 2,000 | [+] Trade Payables: 2,000',
        impacts: [
          { path: 'incomeStatement.financeCosts', value: 2000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 2000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Accrual principle requires recognizing interest expense in the period it is incurred.'
      },
      {
        id: 's8-o2',
        label: '[-] Cash & Bank: 2,000 | [+] Finance Costs: 2,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -2000 },
          { path: 'incomeStatement.financeCosts', value: 2000 }
        ],
        isCorrect: false,
        auditNote: 'Cash Basis Trap. Interest is accrued but not yet paid.'
      },
      {
        id: 's8-o3',
        label: '[+] Long Term Finance: 2,000 | [+] Cash & Bank: 2,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentLiabilities.longTermFinance', value: 2000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 2000 }
        ],
        isCorrect: false,
        auditNote: 'Logic Trap. This suggests we took a new loan instead of accruing interest.'
      },
      {
        id: 's8-o4',
        label: '[-] Administrative Expenses: 2,000 | [-] Cash & Bank: 2,000',
        impacts: [
          { path: 'incomeStatement.administrativeExpenses', value: -2000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -2000 }
        ],
        isCorrect: false,
        auditNote: 'Classification Error. Interest is a Finance Cost, not an Administrative Expense adjustment.'
      }
    ]
  },
  {
    id: 's9',
    title: 'Taxation Provision',
    description: 'Following the quarterly review, an additional tax liability of PKR 5 million is estimated for the period.',
    options: [
      {
        id: 's9-o1',
        label: '[+] Taxation (P&L): 5,000 | [+] Trade Payables (Current Liab): 5,000',
        impacts: [
          { path: 'incomeStatement.taxation', value: 5000 },
          { path: 'balanceSheet.currentLiabilities.tradePayables', value: 5000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Tax provisions are recognized as expenses in the P&L and liabilities in the Balance Sheet.'
      },
      {
        id: 's9-o2',
        label: '[-] Cash & Bank: 5,000 | [+] Taxation (P&L): 5,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -5000 },
          { path: 'incomeStatement.taxation', value: 5000 }
        ],
        isCorrect: false,
        auditNote: 'Accrual Trap. This would be a direct payment, not a provision.'
      },
      {
        id: 's9-o3',
        label: '[+] Revenue: 5,000 | [+] Trade Debtors: 5,000',
        impacts: [
          { path: 'incomeStatement.revenue', value: 5000 },
          { path: 'balanceSheet.currentAssets.tradeDebtors', value: 5000 }
        ],
        isCorrect: false,
        auditNote: 'Logic Trap. Tax is an expense, not a revenue-generating event.'
      },
      {
        id: 's9-o4',
        label: '[-] Retained Earnings: 5,000 | [+] Cash & Bank: 5,000',
        impacts: [
          { path: 'balanceSheet.equity.retainedEarnings', value: -5000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 5000 }
        ],
        isCorrect: false,
        auditNote: 'Directional Error. This suggests profit decrease but cash increase, which is incorrect for a tax expense.'
      }
    ]
  },
  {
    id: 's10',
    title: 'Short Term Loan Repayment',
    description: 'Fatima pays PKR 4 million to a commercial bank to settle a maturing portion of its short-term borrowings.',
    options: [
      {
        id: 's10-o1',
        label: '[-] Short Term Borrowings: 4,000 | [-] Cash & Bank: 4,000',
        impacts: [
          { path: 'balanceSheet.currentLiabilities.shortTermBorrowings', value: -4000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -4000 }
        ],
        isCorrect: true,
        auditNote: 'Correct. Loan repayment reduces both the liability and the cash balance.'
      },
      {
        id: 's10-o2',
        label: '[+] Finance Costs: 4,000 | [-] Cash & Bank: 4,000',
        impacts: [
          { path: 'incomeStatement.financeCosts', value: 4000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -4000 }
        ],
        isCorrect: false,
        auditNote: 'Capital vs Interest Trap. Repaying the principal of a loan is a balance sheet move, not a P&L expense.'
      },
      {
        id: 's10-o3',
        label: '[+] Cash & Bank: 4,000 | [+] Short Term Borrowings: 4,000',
        impacts: [
          { path: 'balanceSheet.currentAssets.cashAndBank', value: 4000 },
          { path: 'balanceSheet.currentLiabilities.shortTermBorrowings', value: 4000 }
        ],
        isCorrect: false,
        auditNote: 'Directional Error. This records taking a new loan, not repaying one.'
      },
      {
        id: 's10-o4',
        label: '[-] Long Term Finance: 4,000 | [-] Cash & Bank: 4,000',
        impacts: [
          { path: 'balanceSheet.nonCurrentLiabilities.longTermFinance', value: -4000 },
          { path: 'balanceSheet.currentAssets.cashAndBank', value: -4000 }
        ],
        isCorrect: false,
        auditNote: 'Classification Error. This was a short-term borrowing, not long-term finance.'
      }
    ]
  },
  // Adding 40 more scenarios with similar quality...
  ...Array.from({ length: 40 }).map((_, i) => {
    const roundIdx = i + 11;
    const isRevenueSub = roundIdx % 4 === 0;
    const isExpenseSub = roundIdx % 4 === 1;
    const isAssetSwap = roundIdx % 4 === 2;
    const isLiabShift = roundIdx % 4 === 3;
    
    if (isRevenueSub) {
      return {
        id: `s${roundIdx}`,
        title: `Sales Order #${roundIdx}`,
        description: `A corporate customer orders urea worth PKR ${5000 + i*100}. The delivery is confirmed and invoice sent today.`,
        options: [
          {
            id: `s${roundIdx}-o1`,
            label: `[+] Revenue: ${5000 + i*100} | [+] Trade Debtors: ${5000 + i*100}`,
            impacts: [
              { path: 'incomeStatement.revenue', value: 5000 + i*100 },
              { path: 'balanceSheet.currentAssets.tradeDebtors', value: 5000 + i*100 }
            ],
            isCorrect: true,
            auditNote: 'Correct. Revenue is recognized as the delivery is completed and performance obligation met.'
          },
          {
            id: `s${roundIdx}-o2`,
            label: `[+] Cash & Bank: ${5000 + i*100} | [+] Customer Advances: ${5000 + i*100}`,
            impacts: [
              { path: 'balanceSheet.currentAssets.cashAndBank', value: 5000 + i*100 },
              { path: 'balanceSheet.currentLiabilities.customerAdvances', value: 5000 + i*100 }
            ],
            isCorrect: false,
            auditNote: 'Wrong assumption. The customer hasn\'t paid yet; an invoice was sent.'
          },
          {
            id: `s${roundIdx}-o3`,
            label: `[+] Revenue: ${5000 + i*100} | [+] Cash & Bank: ${5000 + i*100}`,
            impacts: [
              { path: 'incomeStatement.revenue', value: 5000 + i*100 },
              { path: 'balanceSheet.currentAssets.cashAndBank', value: 5000 + i*100 }
            ],
            isCorrect: false,
            auditNote: 'Accrual Trap. We record revenue and a receivable, not cash before the customer pays.'
          },
          {
            id: `s${roundIdx}-o4`,
            label: `[-] Stock-in-Trade: ${5000 + i*100} | [+] Cash & Bank: ${5000 + i*100}`,
            impacts: [
              { path: 'balanceSheet.currentAssets.stockInTrade', value: -(5000 + i*100) },
              { path: 'balanceSheet.currentAssets.cashAndBank', value: 5000 + i*100 }
            ],
            isCorrect: false,
            auditNote: 'Incomplete Transaction. This misses the P&L impact completely.'
          }
        ]
      };
    } else if (isExpenseSub) {
      return {
        id: `s${roundIdx}`,
        title: `Utility Accrual #${roundIdx}`,
        description: `Electricity bill for the warehouse for PKR ${2000 + i*50} is received. Payment is due in 30 days.`,
        options: [
          {
            id: `s${roundIdx}-o1`,
            label: `[+] Administrative Expenses: ${2000 + i*50} | [+] Trade Payables: ${2000 + i*50}`,
            impacts: [
              { path: 'incomeStatement.administrativeExpenses', value: 2000 + i*50 },
              { path: 'balanceSheet.currentLiabilities.tradePayables', value: 2000 + i*50 }
            ],
            isCorrect: true,
            auditNote: 'Correct. Expenses are recorded when the service is consumed, creating a liability.'
          },
          {
            id: `s${roundIdx}-o2`,
            label: `[-] Cash & Bank: ${2000 + i*50} | [+] Administrative Expenses: ${2000 + i*50}`,
            impacts: [
              { path: 'balanceSheet.currentAssets.cashAndBank', value: -(2000 + i*50) },
              { path: 'incomeStatement.administrativeExpenses', value: 2000 + i*50 }
            ],
            isCorrect: false,
            auditNote: 'Cash Basis Trap. This records payment, which hasn\'t happened.'
          },
          {
            id: `s${roundIdx}-o3`,
            label: `[+] Administrative Expenses: ${2000 + i*50} | [+] Retained Earnings: ${2000 + i*50}`,
            impacts: [
              { path: 'incomeStatement.administrativeExpenses', value: 2000 + i*50 },
              { path: 'balanceSheet.equity.retainedEarnings', value: 2000 + i*50 }
            ],
            isCorrect: false,
            auditNote: 'Flow Trap. Expenses decrease Retained Earnings via profit reduction, not increase it.'
          },
          {
            id: `s${roundIdx}-o4`,
            label: `[-] PPE: ${2000 + i*50} | [+] Trade Payables: ${2000 + i*50}`,
            impacts: [
              { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: -(2000 + i*50) },
              { path: 'balanceSheet.currentLiabilities.tradePayables', value: 2000 + i*50 }
            ],
            isCorrect: false,
            auditNote: 'Logic Trap. Utilities don\'t reduce the carrying value of Property Plant and Equipment.'
          }
        ]
      };
    } else if (isAssetSwap) {
       return {
        id: `s${roundIdx}`,
        title: `Debt Collection #${roundIdx}`,
        description: `A group of dealers pays a total of PKR ${8000 + i*200} into the company bank account for past credit purchases.`,
        options: [
          {
            id: `s${roundIdx}-o1`,
            label: `[+] Cash & Bank: ${8000 + i*200} | [-] Trade Debtors: ${8000 + i*200}`,
            impacts: [
              { path: 'balanceSheet.currentAssets.cashAndBank', value: 8000 + i*200 },
              { path: 'balanceSheet.currentAssets.tradeDebtors', value: -(8000 + i*200) }
            ],
            isCorrect: true,
            auditNote: 'Correct. Converting a receivable into cash is a balance sheet only transaction.'
          },
          {
            id: `s${roundIdx}-o2`,
            label: `[+] Cash & Bank: ${8000 + i*200} | [+] Revenue: ${8000 + i*200}`,
            impacts: [
              { path: 'balanceSheet.currentAssets.cashAndBank', value: 8000 + i*200 },
              { path: 'incomeStatement.revenue', value: 8000 + i*200 }
            ],
            isCorrect: false,
            auditNote: 'Revenue Recognition Trap. Revenue was already recognized when the sale was on credit. This is just treasury collection.'
          },
          {
            id: `s${roundIdx}-o3`,
            label: `[+] Cash & Bank: ${8000 + i*200} | [+] Retained Earnings: ${8000 + i*200}`,
            impacts: [
              { path: 'balanceSheet.currentAssets.cashAndBank', value: 8000 + i*200 },
              { path: 'balanceSheet.equity.retainedEarnings', value: 8000 + i*200 }
            ],
            isCorrect: false,
            auditNote: 'Logic Trap. Receipt of cash from debtors is not new profit.'
          },
          {
            id: `s${roundIdx}-o4`,
            label: `[-] Trade Payables: ${8000 + i*200} | [-] Cash & Bank: ${8000 + i*200}`,
            impacts: [
              { path: 'balanceSheet.currentLiabilities.tradePayables', value: -(8000 + i*200) },
              { path: 'balanceSheet.currentAssets.cashAndBank', value: -(8000 + i*200) }
            ],
            isCorrect: false,
            auditNote: 'Directional Error. This records paying our suppliers, not receiving from customers.'
          }
        ]
      };
    } else {
       return {
        id: `s${roundIdx}`,
        title: `Loan Refinancing #${roundIdx}`,
        description: `The board decides to shift PKR ${15000 + i*500} from short-term bridge financing into a formal long-term credit facility.`,
        options: [
          {
            id: `s${roundIdx}-o1`,
            label: `[-] Short Term Borrowings: ${15000 + i*500} | [+] Long Term Finance: ${15000 + i*500}`,
            impacts: [
              { path: 'balanceSheet.currentLiabilities.shortTermBorrowings', value: -(15000 + i*500) },
              { path: 'balanceSheet.nonCurrentLiabilities.longTermFinance', value: 15000 + i*500 }
            ],
            isCorrect: true,
            auditNote: 'Correct. This reflects a restructuring of liabilities from current to non-current.'
          },
          {
            id: `s${roundIdx}-o2`,
            label: `[-] Cash & Bank: ${15000 + i*500} | [-] Short Term Borrowings: ${15000 + i*500}`,
            impacts: [
              { path: 'balanceSheet.currentAssets.cashAndBank', value: -(15000 + i*500) },
              { path: 'balanceSheet.currentLiabilities.shortTermBorrowings', value: -(15000 + i*500) }
            ],
            isCorrect: false,
            auditNote: 'Cash Trap. Refinancing shifts the debt source; it doesn\'t necessarily require an immediate cash settlement.'
          },
          {
            id: `s${roundIdx}-o3`,
            label: `[+] Finance Costs: ${15000 + i*500} | [+] Long Term Finance: ${15000 + i*500}`,
            impacts: [
              { path: 'incomeStatement.financeCosts', value: 15000 + i*500 },
              { path: 'balanceSheet.nonCurrentLiabilities.longTermFinance', value: 15000 + i*500 }
            ],
            isCorrect: false,
            auditNote: 'Principal Trap. The loan principal itself is not an expense; only the interest is.'
          },
          {
            id: `s${roundIdx}-o4`,
            label: `[+] PPE: ${15000 + i*500} | [+] Long Term Finance: ${15000 + i*500}`,
            impacts: [
              { path: 'balanceSheet.nonCurrentAssets.propertyPlantAndEquipment', value: 15000 + i*500 },
              { path: 'balanceSheet.nonCurrentLiabilities.longTermFinance', value: 15000 + i*500 }
            ],
            isCorrect: false,
            auditNote: 'Logic Trap. Refinancing an existing loan doesn\'t create a new physical asset.'
          }
        ]
      };
    }
  })
];
