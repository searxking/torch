import { ANDROID_CONFIG_FILES, type ProjectFile } from './androidConfigFiles';
import { ANDROID_CORE_KOTLIN_FILES } from './androidCoreKotlin';
import { ANDROID_UI_KOTLIN_FILES } from './androidUiKotlin';

export const ALL_ANDROID_FILES: ProjectFile[] = [
  ...ANDROID_CONFIG_FILES,
  ...ANDROID_CORE_KOTLIN_FILES,
  ...ANDROID_UI_KOTLIN_FILES,
];

export interface PlayStoreDocument {
  id: string;
  folderPath: string;
  title: string;
  content: string;
}

export const PLAY_STORE_DOCS: PlayStoreDocument[] = [
  {
    id: 'short_desc',
    folderPath: '08_App_Descriptions/Short_Description.txt',
    title: 'Short Description (78 chars)',
    content: `Offline, zero-permission Screen Torch with colors, brightness, SOS & strobe.`,
  },
  {
    id: 'full_desc',
    folderPath: '08_App_Descriptions/Full_Description.txt',
    title: 'Full Description & Store Metadata',
    content: `APP NAME: Torch Pro – Flashlight
PACKAGE NAME: com.torchpro.flashlight
CATEGORY: Tools
CONTENT RATING: Everyone
TARGET AUDIENCE: 13+ (General Utility)
VERSION: 1.0.0 (versionCode 1)
MIN SDK: Android 8.0 (API 26)

FULL DESCRIPTION:
Torch Pro – Flashlight is a fast, lightweight, 100% offline Screen Torch designed for privacy and simplicity.

Built with zero Android runtime permissions, Torch Pro turns your device's display into a bright, adjustable light source—no camera access, no internet connection, no ads, no accounts, and no tracking.

IMPORTANT DISCLOSURE:
This zero-permission edition uses your Android screen as its light source and does NOT control the physical rear camera LED flash. If you require rear camera LED hardware control, that requires a separate build declaring camera/flash permission.

KEY FEATURES:
• Full-Screen Immersive Screen Torch with automatic keep-awake while active
• Smooth Brightness Control (10% to 100%) with quick presets (10%, 25%, 50%, 75%, 100%) and Max shortcut
• Automatic restoration of your previous window brightness when closing the light
• 7 Instant Light Colors: Pure White, Warm White, Soft Yellow, Red, Blue, Green, and Purple
• Visual Morse SOS Mode (··· --- ···) with Slow, Standard, and Fast speeds — stops automatically on exit or background
• Screen Strobe Mode (1–15 Hz) with Slow, Medium, and Fast presets plus built-in photosensitivity safety warning
• Dark Premium & AMOLED Black themes with private local preference storage
• Clean Material 3 interface built natively in Kotlin and Jetpack Compose

PRIVACY BY DESIGN:
• Zero Android permissions requested (no CAMERA, INTERNET, LOCATION, STORAGE, or WRITE_SETTINGS)
• 100% offline — works with Wi-Fi and mobile data turned off
• Zero advertisements, analytics, or third-party tracking SDKs
• Preferences stay strictly inside app-private local storage

DATA SAFETY GUIDANCE (Google Play Console):
• Does your app collect or share any of the required user data types? NO.
• Is all user data collected encrypted in transit? Not applicable (no data collected or transmitted).
• Do you provide a way for users to request data deletion? Not applicable (no data collected).

SAFETY NOTICE:
Strobe and flashing modes may affect people with photosensitive epilepsy. Visual SOS mode is a screen-light signal only and does NOT call or contact emergency services.
`,
  },
  {
    id: 'privacy_policy',
    folderPath: '09_Privacy_Policy/Privacy_Policy.txt',
    title: 'Privacy Policy',
    content: `PRIVACY POLICY
Torch Pro – Flashlight (com.torchpro.flashlight)
Effective Date: December 23, 2026

1. Overview
Torch Pro – Flashlight ("the App") is a 100% offline Android utility application designed with strict zero-permission privacy. This policy explains accurately how the App handles information.

2. Information We Collect
We collect NO personal information, NO device identifiers, NO location data, NO diagnostics, NO usage analytics, and NO crash telemetry. The App has no login, account registration, or remote server.

3. Android Permissions
The App requests ZERO Android permissions in its final manifest. It does NOT request CAMERA, INTERNET, LOCATION, MICROPHONE, CONTACTS, SMS, STORAGE, PHONE, NOTIFICATIONS, or WRITE_SETTINGS. Screen illumination and brightness adjustment operate strictly inside the active application window.

4. Local Preferences Storage
The App stores only non-personal interface preferences (selected theme mode, default light color, default brightness level, animation preference, and full-screen power launch preference) inside Android app-private SharedPreferences. Cloud backup is disabled via android:allowBackup="false". You can clear all stored preferences anytime from Settings → Reset Preferences or by clearing app storage in Android Settings.

5. Third-Party Services & Advertisements
The App contains zero advertisements, zero analytics SDKs, zero tracking pixels, and zero third-party network libraries.

6. Children's Privacy
Because the App collects zero data from any user, it does not knowingly collect personal information from children or anyone else.

7. Changes to This Policy
If a future release changes how the App operates (for example, an optional separate permission-enabled edition for rear camera LED control), this Privacy Policy will be updated before publication.

8. Contact
For privacy questions regarding Torch Pro – Flashlight, publish a dedicated developer support email address in the Google Play Console listing before submitting.
`,
  },
  {
    id: 'release_notes',
    folderPath: '10_Release_Notes/Release_Notes.txt',
    title: 'Release Notes (v1.0.0)',
    content: `Torch Pro – Flashlight v1.0.0 (Build 1)
Initial Google Play Console Release Notes

• Launched full-screen Screen Torch with instant ON/OFF power control and window brightness restoration.
• Added smooth brightness slider with 10%, 25%, 50%, 75%, and 100% quick presets plus Max shortcut.
• Included 7 screen-light colors: Pure White, Warm White, Soft Yellow, Red, Blue, Green, and Purple.
• Added Morse SOS visual signaling mode (Slow, Standard, Fast) with automatic lifecycle stop.
• Added Strobe mode (Slow, Medium, Fast + 1–15 Hz slider) with photosensitivity warning and automatic stop.
• Implemented Dark Premium and AMOLED Black themes with private local preference storage.
• Verified strict zero-permission manifest (no CAMERA, INTERNET, or WRITE_SETTINGS).
• Runs 100% offline with zero ads, zero analytics, and zero data collection.
`,
  },
  {
    id: 'signing_instructions',
    folderPath: '04_JKS_Keystore/Signing_Instructions.txt',
    title: 'JKS Keystore & Signing Instructions',
    content: `TORCH PRO – RELEASE KEYSTORE & SIGNING INSTRUCTIONS

STATUS IN WEB SANDBOX:
A binary .jks keystore file cannot be generated inside a web-only build container because JDK (keytool) is not installed here. Run the commands below locally on your computer with JDK 17 installed.

1. GENERATE PROJECT-SPECIFIC RELEASE KEYSTORE
mkdir -p Torch_Pro_Project/04_JKS_Keystore
keytool -genkeypair -v \\
  -keystore Torch_Pro_Project/04_JKS_Keystore/torch-pro-release.jks \\
  -alias torchpro \\
  -keyalg RSA \\
  -keysize 4096 \\
  -validity 10000

Enter a strong, unique store password and key password when prompted.
NEVER commit torch-pro-release.jks or signing.properties to Git or public storage.
Store an encrypted backup in two separate offline locations.

2. CONFIGURE GRADLE SIGNING (NO HARDCODED PASSWORDS)
Copy Torch_Pro_Project/01_Android_Source_Code/signing.properties.example
to   Torch_Pro_Project/01_Android_Source_Code/signing.properties
and fill in:
  storeFile=../04_JKS_Keystore/torch-pro-release.jks
  storePassword=<YOUR_STORE_PASSWORD>
  keyAlias=torchpro
  keyPassword=<YOUR_KEY_PASSWORD>

Alternatively, set environment variables in your shell / CI secrets:
  export TORCH_PRO_STORE_FILE="../04_JKS_Keystore/torch-pro-release.jks"
  export TORCH_PRO_STORE_PASSWORD="<YOUR_STORE_PASSWORD>"
  export TORCH_PRO_KEY_ALIAS="torchpro"
  export TORCH_PRO_KEY_PASSWORD="<YOUR_KEY_PASSWORD>"

3. VERIFY RELEASE APK SIGNATURE
apksigner verify --verbose --print-certs Torch_Pro_Project/02_Release_APK/Torch_Pro_Release.apk

4. VERIFY RELEASE AAB SIGNATURE
jarsigner -verify -verbose -certs Torch_Pro_Project/03_Release_AAB/Torch_Pro_Release.aab

5. FUTURE APP UPDATES
Keep the exact same torch-pro-release.jks (or Google Play App Signing upload key).
Increment versionCode (1 -> 2) and versionName ("1.0.0" -> "1.0.1") in app/build.gradle.kts.
`,
  },
  {
    id: 'build_instructions',
    folderPath: '12_Build_Instructions/Build_Instructions.txt',
    title: 'Android Build & Submission Instructions',
    content: `TORCH PRO – BUILD & GOOGLE PLAY SUBMISSION INSTRUCTIONS

PREREQUISITES (Local Machine)
• Android Studio Ladybug (2024.2+) or newer
• JDK 17
• Android SDK Platform 35 (compileSdk/targetSdk 35) and Build-Tools 35.0.0

STEP 1: Open Source Project
Extract Torch_Pro_Project/ and open 01_Android_Source_Code/ in Android Studio.
Allow Gradle sync to download AndroidX & Compose dependencies.

STEP 2: Run Automated Tests Locally
./gradlew testDebugUnitTest
./gradlew connectedDebugAndroidTest   # requires connected Android device/emulator (API 26+)

STEP 3: Verify Final Merged Manifest Has Zero Permissions
./gradlew processReleaseMainManifest
Inspect app/build/intermediates/merged_manifest/release/processReleaseMainManifest/AndroidManifest.xml
Confirm there are zero <uses-permission> elements for CAMERA, INTERNET, WRITE_SETTINGS, or any dangerous permission.

STEP 4: Generate Signed Release APK & AAB
(After creating torch-pro-release.jks and signing.properties)
./gradlew clean assembleRelease bundleRelease

Copy outputs:
  cp app/build/outputs/apk/release/app-release.apk ../02_Release_APK/Torch_Pro_Release.apk
  cp app/build/outputs/bundle/release/app-release.aab ../03_Release_AAB/Torch_Pro_Release.aab

STEP 5: Google Play Console Upload
1. Create app "Torch Pro – Flashlight" (Tools / Free / No Ads).
2. Upload 03_Release_AAB/Torch_Pro_Release.aab to Internal Testing first.
3. Upload 05_App_Icon/app_icon_512.png and 06_Feature_Graphic/feature_graphic_1024x500.png.
4. Capture and verify device screenshots on a real Android phone or emulator before production rollout.
5. Paste Short_Description.txt and Full_Description.txt.
6. Host Privacy_Policy.txt at a public HTTPS URL and enter that URL in App Content → Privacy Policy.
7. Complete Data Safety (No data collected / No data shared) and Content Rating (Everyone).
8. Provide Reviewer Testing Instructions:
   "Enable Airplane Mode. Launch app. Tap Power to open full-screen Screen Torch. Test Brightness slider (10–100%), all 7 color modes, SOS Signal Start/Stop, Strobe Start/Stop, and Settings persistence. No login or permissions required."
`,
  },
  {
    id: 'testing_report',
    folderPath: '11_Testing_Report/Testing_Report.txt',
    title: 'Honest QA & Testing Report',
    content: `TORCH PRO – QA & TESTING REPORT
Generated: December 23, 2026
Environment: Web Build Sandbox (No JDK / Android SDK / Emulator installed)

EXECUTED & VERIFIED IN THIS ENVIRONMENT:
[PASS] Zero-Permission Source Manifest Check — app/src/main/AndroidManifest.xml declares 0 <uses-permission> entries.
[PASS] Forbidden Permissions Check — No references to CAMERA, INTERNET, LOCATION, MICROPHONE, CONTACTS, SMS, STORAGE, PHONE, NOTIFICATIONS, or WRITE_SETTINGS in manifest.
[PASS] Privacy Backup Hardening — android:allowBackup="false" and empty cloud-backup exclusions configured.
[PASS] No Hardcoded Signing Credentials — app/build.gradle.kts reads signing values only from untracked signing.properties or TORCH_PRO_* environment variables.
[PASS] Interactive Web Preview Verification — Screen Torch ON/OFF, Full-Screen illumination, Brightness slider (10–100%), all 7 colors, SOS Morse sequence (··· --- ···), Strobe (1–15 Hz + safety warning), Settings persistence, and lifecycle visibility stop all implemented and interactive.
[PASS] Brand Asset Generation — 512×512 app icon and 1024×500 feature graphic generated with matching Torch Pro palette (#080B12, #DFFF00, #00BFFF).
[PASS] TypeScript & Vite Production Build — Verified via lint and production bundle build.

NOT EXECUTED (REQUIRES LOCAL ANDROID SDK / DEVICE):
[NOT RUN] Gradle compilation (./gradlew assembleRelease / bundleRelease)
[NOT RUN] JUnit & Compose instrumentation tests on Android API 26–35
[NOT RUN] Final merged release manifest check (after R8/library merge)
[NOT RUN] Physical device Screen Torch brightness restoration check
[NOT RUN] Offline Airplane Mode test on physical Android hardware
[NOT RUN] Keystore generation (torch-pro-release.jks) and apksigner/jarsigner verification
[NOT RUN] Installation test of Torch_Pro_Release.apk on device

REQUIRED BEFORE GOOGLE PLAY SUBMISSION:
Run all [NOT RUN] checks locally using Build_Instructions.txt, replace preview screenshots with genuine device screenshots if required for your release checklist, and verify the signed AAB in Play Console Internal Testing.
`,
  },
  {
    id: 'apk_notice',
    folderPath: '02_Release_APK/README_BUILD_LOCALLY.txt',
    title: 'Release APK Notice',
    content: `Torch_Pro_Release.apk was NOT fabricated in this web sandbox because JDK 17 and the Android SDK are not installed in the container.
Follow 12_Build_Instructions/Build_Instructions.txt to compile and sign the genuine Torch_Pro_Release.apk from 01_Android_Source_Code/.
`,
  },
  {
    id: 'aab_notice',
    folderPath: '03_Release_AAB/README_BUILD_LOCALLY.txt',
    title: 'Release AAB Notice',
    content: `Torch_Pro_Release.aab was NOT fabricated in this web sandbox because JDK 17 and the Android SDK are not installed in the container.
Follow 12_Build_Instructions/Build_Instructions.txt to build and sign the genuine Torch_Pro_Release.aab from 01_Android_Source_Code/.
`,
  },
];

export interface DeliverableStatus {
  folder: string;
  items: string;
  status: 'Ready' | 'Local Build Required';
  notes: string;
}

export const DELIVERABLE_MATRIX: DeliverableStatus[] = [
  {
    folder: '01_Android_Source_Code/',
    items: `${ALL_ANDROID_FILES.length} Kotlin, Compose, XML & Gradle files`,
    status: 'Ready',
    notes: 'Complete project architecture with zero permissions and unit/UI tests.',
  },
  {
    folder: '02_Release_APK/',
    items: 'Torch_Pro_Release.apk',
    status: 'Local Build Required',
    notes: 'Container has no JDK/Android SDK; build commands provided.',
  },
  {
    folder: '03_Release_AAB/',
    items: 'Torch_Pro_Release.aab',
    status: 'Local Build Required',
    notes: 'Container has no JDK/Android SDK; build commands provided.',
  },
  {
    folder: '04_JKS_Keystore/',
    items: 'Signing_Instructions.txt (jks pending)',
    status: 'Local Build Required',
    notes: 'No keytool available here; generate locally and store offline.',
  },
  {
    folder: '05_App_Icon/',
    items: 'app_icon_512.png',
    status: 'Ready',
    notes: 'Exported as exact 512 × 512 PNG in ZIP and standalone download.',
  },
  {
    folder: '06_Feature_Graphic/',
    items: 'feature_graphic_1024x500.png',
    status: 'Ready',
    notes: 'Exported as exact 1024 × 500 PNG with Torch Pro branding.',
  },
  {
    folder: '07_Play_Store_Screenshots/',
    items: '01_Home.png … 07_Settings.png',
    status: 'Ready',
    notes: 'Generated from the actual interactive UI preview screens (web preview PNGs).',
  },
  {
    folder: '08_App_Descriptions/',
    items: 'Short_Description.txt, Full_Description.txt',
    status: 'Ready',
    notes: 'Accurate zero-permission Screen Torch listing and Data Safety guidance.',
  },
  {
    folder: '09_Privacy_Policy/',
    items: 'Privacy_Policy.txt',
    status: 'Ready',
    notes: 'Accurately documents zero data collection and zero permissions.',
  },
  {
    folder: '10_Release_Notes/',
    items: 'Release_Notes.txt',
    status: 'Ready',
    notes: 'Version 1.0.0 release summary.',
  },
  {
    folder: '11_Testing_Report/',
    items: 'Testing_Report.txt',
    status: 'Ready',
    notes: 'Separates executed web/manifest checks from pending Android device tests.',
  },
  {
    folder: '12_Build_Instructions/',
    items: 'Build_Instructions.txt',
    status: 'Ready',
    notes: 'Step-by-step Gradle build, signing, and Play Console checklist.',
  },
];
