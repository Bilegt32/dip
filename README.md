# Mongol English Spark

Mongol English Spark is a React-based English learning platform for Mongolian students. The app includes a placement test, a level roadmap, grammar practice, vocabulary and reading modules, arcade-style exercises, study-time tracking, and a profile page for progress review.

This repository currently focuses on the React/TanStack Start web app. MongoDB integration is planned for a later phase; the current prototype stores learner progress in browser local storage.

## Features

- Local learner profile setup with name and grade
- Seeded demo profile for presentations and quick testing
- 12-question placement test with clear score-to-level mapping
- Five-level roadmap with five units per level
- Named unit goals for reading, grammar, and vocabulary practice
- Reading, grammar, and vocabulary practice modules
- Level completion tests with pass/fail feedback
- Automatic visible-app study-time tracking with daily and lifetime totals
- EXP rewards for first-time module and level completion
- Quiz review with selected answer, correct answer, and explanation
- Achievement badges for study and completion milestones
- Grammar hub with 26 topics and video placeholders
- Arcade games: Word Scramble, Word Puzzle, and Syntax Blaster
- English and Mongolian interface text
- Dark/light theme toggle from the profile page

## Tech Stack

- React 19
- TypeScript
- TanStack Start and TanStack Router
- Vite
- Tailwind CSS 4
- Radix UI primitives for active controls
- Lucide React icons
- Sonner toast notifications
- Cloudflare/Vite build configuration

## Project Structure

```text
src/
  components/        Shared React components
  components/ui/     Active UI primitives used by the app
  hooks/             Client hooks
  lib/               Store, i18n, content, progress logic, error helpers
  routes/            TanStack route files
```

The `flutter_app/` folder is a separate Flutter conversion and is not required for running the React web app.

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Scripts

```bash
npm run dev       # Start Vite dev server
npm run build     # Build client and server output
npm run preview   # Preview the production build
npm run lint      # Run ESLint and Prettier checks
npm run format    # Format source files with Prettier
npm run test      # Run progress/scoring logic tests
```

On Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm.ps1`:

```bash
npm.cmd run dev
```

## Demo Mode

The login page includes an **Open demo profile** button. It seeds a learner account with completed units, unlocked levels, EXP, and lifetime study time so the project can be demonstrated without manually completing every activity.

Demo data is stored in browser local storage and can be reset by logging out or clearing site data.

## Progress Rules

Placement levels are calculated from the placement score:

```text
0-24%    Level 1
25-49%   Level 2
50-69%   Level 3
70-84%   Level 4
85-100%  Level 5
```

Modules award EXP only the first time they advance roadmap completion. Repeating an already completed module still shows feedback, but it does not add extra EXP. Level tests award EXP only the first time the level is passed.

## Screenshots

Add final screenshots here before submission:

- Login and demo profile entry
- Learning roadmap
- Grammar hub
- Arcade page
- Profile/progress page

Recommended capture size: desktop `1440x900` and mobile `390x844`.

## Planned Backend Work

MongoDB integration is planned but intentionally not included yet. The likely next step is to replace local storage persistence with API-backed user profiles, progress records, and auth/session handling while keeping the current store API stable.
