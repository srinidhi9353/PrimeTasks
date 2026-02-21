const swaggerDocument = {
    openapi: "3.0.0",
    info: {
        title: "Prime Backend API",
        version: "1.0.0",
        description: "REST API for Prime Backend Assignment — Auth & Tasks",
    },
    servers: [{ url: "http://localhost:5000/api/v1" }],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
            },
        },
    },
    security: [{ bearerAuth: [] }],
    paths: {
        "/auth/register": {
            post: {
                tags: ["Auth"],
                summary: "Register a new user",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                required: ["name", "email", "password"],
                                properties: {
                                    name: { type: "string", example: "John Doe" },
                                    email: { type: "string", example: "john@example.com" },
                                    password: { type: "string", example: "secret123" },
                                },
                            },
                        },
                    },
                },
                responses: {
                    201: { description: "User registered successfully" },
                    400: { description: "Validation error" },
                },
            },
        },
        "/auth/login": {
            post: {
                tags: ["Auth"],
                summary: "Login and receive JWT",
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                required: ["email", "password"],
                                properties: {
                                    email: { type: "string", example: "john@example.com" },
                                    password: { type: "string", example: "secret123" },
                                },
                            },
                        },
                    },
                },
                responses: {
                    200: { description: "JWT token returned" },
                    400: { description: "Invalid credentials" },
                },
            },
        },
        "/tasks": {
            get: {
                tags: ["Tasks"],
                summary: "Get all tasks for authenticated user",
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { description: "List of tasks" },
                    401: { description: "Unauthorized" },
                },
            },
            post: {
                tags: ["Tasks"],
                summary: "Create a new task",
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    title: { type: "string", example: "Finish assignment" },
                                    description: { type: "string", example: "Complete by tomorrow" },
                                },
                            },
                        },
                    },
                },
                responses: {
                    201: { description: "Task created" },
                    401: { description: "Unauthorized" },
                },
            },
        },
        "/tasks/{id}": {
            put: {
                tags: ["Tasks"],
                summary: "Update a task by ID",
                security: [{ bearerAuth: [] }],
                parameters: [
                    { name: "id", in: "path", required: true, schema: { type: "string" } },
                ],
                requestBody: {
                    content: {
                        "application/json": {
                            schema: {
                                type: "object",
                                properties: {
                                    title: { type: "string" },
                                    description: { type: "string" },
                                    completed: { type: "boolean" },
                                },
                            },
                        },
                    },
                },
                responses: {
                    200: { description: "Task updated" },
                    401: { description: "Unauthorized" },
                },
            },
            delete: {
                tags: ["Tasks"],
                summary: "Delete a task by ID",
                security: [{ bearerAuth: [] }],
                parameters: [
                    { name: "id", in: "path", required: true, schema: { type: "string" } },
                ],
                responses: {
                    200: { description: "Task deleted" },
                    401: { description: "Unauthorized" },
                },
            },
        },
    },
};

module.exports = swaggerDocument;
