export interface ProjectFile {
  path: string;
  language: 'kotlin' | 'xml' | 'properties' | 'toml' | 'text' | 'pro' | 'gitignore';
  category: 'Gradle & Signing' | 'Manifest & Resources' | 'Core Kotlin' | 'Compose UI' | 'Tests';
  content: string;
}

export const ANDROID_CONFIG_FILES: ProjectFile[] = [
  {
    path: 'settings.gradle.kts',
    language: 'kotlin',
    category: 'Gradle & Signing',
    content: `pluginManagement {
    repositories {
        google {
            content {
                includeGroupByRegex("com\\\\.android.*")
                includeGroupByRegex("com\\\\.google.*")
                includeGroupByRegex("androidx.*")
            }
        }
        mavenCentral()
        gradlePluginPortal()
    }
}

dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories {
        google()
        mavenCentral()
    }
}

rootProject.name = "TorchPro"
include(":app")
`,
  },
  {
    path: 'build.gradle.kts',
    language: 'kotlin',
    category: 'Gradle & Signing',
    content: `plugins {
    alias(libs.plugins.android.application) apply false
    alias(libs.plugins.kotlin.android) apply false
    alias(libs.plugins.kotlin.compose) apply false
}
`,
  },
  {
    path: 'gradle.properties',
    language: 'properties',
    category: 'Gradle & Signing',
    content: `org.gradle.jvmargs=-Xmx2048m -Dfile.encoding=UTF-8
android.useAndroidX=true
kotlin.code.style=official
android.nonTransitiveRClass=true
`,
  },
  {
    path: '.gitignore',
    language: 'gitignore',
    category: 'Gradle & Signing',
    content: `*.iml
.gradle/
/local.properties
/.idea/
.DS_Store
/build/
/app/build/
*.apk
*.aab
*.ap_
*.jks
*.keystore
signing.properties
captures/
`,
  },
  {
    path: 'signing.properties.example',
    language: 'properties',
    category: 'Gradle & Signing',
    content: `# Copy this file to signing.properties (never commit signing.properties to git).
# Alternatively, export TORCH_PRO_* environment variables in your shell or CI secret store.
storeFile=../04_JKS_Keystore/torch-pro-release.jks
storePassword=REPLACE_WITH_STRONG_STORE_PASSWORD
keyAlias=torchpro
keyPassword=REPLACE_WITH_STRONG_KEY_PASSWORD
`,
  },
  {
    path: 'gradle/libs.versions.toml',
    language: 'toml',
    category: 'Gradle & Signing',
    content: `[versions]
agp = "8.7.3"
kotlin = "2.0.21"
coreKtx = "1.15.0"
lifecycle = "2.8.7"
activityCompose = "1.9.3"
composeBom = "2024.12.01"
navigationCompose = "2.8.5"
coreSplashscreen = "1.0.1"
junit = "4.13.2"
androidxJunit = "1.2.1"
espressoCore = "3.6.1"

[libraries]
androidx-core-ktx = { group = "androidx.core", name = "core-ktx", version.ref = "coreKtx" }
androidx-core-splashscreen = { group = "androidx.core", name = "core-splashscreen", version.ref = "coreSplashscreen" }
androidx-lifecycle-runtime-ktx = { group = "androidx.lifecycle", name = "lifecycle-runtime-ktx", version.ref = "lifecycle" }
androidx-lifecycle-runtime-compose = { group = "androidx.lifecycle", name = "lifecycle-runtime-compose", version.ref = "lifecycle" }
androidx-lifecycle-viewmodel-compose = { group = "androidx.lifecycle", name = "lifecycle-viewmodel-compose", version.ref = "lifecycle" }
androidx-activity-compose = { group = "androidx.activity", name = "activity-compose", version.ref = "activityCompose" }
androidx-compose-bom = { group = "androidx.compose", name = "compose-bom", version.ref = "composeBom" }
androidx-compose-ui = { group = "androidx.compose.ui", name = "ui" }
androidx-compose-ui-graphics = { group = "androidx.compose.ui", name = "ui-graphics" }
androidx-compose-ui-tooling = { group = "androidx.compose.ui", name = "ui-tooling" }
androidx-compose-ui-tooling-preview = { group = "androidx.compose.ui", name = "ui-tooling-preview" }
androidx-compose-ui-test-manifest = { group = "androidx.compose.ui", name = "ui-test-manifest" }
androidx-compose-ui-test-junit4 = { group = "androidx.compose.ui", name = "ui-test-junit4" }
androidx-compose-material3 = { group = "androidx.compose.material3", name = "material3" }
androidx-compose-material-icons-extended = { group = "androidx.compose.material", name = "material-icons-extended" }
androidx-navigation-compose = { group = "androidx.navigation", name = "navigation-compose", version.ref = "navigationCompose" }
junit = { group = "junit", name = "junit", version.ref = "junit" }
androidx-junit = { group = "androidx.test.ext", name = "junit", version.ref = "androidxJunit" }
androidx-espresso-core = { group = "androidx.test.espresso", name = "espresso-core", version.ref = "espressoCore" }

[plugins]
android-application = { id = "com.android.application", version.ref = "agp" }
kotlin-android = { id = "org.jetbrains.kotlin.android", version.ref = "kotlin" }
kotlin-compose = { id = "org.jetbrains.kotlin.plugin.compose", version.ref = "kotlin" }
`,
  },
  {
    path: 'app/build.gradle.kts',
    language: 'kotlin',
    category: 'Gradle & Signing',
    content: `import java.util.Properties

plugins {
    alias(libs.plugins.android.application)
    alias(libs.plugins.kotlin.android)
    alias(libs.plugins.kotlin.compose)
}

val signingProps = Properties().apply {
    val file = rootProject.file("signing.properties")
    if (file.isFile) {
        file.inputStream().use { load(it) }
    }
}

fun signingValue(propKey: String, envKey: String): String? =
    signingProps.getProperty(propKey)?.takeIf { it.isNotBlank() }
        ?: System.getenv(envKey)?.takeIf { it.isNotBlank() }

android {
    namespace = "com.torchpro.flashlight"
    compileSdk = 35

    defaultConfig {
        applicationId = "com.torchpro.flashlight"
        minSdk = 26
        targetSdk = 35
        versionCode = 1
        versionName = "1.0.0"

        testInstrumentationRunner = "androidx.test.runner.AndroidJUnitRunner"
        vectorDrawables {
            useSupportLibrary = true
        }
    }

    signingConfigs {
        create("release") {
            val storeFilePath = signingValue("storeFile", "TORCH_PRO_STORE_FILE")
            val storePwd = signingValue("storePassword", "TORCH_PRO_STORE_PASSWORD")
            val alias = signingValue("keyAlias", "TORCH_PRO_KEY_ALIAS")
            val keyPwd = signingValue("keyPassword", "TORCH_PRO_KEY_PASSWORD")

            if (storeFilePath != null && storePwd != null && alias != null && keyPwd != null) {
                storeFile = rootProject.file(storeFilePath)
                storePassword = storePwd
                keyAlias = alias
                keyPassword = keyPwd
            }
        }
    }

    buildTypes {
        release {
            isMinifyEnabled = true
            isShrinkResources = true
            proguardFiles(
                getDefaultProguardFile("proguard-android-optimize.txt"),
                "proguard-rules.pro"
            )
            val releaseSigning = signingConfigs.getByName("release")
            if (releaseSigning.storeFile?.exists() == true) {
                signingConfig = releaseSigning
            }
        }
        debug {
            applicationIdSuffix = ".debug"
            isMinifyEnabled = false
        }
    }

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = "17"
    }

    buildFeatures {
        compose = true
        buildConfig = true
    }

    packaging {
        resources {
            excludes += "/META-INF/{AL2.0,LGPL2.1}"
        }
    }
}

dependencies {
    implementation(libs.androidx.core.ktx)
    implementation(libs.androidx.core.splashscreen)
    implementation(libs.androidx.lifecycle.runtime.ktx)
    implementation(libs.androidx.lifecycle.runtime.compose)
    implementation(libs.androidx.lifecycle.viewmodel.compose)
    implementation(libs.androidx.activity.compose)
    implementation(platform(libs.androidx.compose.bom))
    implementation(libs.androidx.compose.ui)
    implementation(libs.androidx.compose.ui.graphics)
    implementation(libs.androidx.compose.ui.tooling.preview)
    implementation(libs.androidx.compose.material3)
    implementation(libs.androidx.compose.material.icons.extended)
    implementation(libs.androidx.navigation.compose)

    testImplementation(libs.junit)
    androidTestImplementation(libs.androidx.junit)
    androidTestImplementation(libs.androidx.espresso.core)
    androidTestImplementation(platform(libs.androidx.compose.bom))
    androidTestImplementation(libs.androidx.compose.ui.test.junit4)
    debugImplementation(libs.androidx.compose.ui.tooling)
    debugImplementation(libs.androidx.compose.ui.test.manifest)
}
`,
  },
  {
    path: 'app/proguard-rules.pro',
    language: 'pro',
    category: 'Gradle & Signing',
    content: `# Torch Pro – Flashlight ProGuard / R8 Rules
# Zero network SDKs, zero reflection-based JSON libraries, zero analytics.
-dontwarn kotlin.Metadata
-keepattributes *Annotation*,InnerClasses,Signature
`,
  },
  {
    path: 'app/src/main/AndroidManifest.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<?xml version="1.0" encoding="utf-8"?>
<manifest xmlns:android="http://schemas.android.com/apk/res/android">

    <!--
        STRICT ZERO-PERMISSION MANIFEST.
        No CAMERA, INTERNET, LOCATION, MICROPHONE, CONTACTS, SMS,
        STORAGE, PHONE, NOTIFICATIONS, or WRITE_SETTINGS permissions.
        This edition uses the device display (Screen Torch) as its light source.
    -->

    <application
        android:allowBackup="false"
        android:dataExtractionRules="@xml/data_extraction_rules"
        android:fullBackupContent="@xml/backup_rules"
        android:icon="@mipmap/ic_launcher"
        android:label="@string/app_name"
        android:roundIcon="@mipmap/ic_launcher_round"
        android:supportsRtl="true"
        android:theme="@style/Theme.TorchPro.Starting">

        <activity
            android:name=".MainActivity"
            android:configChanges="orientation|screenSize|smallestScreenSize|screenLayout|keyboardHidden"
            android:exported="true"
            android:launchMode="singleTop"
            android:theme="@style/Theme.TorchPro.Starting"
            android:windowSoftInputMode="adjustResize">
            <intent-filter>
                <action android:name="android.intent.action.MAIN" />
                <category android:name="android.intent.category.LAUNCHER" />
            </intent-filter>
        </activity>

    </application>

</manifest>
`,
  },
  {
    path: 'app/src/main/res/values/strings.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<resources>
    <string name="app_name">Torch Pro – Flashlight</string>
    <string name="app_brand">Torch Pro</string>
    <string name="app_subtitle">Professional Flashlight</string>
    <string name="cd_power_button">Toggle Screen Torch</string>
    <string name="cd_settings">Open Settings</string>
    <string name="cd_back">Navigate Back</string>
    <string name="cd_turn_off">Turn Off Screen Light</string>
    <string name="screen_torch_disclosure">Uses your device screen as the light source. Zero permissions requested. Does not control the rear camera LED.</string>
</resources>
`,
  },
  {
    path: 'app/src/main/res/values/colors.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<resources>
    <color name="torch_bg">#080B12</color>
    <color name="torch_surface">#111827</color>
    <color name="torch_card">#182235</color>
    <color name="torch_neon_yellow">#DFFF00</color>
    <color name="torch_electric_blue">#00BFFF</color>
    <color name="torch_white">#FFFFFF</color>
    <color name="torch_secondary_text">#AAB4C5</color>
</resources>
`,
  },
  {
    path: 'app/src/main/res/values/themes.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<resources>
    <style name="Theme.TorchPro" parent="android:Theme.Material.NoActionBar">
        <item name="android:windowBackground">@color/torch_bg</item>
        <item name="android:statusBarColor">@color/torch_bg</item>
        <item name="android:navigationBarColor">@color/torch_bg</item>
        <item name="android:windowLightStatusBar">false</item>
        <item name="android:windowLightNavigationBar">false</item>
    </style>

    <style name="Theme.TorchPro.Starting" parent="Theme.SplashScreen">
        <item name="windowSplashScreenBackground">@color/torch_bg</item>
        <item name="windowSplashScreenAnimatedIcon">@drawable/ic_launcher_foreground</item>
        <item name="postSplashScreenTheme">@style/Theme.TorchPro</item>
    </style>
</resources>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_launcher_background.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path
        android:fillColor="#080B12"
        android:pathData="M0,0h108v108h-108z" />
    <path
        android:fillColor="#111827"
        android:fillAlpha="0.5"
        android:pathData="M54,10a44,44 0 1,0 0,88a44,44 0 1,0 0,-88z" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_launcher_foreground.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <!-- Subtle electric blue beam outline -->
    <path
        android:strokeColor="#00BFFF"
        android:strokeWidth="2.5"
        android:strokeLineCap="round"
        android:pathData="M62,38 L70,28 M68,45 L79,40 M66,53 L78,54 M54,34 L55,22" />
    <!-- Flashlight body in neon yellow -->
    <path
        android:strokeColor="#DFFF00"
        android:strokeWidth="3.5"
        android:strokeLineJoin="round"
        android:fillColor="#080B12"
        android:pathData="M31,69 L48,52 L50,43 L56,37 L69,50 L63,56 L54,58 L37,75 Z" />
    <!-- Switch indicator -->
    <path
        android:strokeColor="#DFFF00"
        android:strokeWidth="3"
        android:strokeLineCap="round"
        android:pathData="M42,64 L46,60" />
    <!-- Lens bar -->
    <path
        android:strokeColor="#00BFFF"
        android:strokeWidth="2.5"
        android:pathData="M53,40 L66,53" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/drawable/ic_torch_logo.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="24dp"
    android:height="24dp"
    android:viewportWidth="24"
    android:viewportHeight="24">
    <path
        android:strokeColor="#DFFF00"
        android:strokeWidth="2"
        android:strokeLineJoin="round"
        android:strokeLineCap="round"
        android:pathData="M4,16 L10,10 L11,7 L13,5 L19,11 L17,13 L14,14 L8,20 Z" />
    <path
        android:strokeColor="#00BFFF"
        android:strokeWidth="1.8"
        android:strokeLineCap="round"
        android:pathData="M16,4 L18,2 M19,7 L22,6 M20,11 L22,11" />
</vector>
`,
  },
  {
    path: 'app/src/main/res/mipmap-anydpi-v26/ic_launcher.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
    <monochrome android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`,
  },
  {
    path: 'app/src/main/res/mipmap-anydpi-v26/ic_launcher_round.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@drawable/ic_launcher_background" />
    <foreground android:drawable="@drawable/ic_launcher_foreground" />
    <monochrome android:drawable="@drawable/ic_launcher_foreground" />
</adaptive-icon>
`,
  },
  {
    path: 'app/src/main/res/xml/data_extraction_rules.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<?xml version="1.0" encoding="utf-8"?>
<data-extraction-rules>
    <cloud-backup>
        <exclude domain="sharedpref" path="." />
    </cloud-backup>
    <device-transfer>
        <exclude domain="sharedpref" path="." />
    </device-transfer>
</data-extraction-rules>
`,
  },
  {
    path: 'app/src/main/res/xml/backup_rules.xml',
    language: 'xml',
    category: 'Manifest & Resources',
    content: `<?xml version="1.0" encoding="utf-8"?>
<full-backup-content>
    <exclude domain="sharedpref" path="." />
</full-backup-content>
`,
  },
];
