import { userRepository, expenseRepository } from '../repositories/coreService.js';
import { getNetBalancesForUser } from '../services/balanceService.js';

export const getUserDashboard = (req, res) => {
    const { id } = req.params;
    const balances = getNetBalancesForUser(id);

    const enrichedDetails = balances.details.map(d => {
        const foundUser = userRepository.findById(d.user);
        return { 
            ...d, 
            name: foundUser ? foundUser.name : "New Friend" 
        };
    });

    const rawHistory = expenseRepository.findAll().filter(e => 
        e.payerId === id || e.splits.some(s => s.userId === id)
    );

    const enrichedHistory = rawHistory.map(exp => {
        const payer = userRepository.findById(exp.payerId);
        return {
            ...exp,
            payerName: payer ? payer.name : "Unknown Payer",
            splits: exp.splits.map(s => {
                const participant = userRepository.findById(s.userId);
                return {
                    ...s,
                    userName: participant ? participant.name : "New Friend"
                };
            })
        };
    });

    res.json({
        totalYouAreOwed: balances.totalYouAreOwed,
        totalYouOwe: balances.totalYouOwe,
        details: enrichedDetails,
        expenses: enrichedHistory
    });
};

export const getUsers = (req, res) => {
    res.json(userRepository.findAll());
};