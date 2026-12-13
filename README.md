# Split-Smart: Expense Sharing App

A full-stack application to split bills with friends using **Next.js**, **Node.js**, and **TypeScript**.

## Features
- **Equal Split**: Automatically divides the bill among selected users.
- **Percentage Split**: Assign custom percentages to each friend.
- **Exact Amount**: Specify exactly how much each person owes.
- **On-the-fly User Creation**: The API creates a new friend when a split has a name and email instead of a user id.

## How to Run

Start the backend first, then the frontend in a second terminal.

1. **Backend** (http://localhost:5000):
   - `cd backend`
   - `npm install`
   - `npm start`
2. **Frontend** (http://localhost:3000):
   - `cd frontend`
   - `npm install`
   - `npm run dev`

Data is kept in memory, so restarting the backend resets it to the sample users.

## Tests

Run `npm test` from `backend`.

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/users` | List all users |
| `GET` | `/api/users/:id/dashboard` | Balances and expense history for a user |
| `POST` | `/api/expenses` | Create an expense |

Example body for `POST /api/expenses`:

```json
{
  "description": "Dinner",
  "amount": 100,
  "payerId": "u1",
  "splitType": "PERCENT",
  "splits": [
    { "userId": "u1", "value": 60 },
    { "name": "Dana", "email": "dana@test.com", "value": 40 }
  ]
}
```

`splitType` is `EQUAL`, `PERCENT` or `EXACT`. `value` is a percentage for `PERCENT`, an amount for `EXACT`, and is ignored for `EQUAL`.
