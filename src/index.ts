import express, { Request, Response } from 'express';
import { NextFunction } from 'express-serve-static-core';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const version = process.env.VERSION;
type Task = { id: number, title: string, done: boolean }
type createTask = { title: string }

function requireFields(fields: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const missingFields = fields.filter((field) => req.body[field] === undefined)
    if (missingFields.length > 0) {
      return res.status(400).json({ error: `missing fields: ${missingFields.join(",")}` })
    }
    next()
  }
}

let tasks: Task[] = [{ "id": 1, "title": "Task 1", "done": false }, { "id": 2, "title": "Task 2", "done": false }, { "id": 3, "title": "Task 3", "done": false }, { "id": 4, "title": "Task 4", "done": false }]

app.get('/', (req: Request, res: Response) => {
  res.json({ "name": "Task API", "version": version, "endpoints": ["/tasks"] });
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ "status": "ok" });
});

app.get("/tasks", (req: Request, res: Response) => {
  res.json({ "tasks": tasks })
})

app.get("/tasks/:id", (req: Request, res: Response) => {
  const taskId = Number(req.params.id)
  const task = tasks.find(task => task.id === taskId)
  if (!task) return res.status(404).json({ error: `task ${taskId} not found` })
  else return res.status(200).json(task)
})

app.post("/tasks", requireFields(["title"]), (req: Request, res: Response) => {
  const newTask = req.body as createTask
  tasks.push({ id: tasks.length + 1, title: newTask.title, done: false })
  res.status(201).json(tasks[tasks.length - 1])
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
