# Alliora — Client setup

This document describes what was done to set up the Expo client and how to run it locally.

## What this app is

- **Expo SDK 54** with **expo-router** (file-based routes under `app/`)
- **TypeScript**
- **NativeWind v4** + **Tailwind CSS v3** for `className` styling on React Native components
- A dark-themed starter home screen with Alliora brand colors

## Run locally

```bash
npm install
npm start
```

Then open iOS (`i`), Android (`a`), web (`w`), or scan the QR code in Expo Go.

Other scripts: `npm run ios`, `npm run android`, `npm run web`, `npm run lint`.

---

## Step-by-step: what was done

### 1. Create the Expo app

- Scaffolded with `create-expo-app` using the **expo-router** template.
- Entry point: `expo-router/entry` (see `package.json` → `"main"`).
- App config lives in `app.json` (name, icons, splash, typed routes, React Compiler experiment).

### 2. Install styling dependencies

```bash
npm install nativewind tailwindcss
```

- **nativewind** — Tailwind-style utilities for React Native (`className` on `View`, `Text`, etc.).
- **tailwindcss** — required peer for NativeWind’s Tailwind preset and config.

### 3. Add Tailwind global styles

Created `app/globals.css` with the standard Tailwind layers:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

This file is the CSS entry NativeWind processes via Metro.

### 4. Configure Metro for NativeWind

Updated `metro.config.js` to wrap Expo’s default config with `withNativeWind`, pointing at the global CSS file:

- Input: `./app/globals.css`
- Enables transforming `className` at build time.

### 5. Configure Babel for NativeWind

Updated `babel.config.js`:

- `babel-preset-expo` with `jsxImportSource: "nativewind"` so JSX works with NativeWind.
- `nativewind/babel` preset for class name handling.

### 6. Add Tailwind config and brand colors

Created `tailwind.config.js`:

- **content** paths: `./app/**/*` and `./components/**/*`
- **preset**: `nativewind/preset`
- **theme.extend.colors.alliora** — brand palette:
  - `bg` — `#0B0B0F`
  - `card` — `#16161D`
  - `orange` — `#FF6A00`
  - `muted` — `#9CA3AF`
  - `border` — `#27272F`

Use in components as e.g. `bg-alliora-bg`, `text-alliora-orange`.

### 7. TypeScript support for `className`

Added `nativewind-env.d.ts`:

```ts
/// <reference types="nativewind/types" />
```

Included it in `tsconfig.json` so TypeScript recognizes NativeWind props.

### 8. Wire styles into the root layout

Updated `app/_layout.tsx`:

- Import `./globals.css` at the top (loads Tailwind for the whole app).
- Use `expo-router` `<Stack>` with headers hidden and dark background `#0B0B0F`.
- `expo-status-bar` for the status bar.

### 9. Build the starter home screen

Updated `app/index.tsx`:

- Centered layout with NativeWind classes (`flex-1`, `items-center`, `justify-center`, etc.).
- **Alliora** title in brand orange.
- Subtitle confirming Tailwind/NativeWind works.
- Muted helper text for the starter screen.

### 10. Verify on a device or simulator

- Run `npm start` and open the app.
- You should see the dark screen, orange **Alliora** title, and “Tailwind is working” — confirming NativeWind + Tailwind are wired correctly.

---

## Key files (reference)

| File | Purpose |
|------|---------|
| `app/_layout.tsx` | Root layout, global CSS import, navigation stack |
| `app/index.tsx` | Home / starter screen |
| `app/globals.css` | Tailwind directives |
| `metro.config.js` | NativeWind Metro integration |
| `babel.config.js` | NativeWind Babel presets |
| `tailwind.config.js` | Tailwind + Alliora colors |
| `nativewind-env.d.ts` | TS types for `className` |
| `app.json` | Expo app configuration |

## Next steps (ideas)

- Add screens under `app/` (expo-router file-based routes).
- Reuse `alliora-*` colors from `tailwind.config.js` for consistent UI.
- Connect to the `backend/` when the API is ready.
