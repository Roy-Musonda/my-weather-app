# Blueprint for Weather App Redesign

## Overview
This is a complete redesign of the weather application, transitioning from a basic layout to a modern, high-fidelity mobile-first dashboard inspired by a stunning mountain sunset design.

## Target Design Characteristics
- **Visual Style:** Glassmorphism, layered backgrounds, vibrant colors.
- **Background:** Dynamic mountain landscape changing with time/weather.
- **Main Container:** A large, centered glassmorphism card with rounded corners and a subtle border.
- **Typography:** Modern, clean fonts with emphasized weights for key data.
- **Components:** Modular, reusable React components for each section of the dashboard.

## Feature Goals
- Current weather with high/low temperatures.
- Search city functionality.
- Tabbed details section (Health, AQI, Dashboard).
- Detailed metrics: Temperature, Wind Speed, Humidity/Rain, Visibility.
- Horizontal daily forecast ("Early Weather").

## Architecture & Tech Stack
- **Framework:** React 19+
- **Styling:** Tailwind CSS v4 (with `@tailwindcss/vite`)
- **Icons:** Lucide-React
- **Data Source:** Open-Meteo API (existing integration)

## Proposed Component Structure
1. `App.jsx`: Root component, manages layout and global state.
2. `WeatherBackground.jsx`: Handles the layered background visuals.
3. `WeatherDashboard.jsx`: The main glassmorphism container.
4. `HeaderBar.jsx`: Search and current date/time.
5. `CurrentWeatherDisplay.jsx`: Temperature, condition, and day/night extremes.
6. `WeatherTabs.jsx`: Tabbed navigation for details.
7. `WeatherDetails.jsx`: Grid of specific weather parameters.
8. `DailyForecastList.jsx`: Title and horizontal scrollable list.
9. `DailyForecastCard.jsx`: Individual day forecast item.

## Implementation Phases

### Phase 1: Background & Main Layout (Complete)
1. **[X] Setup Tailwind CSS v4:** Already installed and configured in `vite.config.js`.
2. **[X] Create `WeatherBackground.jsx`:** Implement the layered background.
3. **[X] Create `WeatherDashboard.jsx`:** Implement the main glass container.
4. **[X] Update `App.jsx`:** Orchestrate the core layout.

### Phase 2: Header & Current Weather (Current)
1. **[ ] Create `HeaderBar.jsx`:** Integrate search and clock.
2. **[ ] Create `CurrentWeatherDisplay.jsx`:** Style the hero weather section.
3. **[ ] Refactor `WeatherDashboard.jsx`:** Make it a container for the new components.

### Phase 3: Tabs & Details
1. **[ ] Create `WeatherTabs.jsx`:** Build the navigation logic and styling.
2. **[ ] Create `WeatherDetails.jsx`:** Build the grid of weather parameters.

### Phase 4: Forecast & Refinement
1. **[ ] Create `DailyForecastList.jsx` & `DailyForecastCard.jsx`:** Implement the "Early Weather" section.
2. **[ ] Final Polish:** Accessibility, responsiveness, and performance checks.
