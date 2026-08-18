import pool from './database';

export interface Task {
    id: number;
    title: string;
    done: boolean;
}

export async function getAllTasks(filters?: { done?: string; search?: string }): Promise<Task[]> {
    let query = `SELECT * FROM tasks`;
    const conditions: string[] = [];
    const params: (string | boolean)[] = [];

    if (filters?.done !== undefined) {
        const isDone = filters.done === 'true' || filters.done === '1';
        params.push(isDone);
        conditions.push(`done = $${params.length}`);
    }

    if (filters?.search !== undefined) {
        params.push(`%${filters.search}%`);
        conditions.push(`title ILIKE $${params.length}`);
    }

    if (conditions.length > 0) {
        query += ` WHERE ` + conditions.join(' AND ');
    }

    query += ` ORDER BY id ASC`;

    const res = await pool.query<Task>(query, params);
    return res.rows;
}

export async function getTaskById(id: number): Promise<Task | null> {
    const res = await pool.query<Task>(`SELECT * FROM tasks WHERE id = $1`, [id]);
    return res.rows[0] || null;
}

export async function createTask(title: string): Promise<Task> {
    const res = await pool.query<Task>(
        `INSERT INTO tasks (title) VALUES ($1) RETURNING *`,
        [title]
    );
    return res.rows[0];
}

export async function updateTaskById(
    taskId: number,
    task: { title: string; done: boolean }
): Promise<Task | null> {
    const res = await pool.query<Task>(
        `UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING *`,
        [task.title, task.done, taskId]
    );
    return res.rows[0] || null;
}

export async function deleteTaskById(taskId: number): Promise<boolean> {
    const res = await pool.query(`DELETE FROM tasks WHERE id = $1`, [taskId]);
    return (res.rowCount ?? 0) > 0;
}