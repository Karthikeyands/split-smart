import express from 'express';
import cors from 'cors';
import { createExpense } from './controllers/expenseController.js';
import { getUsers, getUserDashboard } from './controllers/userController.js'; 

const app = express();
app.use(cors());
app.use(express.json());

app.get('/api/users', getUsers);
app.get('/api/users/:id/dashboard', getUserDashboard); 
app.post('/api/expenses', createExpense);

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});