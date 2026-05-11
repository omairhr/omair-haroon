/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FinancialState {
  incomeStatement: {
    revenue: number;
    costOfGas: number;
    costOfStores: number;
    administrativeExpenses: number;
    financeCosts: number;
    taxation: number;
  };
  balanceSheet: {
    nonCurrentAssets: {
      propertyPlantAndEquipment: number;
    };
    currentAssets: {
      storesAndSpares: number;
      stockInTrade: number;
      tradeDebtors: number;
      cashAndBank: number;
    };
    equity: {
      shareCapital: number;
      retainedEarnings: number;
    };
    nonCurrentLiabilities: {
      longTermFinance: number;
    };
    currentLiabilities: {
      shortTermBorrowings: number;
      tradePayables: number;
      customerAdvances: number;
    };
  };
}

export interface Impact {
  path: string; // e.g., 'balanceSheet.assets.cash'
  value: number;
}

export interface ScenarioOption {
  id: string;
  label: string;
  impacts: Impact[];
  isCorrect: boolean;
  auditNote: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  options: ScenarioOption[];
}

export interface RoundHistory {
  state: FinancialState;
  selectedOptionId: string | null;
  wasCorrect: boolean | null;
}

export interface GameState {
  history: RoundHistory[];
  currentRound: number;
  score: number;
  selectedOptionId: string | null;
  phase: 'briefing' | 'review' | 'result';
  roundScenarios: Scenario[];
  completed: boolean;
}
