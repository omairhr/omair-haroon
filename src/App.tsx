/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Wallet, 
  Scale, 
  ArrowRight, 
  RotateCcw, 
  Info, 
  CheckCircle2, 
  AlertCircle,
  Trophy,
  History,
  Calculator,
  ChevronRight
} from 'lucide-react';
import { SCENARIO_LIBRARY } from './scenarios';
import { FinancialState, Scenario, GameState, Impact, ScenarioOption } from './types';

const INITIAL_FINANCIAL_STATE: FinancialState = {
  incomeStatement: {
    revenue: 280000,
    costOfGas: 90000,
    costOfStores: 20000,
    administrativeExpenses: 15000,
    financeCosts: 12000,
    taxation: 25000,
  },
  balanceSheet: {
    nonCurrentAssets: {
      propertyPlantAndEquipment: 400000,
    },
    currentAssets: {
      storesAndSpares: 35000,
      stockInTrade: 50000,
      tradeDebtors: 40000,
      cashAndBank: 30000,
    },
    equity: {
      shareCapital: 150000,
      retainedEarnings: 298000,
    },
    nonCurrentLiabilities: {
      longTermFinance: 70000,
    },
    currentLiabilities: {
      shortTermBorrowings: 15000,
      tradePayables: 22000,
      customerAdvances: 0,
    },
  },
};

const getNestedValue = (obj: any, path: string) => {
  return path.split('.').reduce((acc, part) => acc && acc[part], obj);
};

const setNestedValue = (obj: any, path: string, value: number) => {
  const parts = path.split('.');
  const last = parts.pop()!;
  const target = parts.reduce((acc, part) => acc[part], obj);
  target[last] = value;
};

const cloneState = (state: FinancialState): FinancialState => JSON.parse(JSON.stringify(state));

const calculateTotalAssets = (state: FinancialState) => {
  return Object.values(state.balanceSheet.nonCurrentAssets).reduce((a, b) => a + b, 0) +
         Object.values(state.balanceSheet.currentAssets).reduce((a, b) => a + b, 0);
};

const calculateTotalEquityLiabilities = (state: FinancialState) => {
  return Object.values(state.balanceSheet.equity).reduce((a, b) => a + b, 0) +
         Object.values(state.balanceSheet.nonCurrentLiabilities).reduce((a, b) => a + b, 0) +
         Object.values(state.balanceSheet.currentLiabilities).reduce((a, b) => a + b, 0);
};

const calculateCurrentProfit = (state: FinancialState) => {
  const i = state.incomeStatement;
  return i.revenue - (i.costOfGas + i.costOfStores + i.administrativeExpenses + i.financeCosts + i.taxation);
};

const getGrade = (score: number, total: number) => {
  const percent = (score / total) * 100;
  if (percent >= 90) return { title: 'CFO Material', color: 'text-emerald-500' };
  if (percent >= 75) return { title: 'Financial Controller', color: 'text-blue-500' };
  if (percent >= 60) return { title: 'Senior Auditor', color: 'text-amber-500' };
  if (percent >= 40) return { title: 'Junior Accountant', color: 'text-orange-500' };
  return { title: 'Bookkeeping Clerk', color: 'text-red-500' };
};

export default function App() {
  const [gameState, setGameState] = useState<GameState>({
    history: [{ state: INITIAL_FINANCIAL_STATE, selectedOptionId: null, wasCorrect: null }],
    currentRound: 0,
    score: 0,
    selectedOptionId: null,
    phase: 'briefing',
    roundScenarios: [],
    completed: false,
  });

  const [hasStarted, setHasStarted] = useState(false);

  // Initialize scenarios once using Fisher-Yates shuffle
  useEffect(() => {
    if (hasStarted) {
      const library = [...SCENARIO_LIBRARY];
      for (let i = library.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [library[i], library[j]] = [library[j], library[i]];
      }
      const selection = library.slice(0, 15);
      setGameState(prev => ({ ...prev, roundScenarios: selection }));
    }
  }, [hasStarted]);

  const currentFinancialState = gameState.history[gameState.currentRound].state;
  const currentScenario = gameState.roundScenarios[gameState.currentRound];

  const selectedOption = useMemo(() => 
    currentScenario?.options.find(o => o.id === gameState.selectedOptionId),
    [currentScenario, gameState.selectedOptionId]
  );

  const previewState = useMemo(() => {
    if (!selectedOption) return currentFinancialState;
    const newState = cloneState(currentFinancialState);
    
    let plImpact = 0;
    selectedOption.impacts.forEach(impact => {
      const currentValue = getNestedValue(newState, impact.path);
      setNestedValue(newState, impact.path, currentValue + impact.value);
      
      if (impact.path.startsWith('incomeStatement')) {
        // Reverse direction for expenses in P&L flow to Retained Earnings
        if (impact.path === 'incomeStatement.revenue') {
          plImpact += impact.value;
        } else {
          plImpact -= impact.value;
        }
      }
    });

    // Flow P&L to Retained Earnings
    newState.balanceSheet.equity.retainedEarnings += plImpact;

    return newState;
  }, [currentFinancialState, selectedOption]);

  const isHighlighted = (path: string) => {
    if (!selectedOption) return false;
    // Special case for Retained Earnings if P&L is touched
    if (path === 'balanceSheet.equity.retainedEarnings') {
      return selectedOption.impacts.some(i => i.path.startsWith('incomeStatement'));
    }
    return selectedOption.impacts.some(i => i.path === path);
  };

  const handleOptionSelect = (optionId: string) => {
    if (gameState.phase !== 'briefing') return;
    setGameState(prev => ({ ...prev, selectedOptionId: optionId }));
  };

  const handleConfirm = () => {
    if (!selectedOption) return;
    
    const isCorrect = selectedOption.isCorrect;
    setGameState(prev => ({
      ...prev,
      phase: 'result',
      score: isCorrect ? prev.score + 1 : prev.score,
      // Update the current history entry with the choice
      history: prev.history.map((h, i) => i === prev.currentRound ? { ...h, selectedOptionId: prev.selectedOptionId, wasCorrect: isCorrect } : h)
    }));
  };

  const handleProceed = () => {
    const isLastRound = gameState.currentRound === gameState.roundScenarios.length - 1;
    
    if (isLastRound) {
      setGameState(prev => ({ ...prev, completed: true }));
    } else {
      setGameState(prev => ({
        ...prev,
        history: [...prev.history, { state: previewState, selectedOptionId: null, wasCorrect: null }],
        currentRound: prev.currentRound + 1,
        selectedOptionId: null,
        phase: 'briefing',
      }));
    }
  };

  const handleUndo = () => {
    if (gameState.currentRound === 0) return;
    
    setGameState(prev => {
      const newHistory = prev.history.slice(0, -1);
      const newScore = newHistory.reduce((acc, h) => acc + (h.wasCorrect ? 1 : 0), 0);
      return {
        ...prev,
        history: newHistory,
        currentRound: prev.currentRound - 1,
        selectedOptionId: null,
        phase: 'briefing',
        score: newScore
      };
    });
  };

  const FinancialTable = ({ title, data, pathPrefix }: { title: string, data: any, pathPrefix: string }) => (
    <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
      <div className="bg-slate-800/50 px-4 py-2 border-b border-slate-700 flex justify-between items-center">
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">{title}</h3>
        <span className="text-[10px] text-slate-500 font-mono">PKR '000</span>
      </div>
      <div className="p-4 space-y-3">
        {Object.entries(data).map(([key, value]) => {
          const path = `${pathPrefix}.${key}`;
          const highlighted = isHighlighted(path);
          const displayKey = key.replace(/([A-Z])/g, ' $1').trim();
          
          let delta = 0;
          if (selectedOption) {
            const explicitImpact = selectedOption.impacts.find(i => i.path === path);
            if (explicitImpact) {
              delta = explicitImpact.value;
            } else if (path === 'balanceSheet.equity.retainedEarnings') {
              delta = previewState.balanceSheet.equity.retainedEarnings - currentFinancialState.balanceSheet.equity.retainedEarnings;
            }
          }

          return (
            <div 
              key={key}
              id={`item-${path.replace(/\./g, '-')}`}
              className={`flex justify-between items-center px-2 py-1 rounded transition-all duration-300 ${
                highlighted 
                  ? 'bg-amber-500/10 border border-amber-500 ring-2 ring-amber-500/20' 
                  : 'border border-transparent'
              }`}
            >
              <span className={`text-sm ${highlighted ? 'text-amber-400 font-semibold' : 'text-slate-300'}`}>
                {displayKey.charAt(0).toUpperCase() + displayKey.slice(1)}
              </span>
              <div className="text-right">
                <span className={`font-mono text-sm ${highlighted ? 'text-amber-400 font-bold' : 'text-slate-100'}`}>
                  {Number(value).toLocaleString()}
                </span>
                {highlighted && delta !== 0 && (
                   <motion.span 
                    initial={{ opacity: 0, x: 5 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`ml-2 text-[10px] font-bold ${
                      delta > 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    ({delta > 0 ? '+' : ''}{Number(delta).toLocaleString()})
                  </motion.span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  if (!hasStarted) {
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 font-sans text-slate-200">
        <div className="max-w-2xl w-full text-center space-y-8">
          <div className="space-y-4">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-block p-3 bg-emerald-500/20 rounded-2xl mb-4"
            >
              <TrendingUp className="w-12 h-12 text-emerald-500" />
            </motion.div>
            <h1 className="text-5xl font-black tracking-tighter text-white">FATIMA FERTILIZER</h1>
            <h2 className="text-2xl font-light text-emerald-400 tracking-widest uppercase">Executive Challenge</h2>
          </div>
          
          <div className="grid gap-4 text-left p-8 bg-slate-900/50 border border-slate-800 rounded-3xl">
            <h3 className="font-bold text-slate-100">Simulation Protocol:</h3>
            <ul className="space-y-3 text-slate-400 text-sm">
              <li className="flex gap-3"><ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" /> Manage a 15-scenario executive cycle base on real IFRS conventions.</li>
              <li className="flex gap-3"><ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" /> Accounting principles overrule mathematical balance.</li>
              <li className="flex gap-3"><ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" /> Revenue recognition, Accruals, and Capex vs Opex are critical hurdles.</li>
              <li className="flex gap-3"><ChevronRight className="w-4 h-4 text-emerald-500 shrink-0" /> Your decisions will flow through the P&L to the Balance Sheet in real-time.</li>
            </ul>
          </div>

          <button 
            id="start-simulation"
            onClick={() => setHasStarted(true)}
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-emerald-900/20 active:scale-95"
          >
            INITIALIZE SIMULATION
          </button>
        </div>
      </div>
    );
  }

  if (gameState.completed) {
    const finalGrade = getGrade(gameState.score, 15);
    return (
      <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-slate-200">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="max-w-xl w-full bg-slate-900 border border-slate-800 p-12 rounded-[3rem] text-center space-y-8 shadow-2xl"
        >
          <Trophy className="w-24 h-24 text-amber-500 mx-auto" />
          <div className="space-y-2">
            <h2 className="text-slate-400 font-bold uppercase tracking-widest text-sm">FINAL AUDIT REPORT</h2>
            <div id="final-grade" className={`text-4xl font-black ${finalGrade.color}`}>{finalGrade.title}</div>
            <p className="text-slate-500">Audit accuracy: <span className="text-slate-200 font-mono">{gameState.score}/15</span></p>
          </div>
          <div className="h-px bg-slate-800" />
          <button 
            id="restart-simulation"
            onClick={() => window.location.reload()}
            className="px-8 py-3 bg-slate-100 text-slate-950 font-bold rounded-xl hover:bg-white transition-colors"
          >
            NEW EXECUTIVE CYCLE
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-6 font-sans">
      {/* Header */}
      <header className="max-w-[1600px] mx-auto mb-8 flex justify-between items-end">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-emerald-500 font-bold tracking-widest text-xs uppercase">
            <RotateCcw className="w-3 h-3" /> System Live
          </div>
          <h1 className="text-2xl font-black text-white">FATIMA FERTILIZER EXECUTIVE DASHBOARD</h1>
        </div>
        <div className="flex gap-6 items-end">
          <div className="text-right">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Audit Accuracy</div>
            <div className="text-2xl font-mono text-emerald-400">{gameState.score}/15</div>
          </div>
          <div className="text-right">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Round Cycle</div>
            <div className="text-2xl font-mono">{(gameState.currentRound + 1).toString().padStart(2, '0')}</div>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Column 1 & 2: Financial Statements */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-8">
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-blue-400" />
                <h2 className="font-bold text-sm text-slate-100 uppercase tracking-wide">Statement of Profit or Loss</h2>
              </div>
              <FinancialTable 
                title="Consolidated P&L" 
                data={previewState.incomeStatement} 
                pathPrefix="incomeStatement"
              />
              <div className="bg-emerald-500/10 border border-emerald-500/20 p-4 rounded-xl flex justify-between items-center">
                <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider">PROJECTED PERIOD PROFIT</span>
                <span className="font-mono text-lg text-emerald-400 font-bold">
                  {calculateCurrentProfit(previewState).toLocaleString()}
                </span>
              </div>
            </section>
          </div>

          <div className="space-y-8">
            <section className="space-y-4">
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-purple-400" />
                <h2 className="font-bold text-sm text-slate-100 uppercase tracking-wide">Statement of Financial Position</h2>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Assets</h3>
                  <FinancialTable 
                    title="Non-Current Assets" 
                    data={previewState.balanceSheet.nonCurrentAssets} 
                    pathPrefix="balanceSheet.nonCurrentAssets"
                  />
                  <FinancialTable 
                    title="Current Assets" 
                    data={previewState.balanceSheet.currentAssets} 
                    pathPrefix="balanceSheet.currentAssets"
                  />
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl flex justify-between items-center border border-slate-700">
                  <span className="text-xs font-bold text-slate-400">TOTAL ASSETS</span>
                  <span className="font-mono text-lg text-slate-100">
                    {calculateTotalAssets(previewState).toLocaleString()}
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1">Equity & Liabilities</h3>
                    <FinancialTable 
                      title="Equity" 
                      data={previewState.balanceSheet.equity} 
                      pathPrefix="balanceSheet.equity"
                    />
                    <FinancialTable 
                      title="Non-Current Liabilities" 
                      data={previewState.balanceSheet.nonCurrentLiabilities} 
                      pathPrefix="balanceSheet.nonCurrentLiabilities"
                    />
                    <FinancialTable 
                      title="Current Liabilities" 
                      data={previewState.balanceSheet.currentLiabilities} 
                      pathPrefix="balanceSheet.currentLiabilities"
                    />
                  </div>
                </div>

                <div className="bg-slate-800/50 p-4 rounded-xl flex justify-between items-center border border-slate-700">
                  <span className="text-xs font-bold text-slate-400">TOTAL EQUITY & LIABILITIES</span>
                  <span className="font-mono text-lg text-slate-100">
                    {calculateTotalEquityLiabilities(previewState).toLocaleString()}
                  </span>
                </div>
              </div>
            </section>
          </div>
        </div>

        {/* Column 3: Action Console */}
        <div className="lg:col-span-4 space-y-6 sticky top-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl flex flex-col gap-6">
            <div className="space-y-2">
              <span className="text-[10px] bg-emerald-500/10 text-emerald-500 px-2 py-1 rounded-full font-bold uppercase tracking-wider">Scenario Briefing</span>
              <h2 className="text-xl font-bold text-white leading-tight">{currentScenario?.title}</h2>
              <p className="text-slate-400 text-sm leading-relaxed">{currentScenario?.description}</p>
            </div>

            <div className="space-y-3">
              {currentScenario?.options.map((option) => (
                <button
                  key={option.id}
                  id={`option-${option.id}`}
                  onClick={() => handleOptionSelect(option.id)}
                  disabled={gameState.phase !== 'briefing'}
                  className={`w-full text-left p-4 rounded-2xl border transition-all flex flex-col gap-2 group ${
                    gameState.selectedOptionId === option.id
                      ? 'bg-amber-500/10 border-amber-500 shadow-lg shadow-amber-900/10'
                      : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
                  } ${gameState.phase !== 'briefing' ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-sm font-semibold transition-colors leading-relaxed ${
                      gameState.selectedOptionId === option.id ? 'text-amber-400' : 'text-slate-200'
                    }`}>
                      {option.label}
                    </span>
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-all mt-1 ${
                      gameState.selectedOptionId === option.id ? 'bg-amber-500 border-amber-500' : 'border-slate-600'
                    }`}>
                      {gameState.selectedOptionId === option.id && <div className="w-1.5 h-1.5 bg-slate-900 rounded-full" />}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="pt-4 flex gap-4">
              {gameState.phase === 'briefing' ? (
                <button
                  id="confirm-action"
                  onClick={handleConfirm}
                  disabled={!gameState.selectedOptionId}
                  className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 disabled:text-slate-600 text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 group shadow-xl shadow-emerald-950/20"
                >
                  CONFIRM & COMMIT <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              ) : (
                <button
                  id="next-scenario"
                  onClick={handleProceed}
                  className="flex-1 py-4 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-2xl transition-all shadow-xl shadow-blue-950/20"
                >
                  NEXT SCENARIO
                </button>
              )}
              {gameState.currentRound > 0 && gameState.phase === 'briefing' && (
                <button
                  id="undo-action"
                  onClick={handleUndo}
                  className="p-4 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-2xl transition-all"
                  title="Undo last action (penalty applies)"
                >
                  <History className="w-6 h-6" />
                </button>
              )}
            </div>
          </div>

          <AnimatePresence>
            {gameState.phase === 'result' && selectedOption && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`p-6 rounded-3xl border ${
                  selectedOption.isCorrect 
                    ? 'bg-emerald-500/10 border-emerald-500/20' 
                    : 'bg-rose-500/10 border-rose-500/20'
                }`}
              >
                <div className="flex items-center gap-2 mb-3">
                  {selectedOption.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-rose-500" />
                  )}
                  <h3 className={`font-bold uppercase tracking-wider text-sm ${
                    selectedOption.isCorrect ? 'text-emerald-500' : 'text-rose-500'
                  }`}>
                    Audit Finding: {selectedOption.isCorrect ? 'COMPLIANT' : 'VIOLATION'}
                  </h3>
                </div>
                <div className="flex gap-4">
                  <div className="shrink-0 pt-1">
                    <Info className="w-4 h-4 text-slate-500" />
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed italic">
                    "{selectedOption.auditNote}"
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      <footer className="max-w-[1600px] mx-auto mt-12 py-8 border-t border-slate-900 flex justify-between text-slate-600 text-[10px] uppercase tracking-[0.2em] font-bold">
        <span>SECURITY LEVEL: EXECUTIVE</span>
        <span>ACC: IFRS-9-15-16 CONFIGURED</span>
        <span>FATIMA FERTILIZER INTERNAL SYSTEMS © 2026</span>
      </footer>
    </div>
  );
}

