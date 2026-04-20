import { useState, useMemo } from 'react';
import { useFinanceData } from './hooks/useFinanceData';
import { calculateMonthlySummaries } from './utils';
import { CashFlowManager } from './components/CashFlowManager';
import { Dashboard } from './components/Dashboard';
import { InvestmentSimulator } from './components/InvestmentSimulator';
import { Wallet, TrendingUp, LayoutDashboard } from 'lucide-react';

function App() {
  const { transactions, addTransaction, deleteTransaction, settings, updateSettings } = useFinanceData();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'cashflow' | 'investment'>('dashboard');

  const summaries = useMemo(() => calculateMonthlySummaries(transactions), [transactions]);

  return (
    <div className="min-h-screen text-zinc-100 font-sans selection:bg-indigo-500/30 pb-12">
      {/* Floating Navbar */}
      <div className="pt-6 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto sticky top-0 z-50">
        <nav className="glass-panel rounded-full px-4 py-3 flex items-center justify-between shadow-2xl shadow-indigo-900/10">
          <div className="flex items-center space-x-3 pl-2">
            <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-2 rounded-full shadow-lg shadow-indigo-500/20">
              <Wallet className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-purple-300 tracking-tight hidden sm:block">
              FinanceFlow
            </span>
          </div>
          <div className="flex space-x-1 sm:space-x-2">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-all duration-300 ${
                activeTab === 'dashboard' 
                  ? 'bg-zinc-800/80 text-indigo-300 shadow-sm ring-1 ring-white/10' 
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden md:inline">Tổng Quan</span>
            </button>
            <button
              onClick={() => setActiveTab('cashflow')}
              className={`px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-all duration-300 ${
                activeTab === 'cashflow' 
                  ? 'bg-zinc-800/80 text-emerald-300 shadow-sm ring-1 ring-white/10' 
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
              }`}
            >
              <Wallet className="w-4 h-4" />
              <span className="hidden md:inline">Thu Chi</span>
            </button>
            <button
              onClick={() => setActiveTab('investment')}
              className={`px-4 py-2 rounded-full flex items-center space-x-2 text-sm font-medium transition-all duration-300 ${
                activeTab === 'investment' 
                  ? 'bg-zinc-800/80 text-purple-300 shadow-sm ring-1 ring-white/10' 
                  : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-800/50'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span className="hidden md:inline">Đầu Tư</span>
            </button>
          </div>
        </nav>
      </div>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700 ease-out">
          {activeTab === 'dashboard' && (
            <Dashboard summaries={summaries} />
          )}
          
          {activeTab === 'cashflow' && (
            <CashFlowManager 
              transactions={transactions} 
              onAdd={addTransaction} 
              onDelete={deleteTransaction} 
            />
          )}

          {activeTab === 'investment' && (
            <InvestmentSimulator 
              summaries={summaries}
              settings={settings}
              onUpdateSettings={updateSettings}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
