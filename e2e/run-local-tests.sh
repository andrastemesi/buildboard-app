#!/bin/bash

# A script to automate the setup and execution of local E2E tests.
#
# This script will:
# 1. Optionally build and install a fresh APK if the --rebuild flag is provided.
# 2. Start a specific Android emulator in the background.
# 3. Start the Expo Metro bundler in the background.
# 4. Wait for both to be ready.
# 5. Run all Maestro tests.
# 6. Clean up and shut down all background processes when done.
#
# Prerequisites:
# - The test APK must already be built and installed on the emulator.
#   (See e2e/README.md for instructions)

set -e # Exit immediately if a command exits with a non-zero status.

# --- Configuration ---
AVD_NAME="Pixel_3a_API_33"
LOG_FILE="/tmp/metro-bundler.log"
MAESTRO_LOG_FILE="/tmp/maestro-results.log"
APK_OUTPUT_PATH="e2e-build.apk" # Define a consistent output path for the build
REBUILD=false

# --- Argument Parsing ---
for arg in "$@"
do
    if [ "$arg" == "--rebuild" ]
    then
        REBUILD=true
        shift # Remove --rebuild from the list of arguments
    fi
done

# --- Cleanup Function ---
# This function will be called on script exit to ensure we don't leave
# processes running in the background.
cleanup() {
  echo ""
  echo "---"
  echo "🧹 Cleaning up background processes..."
  # The '|| true' prevents the script from exiting if the process is already gone
  if [ ! -z "$METRO_PID" ]; then
    echo "Killing Metro Bundler (PID: $METRO_PID)..."
    kill $METRO_PID || true
  fi
  if [ ! -z "$EMULATOR_PID" ]; then
    echo "Killing Emulator process..."
    # adb emu kill is the most reliable way to stop the emulator started by this script
    adb emu kill || true
  fi
  echo "Cleanup complete."
}

# The `trap` command ensures that the `cleanup` function is called when the script
# receives an EXIT signal (i.e., when it finishes or is terminated with Ctrl+C).
trap cleanup EXIT

# --- Step 0: Rebuild and Install (Optional) ---
if [ "$REBUILD" = true ] ; then
    echo "---"
    echo "🔧 --rebuild flag detected. Building and installing new APK..."

    echo "Building APK with EAS (this may take a few minutes)..."
    eas build --profile e2e-test --platform android --local --non-interactive --output "$APK_OUTPUT_PATH"

    echo "Waiting for emulator to be ready for install..."
    # Ensure emulator is running before trying to install
    emulator -avd $AVD_NAME -no-snapshot-load > /dev/null 2>&1 &
    EMULATOR_PID=$!
    adb wait-for-device

    echo "Uninstalling previous version from emulator..."
    # The '|| true' ensures that the script doesn't fail if the app is not already installed.
    adb uninstall com.buildboard.frontend || true

    echo "Installing new APK..."
    adb install "$APK_OUTPUT_PATH"

    echo "Build and installation complete."
    # Stop the emulator so the main script can start it cleanly
    adb emu kill
    # Give a moment for the process to die
    sleep 2
    EMULATOR_PID="" # Unset the PID
fi

# --- Step 1: Start Emulator ---
echo "---"
echo "🚀 Starting emulator: $AVD_NAME..."
# Start emulator in the background and capture its PID
emulator -avd $AVD_NAME -no-snapshot-load > /dev/null 2>&1 &
EMULATOR_PID=$!

echo "Waiting for emulator to boot completely..."
# Wait for the boot animation to finish
adb wait-for-device shell 'while [[ -z $(getprop init.svc.bootanim) ]]; do sleep 1; done; while [[ $(getprop init.svc.bootanim) != "stopped" ]]; do sleep 1; done'
# Extra sleep to ensure the emulator is fully booted
sleep 15
echo "Emulator is booted."

# --- Step 1.5: Free up Metro Bundler Port ---
echo "---"
echo "🌐 Checking if port 8081 is in use..."
# fuser will exit with a non-zero status if the port is free.
if fuser 8081/tcp >/dev/null 2>&1; then
    echo "Port 8081 is in use. Attempting to kill the process..."
    # The -k flag sends the SIGKILL signal.
    fuser -k 8081/tcp
    echo "Process on port 8081 killed."
    # Give a moment for the port to be released
    sleep 2
else
    echo "Port 8081 is free."
fi
# Extra sleep to ensure the port is released
sleep 5


# --- Step 2: Start Metro Bundler ---
echo "---"
echo "🚀 Starting Metro Bundler (logging to $LOG_FILE)..."
# Start the bundler, clear cache, and send its output to a log file
npx expo start --dev-client --clear > "$LOG_FILE" 2>&1 &
METRO_PID=$!

echo "Waiting for Metro Bundler to be ready (PID: $METRO_PID)..."
# Wait until the log file contains the "Metro waiting on" message.
# If it doesn't appear within the timeout, print the log and exit.
if ! timeout 120s grep -q "Waiting on" <(tail -f "$LOG_FILE" 2>/dev/null); then
    echo "---"
    echo "❌ Metro Bundler failed to start in time. Displaying logs:"
    echo "---"
    cat "$LOG_FILE"
    echo "---"
    echo "Metro Bundler failed. See logs above."
    # The script will exit here because of `set -e` and the failed `timeout`,
    # and the trap will trigger the cleanup.
    exit 1
fi
# Extra sleep to ensure the bundler is ready
sleep 15
echo "Metro Bundler is ready."

# --- Step 3: Prepare Device and Run Tests ---
echo "---"
echo "🔧 Preparing device with ADB reverse proxy..."
adb reverse tcp:8081 tcp:8081
# Extra sleep to ensure the reverse proxy is ready
sleep 5

echo "---"
echo "🏃‍♂️ Running all Maestro tests in .maestro/tests/ (logging to $MAESTRO_LOG_FILE)..."
if maestro test .maestro/tests > "$MAESTRO_LOG_FILE" 2>&1; then
  TEST_SUCCESS=true
else
  TEST_SUCCESS=false
fi

echo "---"
echo "📊 Test Results:"
cat "$MAESTRO_LOG_FILE"
echo "---"

if [ "$TEST_SUCCESS" = false ] ; then
  echo "❌ Tests failed. See output above for details."
  # The cleanup function will run, and we'll exit with a failure code.
  exit 1
fi

echo "✅ Tests finished successfully."
# The cleanup function will be called automatically on exit.

exit 0 