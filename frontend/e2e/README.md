# E2E Testing with Maestro

This document outlines the setup, workflow, and current status of the End-to-End (E2E) testing suite for the BuildBoard application, using [Maestro](https://maestro.mobile.dev/).

## Current Status (July 2025)

The initial setup for E2E testing is **complete**.

- **Milestone 1 (Setup & Configuration):** Complete. Maestro is configured, `testID`s have been added to key components, and the project is ready for testing.
- **Milestone 2 (Testable Build):** Complete. A local build workflow using EAS Build has been established. We can successfully build a testable `.apk`, deploy it to an emulator, and run a basic test flow against it.
- **Milestone 3 (Core User Journeys):** Complete. The core user journey tests (`create`, `edit`, `delete`, `share`) have been implemented and are passing reliably.

The foundational work is done, and the test suite now covers all critical user journeys. The next step is to integrate these tests into a CI pipeline.

---

## 1. Prerequisites

Before running tests, ensure the following tools are installed and configured on your system (you can also go ahead and try running the test and fix errors on the fly):

- **Node.js & npm:** [Installation Guide](https://nodejs.org/)
- **Android Studio & SDK:** Required for the Android emulator.
  - Make sure to set up the `ANDROID_HOME` environment variable.
  - [Installation Guide](https://developer.android.com/studio)
- **Maestro CLI:**
  - `curl -Ls "https://get.maestro.mobile.dev" | bash`
  - [Installation Guide](https://maestro.mobile.dev/getting-started/installing-maestro)
- **Expo EAS CLI:**
  - `npm install -g eas-cli`
  - You will need to be logged in: `eas login`

## 2. One-Time Setup

1.  **Create an Android Emulator:**
    -   Open Android Studio and go to `Tools > AVD Manager`.
    -   Create a new Virtual Device. The device used during this setup was a **Pixel 3a with API 33**.
    -   Note the AVD Name (e.g., `Pixel_3a_API_33`). You can list available AVDs with `emulator -list-avds`.

2.  **Install Project Dependencies:**
    -   From the project root, run `npm install`.

## 3. Automated Testing (Recommended)

For a simpler experience, an automation script handles the entire local testing workflow.

**Prerequisites:**
- Complete the [One-Time Setup](#2-one-time-setup).

**Run the Script**

To run all E2E tests, execute the following command from the project root (when running the script you need to be in root directory of the project because package.json is defined there).

**First-Time Run / After Native Code Changes:**

For the very first run, or after any changes to native code (e.g., installing a new library), you **must** use the `--rebuild` flag. This creates and installs a fresh test application on the emulator. 

(You need to select the host manually when opening the freshly installed apk for the first time. I am not sure how to handle that with automation. Later without the rebuild, it works completely.)

```bash
# Make the script executable (only need to do this once)
chmod +x e2e/run-local-tests.sh

# Run with a full rebuild and install
./e2e/run-local-tests.sh --rebuild
```

**Standard Test Run (JS Changes Only):**

For subsequent test runs where only JavaScript code has changed, you can run the script without the flag for a much faster start:

```bash
./e2e/run-local-tests.sh
```
The script will automatically start the emulator, run the Metro server, execute all Maestro tests, and clean up all processes afterward.

---

## 4. Manual Local Testing Workflow

Follow these steps to run the Maestro E2E tests on your local machine for debugging.

### Step 1: Start the Android Emulator

Open a terminal and run the following command, replacing the AVD name with your own if different. Running with `-no-snapshot-load` ensures a clean state.

```bash
emulator -avd Pixel_3a_API_33 -no-snapshot-load
```

### Step 2: Build and Install the App

The tests require a specific **development build** of the app. You only need to repeat this step if native code has changed.

1.  **Build the `.apk` file:**
    This command creates a local `.apk` file that includes the `expo-dev-client`.
    ```bash
    eas build --profile e2e-test --platform android --local
    ```
    This will generate an `.apk` file in the project root (e.g., `build-xxxxxxxx.apk`).

2.  **Install the App on the Emulator:**
    Make sure to uninstall any previous versions of the app first to avoid signature conflicts.
    ```bash
    # Uninstall old version (if it exists)
    adb uninstall com.buildboard.frontend

    # Install the new build (replace with your file name)
    adb install build-*.apk
    # Example: adb install build-1751231322993.apk
    ```

### Step 3: Start the Metro Development Server

The development build needs to connect to the Metro bundler to load the app's JavaScript. In a **new terminal window**, navigate to the project root and run:
```bash
npx expo start --dev-client --clear
```
Keep this terminal window open.

### Step 4: Run the Maestro Tests

Finally, in a **third terminal window**, run the Maestro tests. The test files are now organized into a `.maestro/tests` directory.

```bash
# Run a specific test flow
maestro test .maestro/tests/create-build.yml

# Or run all tests in the .maestro/tests directory
maestro test .maestro/tests
```

---

## 5. Troubleshooting

- **`AppRegistryBinding::startSurface failed` Error:** This native crash indicates the app's JavaScript bundle failed to load.
    -   **Solution:** The `babel.config.js` was incorrect. It has been fixed to use `presets: ['babel-preset-expo']`. If this error reappears, ensure the Metro server is running and the cache is clear (`--clear` flag).

- **Emulator Can't Connect to Metro:** If the app is stuck on the "Connecting to Metro" screen.
    -   **Solution:** The emulator needs a port forwarding rule to see the Metro server running on your local machine. This rule sometimes needs to be set manually.
    ```bash
    adb reverse tcp:8081 tcp:8081
    ```

---

## 6. Future Work

The following milestones outline the next steps for expanding the E2E test suite.

### Milestone 3: Implement Core User Journey Tests (Complete)

The core user journey tests have been successfully implemented and are passing. This includes the following flows:
- `create-build.yml`
- `edit-build.yml`
- `delete-build.yml`
- `share-build.yml`

### Milestone 4: CI Integration and Reporting

Once the core tests are implemented, the entire suite will be integrated into a Continuous Integration (CI) pipeline to run automatically.

-   **GitHub Actions Workflow:** Create a `.github/workflows/e2e-tests.yml` file.
-   **Automated Triggering:** Configure the workflow to run automatically on every push or pull request to the `main` branch.
-   **Test Execution on CI:** The CI job will use the `./e2e/run-local-tests.sh --rebuild` script to set up the environment and run the tests on a virtualized runner.
-   **Reporting:** Configure the workflow to upload Maestro test reports (including screenshots and logs) as build artifacts for easier debugging of failed runs.