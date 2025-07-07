# Backend MVP Development Plan

This document outlines the proposed architecture, technology stack, and step-by-step milestones for building the backend MVP for the BuildBoard application.

## 1. Proposed Technology Stack

- **Backend Framework:** **NestJS** (a progressive Node.js framework using TypeScript).
  - **Why:** It provides a modular, scalable architecture out-of-the-box. Its use of TypeScript aligns well with the React Native ecosystem, enabling potential for shared types and interfaces. It has excellent support for technologies we'll need, like ORMs and WebSockets.

- **Database:** **PostgreSQL**
  - **Why:** The application's data is highly relational (users own builds, builds have parts). PostgreSQL is a powerful, open-source, and reliable relational database that can handle the complexity and future requirements like advanced filtering and data analysis.

- **ORM (Object-Relational Mapping):** **Prisma**
  - **Why:** Prisma is a modern, type-safe database toolkit. It allows us to define our database schema in a simple, declarative file and automatically generates a fully-typed data access client. This dramatically speeds up development and reduces runtime errors.

- **Authentication:** **JWT (JSON Web Tokens)** with email/password.
  - **Why:** This is a standard, stateless approach to authentication in modern web and mobile apps. We will design the system to easily accommodate OAuth providers (like Google) in the future, but email/password provides a solid, self-contained foundation for the MVP.

- **Containerization:** **Docker & Docker Compose**
  - **Why:** To ensure a consistent and reproducible development environment. We will use Docker to run the PostgreSQL database and the NestJS backend application in containers, making setup for any developer as simple as running one command.

## 2. High-Level Architecture

The final architecture will look like this:

```mermaid
graph TD
    subgraph Mobile Client
        A[React Native App]
    end

    subgraph Backend Server
        B[NestJS Application]
    end

    subgraph Database
        D[PostgreSQL]
    end

    A -- REST API (HTTP) --> B
    B -- Prisma Client --> D
```

## 3. MVP Implementation Milestones

Here is a step-by-step plan to build and integrate the backend MVP.

---

### Milestone 1: Backend Project Setup & Foundation

**Goal:** Create a new, containerized NestJS project that can connect to a PostgreSQL database.

- **Task 1:** Create a `backend/` directory in the project root.
- **Task 2:** Initialize a new NestJS project within `backend/`.
- **Task 3:** Create a `docker-compose.yml` file to define and run the PostgreSQL database service.
- **Task 4:** Integrate Prisma into the NestJS project and create the initial `schema.prisma` file.
- **Task 5:** Define the `User` model in the Prisma schema.
- **Task 6:** Create a simple, unauthenticated `/health` endpoint to verify that the server is running.

---

### Milestone 2: Authentication Module

**Goal:** Implement a complete, JWT-based authentication flow for users.

- **Task 1:** Create an `AuthModule` in NestJS.
- **Task 2:** Implement the user registration endpoint (`/auth/register`) which hashes the password and saves a new user to the database.
- **Task 3:** Implement the user login endpoint (`/auth/login`) which validates credentials and returns a JWT access token.
- **Task 4:** Create a NestJS `AuthGuard` that protects routes by validating the JWT from the request header.
- **Task 5:** Create a protected route (e.g., `/users/me`) that uses the `AuthGuard` to return the profile of the currently logged-in user.

---

### Milestone 3: Core "Builds" & Catalog API

**Goal:** Create the API endpoints for managing builds and viewing keyboard components.

- **Task 1:** Extend the `schema.prisma` file to include all necessary models: `Build`, `Case`, `PCB`, `Keycaps`, `Switches`, etc., and define the relationships between them.
  - **Refined Task 1.1:** The `Build` model must support both parts from the official catalog and custom user-entered parts. For each component (like `case`), the model should include two fields: a nullable foreign key to the catalog table (e.g., `caseId`) and a nullable string field for a custom value (e.g., `customCase`). For any given build, one of these will be populated and the other will be null. This allows users to enter values like "Personal 3D printed case".
- **Task 2:** Create a `BuildsModule` in NestJS.
- **Task 3:** Implement the full set of CRUD (Create, Read, Update, Delete) endpoints for builds. All endpoints must be protected by the `AuthGuard`.
  - `POST /builds`: Creates a new build, linking it to the logged-in user.
  - `GET /builds`: Gets all builds for the logged-in user ("My Keebs").
  - `GET /builds/:id`: Gets details page of the build.
  - `PUT /builds/:id`: Updates a build.
  - `DELETE /builds/:id`: Deletes a build.
- **Task 4:** Implement a public, unauthenticated endpoint `GET /gallery` that returns all builds from all users. **(COMPLETED)**
- **Task 5:** Implement read-only, public endpoints to return the catalog of parts (e.g., `GET /cases`, `GET /pcbs`). Consider that when the app is released, these endpoint will be used to show items in the dropdown menu when the user is typing. Because gathering this data is hard, I would never like to expose these databases completely, meaning a minimum one character string is needed as input, and the number of results returned should not be larger than N.

---

### Milestone 4: Frontend Integration

**Goal:** Rewire the React Native application to use the new backend instead of local state.

- **Task 1:** Create a dedicated API client/service in the frontend to handle all HTTP requests to the backend.
  - **Refined Task 1.1:** This service layer should expose custom hooks (e.g., `useAuth`, `useBuilds`) that encapsulate API calls, loading state, and error handling. This abstracts away the raw `fetch` logic from the UI components and context, and could later incorporate a caching library like React Query or SWR.
- **Task 2:** Create new `Login` and `Register` screens in the `src/screens/` directory.
- **Task 3:** Modify `AppNavigator.js` to implement a conditional stack. If the user is not authenticated, show the Login/Register screens. If authenticated, show the main `TabNavigator`.
- **Task 4:** Replace the logic in `BuildLogContext.js` entirely. All functions (`getBuildLogs`, `addBuildLog`, `deleteBuildLog`, `editBuildLog`) will now make authenticated API calls to the backend via the new service hooks.
- **Task 5:** Ensure the "My Keebs" tab (`BuildLogListScreen`) correctly fetches and displays data from the `GET /builds` endpoint.
- **Task 6:** Ensure the `GalleryScreen` correctly fetches and displays data from the `GET /gallery` endpoint.
- **Task 7:** **Update the E2E Test Suite.** The existing Maestro tests will fail after the auth and data layers are changed. This task involves rewriting the test flows (`.maestro/tests/*.yml`) to handle the new authentication flow (logging in a test user) and to assert against data fetched from the live backend. This is a critical step to ensure regressions are not introduced.

---

## 4. How This Architecture Supports Future Goals

- **Upvoting/Filtering:** The relational SQL structure makes adding an `upvotes` table with user and build IDs straightforward. Complex filtering and sorting can be handled efficiently by the database.
- **Premium Users:** A `role` or `subscription_status` field can be easily added to the `User` model. The `AuthGuard` can be extended to check for these roles.
- **Build History:** PostgreSQL and Prisma can support versioning patterns. We could create a `BuildHistory` table that logs changes, or use more advanced database features.
- **User Suggestions/Inventory:** These are simply new tables (`SuggestedPart`, `InventoryItem`) with relationships to the `User` model. The modular nature of NestJS means these can be added as new, self-contained modules without disrupting existing code.
- **Additions:**
  - **Group Buys:** This complex feature would require significant new work (e.g., `PaymentsModule`, `OrdersModule`, integration with a provider like Stripe), but the modular architecture ensures it can be added without refactoring the core application.
  - **AI Features (Part Recognition, etc.):** These would likely be external microservices. The NestJS backend would act as a gateway, communicating with these services via API calls, isolating the main application from the complexity of the ML models. The architecture fully supports this pattern.
