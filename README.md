# 📝 Tasky API



> A fast, modern, and type-safe Task Management REST API built with **Node.js**, **Express**, **TypeScript**, and **PostgreSQL**. Includes interactive **OpenAPI / Swagger** documentation out of the box!



---



## ✨ Features



- 🚀 **Express + TypeScript**: Built with strict type safety and modern JavaScript features.

- 🐘 **PostgreSQL Database**: Robust relational persistence with connection pooling (`pg.Pool`), parameterized queries, and automatic schema initialization & seeding.

- ⚡ **Hot-Reloading**: Instant development feedback using `tsx watch`.

- 📋 **CRUD Operations**: Complete task management (Create, Read, Update, Delete).

- 🔍 **Filtering & Search**: Query tasks by completion status (`done`) and case-insensitive keyword search (`search` via `ILIKE`).

- 🛡️ **Request Body Validation**: Automatic checking for missing or unexpected fields.

- 📚 **Interactive Swagger Docs**: Visual API testing right from your browser at `/docs`.



---



## 🛠️ Prerequisites

You only need **Git** and **Docker Desktop** (or Docker Engine with the Docker Compose plugin). Node.js and PostgreSQL run inside the containers, so you do not need to install either locally.

Verify Docker and Compose are available:

```bash
docker --version
docker compose version
```

---




## 🚀 Quickstart

### 1. Clone the repository

```bash
git clone https://github.com/AnaeleJoshua/Tasky.git
cd Tasky
```

### 2. Configure environment variables

Use the supplied **[`.env.example`](./.env.example)** as the source of truth for configuration. Copy it to `.env` and set the values required by your local setup:

```bash
cp .env.example .env
```

Do not commit `.env` or put real credentials in the README. Docker Compose reads the project's environment configuration to start the API and PostgreSQL services.

### 3. Start the API and database

Run the entire application stack with this one command:

```bash
docker compose up
```

Docker Compose starts the Tasky API and PostgreSQL services together. Once the API is ready, open:

- API: http://localhost:3000
- Swagger UI: http://localhost:3000/docs
- OpenAPI JSON: http://localhost:3000/docs/json

To run the services in the background:

```bash
docker compose up -d
```

To stop the stack:

```bash
docker compose down
```

If you need to rebuild the API image after changing its code:

```bash
docker compose up --build
```

The application initializes the `tasks` table and seeds example tasks when the database is empty.

---

## 📖 Interactive API Documentation



Tasky comes with built-in **Swagger / OpenAPI** documentation!



- 🌐 **Interactive Swagger UI**: Open your browser and go to **[`http\://localhost:3000/docs`](http\://localhost:3000/docs)** to test all endpoints visually.

- 📄 **Raw OpenAPI Spec (JSON)**: Access the raw OpenAPI specification at **[`http\://localhost:3000/docs/json`](http\://localhost:3000/docs/json)**.



---



## 🔍 Filtering & Searching



The `GET /tasks` endpoint supports query parameters to filter and search tasks efficiently.



### 📌 Supported Query Parameters



| Parameter | Type | Default | Description | Example |

| :--- | :--- | :--- | :--- | :--- |

| **`done`** | `string` (`true` / `false`) | *None* | Filter by task completion status | `/tasks?done=true` |

| **`search`** | `string` | *None* | Search task titles by keyword (case-insensitive via PostgreSQL `ILIKE`) | `/tasks?search=groceries` |



### 💡 Combining Queries



You can freely combine filters:



- **Filter by completion**: `GET /tasks?done=false`

- **Search by keyword**: `GET /tasks?search=project`

- **Filter + Search**: `GET /tasks?done=false&search=project`



### 📦 Response Schema



```json

{

  "tasks": [

    { "id": 1, "title": "Buy groceries", "done": false },

    { "id": 2, "title": "Finish Node.js project", "done": false },

    { "id": 3, "title": "Read PostgreSQL documentation", "done": true }

  ]

}

```



---



## 📡 API Endpoints Overview



| Method | Endpoint | Description | Request Body Example | Success Response |

| :--- | :--- | :--- | :--- | :--- |

| **GET** | `/` | API Metadata | *None* | `200 OK` + API details |

| **GET** | `/health` | Server Health Check | *None* | `200 OK` `{"status":"ok"}` |

| **GET** | `/docs` | Swagger UI Documentation | *None* | `200 OK` (HTML) |

| **GET** | `/docs/json` | OpenAPI JSON Specification | *None* | `200 OK` (JSON) |

| **GET** | `/tasks` | List tasks (supports `?done=true`, `?search=keyword`) | *None* | `200 OK` `{"tasks": [...]}` |

| **GET** | `/tasks/:id` | Get task by ID | *None* | `200 OK` Task object or `404` |

| **POST** | `/tasks` | Create a new task | `{"title": "Buy groceries"}` | `201 Created` New Task |

| **PUT** | `/tasks/:id` | Update task title and status by ID | `{"title": "Updated Title", "done": true}` | `200 OK` Updated Task or `404` |

| **DELETE** | `/tasks/:id` | Delete task by ID | *None* | `204 No Content` or `404` |



---



## 🧪 Testing the API with `curl`

Use `-i` to include the HTTP response status and headers in the output. Example request:

```bash
curl -i http://localhost:3000/health
```

Expected response includes `HTTP/1.1 200 OK` and a JSON health status body.




You can test the endpoints directly from your terminal using `curl`:



### 🔹 Get All Tasks (With Optional Filters)

```bash

# Get all tasks

curl http\://localhost:3000/tasks



# Filter by completion status

curl "http\://localhost:3000/tasks?done=true"



**# Search task titles (case-insensitive)**

curl "http\://localhost:3000/tasks?search=groceries"



**# Combine filtering and search**

curl "http\://localhost:3000/tasks?done=false&search=project"

```



### 🔹 Get Single Task by ID

```bash

curl http\://localhost:3000/tasks/1

```



**### 🔹 Create a New Task**

```bash

curl -X POST http\://localhost:3000/tasks \\

  -H "Content-Type: application/json" \\

  -d '{"title": "Read PostgreSQL documentation"}'

```



### 🔹 Update a Task by ID

```bash

curl -X PUT http\://localhost:3000/tasks/1 \\

  -H "Content-Type: application/json" \\

  -d '{"title": "Buy fresh groceries", "done": true}'

```



### 🔹 Delete a Task by ID

```bash

curl -X DELETE http\://localhost:3000/tasks/1

```



---



## 🗄️ Database & Persistence (PostgreSQL)



### ❓ Why PostgreSQL Was Chosen

- **ACID Compliance & Reliability**: Industrial-grade transaction support and data integrity.

- **Connection Pooling**: Uses `pg.Pool` for high-concurrency request handling without opening redundant database connections.

- **Native Data Types**: Uses native `SERIAL`, `TEXT`, and `BOOLEAN` types.

- **Powerful Querying**: Leverages `ILIKE` for case-insensitive search and `RETURNING *` for atomic returns on insert/update.

- **Production-Ready**: Seamlessly scales from local development to cloud-hosted databases (AWS RDS, Supabase, Neon, Railway, etc.).



### 📍 Database Schema & Initialization

The database schema is initialized automatically when the application starts via `initDb()`:



```sql

CREATE TABLE IF NOT EXISTS tasks (

  id SERIAL PRIMARY KEY,

  title TEXT NOT NULL,

  done BOOLEAN NOT NULL DEFAULT FALSE

);

```



### 🌱 Default Seed Data

If the `tasks` table is empty upon startup, example tasks are seeded automatically:

1\. `Buy groceries` (done: `false`)

2\. `Finish Node.js project` (done: `false`)

3\. `Read PostgreSQL documentation` (done: `true`)



### 🔍 Example SQL Queries

Here are examples of queries executed by the application repository:



```sql

-- Retrieve all tasks ordered by ID

SELECT * FROM tasks ORDER BY id ASC;



-- Retrieve completed tasks

SELECT * FROM tasks WHERE done = true ORDER BY id ASC;



-- Case-insensitive title search

SELECT * FROM tasks WHERE title ILIKE '%groceries%' ORDER BY id ASC;



-- Insert a new task

INSERT INTO tasks (title) VALUES ('New task') RETURNING *;



-- Update task by ID

UPDATE tasks SET title = 'Updated Title', done = true WHERE id = 1 RETURNING *;



-- Delete task by ID

DELETE FROM tasks WHERE id = 1;

```



---



## 📸 Database Evidence

To verify that PostgreSQL is running in the Compose stack and that the application created its table, open a terminal in the project directory and connect to the database container. Use the **service name, database name, and database user shown in your `docker-compose.yml` / `.env.example`** if they differ from the example below:

```bash
docker compose exec postgres psql -U postgres -d tasks
```

Inside `psql`, run:

```sql
\dt+
SELECT * FROM tasks ORDER BY id;
```

Take a screenshot showing the `\dt+` table listing and the `SELECT` results, then add it to the repository (for example, `docs/database-evidence.png`) and embed it here:

```markdown
![PostgreSQL table and sample task data](./screenshot.png)
```

If you prefer a GUI, connect **DBeaver**, **pgAdmin**, or **TablePlus** to the PostgreSQL container using the host port and credentials configured in `.env.example` / Compose. Show the `tasks` table and its rows in your screenshot.

> The screenshot should be captured from your running local database. It is intentionally not included as a generated or placeholder image.

---

## 📁 Project Structure



```text

Tasky/

├── dist/                  # Compiled JavaScript production build (generated by `npm run build`)

├── node_modules/          # Project dependencies

├── src/

│   ├── db/

│   │   ├── database.ts    # PostgreSQL connection pool setup (`pg.Pool`)

│   │   ├── init.ts        # Database schema initialization & table seeding

│   │   └── task.repo.ts   # Database repository for task CRUD operations

│   ├── index.ts           # Main Express application entrypoint & routing logic

│   └── openapi.ts         # OpenAPI 3.0 specification definition

├── .env.example           # Example environment variables for Docker Compose

├── .gitignore             # Files ignored by git (node_modules, dist, .env, etc.)

├── package.json           # Project metadata, scripts, and dependencies

├── tsconfig.json          # TypeScript compiler configuration

├── docker-compose.yml     # API + PostgreSQL services\n└── README.md              # Project documentation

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

- **License**: [ISC](https\://opensource.org/licenses/ISC)