export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Tasky API',
    version: '1.0.0',
    description: 'A simple task management application API backed by PostgreSQL',
  },
  paths: {
    '/': {
      get: {
        summary: 'Get API Info',
        description: 'Returns API metadata and available endpoints.',
        responses: {
          '200': {
            description: 'API Information',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    name: { type: 'string', example: 'Task API' },
                    version: { type: 'string', example: '1.0.0' },
                    endpoints: {
                      type: 'array',
                      items: { type: 'string' },
                      example: ['/tasks', '/docs'],
                    },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/health': {
      get: {
        summary: 'Health Check',
        description: 'Returns the health status of the API service.',
        responses: {
          '200': {
            description: 'Healthy',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    status: { type: 'string', example: 'ok' },
                  },
                },
              },
            },
          },
        },
      },
    },
    '/tasks': {
      get: {
        summary: 'Get All Tasks',
        description: 'Retrieve a list of tasks with support for filtering by completion status (`done`) and case-insensitive keyword search on title (`search`).',
        parameters: [
          {
            name: 'done',
            in: 'query',
            required: false,
            description: 'Filter tasks by completion status ("true" or "false")',
            schema: { type: 'string', enum: ['true', 'false'] },
            example: 'false',
          },
          {
            name: 'search',
            in: 'query',
            required: false,
            description: 'Search tasks by title keyword (case-insensitive substring search via PostgreSQL ILIKE)',
            schema: { type: 'string' },
            example: 'groceries',
          },
        ],
        responses: {
          '200': {
            description: 'Successfully retrieved list of tasks',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    tasks: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Task' },
                    },
                  },
                  required: ['tasks'],
                },
              },
            },
          },
        },
      },
      post: {
        summary: 'Create Task',
        description: 'Create a new task with a title.',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateTask',
              },
            },
          },
        },
        responses: {
          '201': {
            description: 'Task created successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Task' },
              },
            },
          },
          '400': {
            description: 'Invalid request body',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
    '/tasks/{id}': {
      get: {
        summary: 'Get Task by ID',
        description: 'Retrieve a specific task by its unique ID.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The task ID',
            schema: { type: 'integer', example: 1 },
          },
        ],
        responses: {
          '200': {
            description: 'Task details',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Task' },
              },
            },
          },
          '400': {
            description: 'Invalid task ID',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '404': {
            description: 'Task not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      put: {
        summary: 'Update Task by ID',
        description: 'Update the title and completion status of an existing task.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The task ID',
            schema: { type: 'integer', example: 1 },
          },
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: { $ref: '#/components/schemas/UpdateTask' },
            },
          },
        },
        responses: {
          '200': {
            description: 'Task updated successfully',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/Task' },
              },
            },
          },
          '400': {
            description: 'Invalid request body or task ID',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '404': {
            description: 'Task not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
      delete: {
        summary: 'Delete Task by ID',
        description: 'Delete a task by its unique ID.',
        parameters: [
          {
            name: 'id',
            in: 'path',
            required: true,
            description: 'The task ID',
            schema: { type: 'integer', example: 1 },
          },
        ],
        responses: {
          '204': {
            description: 'Task deleted successfully (No Content)',
          },
          '400': {
            description: 'Invalid task ID',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
          '404': {
            description: 'Task not found',
            content: {
              'application/json': {
                schema: { $ref: '#/components/schemas/ErrorResponse' },
              },
            },
          },
        },
      },
    },
  },
  components: {
    schemas: {
      Task: {
        type: 'object',
        properties: {
          id: { type: 'integer', description: 'Auto-incrementing unique task ID (PostgreSQL SERIAL)', example: 1 },
          title: { type: 'string', description: 'Task title', example: 'Buy groceries' },
          done: { type: 'boolean', description: 'Task completion status', example: false },
        },
        required: ['id', 'title', 'done'],
      },
      CreateTask: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Task title', example: 'Buy groceries' },
        },
        required: ['title'],
      },
      UpdateTask: {
        type: 'object',
        properties: {
          title: { type: 'string', description: 'Task title', example: 'Finish Node.js project' },
          done: { type: 'boolean', description: 'Task completion status', example: true },
        },
        required: ['title', 'done'],
      },
      ErrorResponse: {
        type: 'object',
        properties: {
          error: { type: 'string', example: 'task 1 not found' },
          missing: {
            type: 'array',
            items: { type: 'string' },
            example: ['title'],
          },
          unexpected: {
            type: 'array',
            items: { type: 'string' },
          },
        },
        required: ['error'],
      },
    },
  },
};
