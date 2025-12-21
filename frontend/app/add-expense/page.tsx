"use client";
import { useState, useEffect } from 'react';
import { api, User, ExpenseSplit } from '@/services/api';
import { useRouter } from 'next/navigation';

export default function AddExpense() {
  const router = useRouter();
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>(['u1']); 
  const [splitValues, setSplitValues] = useState<{ [key: string]: string }>({});
  const [form, setForm] = useState({ description: '', amount: '', splitType: 'EQUAL' });

  useEffect(() => { 
    api.getUsers().then(setUsers); 
  }, []);

  const handleValueChange = (userId: string, val: string) => {
    setSplitValues(prev => ({ ...prev, [userId]: val }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();

    const totalAmount = parseFloat(form.amount);

    const splits: ExpenseSplit[] = selectedUserIds.map(id => ({ 
      userId: id, 
      value: form.splitType === 'EQUAL' ? 0 : parseFloat(splitValues[id] || '0')
    }));
    
    const payload = { 
      description: form.description,
      amount: totalAmount,
      splitType: form.splitType,
      payerId: 'u1', 
      splits 
    };

    await api.createExpense(payload);
    router.push('/dashboard');
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl border shadow-xl animate-in fade-in slide-in-from-bottom-4 duration-500">
      <h2 className="text-2xl font-black mb-6 text-slate-800">New Expense</h2>
      
      <form onSubmit={handleSave} className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Description</label>
            <input required type="text" placeholder="e.g. Dinner" 
              className="w-full border border-slate-200 p-4 rounded-2xl placeholder:text-blue-200 outline-none focus:border-blue-500 transition bg-slate-50" 
              onChange={e => setForm({...form, description: e.target.value})} />
          </div>
          <div className="space-y-1">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Total Amount</label>
            <input required type="number" step="0.01" placeholder="0.00" 
              className="w-full border border-slate-200 p-4 rounded-2xl placeholder:text-blue-200 outline-none focus:border-blue-500 transition bg-slate-50" 
              onChange={e => setForm({...form, amount: e.target.value})} />
          </div>
        </div>

        <div>
          <label className="block text-sm font-bold text-slate-700 mb-3">Who shared this?</label>
          <div className="flex flex-wrap gap-2">
            {users.map(u => (
              <button key={u.id} type="button" 
                onClick={() => setSelectedUserIds(prev => prev.includes(u.id) ? prev.filter(uid => uid !== u.id) : [...prev, u.id])}
                className={`px-5 py-2 rounded-full border transition-all text-sm font-bold ${
                  selectedUserIds.includes(u.id) 
                  ? 'bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-200' 
                  : 'bg-white text-slate-500 border-slate-200 hover:border-blue-300'
                }`}>
                {u.name}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-1">
          <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Split Method</label>
          <select className="w-full border border-slate-200 p-4 rounded-2xl bg-slate-50 outline-none focus:border-blue-500 appearance-none font-bold text-slate-700" 
            onChange={e => setForm({...form, splitType: e.target.value})}>
            <option value="EQUAL">Split Equally</option>
            <option value="PERCENT">By Percentage (%)</option>
            <option value="EXACT">By Exact Amount ($)</option>
          </select>
        </div>

        {form.splitType !== 'EQUAL' && (
          <div className="p-6 bg-blue-50 rounded-2xl space-y-4 border border-blue-100 animate-in zoom-in-95 duration-200">
            <p className="text-[10px] font-black text-blue-400 uppercase tracking-widest">
              Enter {form.splitType === 'PERCENT' ? 'Percentage per person' : 'Amount per person'}:
            </p>
            {selectedUserIds.map(id => {
              const userName = users.find(u => u.id === id)?.name || id;
              return (
                <div key={id} className="flex justify-between items-center bg-white p-3 rounded-xl border border-blue-200">
                  <span className="text-sm font-bold text-slate-700">{userName}</span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                      {form.splitType === 'PERCENT' ? '%' : '$'}
                    </span>
                    <input 
                      required
                      type="number" 
                      className="pl-7 pr-3 py-2 border border-slate-200 rounded-lg w-28 text-right font-mono font-bold outline-none focus:border-blue-500"
                      value={splitValues[id] || ''}
                      onChange={(e) => handleValueChange(id, e.target.value)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <button type="submit" className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg shadow-xl hover:bg-black transition-all active:scale-95">
          Save Expense
        </button>
      </form>
    </div>
  );
}