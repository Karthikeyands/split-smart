import test from 'node:test';
import assert from 'node:assert/strict';
import { createExpense } from '../src/controllers/expenseController.js';
import { getUserDashboard } from '../src/controllers/userController.js';

const createResponse = () => ({
    statusCode: 200,
    body: undefined,
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
});

test('an expense shared with a new friend is saved with that friend\'s user id', () => {
    const created = createResponse();
    createExpense({
        body: {
            description: 'Dinner',
            amount: 100,
            payerId: 'u1',
            splitType: 'EQUAL',
            splits: [
                { userId: 'u1', value: 0 },
                { name: 'Dana', email: 'dana@test.com', value: 0 }
            ]
        }
    }, created);

    assert.equal(created.statusCode, 201);
    const friendId = created.body.splits[1].userId;
    assert.ok(friendId, 'the new friend should have a user id on the saved split');

    const payerView = createResponse();
    getUserDashboard({ params: { id: 'u1' } }, payerView);
    assert.equal(payerView.body.expenses[0].splits[1].userName, 'Dana');

    const friendView = createResponse();
    getUserDashboard({ params: { id: friendId } }, friendView);
    assert.equal(friendView.body.expenses.length, 1);
    assert.equal(friendView.body.totalYouOwe, 50);
});
