# DISCLAIMER
NO BACKEND, ALL DUMMY DATA.

# Project List Website

This is a web application for storing and displaying a list of projects. The app is built using React.

## Features
- View a list of projects
- Project detail screens
- Create new projects and tasks (UI only)
- User list screen (UI only)
- Loader and message components for improved UX

## Folder Structure
- `public/` — Static files and HTML template
- `src/` — Main React source code
  - `components/` — Reusable UI components
  - `screens/` — Main page screens (Home, Detail, Create, User List)
  - `actions/`, `reducers/`, `constants/`, `store.js` — Redux setup (dummy data only)
  - `projects.js` — Dummy project data

## Getting Started
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm start
   ```

## Notes
- All data is currently static and stored in the frontend.
- No backend/API integration yet.
- Designed for easy extension to real data sources.

## License
MIT License
