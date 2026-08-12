import db from './database'

type Task = {
    id: number,
    title: string,
    done: 0 | 1,
}

export function getAllTasks(filters?: { done?: string; search?: string }) {
    let query = `SELECT * FROM tasks`
    const conditions: string[] = []
    const params: (string | number)[] = []

    if (filters?.done !== undefined) {
        conditions.push(`done = ?`)
        params.push(filters.done === 'true' || filters.done === '1' ? 1 : 0)
    }
    if (filters?.search !== undefined) {
        conditions.push(`title LIKE ?`)
        params.push(`%${filters.search}%`)
    }

    if (conditions.length > 0) {
        query += ` WHERE ` + conditions.join(' AND ')
    }

    const stmt = db.prepare(query)
    return stmt.all(...params)
}

export function getTaskById(id: number) {
    const stmt = db.prepare(`SELECT * FROM tasks WHERE id = ?`)
    return stmt.get(id)
}

export function createTask(title: string) {
    const stmt = db.prepare(`INSERT INTO tasks (title) VALUES (?) RETURNING *`)
    return stmt.get(title)
}

export function updateTaskById(taskId: number, task: Omit<Task, 'id'>) {
    const stmt = db.prepare(`UPDATE tasks SET title = ?, done = ? WHERE id = ?`)
    stmt.run(task.title, task.done, taskId)
    return getTaskById(taskId)
}

export function deleteTaskById(taskId: number) {
    const stmt = db.prepare(`DELETE FROM tasks WHERE id = ?`)
    const result = stmt.run(taskId)
    return result.changes > 0
}