const path = require('path');
const Database = require('better-sqlite3');

const dbPath = process.env.DB_PATH || path.join(__dirname, 'data.sqlite3');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

db.exec(`
CREATE TABLE IF NOT EXISTS salespeople (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS company_targets (
  month TEXT PRIMARY KEY,
  revenue_target REAL NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS personal_targets (
  sales_id INTEGER NOT NULL REFERENCES salespeople(id),
  month TEXT NOT NULL,
  revenue_target REAL NOT NULL DEFAULT 0,
  PRIMARY KEY (sales_id, month)
);

CREATE TABLE IF NOT EXISTS weekly_targets (
  sales_id INTEGER NOT NULL REFERENCES salespeople(id),
  week TEXT NOT NULL,
  calls INTEGER NOT NULL DEFAULT 0,
  leads INTEGER NOT NULL DEFAULT 0,
  meetings INTEGER NOT NULL DEFAULT 0,
  new_customers INTEGER NOT NULL DEFAULT 0,
  bookings INTEGER NOT NULL DEFAULT 0,
  revenue REAL NOT NULL DEFAULT 0,
  PRIMARY KEY (sales_id, week)
);

CREATE TABLE IF NOT EXISTS daily_results (
  sales_id INTEGER NOT NULL REFERENCES salespeople(id),
  date TEXT NOT NULL,
  calls INTEGER NOT NULL DEFAULT 0,
  leads INTEGER NOT NULL DEFAULT 0,
  meetings INTEGER NOT NULL DEFAULT 0,
  new_customers INTEGER NOT NULL DEFAULT 0,
  bookings INTEGER NOT NULL DEFAULT 0,
  revenue REAL NOT NULL DEFAULT 0,
  PRIMARY KEY (sales_id, date)
);
`);

module.exports = db;
