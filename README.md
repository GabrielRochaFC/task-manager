# Task Manager

This project was developed as part of the **Fullstack** course at [Rocketseat](https://rocketseat.com.br). It is a RESTful API for managing tasks, teams, and users, focusing on authentication, authorization, and database management using Node.js and TypeScript.

## Features

- User registration and authentication (JWT)
- Team creation and management
- Add and remove team members
- Task CRUD (Create, Read, Update, Delete)
- Role-based access control (ADMIN, MEMBER)
- Task status history

## Tech Stack

- [Node.js](https://nodejs.org/)
- [TypeScript](https://www.typescriptlang.org/)
- [Express](https://expressjs.com/)
- [Prisma ORM](https://www.prisma.io/)
- [PostgreSQL](https://www.postgresql.org/)
- [Zod](https://zod.dev/) (validation)
- [JWT](https://jwt.io/) (authentication)
- [bcrypt](https://github.com/kelektiv/node.bcrypt.js) (password hashing)
- [Docker Compose](https://docs.docker.com/compose/) (database)

## Project Structure

```
.
├── src/
│   ├── app.ts
│   ├── server.ts
│   ├── env.ts
│   ├── configs/
│   ├── controllers/
│   ├── database/
│   ├── middlewares/
│   ├── routes/
│   ├── types/
│   └── utils/
├── prisma/
│   ├── schema.prisma
│   └── migrations/
├── generated/
│   └── prisma/
├── package.json
├── tsconfig.json
├── docker-compose.yml
├── .env-example
└── .gitignore
```

## Getting Started

1. **Clone the repository and install dependencies:**

   ```sh
   git clone <repository-url>
   cd task-manager
   npm install
   ```

2. **Configure environment variables:**

   - Copy `.env.example` to `.env` and fill in the required values.

3. **Start the database with Docker Compose:**

   ```sh
   docker-compose up -d
   ```

4. **Run Prisma migrations:**

   ```sh
   npx prisma migrate dev
   ```

5. **Start the development server:**

   ```sh
   npm run dev
   ```

6. The API will be available at `http://localhost:3333` (or the port set in your `.env`).

## Scripts

- `npm run dev`: Start the server in development mode with hot reload.

## Notes

- The project uses JWT authentication and role-based access control.
- PostgreSQL is the default database, managed via Docker.
- Prisma Client is generated automatically after migrations.

## License

This project is for educational purposes only, as part of the Rocketseat Fullstack course.

---

Rocketseat 🚀 | [rocketseat.com.br](https://rocketseat.com.br)
