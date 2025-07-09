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

**High-Level Goal:** Transition the BuildBoard mobile app from a standalone, local-state-driven application to a fully-featured client for the backend API. This involves implementing user authentication, replacing all local data management with API calls, and updating the UI to handle asynchronous operations.

---

#### **Phase 1: Foundation - API Client & Authentication**

**Objective:** To establish a robust and secure communication channel with the backend and implement the complete user authentication flow.

*   **Step 1.1: API Client Setup**
    *   **Action:** Introduce `axios` to the frontend project for making HTTP requests.
    *   **Implementation:** Create a centralized API client module at `frontend/src/api/client.js`. This module will export a pre-configured `axios` instance with the backend's base URL (`http://localhost:3000` for development).
    *   **Key Feature:** Implement an `axios` request interceptor in this client. This interceptor will automatically retrieve the user's JWT from secure storage and attach it to the `Authorization: Bearer <token>` header for all authenticated requests.

*   **Step 1.2: Secure Token Management**
    *   **Action:** Add the `expo-secure-store` library to the project.
    *   **Implementation:** Create a new utility module, `frontend/src/utils/authStorage.js`. This module will provide simple, promise-based functions for `storeToken(token)`, `getToken()`, and `removeToken()`, abstracting the direct use of `expo-secure-store`.

*   **Step 1.3: Authentication State & Logic**
    *   **Action:** Create a new `AuthContext` to manage global authentication state.
    *   **Implementation:**
        *   Create `frontend/src/context/AuthContext.js`. This context will provide the user's authentication status (`isAuthenticated`, `user`, `token`), loading and error states, and core authentication functions.
        *   The context will expose a `useAuth` hook, which will provide access to:
            *   `login(email, password)`: Calls the `POST /auth/login` endpoint. On success, it will store the token using `authStorage.js` and update the context's state.
            *   `register(email, password)`: Calls `POST /auth/register`.
            *   `logout()`: Clears the token from storage and resets the authentication state.
            *   `checkAuthState()`: An initialization function that runs on app startup to check for a stored token and automatically log the user in.

*   **Step 1.4: UI for Authentication**
    *   **Action:** Create the necessary screens for user login and registration.
    *   **Implementation:**
        *   Develop two new screen components: `frontend/src/screens/Auth/LoginScreen.js` and `frontend/src/screens/Auth/RegisterScreen.js`.
        *   These screens will feature simple forms and will use the `useAuth` hook to handle user actions.

*   **Step 1.5: Conditional Navigation**
    *   **Action:** Rework the app's navigation to be auth-aware.
    *   **Implementation:** Modify `frontend/src/navigation/AppNavigator.js` to consume the `AuthContext`. It will conditionally render either an `AuthNavigator` stack (for the Login and Register screens) or the main `TabNavigator` based on the `isAuthenticated` state.

---

#### **Phase 2: Data Migration - Builds**

**Objective:** To replace the frontend's local build management with live data from the backend API.

*   **Step 2.1: Builds API Service**
    *   **Action:** Create a dedicated service for all build-related API interactions.
    *   **Implementation:** Create `frontend/src/api/builds.js`. This module will use the configured `axios` client to export functions like `getMyBuilds()`, `getGalleryBuilds()`, `createBuild(buildData)`, `updateBuild(id, buildData)`, and `deleteBuild(id)`.

*   **Step 2.2: Refactor the BuildLogContext**
    *   **Action:** Overhaul the existing `BuildLogContext.js` to be a provider for backend data.
    *   **Implementation:**
        *   The context will no longer store the builds array. Its state will now focus on managing `isLoading` and `error` states for build-related operations.
        *   Each function within the context (`getBuildLogs`, `addBuildLog`, etc.) will be rewritten to call the corresponding function from the `builds.js` API service. This will involve handling promises and updating the loading/error state accordingly.

*   **Step 2.3: Update UI for Asynchronous Operations**
    *   **Action:** Adapt the UI screens to handle the new asynchronous nature of data fetching.
    *   **Implementation:** Modify `BuildLogListScreen.js`, `GalleryScreen.js`, and `BuildLogDetailScreen.js` to display loading indicators (e.g., `<ActivityIndicator />`) while data is being fetched and to show user-friendly error messages if an API call fails.

---

#### **Phase 3: E2E Test Suite Overhaul**

**Objective:** To update the Maestro E2E test suite to work with the new authenticated, backend-driven application.

*   **Step 3.1: Implement an Authentication Flow**
    *   **Action:** Create a reusable login flow for all tests.
    *   **Implementation:**
        *   A new helper flow, `helpers/login.yml`, will be created to handle navigating to the login screen and entering credentials for a dedicated test user.
        *   The main `helpers/init.yml` flow will be updated to call `login.yml` after the app launches, a new test user will be created before the test run, and the test user will be deleted after the test run.

*   **Step 3.2: Adapt Test Data Setup and Teardown**
    *   **Action:** Shift test data management from UI interactions to direct API calls for speed and reliability.
    *   **Implementation:**
        *   The `helpers/setup.yml` flow will be modified to use `curl` or a similar tool to make a `POST` request to the `/builds` endpoint to create test data.
        *   The `helpers/delete_by_title.yml` flow will be updated to make an API call to `DELETE /builds/:id`.

*   **Step 3.3: Update Assertions**
    *   **Action:** Modify test assertions to validate against data that is now being fetched from the live backend.
    *   **Implementation:** Review and update all `assertVisible` and `assertNotVisible` commands in the test flows to match the expected state of the UI when populated with backend data.

---

## 4. How This Architecture Supports Future Goals

- **Upvoting/Filtering:** The relational SQL structure makes adding an `upvotes` table with user and build IDs straightforward. Complex filtering and sorting can be handled efficiently by the database.
- **Premium Users:** A `role` or `subscription_status` field can be easily added to the `User` model. The `AuthGuard` can be extended to check for these roles.
- **Build History:** PostgreSQL and Prisma can support versioning patterns. We could create a `BuildHistory` table that logs changes, or use more advanced database features.
- **User Suggestions/Inventory:** These are simply new tables (`SuggestedPart`, `InventoryItem`) with relationships to the `User` model. The modular nature of NestJS means these can be added as new, self-contained modules without disrupting existing code.
- **Additions:**
  - **Group Buys:** This complex feature would require significant new work (e.g., `PaymentsModule`, `OrdersModule`, integration with a provider like Stripe), but the modular architecture ensures it can be added without refactoring the core application.
  - **AI Features (Part Recognition, etc.):** These would likely be external microservices. The NestJS backend would act as a gateway, communicating with these services via API calls, isolating the main application from the complexity of the ML models. The architecture fully supports this pattern.
