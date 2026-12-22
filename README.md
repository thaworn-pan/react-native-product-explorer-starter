# React Native Product Explorer Starter

A reusable TypeScript + Expo starter for building a product explorer app with React Navigation.

## Use this template

1. Click **Use this template** on GitHub.
2. Create a new repository from the `main` branch.
3. Clone the generated repository.
4. Update the app name, Expo slug, and Android package in `app.json`.
5. Follow the setup steps below.

## Included

- Expo SDK 57, React Native 0.86.3, and React 19.2.3
- Stack and bottom-tab navigation with placeholder screens
- A `Product` TypeScript type
- Jest + jest-expo configuration and a starter smoke test
- AsyncStorage dependency
- A committed npm lockfile for reproducible installs

**Not included:** API fetching, product UI, favorites logic, persistence logic, error handling, or assignment-specific tests.

## Setup

Use a compatible Node.js LTS version and npm, plus a supported emulator or device.

```bash
npm ci
npx expo install --check
npm run typecheck
npm test
npm start
```

If `expo install --check` reports version mismatches, run `npx expo install --fix`, then repeat the checks and commit the updated lockfile.

## Starter structure

- `App.tsx` contains the navigator and placeholder screens.
- `src/types/product.ts` contains the starter product type.
- `__tests__/starter.test.ts` contains the Jest smoke test.
- `app.json` contains the Expo app configuration.

## Customization

- The `ProductDetail` route is registered but has no navigation entry point.
- Replace the placeholder screens and wire navigation as needed.
- Mock network calls in tests instead of relying on the live Fake Store API.
- You may reorganize the project as needed.
- Do not commit secrets or credentials.
