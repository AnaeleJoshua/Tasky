import express, { Request, Response, NextFunction, RequestHandler } from 'express';
import swaggerUi from 'swagger-ui-express';
import { openApiSpec } from './openapi';
import './db/init';
import {
  getAllTasks,
  getTaskById,
  createTask,
  updateTaskById,
  deleteTaskById,
} from './db/task.repo';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const version = process.env.VERSION || '1.0.0';

export interface CreateTaskInput {
  title: string;
}

export interface UpdateTaskInput {
  title: string;
  done: boolean;
}

export interface TaskQueryParams {
  done?: string;
  search?: string;
}

function validateFields(allowedFields: string[]): RequestHandler<any> {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (req.body === null || typeof req.body !== "object" || Array.isArray(req.body)) {
      res.status(400).json({
        error: "Request body must be a JSON object",
      });
      return;
    }

    const bodyFields = Object.keys(req.body);

    // Check for missing required fields
    const missing = allowedFields.filter(field => !(field in req.body));

    // Check for unexpected fields
    const unexpected = bodyFields.filter(field => !allowedFields.includes(field));

    if (missing.length > 0 || unexpected.length > 0) {
      res.status(400).json({
        error: "Invalid request body",
        ...(missing.length > 0 && { missing }),
        ...(unexpected.length > 0 && { unexpected }),
      });
      return;
    }

    next();
  };
}

// OpenAPI Docs endpoints
app.use('/docs', swaggerUi.serve, swaggerUi.setup(openApiSpec));
app.get('/docs/json', (_req: Request, res: Response): void => {
  res.json(openApiSpec);
});

app.get('/', (_req: Request, res: Response): void => {
  res.json({ name: "Task API", version, endpoints: ["/tasks", "/docs"] });
});

app.get('/health', (_req: Request, res: Response): void => {
  res.json({ status: "ok" });
});

app.get("/tasks", (req: Request, res: Response): void => {
  const { done, search } = req.query as TaskQueryParams;
  const filteredTasks = getAllTasks({
    done: typeof done === 'string' ? done : undefined,
    search: typeof search === 'string' ? search : undefined,
  });

  res.status(200).json({ tasks: filteredTasks });
});

app.get("/tasks/:id", (req: Request, res: Response): void => {
  const taskId = Number(req.params.id);
  if (isNaN(taskId)) {
    res.status(400).json({ error: "Invalid task ID" });
    return;
  }
  const task = getTaskById(taskId);
  if (!task) {
    res.status(404).json({ error: `task ${taskId} not found` });
    return;
  }
  res.status(200).json(task);
});

app.post("/tasks", validateFields(["title"]), (req: Request, res: Response): void => {
  const newTask = req.body as CreateTaskInput;
  const created = createTask(newTask.title.toString());
  res.status(201).json(created);
});

app.put("/tasks/:id", validateFields(['title', 'done']), (req: Request, res: Response): void => {
  const taskId = Number(req.params.id);
  if (isNaN(taskId)) {
    res.status(400).json({ error: "Invalid task ID" });
    return;
  }
  const body = req.body as UpdateTaskInput;
  const updatedTask = updateTaskById(taskId, {
    title: body.title.toString(),
    done: body.done ? 1 : 0,
  });
  if (!updatedTask) {
    res.status(404).json({ error: `invalid Id` });
    return;
  }
  res.status(200).json(updatedTask);
});

app.delete("/tasks/:id", (req: Request, res: Response): void => {
  const taskId = Number(req.params.id);
  if (isNaN(taskId)) {
    res.status(400).json({ error: "Invalid task ID" });
    return;
  }
  const deleted = deleteTaskById(taskId);
  if (deleted) {
    res.status(204).end();
  } else {
    res.status(404).json({ error: `task ${taskId} not found` });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log(`OpenAPI Docs available at http://localhost:${PORT}/docs`);
});
