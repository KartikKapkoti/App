# AccevateApp – Setup

## Prerequisites

- Node.js 20+
- JDK 17+ (for Android)
- Android Studio and Android SDK, or Xcode (for iOS)
- React Native environment set up as per [React Native docs](https://reactnative.dev/docs/set-up-your-environment)

## 1. Get the code

Clone or download the project and open a terminal in the project root (`AccevateApp`).

## 2. Install dependencies

```sh
npm install
```

For iOS, install CocoaPods dependencies (first time or after adding native deps):

```sh
cd ios
bundle install
bundle exec pod install
cd ..
```

## 3. Configure API (optional)

The app uses `https://aapsuj.accevate.co/flutter-api` by default. To change it, edit `src/config.ts` and set `API_BASE_URL` to your backend base URL.

## 4. Run the app

Start Metro:

```sh
npm start
```

In a second terminal, run the app:

```sh
# Android (device or emulator)
npm run android

# iOS (simulator or device)
npm run ios
```

## 5. Build release APK (Android)

```sh
cd android
./gradlew assembleRelease
cd ..
```

The APK is at `android/app/build/outputs/apk/release/`. For a signed release build, configure a release keystore in `android/app/build.gradle` as per React Native documentation.
