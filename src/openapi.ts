export const openApiSpec = {
  openapi: '3.0.3',
  info: {
    title: 'Tasky API',
    version: '1.0.0',
    description: 'A simple task management application API',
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
                      example: ['/tasks'],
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
        description: 'Retrieve a list of tasks with support for filtering by completion status (`done`), searching by title keyword (`search`), and pagination (`page` & `limit`). Filters and pagination can be combined.',
        parameters: [
          {
            name: 'done',
            in: 'query',
            required: false,
            description: 'Filter tasks by completion status ("true" or "false")',
            schema: { type: 'string', enum: ['true', 'false'] },
            example: 'true',
          },
          {
            name: 'search',
            in: 'query',
            required: false,
            description: 'Search tasks by title keyword (case-insensitive substring search)',
            schema: { type: 'string' },
            example: 'Task 1',
          },
          {
            name: 'page',
            in: 'query',
            required: false,
            description: 'Page number for pagination (1-indexed)',
            schema: { type: 'integer', minimum: 1, default: 1 },
            example: 1,
          },
          {
            name: 'limit',
            in: 'query',
            required: false,
            description: 'Number of items per page',
            schema: { type: 'integer', minimum: 1, default: 10 },
            example: 10,
          },
        ],
        responses: {
          '200': {
            description: 'Successfully retrieved list of tasks (with optional pagination metadata)',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    tasks: {
                      type: 'array',
                      items: { $ref: '#/components/schemas/Task' },
                    },
                    total: { type: 'integer', description: 'Total number of matching tasks', example: 4 },
                    page: { type: 'integer', description: 'Current page number (included if page or limit requested)', example: 1 },
                    limit: { type: 'integer', description: 'Items per page (included if page or limit requested)', example: 10 },
                    totalPages: { type: 'integer', description: 'Total available pages (included if page or limit requested)', example: 1 },
                  },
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
        description: 'Update the title of an existing task.',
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
              schema: { $ref: '#/components/schemas/CreateTask' },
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
            description: 'Invalid request body',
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
          id: { type: 'integer', example: 1 },
          title: { type: 'string', example: 'Task 1' },
          done: { type: 'boolean', example: false },
        },
        required: ['id', 'title', 'done'],
      },
      CreateTask: {
        type: 'object',
        properties: {
          title: { type: 'string', example: 'Buy groceries' },
        },
        required: ['title'],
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
      },
    },
  },
};
