export const db = {
    users: [
        { id: "u1", name: "Alice", email: "alice@test.com" },
        { id: "u2", name: "Bob", email: "bob@test.com" },
        { id: "u3", name: "Charlie", email: "charlie@test.com" }
    ],
    groups: [
        { id: "g1", name: "Roommates", members: ["u1", "u2", "u3"] }
    ],
    expenses: [],
    balances: {}
};