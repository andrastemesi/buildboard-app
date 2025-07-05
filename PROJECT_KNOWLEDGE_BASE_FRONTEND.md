# BuildBoard Project Knowledge Base

## 1. Project Overview

**Application Name:** BuildBoard

**Purpose:** A mobile application built with React Native and Expo for mechanical keyboard enthusiasts. It allows users to document their keyboard builds (listing components like case, PCB, switches, etc.), manage their collection, and generate formatted text to easily share their builds on platforms like Reddit.

**Core User Journeys:**
- **Create a Build:** Document a new keyboard build by filling out a detailed form.
- **View Builds:** See a list of all saved builds.
- **View Build Details:** Tap on a build to see its full specifications and photos.
- **Edit a Build:** Modify the details of an existing build.
- **Delete a Build:** Remove a build from the collection.
- **Share a Build:** Generate a Reddit-compatible Markdown post for a build.

---

## 2. Technical Architecture

- **Framework:** React Native
- **Runtime:** Expo (using `expo-dev-client` for the testable build)
- **Language:** JavaScript
- **State Management:** React Context API (`src/context/BuildLogContext.js`)
- **Navigation:** React Navigation
- **E2E Testing:** Maestro

---

## 3. Key File Structure

- `src/screens/`: Contains the main application screens, organized by feature (i.e., `BuildLog`, `Gallery`, `Share`).
- `src/components/`: Contains reusable components. `Shared/` holds components used across multiple screens, like `CustomModal.js`.
- `src/context/`: Manages global state, primarily the list of build logs.
- `src/constants/`: Holds static data for the application, such as `componentsList.js`, which provides the options for the build form dropdowns.
- `e2e/`: Contains all assets for End-to-End testing.
  - `run-local-tests.sh`: The primary automation script for setting up and running the full E2E test suite locally.
  - `README.md`: Detailed documentation for the E2E testing setup.
- `.maestro/`: The root directory for all Maestro test flows.
  - `tests/`: Contains the actual, runnable test flows (e.g., `create-build.yml`).
  - `helpers/`: Contains reusable, non-runnable helper flows (e.g., `init.yml`, `setup.yml`).

---

## 4. E2E Testing Deep Dive (Maestro)

This is the most complex and important part of the project's current state.

### 4.1. Objective & Strategy

The goal was to create a robust, local E2E testing suite.
- **Test Runner:** Maestro CLI.
- **Execution Environment:** Local Android Emulator.
- **Core Strategy:** Tests must be **atomic and self-contained**. Each test flow is responsible for creating any data it needs and cleaning up after itself. This ensures tests can be run in any order and do not depend on a pre-existing state.

### 4.2. How to Run Tests

#### Automated (Recommended)
Use the provided automation script. It handles starting the emulator, launching the Metro server, running all tests, and cleaning up all processes.

```bash
# To run all tests (after an initial build)
./e2e/run-local-tests.sh

# To force a new .apk build and install before running tests
./e2e/run-local-tests.sh --rebuild
```

#### Manual
1.  **Start Emulator:** `emulator -avd <AVD_NAME> -no-snapshot-load`
2.  **Start Metro:** `npx expo start --dev-client`
3.  **Run Tests:** In a new terminal, `maestro test .maestro/tests`

### 4.3. Critical Learnings & Correct Implementation

To prevent repeating past errors, a new model must understand these key points about the Maestro setup.

#### **App Initialization is Explicit, Not Implicit**
- **The Problem:** Tests were failing because the app was not being launched before the test steps ran.
- **The Mistake:** Assuming a `config.yml` file in the root or test directory would automatically apply an `onFlowStart` hook to all test flows. This is **incorrect**.
- **The Solution:** An `init.yml` helper flow was created. **This `init.yml` flow MUST be called explicitly as the first step in every single test file** inside the `.maestro/tests/` directory. It handles `launchApp` and navigates through the Expo Dev Client menu.

#### **Every Single Flow File Needs an `appId`**
- **The Problem:** Maestro throws a "Config Section Required" error if a flow file doesn't start with a config block.
- **The Solution:** Every `.yml` file, including those in the `helpers/` directory, must begin with `appId: com.buildboard.frontend`.

#### **Structure is Crucial to Prevent Running Helpers as Tests**
- **The Problem:** `maestro test .maestro` would try to run helper flows, which would fail because they require parameters.
- **The Solution:** The `.maestro` directory is split. Runnable tests are in `.maestro/tests/` and reusable, non-runnable flows are in `.maestro/helpers/`. The test command is always `maestro test .maestro/tests`.

#### **Tests Must Be Robust to UI State**
- **The Problem:** Tests failed because elements were not on screen (due to scrolling) or were obscured by the on-screen keyboard.
- **The Solution:**
    - Use `hideKeyboard` immediately after an `inputText` command.
    - Use `scrollUntilVisible` before attempting to `tapOn` any element that might be off-screen. This applies to both the main screen and dropdown lists.

#### **Correct Maestro Command Syntax**
- **The Problem:** Tests failed due to invalid command syntax that I (the previous LLM) invented.
- **The Corrections:**
    - To clear a text field, use the `eraseText` command. The command `clearText` does not exist.
    - To type into a specific field, you must first `tapOn` the field to give it focus, then use `inputText`. You cannot combine `inputText` with a selector in the same command block.
    - The `scrollUntilVisible` command does **not** have a `scrollable` property to target nested scroll views. It scrolls the main view hierarchy.

### 4.4 Final Flow Structure
- `helpers/init.yml`: Launches the app. Called by every test.
- `helpers/setup.yml`: Creates a build with a parameterized title (`${BUILD_TITLE}`). Used by tests that need a pre-existing build.
- `helpers/delete_by_title.yml`: Deletes a build using a parameterized title. Used for cleanup.
- `tests/*.yml`: The four main test flows, each calling `init.yml` first, then `setup.yml` (if needed), performing its actions, and calling `delete_by_title.yml` for cleanup.

---

## 5. Project Status (as of last interaction)

- **Milestone 3 (Implement Core User Journey Tests):** Complete. The test suite is functional, robust, and well-structured.
- **Next Steps (Milestone 4):** The logical next step is to integrate this E2E test suite into a Continuous Integration (CI) pipeline using a service like GitHub Actions. 