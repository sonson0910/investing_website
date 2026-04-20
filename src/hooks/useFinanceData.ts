import { useState, useEffect } from 'react';
import type { Transaction, InvestmentSettings } from '../types';

export function useFinanceData() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('finance_transactions');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse transactions', e);
      }
    }
    return [];
  });

  const [settings, setSettings] = useState<InvestmentSettings>(() => {
    const saved = localStorage.getItem('finance_settings');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse settings', e);
      }
    }
    return { investmentRate: 30, expectedGrowthRate: 15 };
  });

  useEffect(() => {
    localStorage.setItem('finance_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finance_settings', JSON.stringify(settings));
  }, [settings]);

  const addTransaction = (t: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...t,
      id: crypto.randomUUID()
    };
    setTransactions(prev => [...prev, newTransaction]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const updateSettings = (newSettings: Partial<InvestmentSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return {
    transactions,
    addTransaction,
    deleteTransaction,
    settings,
    updateSettings
  };
}
