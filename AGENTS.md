# AI Coding Agent Instructions – FIDAS Verona App

These instructions help AI agents work productively in this Expo React Native app

## Overview

- Purpose: Mobile app for FIDAS Verona donors; fetches donor data, donation stats, centers, and provides background notifications.
- Stack: Expo + React Native + TypeScript, React Navigation, Zustand, React Query, i18next, Uniwind/Tailwind CSS v4, Axios, Notifee, Expo Background Task/Task Manager, MMKV storage.
- Entry points: [index.ts](./index.ts) registers background tasks and bootstraps App; [app/App.tsx](./app/App.tsx) provides providers and navigation.

### Commands

- `npx expo install <package-name>` install new dependecy
- `npm run format` format code
- `npm run lint` lint code
- `npm run typecheck` type check code
- `npm run prebuild` prebuild native code for the app
- `npm run android` build android app
- `npm run ios` build android app

### Architecture & Data Flow

- Auth + User fetch: `postLogin()` in [app/api/AuthManager.ts](./app/api/AuthManager.ts) logs in via unauth axios, stores `TOKEN` in SecureStore and local auth in MMKV, then calls `getUser()` to populate `useAuthStore` with donor + donations.
- Axios clients: [app/api/axios.ts](./app/api/axios.ts)
  - `legacyUnauthAxios` → legacy JSON endpoint for company/donation centers.
  - `unauthAxios` and `authAxios` → main API. Interceptors: request logging, `Authorization` from SecureStore, `x-device-id: fidas-app`, API response normalization (expects `{ code, message }` with `code===200`).
- Company and releases: [app/api/SyncManager.ts](./app/api/SyncManager.ts) reads donation centers from legacy API and GitHub releases for update prompts.
- Global state: [app/store/index.ts](./app/store/index.ts) uses Zustand with persisted MMKV storage via [app/store/local.ts](./app/store/local.ts). `logout()` clears MMKV, SecureStore, and unregisters background tasks.
- Navigation: [app/components/navigation/Navigation.tsx](./app/components/navigation/Navigation.tsx) toggles between [app/views/AuthView.tsx](./app/views/AuthView.tsx) and [app/views/UnauthView.tsx](./app/views/UnauthView.tsx) based on `useAuthStore.user`.
- Localization: [app/locales/index.ts](./app/locales/index.ts) configures i18next with auto device language detection.
- Styling: Tailwind CSS v4 via Uniwind; colors defined in [global.css](./global.css) using CSS variables, global styles imported by [index.ts](./index.ts).

### Background Tasks & Notifications

- Task definition: [index.ts](./index.ts) defines `BACKGROUND_TASK.REFRESH_USER` with `expo-task-manager` to run [app/services/background-task.ts](./app/services/background-task.ts).
- Task logic: `userBackgroundTask()` re-logins using saved credentials and compares `donations_count`; if changed, displays a Notifee notification on channel `ADDED_DONATION`.
- Registration: [app/services/notifications.ts](./app/services/notifications.ts) requests notification permissions, creates the channel, and registers BackgroundTask with interval from `BACKGROUND_TASK_INTERVALS` in [app/config/constants.ts](./app/config/constants.ts). Called in [app/views/AuthView.tsx](./app/views/AuthView.tsx).
- API: Uses `expo-background-task` for task registration/unregistration and `expo-task-manager` for task definition and status checking.

### Conventions & Patterns

- API endpoints: centralize in [app/config/endpoint.ts](./app/config/endpoint.ts). Build URLs via `parseUrl()` in [app/utils/api.ts](./app/utils/api.ts).
- Errors: Wrap with `handleStandardError()` in [app/utils/api.ts](./app/utils/api.ts); custom errors in [app/types/errors.ts](./app/types/errors.ts). Show user-facing alerts with [app/utils/alert.ts](./app/utils/alert.ts).
- Logging: Use `apiLog` and `appLog` from [app/utils/logger.ts](./app/utils/logger.ts) instead of `console` (eslint rule forbids `console`).
- Dates & donation logic: Use `stringToDate()` in [app/utils/formatters.ts](./app/utils/formatters.ts) and intervals from [app/config/constants.ts](./app/config/constants.ts).
- React Query: Client in [app/config/clients.ts](./app/config/clients.ts) with default `staleTime=60s`.
- Storage keys and enums: see [app/types/enums.ts](./app/types/enums.ts) for `SECURE_STORAGE_KEY`, `STORAGE_KEY`, `BACKGROUND_TASK`, `NOTIFICATION_CHANNEL`, `ENV`.

### Practical Examples

1. Define path in [app/config/endpoint.ts](./app/config/endpoint.ts).
2. Use `authAxios.get/post(...)` from [app/api/axios.ts](./app/api/axios.ts) to inherit token + interceptors.
3. Map response to app types in [app/types/responses.ts](./app/types/responses.ts) and update stores in [app/store/index.ts](./app/store/index.ts) if needed.
4. Handle errors via `handleStandardError()` and notify via `showAlert()`.

- Protected: register it in [app/views/AuthView.tsx](./app/views/AuthView.tsx) `Stack.Navigator` (keep `headerShown: false`, platform animation).
- Unauth: register in [app/views/UnauthView.tsx](./app/views/UnauthView.tsx).
- Add enum value in [app/types/enums.ts](./app/types/enums.ts), interval in [app/config/constants.ts](./app/config/constants.ts) (in minutes).
- Implement handler in `app/services/*.ts`, define with `TaskManager.defineTask()` in [index.ts](./index.ts), and `BackgroundTask.registerTaskAsync()` on startup.

### CI & Quality

- Husky + lint-staged enforce formatting/lint on staged files.
- Lint: `yarn lint` (TypeScript strict configs, no `console`). Format: `yarn format`.
- Workflows: EAS update flows in [./workflows](./workflows/).

## Agents keyguard

- NEVER update `package.json` directly, always use `npx expo install <package-name>` to install new packages
- Always update this file `AGENTS.md` to keep it up to date with the new changes
- At the end of the work, check type error and lint error with the commands
- If some information is missing to complete the job, ask the user before imagining
