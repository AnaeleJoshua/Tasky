import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const version = process.env.VERSION;

let data = [{ "id": 1, "title": "Task 1", "completed": false }, { "id": 2, "title": "Task 2", "completed": false }, { "id": 3, "title": "Task 3", "completed": false }, { "id": 4, "title": "Task 4", "completed": false }]

app.get('/', (req: Request, res: Response) => {
  res.json({ "name": "Task API", "version": version, "endpoints": ["/tasks"] });
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ "status": "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
