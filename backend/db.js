const { DatabaseSync } = require('node:sqlite');
const path = require('path');
const fs = require('fs');

const dbPath = path.resolve(__dirname, 'database.sqlite');
let db;

try {
    db = new DatabaseSync(dbPath);
    console.log('Connected to SQLite database.');
    initDB();
} catch (err) {
    console.error('Error connecting to SQLite:', err.message);
}

function initDB() {
    try {
        // Table Users
        db.exec(`CREATE TABLE IF NOT EXISTS users (
            id TEXT PRIMARY KEY,
            username TEXT UNIQUE,
            password TEXT,
            pin TEXT,
            balance INTEGER DEFAULT 0,
            role TEXT DEFAULT 'user',
            oauthId TEXT UNIQUE,
            email TEXT,
            avatar TEXT,
            provider TEXT,
            twoFactorEnabled INTEGER DEFAULT 0
        )`);

        // WAL Mode for crash resistance
        db.exec('PRAGMA journal_mode = WAL;');
        db.exec('PRAGMA synchronous = NORMAL;');

        // Table Accounts
        db.exec(`CREATE TABLE IF NOT EXISTS accounts (
            id TEXT PRIMARY KEY,
            code TEXT,
            title TEXT,
            price INTEGER,
            username TEXT,
            password TEXT,
            rank TEXT,
            skins INTEGER,
            sold INTEGER DEFAULT 0,
            ownerId TEXT,
            images TEXT,
            createdAt INTEGER
        )`);

        // Table Deposit Requests
        db.exec(`CREATE TABLE IF NOT EXISTS deposit_requests (
            id TEXT PRIMARY KEY,
            userId TEXT,
            username TEXT,
            amount INTEGER,
            status TEXT DEFAULT 'pending',
            createdAt INTEGER
        )`);
    } catch (err) {
        console.error('Error initializing database tables:', err.message);
    }
}

// Wrapper for Promises (maintaining backward compatibility)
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

const dbAll = (sql, params = []) => {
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

module.exports = {
    db,
    dbRun,
    dbGet,
    dbAll
};
