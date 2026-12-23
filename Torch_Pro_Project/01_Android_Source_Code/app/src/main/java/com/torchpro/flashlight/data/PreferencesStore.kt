package com.torchpro.flashlight.data

import android.content.Context
import android.content.SharedPreferences
import com.torchpro.flashlight.model.AppThemeMode
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.TorchTiming
import com.torchpro.flashlight.model.UserSettings

/**
 * Strictly private local preferences store using Android SharedPreferences.
 * Stores only UI preferences. Never collects personal data or communicates online.
 */
class PreferencesStore(context: Context) {

    private val prefs: SharedPreferences =
        context.applicationContext.getSharedPreferences(PREFS_NAME, Context.MODE_PRIVATE)

    fun loadSettings(): UserSettings {
        return UserSettings(
            themeMode = AppThemeMode.fromId(prefs.getString(KEY_THEME_MODE, null)),
            defaultColor = LightColor.fromId(prefs.getString(KEY_DEFAULT_COLOR, null)),
            defaultBrightness = TorchTiming.clampBrightness(prefs.getInt(KEY_DEFAULT_BRIGHTNESS, 100)),
            animationsEnabled = prefs.getBoolean(KEY_ANIMATIONS_ENABLED, true),
            openFullScreenOnPower = prefs.getBoolean(KEY_OPEN_FULL_SCREEN, true)
        )
    }

    fun saveSettings(settings: UserSettings) {
        prefs.edit()
            .putString(KEY_THEME_MODE, settings.themeMode.id)
            .putString(KEY_DEFAULT_COLOR, settings.defaultColor.id)
            .putInt(KEY_DEFAULT_BRIGHTNESS, TorchTiming.clampBrightness(settings.defaultBrightness))
            .putBoolean(KEY_ANIMATIONS_ENABLED, settings.animationsEnabled)
            .putBoolean(KEY_OPEN_FULL_SCREEN, settings.openFullScreenOnPower)
            .apply()
    }

    fun resetDefaults(): UserSettings {
        prefs.edit().clear().apply()
        return UserSettings()
    }

    private companion object {
        const val PREFS_NAME = "torch_pro_preferences"
        const val KEY_THEME_MODE = "theme_mode"
        const val KEY_DEFAULT_COLOR = "default_color"
        const val KEY_DEFAULT_BRIGHTNESS = "default_brightness"
        const val KEY_ANIMATIONS_ENABLED = "animations_enabled"
        const val KEY_OPEN_FULL_SCREEN = "open_full_screen"
    }
}
