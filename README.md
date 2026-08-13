# 📝 Tasky API

> A fast, modern, and type-safe Task Management REST API built with **Node.js**, **Express**, and **TypeScript**. Includes interactive **OpenAPI / Swagger** documentation out of the box!

---

## ✨ Features

- 🚀 **Express + TypeScript**: Built with strict type safety and modern JavaScript features.
- ⚡ **Hot-Reloading**: Instant development feedback using `tsx watch`.
- 📋 **CRUD Operations**: Complete task management (Create, Read, Update, Delete).
- 🔍 **Filtering, Search & Pagination**: Query tasks by completion status (`done`), keyword (`search`), and page boundaries (`page`, `limit`).
- 🛡️ **Request Body Validation**: Automatic checking for missing or unexpected fields.
- 📚 **Interactive Swagger Docs**: Visual API testing right from your browser at `/docs`.

---

## 🛠️ Prerequisites

Before you begin, make sure you have the following installed on your computer:

- **[Node.js](https://nodejs.org/)** (v18.0.0 or higher)
- **[npm](https://www.npmjs.com/)** (comes pre-installed with Node.js)
- **[Git](https://git-scm.com/)**

> 💡 **Not sure if you have Node.js installed?**  
> Open your terminal or command prompt and run:  
> ```bash
> node -v
> npm -v
> ```  
> If it prints version numbers (e.g. `v20.x.x`), you're ready to go!

---

## 🚀 Quickstart Guide (Step-by-Step for Beginners)

Follow these simple steps to get Tasky up and running on your local machine:

### 1️⃣ Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/AnaeleJoshua/Tasky.git
cd Tasky
```

---

### 2️⃣ Install Dependencies

Install all required packages with a single command:

```bash
npm install
```

This installs Express, TypeScript, Swagger UI, and development tools.

---

### 3️⃣ Start Development Mode (Hot Reloading)

To start the server in **development mode** (which automatically restarts whenever you edit code):

```bash
npm run dev
```

You should see output like this in your terminal:

```text
Server is running on http://localhost:3000
OpenAPI Docs available at http://localhost:3000/docs
```

🎉 **Congratulations!** Your API is now running locally at `http://localhost:3000`.

---

### 4️⃣ Build & Run in Production Mode

When you're ready to compile TypeScript to plain JavaScript for production:

```bash
# 1. Compile TypeScript code into the dist/ directory
npm run build

# 2. Run the compiled production app
npm start
```

---

## 📖 Interactive API Documentation

Tasky comes with built-in **Swagger / OpenAPI** documentation!

- 🌐 **Interactive Swagger UI**: Open your browser and go to **[`http://localhost:3000/docs`](http://localhost:3000/docs)** to test all endpoints visually.
- 📄 **Raw OpenAPI Spec (JSON)**: Access the raw OpenAPI specification at **[`http://localhost:3000/docs/json`](http://localhost:3000/docs/json)**.

---

## 🔍 Filtering, Searching & Pagination

The `GET /tasks` endpoint supports powerful query parameter combinations to filter, search, and paginate results efficiently.

### 📌 Supported Query Parameters

| Parameter | Type | Default | Description | Example |
| :--- | :--- | :--- | :--- | :--- |
| **`done`** | `boolean` / `string` | *None* | Filter by task completion status (`true` or `false`) | `/tasks?done=true` |
| **`search`** | `string` | *None* | Search task titles by keyword (case-insensitive) | `/tasks?search=milk` |
| **`page`** | `integer` | `1` | Page number for pagination (1-indexed) | `/tasks?page=2` |
| **`limit`** | `integer` | `10` | Number of items per page | `/tasks?limit=5` |

### 💡 Combining Queries

All parameters can be freely combined:

- **Filter + Search**: `GET /tasks?done=false&search=Task`
- **Filter + Pagination**: `GET /tasks?done=true&page=1&limit=2`
- **Full Combination**: `GET /tasks?done=false&search=Task&page=1&limit=2`

### 📦 Paginated Response Schema

When `page` or `limit` is provided, the API includes pagination metadata:

```json
{
  "tasks": [
    { "id": 1, "title": "Task 1", "done": false },
    { "id": 2, "title": "Task 2", "done": false }
  ],
  "total": 4,
  "page": 1,
  "limit": 2,
  "totalPages": 2
}
```

---

## 📡 API Endpoints Overview

| Method | Endpoint | Description | Request Body Example | Success Response |
| :--- | :--- | :--- | :--- | :--- |
| **GET** | `/` | API Metadata | *None* | `200 OK` + API details |
| **GET** | `/health` | Server Health Check | *None* | `200 OK` `{"status":"ok"}` |
| **GET** | `/docs` | Swagger UI Documentation | *None* | `200 OK` (HTML) |
| **GET** | `/tasks` | List all tasks (supports `?done=true`, `?search=keyword`, `?page=1`, `?limit=10`) | *None* | `200 OK` `{"tasks": [...], "total": 4, "page": 1, ...}` |
| **GET** | `/tasks/:id` | Get task by ID | *None* | `200 OK` Task object or `404` |
| **POST** | `/tasks` | Create a new task | `{"title": "Buy groceries"}` | `201 Created` New Task |
| **PUT** | `/tasks/:id` | Update task title by ID | `{"title": "Updated Title"}` | `200 OK` Updated Task or `404` |
| **DELETE** | `/tasks/:id` | Delete task by ID | *None* | `204 No Content` or `404` |

---

## 🧪 Testing the API with `curl`

You can test the endpoints directly from your terminal using `curl`:

### 🔹 Get All Tasks (With Optional Filters & Pagination)
```bash
# Get all tasks
curl http://localhost:3000/tasks

# Filter by completion status and title search keyword simultaneously
curl "http://localhost:3000/tasks?done=true&search=milk"

# Paginate results (page 1, 2 items per page)
curl "http://localhost:3000/tasks?page=1&limit=2"

# Combine filtering and pagination
curl "http://localhost:3000/tasks?done=false&search=Task&page=1&limit=2"
```

### 🔹 Get Single Task
```bash
curl http://localhost:3000/tasks/1
```

### 🔹 Create a New Task
```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Complete TypeScript setup"}'
```

### 🔹 Update a Task
```bash
curl -X PUT http://localhost:3000/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Updated Task Title"}'
```

### 🔹 Delete a Task
```bash
curl -X DELETE http://localhost:3000/tasks/1
```

---

## 🗄️ Database & Persistence (SQLite)

### ❓ Why SQLite Was Chosen
- **Single file**: The database is stored entirely in a single file on disk.
- **Zero setup**: Requires no database server installation, configuration, or external setup.
- **Survives restarts**: Data persists reliably across server and application restarts.

### 📍 Database File & Behavior
- **File Location**: `tasks.db` (located at `src/db/tasks.db`).
- **Created Automatically**: The database file and `tasks` table are created automatically when starting the application.
- **Git-Ignored**: `tasks.db` is usually git-ignored so each clone starts fresh with a clean state.

### 🚀 Starting the Project
Run the documented command below to start the project and database:

```bash
npm run dev
```

### 📸 Database Screenshot
Here is a screenshot of `tasks.db` open in DB Browser for SQLite:

![Database open in DB Browser](sql.png)

### 🔍 Example Stage 4 SQL Query
An example SQL query executed during Stage 4 to retrieve all completed tasks:

```sql
SELECT * FROM tasks WHERE done = 1;
```

---

## 📁 Project Structure

```text
Tasky/
├── dist/                  # Compiled JavaScript production build (generated by `npm run build`)
├── node_modules/          # Project dependencies
├── src/
│   ├── db/
│   │   ├── database.ts    # SQLite database connection setup
│   │   ├── init.ts        # Database schema initialization & table creation
│   │   ├── task.repo.ts   # Database repository for task CRUD operations
│   │   └── tasks.db       # Database file (created automatically, git-ignored)
│   ├── index.ts           # Main Express application entrypoint & routing logic
│   └── openapi.ts         # OpenAPI 3.0 specification definition
├── .gitignore             # Files ignored by git (node_modules, dist, tasks.db, etc.)
├── package.json           # Project metadata, scripts, and dependencies
├── sql.png                # Screenshot of database open in DB Browser
├── tsconfig.json          # TypeScript compiler configuration
└── README.md              # Project documentation
```

---

## 📜 Available NPM Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Runs the server with `tsx watch` for automatic hot-reloading on code changes |
| `npm run build` | Compiles `src/*.ts` TypeScript files into `dist/*.js` |
| `npm start` | Executes the compiled production build from `dist/index.js` |

---

## 👨‍💻 Author & License

- **Author**: AnaeleJoshua
- **License**: [ISC](https://opensource.org/licenses/ISC)
