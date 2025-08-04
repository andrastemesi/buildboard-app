# BuildBoard Project Knowledge Base

## 1. Project Overview

**Application Name:** BuildBoard

**Purpose:** A mobile application built with React Native and Expo for mechanical keyboard enthusiasts. It allows users to document their keyboard builds (listing components like case, PCB, switches, etc.), manage their collection, and generate formatted text to easily share their builds on platforms like Reddit.

**Core User Journeys:**
- **Create a Build:** Document a new keyboard build by filling out a detailed form.
- **View Builds:** See a list of all saved builds.
- **Browse Gallery:** Explore builds from the community with different sorting options (newest, top-voted, trending).
- **Vote on Builds:** Like/unlike builds in the gallery to show appreciation.
- **View Build Details:** Tap on a build to see its full specifications and photos.
- **Edit a Build:** Modify the details of an existing build.
- **Delete a Build:** Remove a build from the collection.
- **Share a Build:** Generate a Reddit-compatible Markdown post for a build.
- **Manage Profile:** Update username, profile picture, and account settings.
- **Change Password:** Securely update account password with verification.

---

## 2. Technical Architecture

- **Framework:** React Native
- **Runtime:** Expo (using `expo-dev-client` for the testable build)
- **Language:** JavaScript
- **State Management:** React Context API (`src/context/BuildLogContext.js`, `src/context/AuthContext.js`, `src/context/GalleryContext.js`)
- **Navigation:** React Navigation
- **Infinite Scrolling:** Custom implementation with cursor-based pagination
- **E2E Testing:** Maestro

---

## 3. Key File Structure

- `src/screens/`: Contains the main application screens, organized by feature (i.e., `BuildLog`, `Gallery`, `Share`, `Settings`).
- `src/components/`: Contains reusable components. `Shared/` holds components used across multiple screens, like `CustomModal.js`. `Settings/` contains Settings-specific components. `Gallery/` contains Gallery-specific components for voting and build cards.
- `src/context/`: Manages global state, including build logs (`BuildLogContext.js`), authentication (`AuthContext.js`), and gallery data (`GalleryContext.js`).
- `src/constants/`: Holds static data for the application, such as `componentsList.js`, which provides the options for the build form dropdowns.
- `src/api/`: Contains API client modules for backend communication (`client.js`, `user.js`, `gallery.js`).
- `e2e/`: Contains all assets for End-to-End testing.
  - `run-local-tests.sh`: The primary automation script for setting up and running the full E2E test suite locally.
  - `README.md`: Detailed documentation for the E2E testing setup.
- `.maestro/`: The root directory for all Maestro test flows.
  - `tests/`: Contains the actual, runnable test flows (e.g., `create-build.yml`, `gallery-interaction.yml`).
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

## 5. Settings Screen Implementation

### 5.1. Overview
The Settings Screen provides comprehensive user profile management functionality, allowing users to view and update their profile information and change their password securely.

### 5.2. Architecture & Components

#### Main Screen
- **Location**: `src/screens/Settings/SettingsScreen.js`
- **Features**: Profile management interface with username display, editing capabilities, and password change functionality
- **Integration**: Uses `AuthContext` for user state management and API calls

#### Settings Components
- **Location**: `src/components/Settings/`
- **Modular Design**: Separate components for different settings sections to maintain clean architecture
- **Reusability**: Components designed for potential reuse across different settings views

#### API Integration
- **User API Client**: `src/api/user.js` - Handles all user-related API calls
- **Authentication**: Integrated with existing authentication system via `AuthContext`
- **Error Handling**: Comprehensive error handling with user-friendly feedback

### 5.3. User Experience Features
- **Profile Section**: Displays current username with inline editing capabilities
- **Password Management**: Secure password change with current password verification
- **Real-time Validation**: Form validation with immediate feedback
- **Loading States**: Visual feedback during API operations
- **Error Handling**: Clear error messages and recovery options

### 5.4. Authentication Integration
- **AuthContext Enhancement**: Extended to support profile updates and user state management
- **JWT Token Management**: Proper token handling for authenticated requests
- **Session Management**: Maintains user session across app lifecycle

### 5.5. Frontend Testing
- **Component Testing**: `SettingsScreen.test.js` - Tests user interactions and form validation
- **Integration Testing**: Tests API integration and state management
- **User Flow Testing**: Validates complete user journey through settings

### 5.6. State Management
- **User Profile State**: Managed through `AuthContext` for global access
- **Form State**: Local state management for form inputs and validation
- **Loading States**: Proper loading state management for better UX

### 5.7. Future Enhancements
- Profile picture upload functionality
- Additional user preferences
- Account deletion workflow
- Enhanced security settings
- Two-factor authentication support

---

## 6. Gallery Screen Implementation

### 6.1. Overview
The Gallery Screen provides a community-focused experience where users can browse, discover, and interact with builds from all users. It features advanced sorting options, infinite scrolling, and a voting system to encourage community engagement.

### 6.2. Architecture & Components

#### Main Screen
- **Location**: `src/screens/Gallery/GalleryScreen.js`
- **Features**: 
  - Infinite scrolling with cursor-based pagination
  - Multiple sorting options (newest, top-voted, trending)
  - Voting functionality for authenticated users
  - Pull-to-refresh functionality
  - Loading states and error handling

#### Gallery Components
- **Location**: `src/components/Gallery/`
- **BuildCard Component**: Displays individual build information with vote button
- **SortingHeader Component**: Provides sorting options interface
- **VoteButton Component**: Interactive voting component with heart animation
- **LoadingIndicator Component**: Shows loading states during data fetching

#### Gallery Context
- **Location**: `src/context/GalleryContext.js`
- **State Management**: Manages gallery data, pagination state, and voting interactions
- **API Integration**: Handles gallery API calls and cursor-based pagination
- **Caching Strategy**: Implements intelligent caching for better performance

### 6.3. Pagination System

#### Cursor-Based Pagination
- **Performance**: Eliminates offset-based pagination performance issues
- **Consistency**: Prevents duplicate or missing items during real-time updates
- **Implementation**: Uses build IDs and composite cursors for different sorting methods
- **Infinite Scroll**: Seamlessly loads more content as users scroll

#### Sorting Options
- **Newest**: Displays recently created builds first (default)
- **Top**: Sorts by vote count, showing most popular builds
- **Trending**: Algorithm-based sorting for discovering popular recent builds

### 6.4. Voting System

#### User Interaction
- **Toggle Voting**: Tap to vote/unvote builds
- **Visual Feedback**: Heart animation and color changes
- **Real-time Updates**: Vote counts update immediately
- **Authentication Required**: Only logged-in users can vote

#### State Management
- **Optimistic Updates**: UI updates immediately for better UX
- **Error Handling**: Reverts changes if API calls fail
- **Sync with Backend**: Maintains consistency with server state

### 6.5. User Experience Features

#### Visual Design
- **Build Cards**: Clean, card-based layout showing build details
- **User Profiles**: Displays builder information, join tier, and build count
- **Vote Indicators**: Visual heart icons with vote counts
- **Loading States**: Skeleton screens and loading indicators

#### Performance Optimizations
- **Lazy Loading**: Images and content load as needed
- **Memory Management**: Efficient list rendering with pagination
- **Network Optimization**: Batched API requests and intelligent caching
- **Smooth Scrolling**: Optimized FlatList implementation

### 6.6. API Integration

#### Gallery API Client
- **Location**: `src/api/gallery.js`
- **Endpoints**: Handles gallery fetching, sorting, and voting
- **Error Handling**: Comprehensive error handling with user feedback
- **Request Optimization**: Debounced requests and pagination management

#### Authentication Integration
- **Vote Authorization**: Validates user authentication for voting
- **Anonymous Access**: Allows browsing without login
- **User Context**: Shows personalized vote status for authenticated users

### 6.7. State Management Architecture

#### GalleryContext Features
- **Pagination State**: Manages cursors, loading states, and page data
- **Sorting State**: Tracks current sorting method and handles changes
- **Vote State**: Manages voting interactions and optimistic updates
- **Error State**: Handles and displays error messages

#### Performance Considerations
- **Efficient Updates**: Minimal re-renders through optimized state structure
- **Memory Usage**: Proper cleanup and memory management
- **Background Sync**: Maintains data freshness when app returns to foreground

### 6.8. Testing Strategy

#### Component Testing
- **Unit Tests**: Individual component behavior and state management
- **Integration Tests**: Gallery context and API integration
- **User Interaction Tests**: Voting, scrolling, and sorting functionality

#### E2E Testing
- **Gallery Navigation**: Browse and interact with gallery content
- **Voting Workflow**: Complete voting interaction flow
- **Sorting Tests**: Verify different sorting options work correctly
- **Pagination Tests**: Infinite scroll and data loading validation

### 6.9. Future Enhancements

#### Planned Features
- **Advanced Filtering**: Filter by components, price range, or builder
- **Search Functionality**: Search builds by name or components
- **Bookmarking**: Save favorite builds for later viewing
- **Build Comparison**: Compare multiple builds side-by-side
- **Social Features**: Comments, following builders, and build collections

#### Performance Improvements
- **Image Optimization**: Better image loading and caching
- **Offline Support**: Cached gallery content for offline viewing
- **Push Notifications**: Notifications for new popular builds
- **Analytics**: Track user engagement and popular content

---

## 7. Project Status (as of last interaction)

- **Milestone 3 (Implement Core User Journey Tests):** Complete. The test suite is functional, robust, and well-structured.
- **Settings Feature Implementation:** Complete. Full frontend-backend integration with comprehensive testing.
- **Next Steps (Milestone 4):** The logical next step is to integrate this E2E test suite into a Continuous Integration (CI) pipeline using a service like GitHub Actions. 