# English Story Pro

Read English short stories and tap any word to see its translation. Paid ($2.00), ad-free rewrite of the
original Flutter "English Story" app, built with React Native (Expo, TypeScript).

- Android package: `com.bsck.eng_story.pro`
- iOS bundle id: `com.bsck.engstory.pro`
- Version: 2.0.0 (versionCode 1)

## Features

- No ads, no login, no analytics, no tracking.
- 50 short stories (stored in `assets/stories.json`), filterable by level (Beginner / Intermediate / Advanced) and searchable by title.
- 10 translation languages: Turkish, Irish, Chinese, Italian, Arabic, Japanese, Russian, French, Spanish, Greek.
- Tap any word for a popup translation, or translate the whole page.
- Offline reading: stories are bundled with the app. Only translation needs internet; failures show a friendly message.
- Remembers your language and the last page of each story.

Translation uses the unofficial Google Translate endpoint (`translate.googleapis.com`, `client=gtx`). It is
unauthenticated and may be rate limited or change without notice.

## Story format

`assets/stories.json` is an array of:

```json
{ "title": "…", "author": "…", "level": "Beginner | Intermediate | Advanced", "body": ["page 1", "page 2"] }
```

Titles must be unique (reading progress is stored per title). `npm test` validates the schema.

## Development

```bash
npm install
npm start            # Expo dev server (scan with Expo Go, or press a for an Android emulator)
npm run typecheck    # tsc --noEmit
npm test             # jest (jest-expo)
npx expo export --platform android   # checks the JS bundle compiles
```

## Release to Google Play

A free app's listing cannot be changed to paid on Google Play. That is why this is a NEW app with a NEW
package name (`com.bsck.eng_story.pro`).

1. Build an Android App Bundle (.aab):
   - EAS: `npx eas-cli login`, then `eas build -p android --profile production`
     (EAS can generate and store the upload keystore for you), or
   - Local: `npx expo prebuild -p android`, put your own upload keystore in `android/` and reference it from
     `android/app/build.gradle` signing config (never commit the keystore or passwords), then
     `cd android && ./gradlew bundleRelease`.
2. In Play Console, create a NEW app (do not reuse the old listing). Under "Free or paid" choose **Paid**.
   This choice is permanent.
3. Set the price to **$2.00** (Monetize > Products > App pricing) and add other countries' prices as needed.
4. Upload the `.aab` to a Production (or testing) release. Opt in to Play App Signing.
5. Fill in the store listing: title, short and full description, icon (512x512), feature graphic, phone screenshots.
6. Complete content rating, target audience (not designed for children), and the Ads declaration ("No ads").
7. Data safety: no personal data is collected, but tapped words/pages are sent to Google Translate.
   Declare this as shared "App activity / other user-generated content" (for app functionality) and verify in the form.
8. Add the privacy policy URL (publish `PRIVACY.md`, for example via GitHub Pages or a Gist) and the paid-app
   merchant/payments profile.
9. Submit for review.

### CI build

`.github/workflows/android.yml` builds the .aab on every push to master (or manually). For a Play-uploadable
(signed) bundle, add these repository secrets: `ANDROID_KEYSTORE_BASE64` (create with `base64 -w0 upload.keystore`),
`ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS`, `ANDROID_KEY_PASSWORD`. Without them the build still runs,
but it is debug-signed and the run shows a warning.

## Layout

```
App.tsx               navigation + language context
src/screens/          Home, Language, Reader
src/lib/              translate, text helpers, storage, languages
assets/stories.json   story content
__tests__/            jest tests
```
