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
│   │   ├── dto/            # Data Transfer Objects for user endpoints.
│   │   ├── users.controller.ts  # User profile and settings endpoints.
│   │   ├── users.service.ts     # Business logic for user operations.
│   │   └── users.*.spec.ts      # Unit tests for users module.
│   ├── builds/             # Builds module for keyboard build management.
│   │   ├── dto/            # Data Transfer Objects for build endpoints.
│   │   ├── builds.controller.ts # CRUD operations and gallery endpoints.
│   │   ├── builds.service.ts    # Business logic including voting and pagination.
│   │   └── builds.*.spec.ts     # Unit tests for builds module.
│   ├── utils/              # Utility services and helpers.
│   │   ├── username-generator.service.ts  # Generates unique usernames.
│   │   └── *.spec.ts       # Unit tests for utility services.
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
    The backend requires a `.env` file for configuration. Copy the example file to create your local development and test environment files. From the `backend/` directory, run:
    ```sh
    cp .env.example .env
    cp .env.example .env.test
    ```

2.  **Add Environment Variables:**
    Open the newly created `.env` file. The `DATABASE_URL` is already configured for Docker, but you must generate a unique `JWT_SECRET`. You can use the following command to generate a secure, random key:
    ```sh
    openssl rand -hex 32
    ```
    Replace `"YOUR_SECRET_HERE"` in your `.env` file with the generated key.
    
    Next, open `.env.test` and update its `DATABASE_URL` to point to the test database. Because the tests are run from your host machine (not inside a Docker container), you must use `localhost` as the hostname.

    ```
    DATABASE_URL="postgresql://user:password@localhost:5432/buildboard_test?schema=public"
    ```
    It is safe to use the same `JWT_SECRET` in both files for local development.

#### A Note on Docker Networking: `db` vs. `localhost`
You'll notice the `DATABASE_URL` uses `db` in the main `.env` file but `localhost` in the `.env.test` file.
- **`db`**: This is the service name from `docker-compose.yml`. It's used for container-to-container communication. Your running `backend` app uses this to find the database container.
- **`localhost`**: This is used when running a process on your local machine (the "host") that needs to connect to a service inside a Docker container. Our E2E tests run on the host, so they use `localhost` to connect to the database port that Docker has exposed.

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

    ```sh
    npx dotenv -e .env.test -- npx --prefix backend prisma migrate dev --name test-init
    ```
    For the E2E test db initialization.

### Seeding the Database

The project includes a seed script to populate the database with initial catalog data.

-   **Seed Script:** `backend/utils/seed.ts`
-   **Command:** `npm run db:seed`

To run the seed script locally, ensure your `.env` file's `DATABASE_URL` points to your local or Dockerized database. The seed script is intentionally not part of the Docker build process and should be run manually as needed.

## 6. Authentication Flow

Authentication is handled via JWTs.

1.  **Registration (`POST /auth/register`):** A user provides an email and password. The password is securely hashed using `bcrypt` before being stored in the `User` table.
2.  **Login (`POST /auth/login`):** A user provides their credentials. The service validates the password against the stored hash. If successful, it generates and returns a JWT `access_token`.
3.  **Protected Routes:** Endpoints that require authentication are protected by the `JwtAuthGuard`. This guard inspects the `Authorization: Bearer <token>` header of incoming requests.
4.  **Token Validation:** The `JwtStrategy` validates the token's signature and expiration. If valid, it extracts the user's payload (`userId`, `email`) and attaches it to the request object, making it available in the controller.

## 7. Current API Endpoints

### Authentication Endpoints
-   `POST /auth/register`: Creates a new user with email, password, and auto-generated username.
-   `POST /auth/login`: Authenticates a user and returns a JWT.

### User Profile & Settings Endpoints
-   `GET /users/me`: **(Protected)** Returns the profile of the currently logged-in user including username and profilePicture.
-   `PATCH /users/profile`: **(Protected)** Updates user profile information (username, profilePicture).
-   `PATCH /users/password`: **(Protected)** Changes user password with current password verification.

### System Endpoints
-   `GET /health`: A simple, unauthenticated endpoint to check if the service is running.

### Builds API

The `/builds` endpoints provide full CRUD (Create, Read, Update, Delete) functionality for managing a user's keyboard builds. All endpoints are protected and require a valid JWT `access_token`.

-   `POST /builds`: **(Protected)** Creates a new build for the logged-in user.
    -   **Body:** `{ "name": "My First Build", "description": "Details about the build..." }`
-   `GET /builds`: **(Protected)** Retrieves a list of all builds created by the logged-in user.
-   `GET /builds/gallery`: **(Public)** Retrieves a paginated list of all builds from all users, for public display with advanced sorting options.
-   `GET /builds/:id`: **(Protected)** Retrieves a single build by its ID. The API ensures the build belongs to the logged-in user.
-   `PATCH /builds/:id`: **(Protected)** Updates a build's details. The API ensures the build belongs to the logged-in user.
-   `DELETE /builds/:id`: **(Protected)** Deletes a build. The API ensures the build belongs to the logged-in user.
-   `POST /builds/:id/vote`: **(Protected)** Toggles a vote for a build (adds vote if not voted, removes vote if already voted).

#### Gallery Endpoint Advanced Features

The `/builds/gallery` endpoint implements cursor-based pagination with multiple sorting options for optimal performance and user experience:

**Query Parameters:**
-   `sort` (string, optional, default: 'newest'): Sorting method for results
    -   `'newest'`: Sorts by creation date (newest first)
    -   `'top'`: Sorts by vote count (highest voted first)
    -   `'trending'`: Sorts by trending algorithm (currently same as newest)
-   `limit` (number, optional, default: 10, max: 100): Number of results per page
-   `cursor` (string, optional): Pagination cursor for fetching next page

**Response Format:**
```json
{
  "builds": [
    {
      "id": 1,
      "name": "My Build",
      "voteCount": 15,
      "isVotedByUser": true,
      "user": {
        "id": 2,
        "username": "SwiftRaven42",
        "profilePicture": null,
        "support": true,
        "buildCount": 5,
        "joinTier": "1000+",
        "isFirstUser": true
      }
    }
  ],
  "pagination": {
    "limit": 10,
    "totalCount": 150,
    "hasNextPage": true,
    "cursor": "eyJpZCI6MX0="
  }
}
```

**Example Usage:**
-   `GET /builds/gallery?sort=top&limit=20`
-   `GET /builds/gallery?sort=newest&cursor=eyJpZCI6MX0=`
-   `GET /builds/gallery?sort=trending&limit=5`

**Cursor Pagination Implementation:**
-   **Newest/Trending Sort:** Uses simple ID-based cursor (`"12"`)
-   **Top Sort:** Uses composite cursor (`"15:12"` for voteCount:id)
-   Provides consistent, efficient pagination without offset-based performance issues
-   Handles real-time data changes gracefully (no duplicate or skipped results)

### Catalog API

The Catalog API provides a set of public, read-only endpoints for browsing the component catalog. All endpoints share the same set of query parameters for searching and pagination.

**Common Query Parameters:**

-   `search` (string, optional): Filters items by name (case-insensitive, prefix search).
-   `skip` (number, optional, default: 0): Skips the specified number of results for pagination.
-   `limit` (number, optional, default: 20, max: 100): Limits the number of results returned.

**Endpoints:**

-   `GET /cases`: Retrieves a list of keyboard cases.
-   `GET /pcbs`: Retrieves a list of keyboard PCBs.
-   `GET /plates`: Retrieves a list of keyboard plates.
-   `GET /stabilizers`: Retrieves a list of keyboard stabilizers.
-   `GET /switches`: Retrieves a list of keyboard switches.
-   `GET /keycaps`: Retrieves a list of keyboard keycaps.

**Example Usage:**

-   `GET /cases?search=Tofu`
-   `GET /pcbs?limit=10&skip=20`
-   `curl "http://localhost:3000/switches?search=Gateron"`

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

## 9. Verifying Database Isolation

To build confidence that the E2E tests do not interfere with your local development database, you can perform the following steps. This demonstrates that the `buildboard` and `buildboard_test` databases are completely separate.

All commands are run from the project's root directory.

1.  **Start with a Clean Slate:**
    Restart your Docker services to ensure no old data persists.
    ```sh
    docker-compose down && docker-compose up -d
    ```

2.  **Check the Development Database:**
    It should be empty.
    ```sh
    docker-compose exec db psql -U user -d buildboard -c 'SELECT id, email FROM "User";'
    # Expected output: (0 rows)
    ```

3.  **Create a User in the Development Environment:**
    Use `curl` to register a new user directly against the running API.
    ```sh
    curl -s -i -X POST -H "Content-Type: application/json" -d '{"email": "dev-user@example.com", "password": "password123"}' http://localhost:3000/auth/register
    ```

4.  **Verify the User Was Created:**
    Check the development database again. The new user should appear.
    ```sh
    docker-compose exec db psql -U user -d buildboard -c 'SELECT id, email FROM "User";'
    # Expected output: (1 row) containing dev-user@example.com
    ```

5.  **Run the E2E Test Suite:**
    This process connects to and wipes the *test* database (`buildboard_test`).
    ```sh
    cd backend && npm run test:e2e
    ```

6.  **Final Confirmation:**
    Check the development database one last time. The user `dev-user@example.com` should still be present, proving the test suite did not affect it.
    ```sh
    docker-compose exec db psql -U user -d buildboard -c 'SELECT id, email FROM "User";'
    # Expected output: (1 row) containing dev-user@example.com
    ```

## 10. Settings Feature Implementation

### 10.1. Database Schema Updates
The User model was extended with new fields:
- `username`: A unique, auto-generated identifier displayed to users
- `profilePicture`: Optional field for future profile customization

### 10.2. API Endpoints Details

#### User Profile Management
- **GET /users/me**: Returns complete user profile including username
- **PATCH /users/profile**: Updates username and profilePicture with validation
- **PATCH /users/password**: Secure password change with current password verification

#### Username Generation Service
A dedicated service (`username-generator.service.ts`) generates unique usernames:
- Format: `CapitalizedWord + CapitalizedWord + RandomNumber` (e.g., "SwiftRaven42")
- Ensures uniqueness by checking database conflicts
- Uses curated word lists for better readability

#### Data Transfer Objects (DTOs)
- `UpdateProfileDto`: Validates profile update requests
- `ChangePasswordDto`: Validates password change requests with current password verification

### 10.3. Comprehensive Testing Coverage

#### Backend Testing
1. **Unit Tests**:
   - Users service tests (`users.service.spec.ts`): Profile management and password changes
   - Username generator tests (`username-generator.service.spec.ts`): Username generation and validation
   - Enhanced controller tests (`users.controller.spec.ts`): All Settings endpoints
   - Builds service tests (`builds.service.spec.ts`): CRUD operations, voting system, and cursor pagination
   - Builds controller tests (`builds.controller.spec.ts`): Gallery endpoints with sorting and pagination

2. **Integration Tests**:
   - End-to-end API testing (`test/users.e2e-spec.ts`)
   - Complete user profile management workflow
   - Authentication and authorization validation
   - Builds end-to-end testing (`test/builds.e2e-spec.ts`)
   - Gallery pagination and voting workflow testing

#### Test Infrastructure
- Separate test database (`buildboard_test`) for isolated testing
- Comprehensive mocking strategies for unit tests
- Database cleanup and setup for E2E tests

### 10.4. Security Considerations
- Password hashing with bcrypt for secure storage
- Current password verification for password changes
- JWT-based authentication for all protected endpoints
- Input validation and sanitization for all user inputs
- Unique constraints on username to prevent conflicts

### 10.5. Database Migration Strategy
Database schema changes were implemented through Prisma migrations:
- Added username and profilePicture fields to User table
- Applied migrations to both development and test databases
- Generated unique usernames for existing users during migration

## 11. Gallery and Voting System Implementation

### 11.1. Voting System Architecture
The voting system allows users to vote on builds in the gallery with the following features:
- **Toggle Voting**: Users can add or remove votes with a single endpoint
- **Real-time Vote Counts**: Vote counts are stored directly on the Build model for performance
- **Atomic Operations**: Uses Prisma transactions to ensure data consistency
- **Cascade Deletion**: Votes are automatically cleaned up when builds are deleted

#### Database Schema
- **Vote Model**: Links users to builds with a composite unique constraint
- **Build.voteCount**: Denormalized field for efficient sorting and display
- **Cascade Relationships**: Ensures referential integrity

#### API Implementation
- `POST /builds/:id/vote`: Toggles vote status (add/remove) atomically
- Returns current vote status: `{ "voted": true/false, "message": "Vote added/removed" }`
- Uses database transactions to maintain consistency between Vote records and Build.voteCount

### 11.2. Cursor-Based Pagination System
Implemented advanced cursor-based pagination to replace offset-based pagination for better performance and user experience:

#### Benefits Over Offset Pagination
- **Performance**: No performance degradation with large datasets
- **Consistency**: No duplicate or missing results when data changes
- **Real-time Safe**: Handles concurrent data modifications gracefully
- **Scalability**: Efficient at any page depth

#### Implementation Details
- **Simple Cursors**: For ID-based sorting (newest, trending) - uses build ID as cursor
- **Composite Cursors**: For vote-based sorting (top) - uses "voteCount:id" format
- **Stateless**: Each cursor contains all information needed for the next query
- **Backward Compatible**: Gracefully handles missing or invalid cursors

#### Sorting Algorithms
1. **Newest**: Orders by creation time (ID descending) - most recent builds first
2. **Top**: Orders by vote count descending, then ID descending for ties
3. **Trending**: Currently implements same logic as newest (extensible for future algorithms)

### 11.3. User Profile Enhancements in Gallery
The gallery response includes enriched user profile information:
- **Join Tiers**: Categorizes users by account age (3+, 10+, 50+, 100+, 200+, 500+, 1000+ days)
- **First User Status**: Special status for users who joined before 2025-09-30
- **Build Count**: Total number of builds created by each user
- **Support Status**: Indicates if user has support/premium status

### 11.4. Authentication Integration
- **Optional Authentication**: Gallery works for both authenticated and anonymous users
- **Vote Status**: Authenticated users see their personal vote status on each build
- **Personal Voting**: Only authenticated users can vote on builds
- **User Context**: Vote toggles are personalized per authenticated user

---
This document will be updated as the project evolves.
