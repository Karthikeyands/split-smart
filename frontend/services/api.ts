const BASE_URL = 'http://localhost:5000/api';

export interface User {
  id: string;
  name: string;
  email: string;
}

export interface ExpenseSplit {
  userId?: string;
  userName?: string; 
  name?: string;     
  email?: string;    
  value: number;
}

export interface Expense {
  id: string;
  description: string;
  amount: number;
  payerId: string;
  payerName: string; 
  splitType: string;
  splits: ExpenseSplit[];
  createdAt: string;
}

export interface BalanceDetail {
  user: string;
  name: string;
  status: "owes you" | "you owe";
  amount: number;
}

export interface DashboardData {
  totalYouAreOwed: number;
  totalYouOwe: number;
  details: BalanceDetail[];
  expenses: Expense[];
}

export const api = {
  getUsers: (): Promise<User[]> => 
    fetch(`${BASE_URL}/users`).then(res => res.json()),
  
  getUserDashboard: (userId: string): Promise<DashboardData> => 
    fetch(`${BASE_URL}/users/${userId}/dashboard`).then(res => res.json()),
  
  createExpense: (data: object): Promise<void> => 
    fetch(`${BASE_URL}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    }).then(res => res.json()),
};