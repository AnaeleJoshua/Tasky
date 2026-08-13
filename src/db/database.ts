import DatabaseConstructor, { Database } from 'better-sqlite3';
import path from 'path';

// Create or open the database
const db: Database = new DatabaseConstructor(path.join(__dirname, "tasks.db"));

// Enable foreign key constraints
db.pragma("foreign_keys = ON");

export default db;