import * as SQLite from 'expo-sqlite';

const openDatabase = async () => {
    const db = await SQLite.openDatabaseAsync("budgetPlanner.db");
    return db;
};

const createTables = async (db: SQLite.SQLiteDatabase) => {
    try {
        await db.execAsync(`
            DROP TABLE IF EXISTS expenses;
            DROP TABLE IF EXISTS budgets;`);
        await db.execAsync(`
            PRAGMA foreign_keys = ON;

            CREATE TABLE IF NOT EXISTS expenses (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            title TEXT NOT NULL,
            amount REAL NOT NULL,
            category TEXT NOT NULL,
            imageUri TEXT,
            date TEXT NOT NULL
            );

            CREATE TABLE IF NOT EXISTS budgets (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            month TEXT NOT NULL,
            category TEXT NOT NULL,
            amount REAL NOT NULL,
            UNIQUE(month, category)
            );

        `)
    
    } catch (err) {
    console.log("Error during creation of database: ", err);
    }
};

const addExpense = async (db : SQLite.SQLiteDatabase, expense : Expense) => {
    await db.runAsync(
    `INSERT INTO expenses (title, amount, category, imageUri, date) VALUES (?, ?, ?, ?, ?)`,
        [expense.title, expense.amount, expense.category, expense.imageUri ?? null, expense.date]);     
};

const addOrUpdateBudget = async (db: SQLite.SQLiteDatabase, budget : Budget) => {
    await db.runAsync(
    `INSERT INTO budgets (month, category, amount) VALUES (?, ?, ?)
    ON CONFLICT(month, category)
    DO UPDATE SET amount = excluded.amount`,
        [budget.month, budget.category, budget.amount]);
};

const getExpensesByMonth = async (db: SQLite.SQLiteDatabase, month : string): Promise<Expense[]> => {
    return await db.getAllAsync(`SELECT * FROM expenses WHERE date LIKE ?`,[`${month}%`]);
};

const getBudgetsByMonth = async (db: SQLite.SQLiteDatabase, month: string): Promise<Budget[]> => {
    return await db.getAllAsync(
        `SELECT * FROM budgets WHERE month = ?`,
        [month]
    );
};

const getAllExpenses = async (db: SQLite.SQLiteDatabase): Promise<Expense[]> => {
    return await db.getAllAsync(`SELECT * FROM expenses ORDER BY date DESC`);
};

export default {
    openDatabase,
    createTables,
    addExpense,
    addOrUpdateBudget,
    getExpensesByMonth,
    getBudgetsByMonth,
    getAllExpenses
};