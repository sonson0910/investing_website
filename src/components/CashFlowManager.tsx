import { useState } from 'react';
import type { Transaction, TransactionType } from '../types';
import { Plus, Trash2, ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { formatCurrency } from '../utils';
import { format, parseISO } from 'date-fns';

interface Props {
  transactions: Transaction[];
  onAdd: (t: Omit<Transaction, 'id'>) => void;
  onDelete: (id: string) => void;
}

export function CashFlowManager({ transactions, onAdd, onDelete }: Props) {
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [note, setNote] = useState('');
  const [type, setType] = useState<TransactionType>('income');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !amount || !date) return;

    onAdd({
      name,
      amount: Number(amount),
      date,
      note,
      type
    });

    setName('');
    setAmount('');
    setNote('');
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="glass-card rounded-3xl p-8 relative overflow-hidden">
        {/* Decorative background glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none" />
        
        <div className="relative">
          <h2 className="text-2xl font-bold mb-6 text-zinc-100 tracking-tight">Thêm Giao Dịch</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold text-zinc-400 mb-2 uppercase tracking-wider">Loại</label>
              <div className="relative">
                <select
                  value={type}
                  onChange={e => setType(e.target.value as TransactionType)}
                  className="w-full glass-input rounded-xl px-4 py-3 text-zinc-200 appearance-none font-medium"
                >
                  <option value="income" className="bg-zinc-900">Thu Nhập</option>
                  <option value="expense" className="bg-zinc-900">Chi Phí</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-3 pointer-events-none text-zinc-500">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-4">
              <label className="block text-xs font-semibold text-zinc-400 mb-2 uppercase tracking-wider">Tên Giao Dịch</label>
              <input
                type="text"
                required
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder="Ví dụ: Lương tháng 10"
                className="w-full glass-input rounded-xl px-4 py-3 text-zinc-200 placeholder:text-zinc-600"
              />
            </div>

            <div className="lg:col-span-3">
              <label className="block text-xs font-semibold text-zinc-400 mb-2 uppercase tracking-wider">Số tiền (VNĐ)</label>
              <input
                type="number"
                required
                min="0"
                value={amount}
                onChange={e => setAmount(e.target.value)}
                placeholder="0"
                className="w-full glass-input rounded-xl px-4 py-3 text-zinc-200 placeholder:text-zinc-600"
              />
            </div>

            <div className="lg:col-span-2">
              <label className="block text-xs font-semibold text-zinc-400 mb-2 uppercase tracking-wider">Ngày</label>
              <input
                type="date"
                required
                value={date}
                onChange={e => setDate(e.target.value)}
                className="w-full glass-input rounded-xl px-4 py-3 text-zinc-200"
              />
            </div>

            <div className="lg:col-span-1 flex items-end">
              <button
                type="submit"
                className="w-full h-[50px] bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-indigo-900/20"
              >
                <Plus className="w-6 h-6" />
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="glass-card rounded-3xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-zinc-100 tracking-tight">Lịch Sử Giao Dịch</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="pb-4 font-semibold pl-2">Ngày</th>
                <th className="pb-4 font-semibold">Tên Giao Dịch</th>
                <th className="pb-4 font-semibold">Phân Loại</th>
                <th className="pb-4 font-semibold text-right">Số Tiền</th>
                <th className="pb-4 font-semibold text-center pr-2">Xóa</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {transactions.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-zinc-500 font-medium">
                    Chưa có giao dịch nào được ghi nhận.
                  </td>
                </tr>
              ) : (
                transactions.sort((a, b) => b.date.localeCompare(a.date)).map(t => (
                  <tr key={t.id} className="group border-b border-white/5 hover:bg-white/[0.02] transition-colors">
                    <td className="py-4 pl-2 text-zinc-400 font-mono text-xs">{format(parseISO(t.date), 'dd/MM/yyyy')}</td>
                    <td className="py-4 text-zinc-200 font-medium">{t.name}</td>
                    <td className="py-4">
                      <div className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
                        t.type === 'income' 
                          ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                      }`}>
                        {t.type === 'income' ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                        {t.type === 'income' ? 'Thu Nhập' : 'Chi Phí'}
                      </div>
                    </td>
                    <td className={`py-4 text-right font-semibold font-mono tracking-tight ${
                      t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
                    }`}>
                      {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount)}
                    </td>
                    <td className="py-4 text-center pr-2">
                      <button
                        onClick={() => onDelete(t.id)}
                        className="text-zinc-600 hover:text-rose-400 transition-colors p-2 rounded-lg hover:bg-rose-400/10 opacity-0 group-hover:opacity-100 focus:opacity-100"
                        title="Xóa"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
