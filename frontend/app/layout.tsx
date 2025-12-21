import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <nav className="bg-slate-900 text-white p-4 mb-6">
          <div className="max-w-5xl mx-auto flex justify-between items-center">
            <h1 className="text-xl font-bold tracking-tight">SPLIT-SMART</h1>
            <div className="space-x-6 text-sm font-medium">
              <a href="/dashboard" className="hover:text-blue-400 transition">Dashboard</a>
              <a href="/add-expense" className="hover:text-blue-400 transition">Add Expense</a>
            </div>
          </div>
        </nav>
        <main className="max-w-5xl mx-auto px-4">{children}</main>
      </body>
    </html>
  );
}