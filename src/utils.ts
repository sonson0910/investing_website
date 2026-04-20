import type { Transaction, MonthlySummary } from './types';

export function calculateMonthlySummaries(transactions: Transaction[]): MonthlySummary[] {
  const summaryMap: Record<string, MonthlySummary> = {};

  transactions.forEach(t => {
    const month = t.date.substring(0, 7); // YYYY-MM
    if (!summaryMap[month]) {
      summaryMap[month] = { month, totalIncome: 0, totalExpense: 0, netCashFlow: 0 };
    }
    if (t.type === 'income') {
      summaryMap[month].totalIncome += t.amount;
    } else {
      summaryMap[month].totalExpense += t.amount;
    }
    summaryMap[month].netCashFlow = summaryMap[month].totalIncome - summaryMap[month].totalExpense;
  });

  return Object.values(summaryMap).sort((a, b) => a.month.localeCompare(b.month));
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

/**
 * Calculates the future value of a series of monthly investments.
 * @param monthlyInvestment Amount invested each month
 * @param annualGrowthRate Expected annual growth rate (e.g., 0.15 for 15%)
 * @param years Number of years
 */
export function calculateFutureValue(monthlyInvestment: number, annualGrowthRate: number, years: number): number {
  if (monthlyInvestment <= 0 || annualGrowthRate <= 0) return 0;
  
  const monthlyRate = annualGrowthRate / 12;
  const totalMonths = years * 12;
  
  // Future Value of an Annuity formula: FV = P * [ ((1 + r)^n - 1) / r ] * (1+r)
  // multiplied by (1+r) because investments are made at the beginning of the period
  const fv = monthlyInvestment * ((Math.pow(1 + monthlyRate, totalMonths) - 1) / monthlyRate) * (1 + monthlyRate);
  
  return fv;
}
