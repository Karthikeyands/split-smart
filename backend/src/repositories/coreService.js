import { db } from '../config/database.js';

export class CoreService {
    constructor(collectionName) {
        this.collectionName = collectionName;
    }

    findAll() {
        return db[this.collectionName];
    }

    findById(id) {
        return db[this.collectionName].find(item => item.id === id);
    }

    save(data) {
        db[this.collectionName].push(data);
        return data;
    }
}

export const userRepository = new CoreService('users');
export const expenseRepository = new CoreService('expenses');
export const groupRepository = new CoreService('groups');