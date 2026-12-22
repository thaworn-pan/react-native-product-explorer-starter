# React Native Product Explorer Starter v1.2

A minimal TypeScript + Expo + React Navigation project for the Mid-Level and Senior Product Explorer assignments.

## Included
- Expo SDK 57, React Native 0.86.3, React 19.2.3
- Stack and bottom-tab navigation with placeholder screens
- Product TypeScript type
- Jest + jest-expo configuration and a simple smoke test
- AsyncStorage dependency (Senior assignment); no persistence implementation

**Not included:** API fetching, product UI, favorites logic, persistence logic, error handling, or assignment-specific tests.

## Setup
Use a compatible Node.js LTS version and npm, plus a supported emulator or device.

```bash
npm install
npx expo install --check
npm run typecheck
npm test
npm start
```

If `expo install --check` reports version mismatches, run `npx expo install --fix`, then repeat the checks. The maintainer should commit the generated `package-lock.json` before sending this project to candidates.

## Notes
- The `ProductDetail` route is registered but has no navigation button. Add navigation as part of the assignment.
- Tests must mock network calls; do not rely on the live Fake Store API.
- You may reorganize the project as needed.
- Do not commit secrets or credentials.
