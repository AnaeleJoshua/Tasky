import express, { Request, Response } from 'express';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
const version = process.env.VERSION;

app.get('/', (req: Request, res: Response) => {
  res.json({ "name": "Task API", "version": version, "endpoints": ["/tasks"] });
});

app.get('/health', (req: Request, res: Response) => {
  res.json({ "status": "ok" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
