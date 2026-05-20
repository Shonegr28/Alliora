# Alliora

Alliora is a mobile app project. The **client** is an [Expo](https://expo.dev) (React Native) app with file-based routing and [NativeWind](https://www.nativewind.dev/) for styling. A **backend** folder is reserved for future API work.

## Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- [npm](https://www.npmjs.com/) (comes with Node)
- For iOS: macOS with [Xcode](https://developer.apple.com/xcode/) (simulator)
- For Android: [Android Studio](https://developer.android.com/studio) (emulator)
- Optional: [Expo Go](https://expo.dev/go) on a physical device

## Run the app

All commands below are run from the **client** directory.

```bash
cd client
npm install
npm start
```

When the dev server starts, use the terminal menu to:

- Press **`i`** — open in the iOS simulator  
- Press **`a`** — open in the Android emulator  
- Scan the QR code — open in **Expo Go** on your phone  

You can also use the npm scripts directly:

```bash
npm run ios      # Expo + iOS simulator
npm run android  # Expo + Android emulator
npm run web      # Run in the browser
```

## Project layout

```
Alliora/
├── client/     # Expo React Native app (see client/README.md)
└── backend/    # Placeholder for future API/server code
```

For a step-by-step record of how the client was set up (Expo, NativeWind, Tailwind, starter screen), see **[client/README.md](./client/README.md)**.
