package com.torchpro.flashlight.model

import androidx.compose.ui.graphics.Color

enum class LightColor(
    val id: String,
    val displayName: String,
    val color: Color,
    val useDarkContent: Boolean,
    val description: String
) {
    PURE_WHITE("pure_white", "Pure White", Color(0xFFFFFFFF), true, "Maximum daylight-neutral screen output"),
    WARM_WHITE("warm_white", "Warm White", Color(0xFFFFF1D6), true, "Gentle tungsten tone for night reading"),
    SOFT_YELLOW("soft_yellow", "Soft Yellow", Color(0xFFFFF6A1), true, "Low-glare amber-yellow screen glow"),
    RED("red", "Red", Color(0xFFFF2A2A), false, "Helps preserve dark adaptation"),
    BLUE("blue", "Blue", Color(0xFF1E90FF), false, "High-visibility electric blue beacon"),
    GREEN("green", "Green", Color(0xFF22C55E), true, "Balanced contrast for maps and trails"),
    PURPLE("purple", "Purple", Color(0xFFA855F7), false, "Soft ambient purple screen tint");

    companion object {
        fun fromId(id: String?): LightColor = entries.firstOrNull { it.id == id } ?: PURE_WHITE
    }
}

enum class TorchMode(val label: String) {
    SCREEN_TORCH("Screen Torch"),
    SOS("SOS Signal"),
    STROBE("Strobe")
}

enum class SosSpeed(val id: String, val label: String, val unitDurationMs: Long) {
    SLOW("slow", "Slow", 320L),
    STANDARD("standard", "Standard", 220L),
    FAST("fast", "Fast", 140L);

    companion object {
        fun fromId(id: String?): SosSpeed = entries.firstOrNull { it.id == id } ?: STANDARD
    }
}

enum class StrobePreset(val label: String, val frequencyHz: Int) {
    SLOW("Slow", 2),
    MEDIUM("Medium", 5),
    FAST("Fast", 10)
}

enum class AppThemeMode(val id: String, val label: String) {
    DARK_PREMIUM("dark", "Dark Premium"),
    AMOLED_BLACK("amoled", "AMOLED Black");

    companion object {
        fun fromId(id: String?): AppThemeMode = entries.firstOrNull { it.id == id } ?: DARK_PREMIUM
    }
}

data class SosPulseStep(
    val isLightOn: Boolean,
    val units: Int,
    val stageLabel: String
)

object TorchTiming {
    val BRIGHTNESS_PRESETS = listOf(10, 25, 50, 75, 100)
    const val MIN_BRIGHTNESS = 10
    const val MAX_BRIGHTNESS = 100
    const val MIN_STROBE_HZ = 1
    const val MAX_STROBE_HZ = 15

    // International Morse code for SOS: ... --- ...
    val SOS_SEQUENCE: List<SosPulseStep> = listOf(
        SosPulseStep(true, 1, "S ·"),
        SosPulseStep(false, 1, "S"),
        SosPulseStep(true, 1, "S ··"),
        SosPulseStep(false, 1, "S"),
        SosPulseStep(true, 1, "S ···"),
        SosPulseStep(false, 3, "Pause"),
        SosPulseStep(true, 3, "O —"),
        SosPulseStep(false, 1, "O"),
        SosPulseStep(true, 3, "O ——"),
        SosPulseStep(false, 1, "O"),
        SosPulseStep(true, 3, "O ———"),
        SosPulseStep(false, 3, "Pause"),
        SosPulseStep(true, 1, "S ·"),
        SosPulseStep(false, 1, "S"),
        SosPulseStep(true, 1, "S ··"),
        SosPulseStep(false, 1, "S"),
        SosPulseStep(true, 1, "S ···"),
        SosPulseStep(false, 7, "Repeat Pause")
    )

    fun clampBrightness(percent: Int): Int = percent.coerceIn(MIN_BRIGHTNESS, MAX_BRIGHTNESS)

    fun brightnessToWindowLevel(percent: Int): Float = clampBrightness(percent) / 100f

    fun clampStrobeHz(hz: Int): Int = hz.coerceIn(MIN_STROBE_HZ, MAX_STROBE_HZ)

    fun strobeHalfPeriodMs(hz: Int): Long {
        val safeHz = clampStrobeHz(hz)
        return (500L / safeHz).coerceAtLeast(33L)
    }
}

data class UserSettings(
    val themeMode: AppThemeMode = AppThemeMode.DARK_PREMIUM,
    val defaultColor: LightColor = LightColor.PURE_WHITE,
    val defaultBrightness: Int = 100,
    val animationsEnabled: Boolean = true,
    val openFullScreenOnPower: Boolean = true
)

data class TorchUiState(
    val isTorchOn: Boolean = false,
    val isFullScreenActive: Boolean = false,
    val activeMode: TorchMode = TorchMode.SCREEN_TORCH,
    val selectedColor: LightColor = LightColor.PURE_WHITE,
    val brightnessPercent: Int = 100,
    val isSosRunning: Boolean = false,
    val sosSpeed: SosSpeed = SosSpeed.STANDARD,
    val sosLightPhaseOn: Boolean = false,
    val sosStageLabel: String = "Ready",
    val isStrobeRunning: Boolean = false,
    val strobeFrequencyHz: Int = 5,
    val strobeLightPhaseOn: Boolean = false,
    val settings: UserSettings = UserSettings()
)
