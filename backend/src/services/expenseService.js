import { db } from '../config/database.js';
import { User } from '../models/User.js';

export const processExpenseLogic = (expense) => {
    const { amount, payerId, splitType, splits } = expense;
    
    const finalizedSplits = splits.map(participant => {
        if (!participant.userId && participant.name && participant.email) {
            const newId = `u${Date.now()}_${Math.floor(Math.random() * 1000)}`;
            const newUser = new User(newId, participant.name, participant.email);
            db.users.push(newUser);
            return { userId: newId, value: participant.value };
        }
        return participant;
    });

    // Keep the generated ids on the expense so history and dashboards can find new friends.
    expense.splits = finalizedSplits;

    let shareMap = [];

    if (splitType === 'EQUAL') {
        const perPerson = Number(amount) / finalizedSplits.length;
        shareMap = finalizedSplits.map(s => ({ userId: s.userId, owed: perPerson }));
    } 
    else if (splitType === 'PERCENT') {
        shareMap = finalizedSplits.map(s => ({ 
            userId: s.userId, 
            owed: (Number(s.value) / 100) * Number(amount) 
        }));
    } 
    else if (splitType === 'EXACT') {
        shareMap = finalizedSplits.map(s => ({ 
            userId: s.userId, 
            owed: Number(s.value) 
        }));
    }

    shareMap.forEach(share => {
        if (share.userId !== payerId) {
            updateUserBalance(payerId, share.userId, share.owed);
        }
    });

    return shareMap;
};

const updateUserBalance = (payerId, owerId, amount) => {
    if (!db.balances[payerId]) db.balances[payerId] = {};
    if (!db.balances[owerId]) db.balances[owerId] = {};

    db.balances[payerId][owerId] = (db.balances[payerId][owerId] || 0) + Number(amount);
    db.balances[owerId][payerId] = (db.balances[owerId][payerId] || 0) - Number(amount);
};