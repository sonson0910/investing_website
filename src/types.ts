export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  name: string;
  amount: number;
  date: string; // YYYY-MM-DD
  note?: string;
  type: TransactionType;
}

export interface InvestmentSettings {
  investmentRate: number; // Percentage 30 to 50
  expectedGrowthRate: number; // Percentage 15 to 20
}

export interface MonthlySummary {
  month: string; // YYYY-MM
  totalIncome: number;
  totalExpense: number;
  netCashFlow: number;
}
