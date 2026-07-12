# Carey Sample — React + Vite

Project template and sample application for the Carey UI demo built with React and Vite.

Summary
- Minimal React app scaffolded with Vite.
- Includes a small `Reservations` component and an example test in `tests/`.

Tech stack
- Framework: React 18
- Bundler/dev server: Vite
- UI: @mui/material (Emotion styled)
- Linting: ESLint
- Tests: Playwright (@playwright/test)

Prerequisites
- Node.js 18+ (or a compatible current LTS)
- npm (bundled with Node) or an alternative package manager

Quick start
1. Install dependencies:

	`npm install`

2. Run the dev server (opens Vite + HMR):

	`npm run dev`

3. Build for production:

	`npm run build`

4. Preview the production build locally:

	`npm run preview`

Linting

 - Run ESLint across the project:

	`npm run lint`

Testing

 - Playwright tests are included under the `tests/` folder. Run them with:

	`npx playwright test`

Project structure (important files)

- public/ — static assets served as-is
- src/ — application source
  - main.jsx — app entry
  - App.jsx — top-level app component
  - components/Reservations.jsx — reservation UI and styles
- tests/ — Playwright test specs (e.g., `reservations.spec.js`)
- package.json — scripts and dependencies
- vite.config.js — Vite configuration

Notes and next steps
- The project is intentionally small. Expand `components/` and `tests/` as needed.
- If you want a dedicated `test` script in `package.json`, add:

  ```json
  "scripts": {
	 "test": "npx playwright test"
  }
  ```

Contributing

- Open a branch, make changes, and send a PR. Keep changes focused and include tests for new behavior.

License

- Add a LICENSE file if you plan to open-source this repository.

