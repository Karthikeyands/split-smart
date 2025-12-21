export class Expense {
    constructor({ description, amount, payerId, splitType, splits, groupId }) {
        this.id = `exp_${Date.now()}`;
        this.description = description;
        this.amount = Number(amount);
        this.payerId = payerId;
        this.splitType = splitType; 
        this.splits = splits;       
        this.groupId = groupId;
        this.createdAt = new Date();
    }
}