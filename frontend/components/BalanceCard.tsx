export default function BalanceCard({ title, amount, isNegative }: { title: string, amount: number, isNegative: boolean }) {
  return (
    <div className={`p-6 rounded-xl border bg-white shadow-sm ${isNegative ? 'border-red-200' : 'border-green-200'}`}>
      <h3 className="text-gray-500 text-xs font-bold uppercase">{title}</h3>
      <p className={`text-3xl font-bold mt-2 ${isNegative ? 'text-red-600' : 'text-green-600'}`}>
        ${amount.toFixed(2)}
      </p>
    </div>
  );
}