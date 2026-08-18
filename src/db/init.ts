import pool from '../db/database';


export async function initDb(): Promise<void> {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS tasks (
        id SERIAL PRIMARY KEY,
        title TEXT NOT NULL,
        done BOOLEAN NOT NULL DEFAULT FALSE
      );
    `);

    console.log("Database initialized successfully.");

    const result = await pool.query(
      'SELECT COUNT(*) AS count FROM tasks'
    );

    const count = Number(result.rows[0]?.count || 0);

    if (count === 0) {
      await pool.query(`
        INSERT INTO tasks (title, done) VALUES
          ('Buy groceries', false),
          ('Finish Node.js project', false),
          ('Read PostgreSQL documentation', true);
      `);

      console.log('Seeded example tasks.');
    } else {
      console.log('Tasks table already contains data. Skipping seed.');
    }
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
}