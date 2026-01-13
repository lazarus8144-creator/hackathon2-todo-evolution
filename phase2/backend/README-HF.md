---
title: Todo Backend API
emoji: ✅
colorFrom: blue
colorTo: green
sdk: docker
pinned: false
license: mit
app_port: 7860
---

# Todo Backend API

Production-grade multi-user Todo backend with JWT authentication.

## API Endpoints

- `POST /api/v1/auth/signup` - Register new user
- `POST /api/v1/auth/login` - Login and get JWT token
- `GET /api/v1/tasks` - List tasks (requires auth)
- `POST /api/v1/tasks` - Create task (requires auth)
- `GET /api/v1/tasks/{id}` - Get task (requires auth)
- `PATCH /api/v1/tasks/{id}` - Update task (requires auth)
- `DELETE /api/v1/tasks/{id}` - Delete task (requires auth)

## Docs

Visit `/docs` for Swagger UI documentation.
