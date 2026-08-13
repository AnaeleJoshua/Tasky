import db from '../db/database';

db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0
  );
`);
console.log("Database initialized successfully.");

interface SeedTask {
  title: string;
  done: number;
}

// Check how many rows exist
const row = db.prepare('SELECT COUNT(*) AS count FROM tasks').get() as { count: number } | undefined;

// Seed example tasks only if the table is empty
if (row?.count === 0) {
  const insert = db.prepare(
    'INSERT INTO tasks (title, done) VALUES (?, ?)'
  );

  const insertMany = db.transaction((tasks: SeedTask[]) => {
    for (const task of tasks) {
      insert.run(task.title, task.done);
    }
  });

  insertMany([
    { title: 'Buy groceries', done: 0 },
    { title: 'Finish Node.js project', done: 0 },
    { title: 'Read SQLite documentation', done: 1 },
  ]);

  console.log('Seeded example tasks.');
} else {
  console.log('Tasks table already contains data. Skipping seed.');
}