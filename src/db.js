import Database from "better-sqlite3";
const db = new Database("database.db");
db.exec(`CREATE TABLE IF NOT EXISTS leads (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 name TEXT,
 phone TEXT,
 message TEXT,
 status TEXT DEFAULT 'new',
 created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);`);
export default db;