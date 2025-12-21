"use client";

import { useEffect, useState } from 'react';
import { api, DashboardData, Expense } from '@/services/api';
import BalanceCard from '@/components/BalanceCard';

export default function Dashboard() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [selectedExp, setSelectedExp] = useState<Expense | null>(null);
  const [loading, setLoading] = useState(true);
  const userId = "u1";

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const result = await api.getUserDashboard(userId);
        setData(result);
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center p-10">
        <p className="text-gray-500">Error loading dashboard. Please check if the backend is running.</p>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-black text-slate-900">Dashboard</h1>
          <p className="text-gray-500 font-medium">Welcome back, Alice!</p>
        </div>
        <a 
          href="/add-expense" 
          className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-200"
        >
          + Add Expense
        </a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BalanceCard 
          title="Total you are owed" 
          amount={data.totalYouAreOwed} 
          isNegative={false} 
        />
        <BalanceCard 
          title="Total you owe" 
          amount={data.totalYouOwe} 
          isNegative={true} 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-bold text-gray-800 text-xl mb-6 flex items-center">
            <span className="w-2 h-6 bg-blue-500 rounded-full mr-3"></span>
            Friends Breakdown
          </h2>
          <div className="space-y-4">
            {data.details.length === 0 ? (
              <p className="text-gray-400 italic">No friends with active balances.</p>
            ) : (
              data.details.map((friend, i) => (
                <div key={i} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="font-bold text-slate-700">{friend.name}</span>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${friend.status === "owes you" ? "text-green-600" : "text-red-600"}`}>
                      {friend.status}
                    </p>
                    <p className="text-lg font-black text-slate-900">${friend.amount.toFixed(2)}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <h2 className="font-bold text-gray-800 text-xl mb-6 flex items-center">
            <span className="w-2 h-6 bg-purple-500 rounded-full mr-3"></span>
            Recent Activity
          </h2>
          <div className="space-y-3">
            {data.expenses.length === 0 ? (
              <p className="text-gray-400 italic">No expenses recorded yet.</p>
            ) : (
              data.expenses.map((exp) => (
                <button 
                  key={exp.id} 
                  onClick={() => setSelectedExp(exp)}
                  className="w-full flex justify-between items-center p-4 hover:bg-blue-50 cursor-pointer rounded-xl border border-transparent hover:border-blue-100 transition text-left"
                >
                  <div>
                    <p className="font-bold text-slate-800">{exp.description}</p>
                    <p className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">
                      Paid by {exp.payerName}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-blue-600 text-lg">${exp.amount}</p>
                    <p className="text-[10px] text-blue-400 font-bold uppercase">Details</p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      </div>

      {selectedExp && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white p-8 rounded-3xl max-w-sm w-full shadow-2xl animate-in zoom-in duration-200">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-2xl font-black text-slate-900 leading-tight">{selectedExp.description}</h3>
                <p className="text-gray-400 text-xs font-bold uppercase mt-1">
                  {new Date(selectedExp.createdAt).toLocaleDateString(undefined, { dateStyle: 'long' })}
                </p>
              </div>
              <div className="bg-blue-50 p-3 rounded-2xl">
                <p className="text-blue-600 font-black text-xl">${selectedExp.amount}</p>
              </div>
            </div>
            
            <div className="space-y-4 border-t border-slate-100 pt-6">
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">How it was split:</p>
              {selectedExp.splits.map((s, i) => (
                <div key={i} className="flex justify-between items-center bg-slate-50 p-3 rounded-xl">
                  <span className="text-sm font-bold text-slate-600">{s.userName}</span>
                  <span className="font-mono text-sm font-black text-slate-900">${s.value.toFixed(2)}</span>
                </div>
              ))}
            </div>

            <button 
              onClick={() => setSelectedExp(null)}
              className="mt-8 w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-black transition active:scale-95 shadow-lg"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
}