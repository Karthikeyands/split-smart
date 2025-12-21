import { Expense } from '../models/Expense.js';
import { expenseRepository } from '../repositories/coreService.js';
import { processExpenseLogic } from '../services/expenseService.js';

export const createExpense = (req, res) => {
    try {
        const expenseData = new Expense(req.body);
        processExpenseLogic(expenseData); 
        const saved = expenseRepository.save(expenseData); 
        res.status(201).json(saved);
    } catch (err) {
        res.status(400).json({ error: "Failed to create expense" });
    }
};