# TrueSheet macOS "Designed for iPhone" Reproduction

Reproduces: [lodev09/react-native-true-sheet#598](https://github.com/lodev09/react-native-true-sheet/pull/598)

## Bugs

Two issues when running an iOS app on macOS via **"Designed for iPhone/iPad"** (Apple Silicon):

### 1. Liquid glass background

`sheet.backgroundEffect` with `UIColorEffect` is silently ignored by the macOS compatibility layer. The default iOS 26 liquid glass material shows through instead of the configured `backgroundColor`.

The same binary works correctly on real iOS devices — `UIColorEffect` properly overrides liquid glass.

### 2. Mouse drag gestures don't work

`UISheetPresentationController`'s built-in pan gesture recognizer does not respond to mouse/trackpad input in the compatibility layer. Users cannot drag the sheet between detents — only the grabber tap (which cycles detents) works.

## Steps to reproduce

### Setup

```bash
npm install
npx expo prebuild --platform ios
```

### Bug 1: Liquid glass background

1. Open `ios/*.xcworkspace` in Xcode
2. Select **"My Mac (Designed for iPad)"** as the run destination
3. Build and run (**Cmd+R**)
4. Observe the sheet background is translucent liquid glass — the red/teal content behind bleeds through

**Compare with iPhone:** Change the run destination to an **iPhone simulator** (or physical device) and run again. The sheet background is solid dark (`#1a1a2e`) as expected.

### Bug 2: Mouse drag

1. With the app running on Mac (from step above), try to click and drag the sheet up or down
2. The sheet does not respond to mouse drag — it stays at the current detent
3. Only tapping the grabber pill cycles between detents

**Compare with iPhone:** On a real iOS device, touch-drag on any part of the sheet smoothly moves it between detents.

## Expected

- Sheet `backgroundColor` should render as a solid opaque background on Mac, matching iPhone behavior
- Mouse drag on the sheet should change detents, similar to touch drag on iOS

## Actual

- Sheet background is translucent liquid glass on Mac (correct on iPhone)
- Mouse drag has no effect on Mac (works with touch on iPhone)

## Environment

- macOS 26 (Apple Silicon, "Designed for iPhone/iPad" mode)
- iOS 26+ SDK (Xcode 26+)
- react-native-true-sheet 3.9.9
- React Native 0.79+
- Expo SDK 53
