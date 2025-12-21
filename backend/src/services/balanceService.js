import { db } from '../config/database.js';

export const getNetBalancesForUser = (userId) => {
    const userBalances = db.balances[userId] || {};
    const results = {
        totalYouAreOwed: 0,
        totalYouOwe: 0,
        details: []
    };

    for (const [otherId, amount] of Object.entries(userBalances)) {
        if (amount > 0) {
            results.totalYouAreOwed += amount;
            results.details.push({ user: otherId, status: "owes you", amount });
        } else if (amount < 0) {
            results.totalYouOwe += Math.abs(amount);
            results.details.push({ user: otherId, status: "you owe", amount: Math.abs(amount) });
        }
    }
    return results;
};