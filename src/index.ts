import express, { Request, Response } from 'express';
import { NextFunction } from 'express-serve-static-core';
import swaggerUi from 'swagger-ui-express';
import { openApiSpec } from './openapi';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const version = process.env.VERSION || '1.0.0';
type Task = { id: number, title: string, done: boolean }
type createTask = { title: string }

function validateFields(allowedFields: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.body === null || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({
        error: "Request body must be a JSON object",
      });
    }

    const bodyFields = Object.keys(req.body);

    // Check for missing required fields
    const missing = allowedFields.filter(field => !(field in req.body));

    // Check for unexpected fields
    const unexpected = bodyFields.filter(field => !allowedFields.includes(field));

    if (missing.length > 0 || unexpected.length > 0) {
      return res.status(400).json({
        error: "Invalid request body",
        ...(missing.length > 0 && { missing }),
        ...(unexpected.length > 0 && { unexpected }),
      });
    }

    next();
  };
}

let tasks: Task[] = [{ "id": 1, "title": "Task 1", "done": false }, { "id": 2, "title": "Task 2", "done": false }, { "id": 3, "title": "Task 3", "done": false }, { "id": 4, "title": "Task 4", "done": false }]

// OpenAPI Docs endpoints
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));
app.get('/docs/json', (req: Request, res: Response) => {
  res.json(openApiSpec);
});

app.get('/', (req: Request, res: Response) => {
  res.json({ "name": "Task API", "version": version, "endpoints": ["/tasks", "/docs"] });
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ "status": "ok" });
});

app.get("/tasks", (req: Request, res: Response) => {
  const { done, search } = req.query;
  let filteredTasks = tasks;

  if (done !== undefined) {
    if (done === 'true') {
      filteredTasks = filteredTasks.filter(task => task.done === true);
      console.log(filteredTasks)
    } else if (done === 'false') {
      filteredTasks = filteredTasks.filter(task => task.done === false);
      console.log(filteredTasks)
    }
  }

  if (typeof search === 'string' && search.trim() !== '') {
    const term = search.toLowerCase();
    filteredTasks = filteredTasks.filter(task =>
      task.title && task.title.toLowerCase().includes(term)
    );
  }

  return res.status(200).json({ tasks: filteredTasks });
});

app.get("/tasks/:id", (req: Request, res: Response) => {
  const taskId = Number(req.params.id)
  const task = tasks.find(task => task.id === taskId)
  if (!task) return res.status(404).json({ error: `task ${taskId} not found` })
  else return res.status(200).json(task)
})

app.post("/tasks", validateFields(["title"]), (req: Request, res: Response) => {
  const newTask = (req.body as createTask)
  tasks.push({ id: tasks.length + 1, title: newTask.title.toString(), done: false })
  res.status(201).json(tasks[tasks.length - 1])
})

app.put("/tasks/:id", validateFields(['title', 'done']), (req: Request, res: Response) => {
  const taskId = Number(req.params.id)
  const task = tasks.find(task => task.id === taskId)
  if (!task) return res.status(404).json({ error: `invalid Id` })
  task.title = req.body.title.toString()
  task.done = req.body.done
  return res.status(200).json(task)
})

app.delete("/tasks/:id", (req: Request, res: Response) => {
  const taskId = Number(req.params.id)
  const indexOfTaskToRemove = tasks.findIndex(task => task.id === taskId)
  if (indexOfTaskToRemove != -1) {
    tasks.splice(indexOfTaskToRemove, 1)
    return res.status(204).end()
  }
  else return res.status(404).json({ error: `task ${taskId} not found` })
})

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`OpenAPI Docs available at http://localhost:${PORT}/docs`);
});
