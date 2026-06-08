const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, '../database.sqlite');
let db;

try {
    db = new DatabaseSync(dbPath);
    console.log('Đã kết nối tới SQLite database.');
    initDb();
} catch (err) {
    console.error('Lỗi khi mở SQLite:', err.message);
}

function initDb() {
    try {
        // Bảng Users
        db.exec(`CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            oauthId TEXT UNIQUE,
            username TEXT NOT NULL,
            email TEXT,
            password TEXT,
            pin TEXT,
            balance INTEGER DEFAULT 0,
            role TEXT DEFAULT 'user',
            provider TEXT DEFAULT 'local',
            token TEXT,
            avatar TEXT,
            createdAt INTEGER
        )`);

        // Bảng Accounts
        db.exec(`CREATE TABLE IF NOT EXISTS accounts (
            id TEXT PRIMARY KEY,
            title TEXT NOT NULL,
            price TEXT NOT NULL,
            username TEXT NOT NULL,
            password TEXT NOT NULL,
            sold INTEGER DEFAULT 0,
            ownerId TEXT,
            createdAt INTEGER
        )`);

        // Bảng Deposit Requests
        db.exec(`CREATE TABLE IF NOT EXISTS deposit_requests (
            id TEXT PRIMARY KEY,
            userId TEXT,
            username TEXT,
            amount INTEGER,
            status TEXT DEFAULT 'pending',
            createdAt INTEGER
        )`);

        // Khởi tạo dữ liệu mẫu nếu db trống
        const countRow = db.prepare("SELECT COUNT(*) AS count FROM accounts").get();
        if (countRow && countRow.count === 0) {
            const initAccounts = [
                { id: 'acc-1', title: 'Acc Thách Đấu Mùa 20', price: '500K', username: 'admin_ff', password: '123' },
                { id: 'acc-2', title: 'Acc M1014 Long Tộc Mức 7', price: '1.200K', username: 'admin_longtoc', password: '123' }
            ];
            const stmt = db.prepare("INSERT INTO accounts (id, title, price, username, password, sold, createdAt) VALUES (?, ?, ?, ?, ?, 0, ?)");
            initAccounts.forEach(acc => {
                stmt.run(acc.id, acc.title, acc.price, acc.username, acc.password, Date.now());
            });
            console.log('Đã khởi tạo dữ liệu accounts mẫu.');
        }
    } catch (err) {
        console.error('Lỗi khởi tạo tables:', err.message);
    }
}

// Wrapper promise để dễ dùng với async/await
const dbQuery = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        try {
            const stmt = db.prepare(sql);
            const rows = stmt.all(...params);
            resolve(rows);
        } catch (err) {
            reject(err);
        }
    });
};

const dbRun = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        try {
            const stmt = db.prepare(sql);
            const result = stmt.run(...params);
            resolve({
                lastID: result.lastInsertRowid,
                changes: result.changes
            });
        } catch (err) {
            reject(err);
        }
    });
};

const dbGet = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        try {
            const stmt = db.prepare(sql);
            const row = stmt.get(...params);
            resolve(row);
        } catch (err) {
            reject(err);
        }
    });
};

module.exports = {
    db,
    dbQuery,
    dbRun,
    dbGet
};
