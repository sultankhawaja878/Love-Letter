# Love Letter 💌

A private, offline-first romantic digital letter for Kainat. Built with Expo SDK 58, React Native, TypeScript, React Navigation native-stack, Reanimated, SVG roses, haptics, local images, and AsyncStorage.

## Run it in Expo Go

Expo SDK 58 requires Node.js 22.13 or newer.

```bash
npm install
npx expo start
```

## Customize

Edit `src/config.ts` for Kainat's name, screen text, passkey (`1234` by default), poem, letter, and app flags.\n\n### Add or replace gallery photos (no code edits)\n\nPut any number of image files directly inside `assets/photos/`. Supported formats: `.jpg`, `.jpeg`, `.png`, and `.webp`. You do **not** need to edit code or rename files to match a pattern. The app automatically discovers all supported images when you build the next APK; they appear in the gallery in filename order. To replace a photo, delete the old image and add its replacement. Keep images reasonably compressed for a smaller APK.\n\n**Note:** photos are bundled into the app, so after adding/replacing files you must build a new APK and install/update it. The already-installed app cannot receive new bundled photos instantly.\n\nMusic is off by default; add a licensed/original `assets/music.mp3` and enable it in config if desired.

## Android APK

Push a tag such as `v1.0.0` or run the workflow manually from Actions. `.github/workflows/release.yml` generates the Android project and publishes the APK as a GitHub Release asset. Node 22.13.1 and Java 17 are configured.

```bash
git add .
git commit -m "Build Love Letter app"
git tag v1.0.0
git push origin main --tags
```
