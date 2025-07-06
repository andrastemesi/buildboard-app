# BuildBoard Backend: Project Knowledge Base

This document provides a comprehensive overview of the BuildBoard backend, its architecture, and development practices. It is intended to help new engineers quickly onboard and contribute to the project.

## 1. Overview

The BuildBoard backend is a [NestJS](https://nestjs.com/) application that provides a RESTful API for the BuildBoard mobile app. Its primary responsibilities are managing user data, authentication, and the core "build log" data for mechanical keyboard builds.

The backend is designed to be scalable, maintainable, and easy to develop, thanks to its modular architecture and modern tooling.

## 2. Technology Stack

The backend is built with a carefully selected set of modern, robust technologies:

-   **Backend Framework:** **NestJS (v11)**
    -   **Why:** A progressive Node.js framework using TypeScript that enforces a structured, modular architecture. It simplifies building efficient, reliable, and scalable server-side applications. Its use of TypeScript aligns perfectly with the frontend stack.

-   **Database:** **PostgreSQL (v13)**
    -   **Why:** A powerful, open-source, and highly reliable relational database. The application's data is inherently relational (users have builds, builds have components), making PostgreSQL an ideal choice for data integrity and complex queries.

-   **ORM (Object-Relational Mapping):** **Prisma (v6)**
    -   **Why:** A next-generation ORM that provides a type-safe database client. We define our data model in a declarative `schema.prisma` file, and Prisma generates a client that makes database access simple, intuitive, and less error-prone.

-   **Authentication:** **JWT (JSON Web Tokens)**
    -   **Why:** A stateless and secure standard for authentication. The implementation uses `passport.js` with a `passport-jwt` strategy. This provides a solid foundation that can be extended with other strategies (e.g., OAuth) in the future.

-   **Containerization:** **Docker & Docker Compose**
    -   **Why:** To ensure a consistent, isolated, and reproducible development environment. The entire backend, including the database, runs in Docker containers. This simplifies setup to a single command (`docker-compose up`) and eliminates "it works on my machine" issues.

## 3. Project Structure

The `backend/` directory contains all backend-related code:

```
backend/
├── prisma/
│   ├── schema.prisma       # The heart of our data model. All DB models are defined here.
│   └── migrations/         # Directory containing all historical DB migration files.
├── src/
│   ├── auth/               # Authentication module (controller, service, JWT strategy).
│   ├── users/              # Users module (controller, service for user-related actions).
│   ├── prisma/             # Reusable Prisma client service module.
│   ├── app.module.ts       # The root module of the application.
│   └── main.ts             # The application entry point.
├── .env                    # Local environment variables (NEVER commit this file).
├── Dockerfile              # Instructions for building the backend Docker image.
└── package.json            # Node.js dependencies and project scripts.
```

## 4. Getting Started: Local Development

The entire development environment is managed by Docker Compose.

### Prerequisites

-   Docker
-   Docker Compose

### Steps to Run the Backend

1.  **Create the Environment File:**
    The backend requires a `.env` file for configuration. Create a file named `.env` inside the `backend/` directory.

2.  **Add Environment Variables:**
    Copy the following content into `backend/.env`. The `DATABASE_URL` is configured to work with Docker Compose networking, and the `JWT_SECRET` is a securely generated key.

    ```bash
    DATABASE_URL="postgresql://user:password@db:5432/buildboard?schema=public"
    JWT_SECRET=1233a7d118d767a6af9ece9e7a99f0eba1d5fca9d22d5d7242fc5490eb616f77
    ```

3.  **Start the Services:**
    From the project's root directory (the one containing `docker-compose.yml`), run:

    ```sh
    docker-compose up -d --build
    ```

    This command will:
    -   Build the `backend` Docker image based on the `Dockerfile`.
    -   Start the `backend` and `db` (PostgreSQL) services in detached mode.
    -   The backend will be available at `http://localhost:3000`.

4.  **Run Initial Database Migration:**
    The first time you set up the project, you need to create the tables in the database. Run the following command from the project root:

    ```sh
    npx --prefix backend prisma migrate dev --name init
    ```
    This command applies all pending migrations defined in `backend/prisma/migrations` to the Dockerized database.

## 5. Database Migrations with Prisma

Any change to the data model in `prisma/schema.prisma` requires a new database migration.

1.  **Modify the Schema:** Make your changes to the `backend/prisma/schema.prisma` file (e.g., add a new field or a new model).

2.  **Create a New Migration:** Run the following command from the project root. Replace `your-migration-name` with a short, descriptive name for your change.

    ```sh
    npx --prefix backend prisma migrate dev --name your-migration-name
    ```
    Prisma will create a new SQL migration file and apply it to your development database automatically.

## 6. Authentication Flow

Authentication is handled via JWTs.

1.  **Registration (`POST /auth/register`):** A user provides an email and password. The password is securely hashed using `bcrypt` before being stored in the `User` table.
2.  **Login (`POST /auth/login`):** A user provides their credentials. The service validates the password against the stored hash. If successful, it generates and returns a JWT `access_token`.
3.  **Protected Routes:** Endpoints that require authentication are protected by the `JwtAuthGuard`. This guard inspects the `Authorization: Bearer <token>` header of incoming requests.
4.  **Token Validation:** The `JwtStrategy` validates the token's signature and expiration. If valid, it extracts the user's payload (`userId`, `email`) and attaches it to the request object, making it available in the controller.

## 7. Current API Endpoints

-   `POST /auth/register`: Creates a new user.
-   `POST /auth/login`: Authenticates a user and returns a JWT.
-   `GET /users/me`: **(Protected)** Returns the profile of the currently logged-in user.
-   `GET /health`: A simple, unauthenticated endpoint to check if the service is running.

### Builds API

The `/builds` endpoints provide full CRUD (Create, Read, Update, Delete) functionality for managing a user's keyboard builds. All endpoints are protected and require a valid JWT `access_token`.

-   `POST /builds`: **(Protected)** Creates a new build for the logged-in user.
    -   **Body:** `{ "name": "My First Build", "description": "Details about the build..." }`
-   `GET /builds`: **(Protected)** Retrieves a list of all builds created by the logged-in user.
-   `GET /builds/:id`: **(Protected)** Retrieves a single build by its ID. The API ensures the build belongs to the logged-in user.
-   `PATCH /builds/:id`: **(Protected)** Updates a build's details. The API ensures the build belongs to the logged-in user.
-   `DELETE /builds/:id`: **(Protected)** Deletes a build. The API ensures the build belongs to the logged-in user.

## 8. Common Development Commands

All commands should be run from the project's root directory.

-   **Start all services (detached mode):**
    ```sh
    docker-compose up -d
    ```
    This is the most common command to start the `backend` and `db` services. The `-d` flag runs them in the background.

-   **Start and rebuild all services:**
    ```sh
    docker-compose up -d --build
    ```
    Use this after you've made changes to the `Dockerfile` or want to ensure you have the latest code built into the image.

-   **Stop all services:**
    ```sh
    docker-compose down
    ```
    This stops and removes the running containers defined in `docker-compose.yml`.

-   **View logs:**
    ```sh
    docker-compose logs -f
    ```
    This command streams the logs from all running services. To view logs for a specific service (e.g., the backend), use `docker-compose logs -f backend`.

-   **Rebuild images without starting:**
    ```sh
    docker-compose build
    ```
    This is useful if you only want to build the Docker images and not start the containers.

-   **Run a command inside a service container:**
    ```sh
    docker-compose exec backend <command>
    ```
    This allows you to run a one-off command inside the `backend` container. For example, to open a shell inside the container, you would run:
    ```sh
    docker-compose exec backend sh
    ```

---
This document will be updated as the project evolves. 