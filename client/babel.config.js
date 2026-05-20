module.exports = function (api) {
  // caches the babel config so Expo builds faster
    api.cache(true);
    return {
      presets: [
        // uses Expo's babel preset to process JSX and TSX files
        ["babel-preset-expo", { jsxImportSource: "nativewind" }],
        // Enables NativeWind/Tailwind className support
        "nativewind/babel",
      ],
    };
  };