# LibraryApp (Clean Architecture + NestJS + Prisma + Docker)

## Endpoints
### Authors
- GET /authors
- POST /authors
- GET /authors/:id
- PUT /authors/:id
- DELETE /authors/:id
- GET /authors/:id/books

### Books
- GET /books  (incluye autor)
- POST /books
- GET /books/:id
- PUT /books/:id
- DELETE /books/:id
- GET /books/:id/author

### Health
- GET /health -> {"status":"ok"}

Swagger -> http://localhost:3000/api
Run -> docker compose up --build
Migrations -> docker compose exec backend sh -lc "npx prisma migrate deploy || npx prisma migrate dev --name init"
