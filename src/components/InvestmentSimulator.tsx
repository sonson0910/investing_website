import { useMemo } from 'react';
import type { MonthlySummary, InvestmentSettings } from '../types';
import { calculateFutureValue, formatCurrency } from '../utils';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import { Settings, PieChart as PieChartIcon, TrendingUp } from 'lucide-react';

interface Props {
  summaries: MonthlySummary[];
  settings: InvestmentSettings;
  onUpdateSettings: (settings: Partial<InvestmentSettings>) => void;
}

const STOCK_COLORS = ['#6366f1', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
const STOCK_NAMES = ['Cổ Phiếu A', 'Cổ Phiếu B', 'Cổ Phiếu C', 'Cổ Phiếu D', 'Cổ Phiếu E'];

export function InvestmentSimulator({ summaries, settings, onUpdateSettings }: Props) {
  // Calculate average net cash flow to use as base for investment
  const averageNetCashFlow = useMemo(() => {
    if (summaries.length === 0) return 0;
    const totalNet = summaries.reduce((acc, curr) => acc + Math.max(0, curr.netCashFlow), 0);
    return totalNet / summaries.length;
  }, [summaries]);

  const monthlyInvestmentAmount = (averageNetCashFlow * settings.investmentRate) / 100;
  const amountPerStock = monthlyInvestmentAmount / 5;

  const simulationData = useMemo(() => {
    const data = [];
    // Calculate for 10, 20, 30 years
    for (const years of [10, 20, 30]) {
      const fv = calculateFutureValue(monthlyInvestmentAmount, settings.expectedGrowthRate / 100, years);
      data.push({
        name: `${years} Năm`,
        'Giá Trị Tài Sản': fv
      });
    }
    return data;
  }, [monthlyInvestmentAmount, settings.expectedGrowthRate]);

  const pieData = STOCK_NAMES.map((name) => ({
    name,
    value: amountPerStock
  }));

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Settings Panel */}
        <div className="glass-card p-8 rounded-3xl lg:col-span-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-16 -mt-16 pointer-events-none" />
          
          <div className="flex items-center space-x-3 mb-8 relative z-10">
            <div className="p-2 bg-indigo-500/10 rounded-xl border border-indigo-500/20">
              <Settings className="w-5 h-5 text-indigo-400" />
            </div>
            <h2 className="text-xl font-bold text-zinc-100 tracking-tight">Chiến Lược Đầu Tư</h2>
          </div>
          
          <div className="space-y-8 relative z-10">
            <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Tỷ lệ đầu tư</label>
                  <p className="text-[10px] text-zinc-500">% của Dòng tiền ròng</p>
                </div>
                <span className="text-2xl font-bold text-indigo-400 font-mono">{settings.investmentRate}%</span>
              </div>
              <input 
                type="range" 
                min="30" 
                max="50" 
                value={settings.investmentRate}
                onChange={(e) => onUpdateSettings({ investmentRate: Number(e.target.value) })}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
              />
            </div>

            <div className="bg-white/[0.02] p-5 rounded-2xl border border-white/5">
              <div className="flex justify-between items-end mb-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-400 uppercase tracking-wider block mb-1">Kỳ vọng tăng trưởng</label>
                  <p className="text-[10px] text-zinc-500">% Lợi nhuận mỗi năm</p>
                </div>
                <span className="text-2xl font-bold text-emerald-400 font-mono">{settings.expectedGrowthRate}%</span>
              </div>
              <input 
                type="range" 
                min="15" 
                max="20" 
                value={settings.expectedGrowthRate}
                onChange={(e) => onUpdateSettings({ expectedGrowthRate: Number(e.target.value) })}
                className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-zinc-400">Dòng Tiền Ròng / Tháng</span>
                <span className="text-base font-bold text-zinc-200 font-mono">{formatCurrency(averageNetCashFlow)}</span>
              </div>
              <div className="flex justify-between items-center bg-indigo-500/10 p-3 rounded-xl border border-indigo-500/20">
                <span className="text-sm font-semibold text-indigo-300">Đầu Tư / Tháng</span>
                <span className="text-lg font-bold text-indigo-400 font-mono">{formatCurrency(monthlyInvestmentAmount)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Portfolio Allocation Panel */}
        <div className="glass-card p-8 rounded-3xl lg:col-span-7 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="w-full flex justify-between items-center mb-2 z-10">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-purple-500/10 rounded-xl border border-purple-500/20">
                <PieChartIcon className="w-5 h-5 text-purple-400" />
              </div>
              <h2 className="text-xl font-bold text-zinc-100 tracking-tight">Phân Bổ Danh Mục</h2>
            </div>
            <div className="text-right">
              <span className="text-sm font-bold text-purple-400 font-mono">{formatCurrency(amountPerStock)}</span>
              <p className="text-[10px] text-zinc-500 uppercase tracking-wider">Mỗi mã cổ phiếu</p>
            </div>
          </div>
          
          <div className="w-full h-72 z-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={6}
                  dataKey="value"
                  stroke="none"
                  cornerRadius={4}
                >
                  {pieData.map((_entry, index) => (
                    <Cell key={`cell-${index}`} fill={STOCK_COLORS[index % STOCK_COLORS.length]} />
                  ))}
                </Pie>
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
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Projection Chart */}
      <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
        <div className="absolute bottom-0 left-1/4 w-96 h-32 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="flex items-center space-x-3 mb-8 relative z-10">
          <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-zinc-100 tracking-tight">Mô Phỏng Tăng Trưởng Tài Sản</h2>
            <p className="text-xs text-zinc-500 uppercase tracking-wider mt-1">Lãi kép qua 10, 20 và 30 năm</p>
          </div>
        </div>
        
        <div className="h-[400px] w-full relative z-10">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={simulationData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="lineGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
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
                tickFormatter={(value) => `${(value / 1000000000).toFixed(1)} Tỷ`} 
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
                itemStyle={{ fontWeight: 600, fontFamily: 'monospace', color: '#10b981' }}
              />
              <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px' }} />
              <Line 
                type="monotone" 
                dataKey="Giá Trị Tài Sản" 
                stroke="#10b981" 
                strokeWidth={4}
                dot={{ r: 6, fill: '#18181b', stroke: '#10b981', strokeWidth: 3 }}
                activeDot={{ r: 8, fill: '#10b981', stroke: '#18181b', strokeWidth: 2 }}
                animationDuration={1500}
                animationEasing="ease-out"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
