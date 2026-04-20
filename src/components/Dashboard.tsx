import { useMemo } from 'react';
import type { MonthlySummary } from '../types';
import { formatCurrency } from '../utils';
import { TrendingUp, TrendingDown, Wallet } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, Cell } from 'recharts';

interface Props {
  summaries: MonthlySummary[];
}

export function Dashboard({ summaries }: Props) {
  const currentMonthSummary = useMemo(() => {
    if (summaries.length === 0) return { totalIncome: 0, totalExpense: 0, netCashFlow: 0 };
    return summaries[summaries.length - 1]; // Assuming it's sorted
  }, [summaries]);

  const chartData = useMemo(() => {
    return summaries.map(s => ({
      name: s.month,
      'Thu Nhập': s.totalIncome,
      'Chi Phí': s.totalExpense,
      'Dòng Tiền Ròng': s.netCashFlow
    }));
  }, [summaries]);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 rounded-3xl flex items-center space-x-5 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-emerald-500/10 rounded-full blur-2xl group-hover:bg-emerald-500/20 transition-colors" />
          <div className="p-4 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 shadow-inner">
            <TrendingUp className="w-7 h-7 text-emerald-400" />
          </div>
          <div className="z-10">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Tổng Thu (Tháng)</p>
            <h3 className="text-2xl font-bold text-zinc-100 tracking-tight font-mono">{formatCurrency(currentMonthSummary.totalIncome)}</h3>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl flex items-center space-x-5 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-rose-500/10 rounded-full blur-2xl group-hover:bg-rose-500/20 transition-colors" />
          <div className="p-4 bg-rose-500/10 rounded-2xl border border-rose-500/20 shadow-inner">
            <TrendingDown className="w-7 h-7 text-rose-400" />
          </div>
          <div className="z-10">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Tổng Chi (Tháng)</p>
            <h3 className="text-2xl font-bold text-zinc-100 tracking-tight font-mono">{formatCurrency(currentMonthSummary.totalExpense)}</h3>
          </div>
        </div>

        <div className="glass-card p-6 rounded-3xl flex items-center space-x-5 relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300">
          <div className="absolute -right-6 -top-6 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:bg-indigo-500/20 transition-colors" />
          <div className="p-4 bg-indigo-500/10 rounded-2xl border border-indigo-500/20 shadow-inner">
            <Wallet className="w-7 h-7 text-indigo-400" />
          </div>
          <div className="z-10">
            <p className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-1">Dòng Tiền Ròng</p>
            <h3 className={`text-2xl font-bold tracking-tight font-mono ${currentMonthSummary.netCashFlow >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {formatCurrency(currentMonthSummary.netCashFlow)}
            </h3>
          </div>
        </div>
      </div>

      <div className="glass-card p-8 rounded-3xl">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-zinc-100 tracking-tight">Biểu Đồ Dòng Tiền</h2>
        </div>
        
        <div className="h-80 w-full">
          {summaries.length === 0 ? (
            <div className="w-full h-full flex flex-col items-center justify-center text-zinc-500 bg-white/[0.02] rounded-2xl border border-white/5 border-dashed">
              <BarChart className="w-12 h-12 mb-3 opacity-20" />
              <p className="font-medium">Chưa có dữ liệu để phân tích</p>
            </div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 20, right: 10, left: 20, bottom: 5 }}>
                <defs>
                  <linearGradient id="colorThu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.3}/>
                  </linearGradient>
                  <linearGradient id="colorChi" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0.3}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#71717a" 
                  tick={{ fill: '#71717a', fontSize: 12 }} 
                  axisLine={false}
                  tickLine={false}
                  dy={10}
                />
                <YAxis 
                  stroke="#71717a" 
                  tickFormatter={(value) => `${(value / 1000000).toFixed(0)}M`}
                  tick={{ fill: '#71717a', fontSize: 12, fontFamily: 'monospace' }} 
                  axisLine={false}
                  tickLine={false}
                  dx={-10}
                />
                <Tooltip 
                  formatter={(value: any) => formatCurrency(Number(value))}
                  contentStyle={{ 
                    backgroundColor: 'rgba(24, 24, 27, 0.9)', 
                    backdropFilter: 'blur(8px)',
                    borderColor: 'rgba(255,255,255,0.1)', 
                    color: '#f4f4f5',
                    borderRadius: '12px',
                    boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)'
                  }}
                  itemStyle={{ fontWeight: 600, fontFamily: 'monospace' }}
                />
                <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
                <Bar dataKey="Thu Nhập" fill="url(#colorThu)" radius={[6, 6, 0, 0]} maxBarSize={40} />
                <Bar dataKey="Chi Phí" fill="url(#colorChi)" radius={[6, 6, 0, 0]} maxBarSize={40} />
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>
    </div>
  );
}
