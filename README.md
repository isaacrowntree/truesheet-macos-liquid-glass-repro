# TrueSheet macOS Liquid Glass Reproduction

Reproduces: [lodev09/react-native-true-sheet#598](https://github.com/lodev09/react-native-true-sheet/pull/598)

## Bug

On macOS running an iOS app via **"Designed for iPhone/iPad"** (Apple Silicon), `sheet.backgroundEffect` with `UIColorEffect` is silently ignored by the compatibility layer. This causes the default iOS 26 liquid glass material to show through instead of the configured `backgroundColor`.

The same binary works correctly on real iOS devices — `UIColorEffect` overrides liquid glass on iPhone.

## Steps to reproduce

1. `npm install`
2. `npx expo prebuild --platform ios`
3. Open `ios/*.xcworkspace` in Xcode
4. Select **"My Mac (Designed for iPad)"** as the run destination
5. Build and run (Cmd+R)
6. Observe the sheet has a translucent liquid glass background instead of the solid dark background

## Expected

Sheet background should be solid (matching `backgroundColor` prop), same as on a real iOS device.

## Actual

Sheet background is translucent liquid glass — the map/content behind bleeds through.

## Environment

- macOS 26 (Apple Silicon)
- iOS 26+ SDK (Xcode 26+)
- react-native-true-sheet 3.9.9
- React Native 0.79+
