# Drovox – Trip Management Dashboard

## Project Overview

A React-based dashboard designed to help transportation dispatchers in Riyadh manage trips, assign drivers, track trip statuses, and monitor daily operations.

The application provides a responsive Arabic interface with RTL support while keeping the code simple and maintainable.

## Tech Stack

- React
- JavaScript
- Vite
- CSS
- React Router
- Context API
- JSON Server
- Fetch API
- ESLint

## Getting Started

### Installation

```bash
npm install
```

### Running the Application

Start JSON Server in the first terminal:

```bash
npm run server
```

Start the development server in a second terminal:

```bash
npm run dev
```

### Production Build

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Project Structure

The project follows a feature-based structure, separating trip and driver management, API operations, reusable UI components, helper functions, and styling.

This approach keeps responsibilities separate and makes the code easier to understand, maintain, and extend.

## Features

- Dashboard displaying trip statistics.
- Trip listing sorted by start time.
- Passenger name search and status filtering.
- Driver assignment and unassignment.
- Driver eligibility and scheduling conflict validation.
- Trip status management.
- Automatic trip price calculation.
- Cancellation confirmation.
- Loading and error handling.
- Simulated API latency and random failures.
- Data persistence after page refresh.
- Responsive Arabic interface with RTL support.

## Technical Decisions

### 1. Context API for State Management

I chose Context API instead of Redux because the project has a limited amount of shared state and does not require complex state management.

I also considered React Query, but the data-fetching and mutation requirements were simple enough to handle using Context API and Fetch API.

This approach avoids unnecessary dependencies and complexity.

### 2. JSON Server for Data Persistence

I chose JSON Server instead of relying entirely on in-memory data or localStorage.

It provides a lightweight REST API that simulates communication with a backend and allows trip updates to persist after refreshing the page.

This makes the application closer to a real-world frontend workflow without requiring a dedicated backend.

### 3. URL-Based Search and Filtering

I used URL search parameters instead of local component state to manage search and filtering.

This preserves filtering values after refreshing the page, makes filtered views shareable, and avoids maintaining duplicate state.

## Data Issues and Handling

While reviewing the provided datasets, I identified the following issues:

| Issue                                      | Resolution                                                                                                |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------- |
| Duplicate trip ID (T-1006)                 | Kept the first occurrence and removed the duplicate to ensure unique trip identifiers.                    |
| Missing destination and distance (T-1008)  | Excluded the incomplete trip because its information was insufficient for display and price calculation.  |
| Inconsistent passenger count type (T-1013) | Converted the passenger count from a string to a number to ensure consistent calculations and validation. |

The original datasets were preserved, while the cleaned data was used in the application's working database.

## Known Limitations

All mandatory functional requirements have been implemented.

The application uses a simulated backend rather than a production database. Optional features were not implemented in this version to keep the focus on the core requirements.

## Future Improvements

- Adding unit tests for pricing, driver eligibility, scheduling conflicts, and status transitions.
- Improving Arabic search normalization.
- Adding a visual timeline for each driver's assigned trips.

## AI Usage

AI was used as a supporting tool during development in the following areas:

- Analyzing the project requirements and planning the implementation.
- Generating and improving CSS styles.
- Assisting with some helper functions.
- Reviewing the code, identifying issues, and suggesting improvements.
- Helping troubleshoot errors encountered during development.
- Writing this README based on my explanations, implementation details, and technical decisions.

I implemented the core application functionality and reviewed and integrated the AI-assisted code into the project.

## Time Spent

Approximately 5–7 hours across multiple development sessions.
