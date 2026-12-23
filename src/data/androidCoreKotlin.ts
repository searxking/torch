import type { ProjectFile } from './androidConfigFiles';

export const ANDROID_CORE_KOTLIN_FILES: ProjectFile[] = [
  {
    path: 'app/src/main/java/com/torchpro/flashlight/model/TorchModels.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight.model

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
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/data/PreferencesStore.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight.data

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
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/controller/ScreenTorchController.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight.controller

import android.view.Window
import android.view.WindowManager
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import com.torchpro.flashlight.model.TorchTiming

/**
 * Controls window-scoped screen brightness, keep-screen-on flag, and immersive system bars.
 * Never requires WRITE_SETTINGS, CAMERA, or any runtime permission.
 * Automatically saves and restores the window's prior brightness override.
 */
class ScreenTorchController(private val window: Window) {

    private var savedBrightness: Float? = null
    private var isBrightnessApplied: Boolean = false
    private var isImmersiveApplied: Boolean = false

    fun applyLightState(active: Boolean, brightnessPercent: Int) {
        val params = window.attributes
        if (active) {
            if (!isBrightnessApplied) {
                savedBrightness = params.screenBrightness
                isBrightnessApplied = true
            }
            params.screenBrightness = TorchTiming.brightnessToWindowLevel(brightnessPercent)
            window.attributes = params
            window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        } else {
            restoreSystemDefaults()
        }
    }

    fun updateBrightnessIfActive(active: Boolean, brightnessPercent: Int) {
        if (!active) return
        val params = window.attributes
        params.screenBrightness = TorchTiming.brightnessToWindowLevel(brightnessPercent)
        window.attributes = params
    }

    fun setImmersiveMode(enabled: Boolean) {
        if (enabled == isImmersiveApplied) return
        isImmersiveApplied = enabled
        val controller = WindowCompat.getInsetsController(window, window.decorView)
        if (enabled) {
            controller.systemBarsBehavior =
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            controller.hide(WindowInsetsCompat.Type.systemBars())
        } else {
            controller.show(WindowInsetsCompat.Type.systemBars())
        }
    }

    fun restoreSystemDefaults() {
        window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (isBrightnessApplied) {
            val params = window.attributes
            params.screenBrightness = savedBrightness ?: WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE
            window.attributes = params
            savedBrightness = null
            isBrightnessApplied = false
        }
        setImmersiveMode(false)
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/viewmodel/TorchViewModel.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight.viewmodel

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.torchpro.flashlight.data.PreferencesStore
import com.torchpro.flashlight.model.AppThemeMode
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.SosSpeed
import com.torchpro.flashlight.model.TorchMode
import com.torchpro.flashlight.model.TorchTiming
import com.torchpro.flashlight.model.TorchUiState
import com.torchpro.flashlight.model.UserSettings
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.update
import kotlinx.coroutines.isActive
import kotlinx.coroutines.launch

class TorchViewModel(application: Application) : AndroidViewModel(application) {

    private val preferencesStore = PreferencesStore(application)
    private val initialSettings = preferencesStore.loadSettings()

    private val _uiState = MutableStateFlow(
        TorchUiState(
            selectedColor = initialSettings.defaultColor,
            brightnessPercent = initialSettings.defaultBrightness,
            settings = initialSettings
        )
    )
    val uiState: StateFlow<TorchUiState> = _uiState.asStateFlow()

    private var sosJob: Job? = null
    private var strobeJob: Job? = null

    fun toggleScreenTorch() {
        val current = _uiState.value
        if (current.isTorchOn || current.isFullScreenActive) {
            turnAllOff()
        } else {
            stopSignalJobs()
            _uiState.update {
                it.copy(
                    isTorchOn = true,
                    isFullScreenActive = it.settings.openFullScreenOnPower,
                    activeMode = TorchMode.SCREEN_TORCH,
                    sosLightPhaseOn = false,
                    strobeLightPhaseOn = false
                )
            }
        }
    }

    fun openFullScreenTorch() {
        stopSignalJobs()
        _uiState.update {
            it.copy(
                isTorchOn = true,
                isFullScreenActive = true,
                activeMode = TorchMode.SCREEN_TORCH
            )
        }
    }

    fun closeFullScreenTorch() {
        _uiState.update { it.copy(isFullScreenActive = false, isTorchOn = false) }
    }

    fun selectColor(color: LightColor) {
        _uiState.update { it.copy(selectedColor = color) }
    }

    fun setBrightness(percent: Int) {
        val clamped = TorchTiming.clampBrightness(percent)
        _uiState.update { it.copy(brightnessPercent = clamped) }
    }

    fun setMaxBrightness() = setBrightness(TorchTiming.MAX_BRIGHTNESS)

    fun setSosSpeed(speed: SosSpeed) {
        _uiState.update { it.copy(sosSpeed = speed) }
    }

    fun startSos() {
        stopSignalJobs()
        _uiState.update {
            it.copy(
                isTorchOn = false,
                isFullScreenActive = false,
                activeMode = TorchMode.SOS,
                isSosRunning = true,
                sosLightPhaseOn = false,
                sosStageLabel = "S ·"
            )
        }
        sosJob = viewModelScope.launch {
            while (isActive) {
                for (step in TorchTiming.SOS_SEQUENCE) {
                    if (!isActive) break
                    val unitMs = _uiState.value.sosSpeed.unitDurationMs
                    _uiState.update {
                        it.copy(
                            sosLightPhaseOn = step.isLightOn,
                            sosStageLabel = step.stageLabel
                        )
                    }
                    delay(step.units * unitMs)
                }
            }
        }
    }

    fun stopSos() {
        sosJob?.cancel()
        sosJob = null
        _uiState.update {
            it.copy(
                isSosRunning = false,
                sosLightPhaseOn = false,
                sosStageLabel = "Ready"
            )
        }
    }

    fun setStrobeFrequency(hz: Int) {
        val clamped = TorchTiming.clampStrobeHz(hz)
        _uiState.update { it.copy(strobeFrequencyHz = clamped) }
    }

    fun startStrobe() {
        stopSignalJobs()
        _uiState.update {
            it.copy(
                isTorchOn = false,
                isFullScreenActive = false,
                activeMode = TorchMode.STROBE,
                isStrobeRunning = true,
                strobeLightPhaseOn = true
            )
        }
        strobeJob = viewModelScope.launch {
            var phaseOn = true
            while (isActive) {
                val halfPeriod = TorchTiming.strobeHalfPeriodMs(_uiState.value.strobeFrequencyHz)
                _uiState.update { it.copy(strobeLightPhaseOn = phaseOn) }
                delay(halfPeriod)
                phaseOn = !phaseOn
            }
        }
    }

    fun stopStrobe() {
        strobeJob?.cancel()
        strobeJob = null
        _uiState.update {
            it.copy(
                isStrobeRunning = false,
                strobeLightPhaseOn = false
            )
        }
    }

    fun turnAllOff() {
        stopSignalJobs()
        _uiState.update {
            it.copy(
                isTorchOn = false,
                isFullScreenActive = false,
                sosLightPhaseOn = false,
                strobeLightPhaseOn = false
            )
        }
    }

    /**
     * Called automatically when Activity moves to ON_STOP / background
     * so no flashing or light mode continues unattended.
     */
    fun onHostStopped() {
        turnAllOff()
    }

    fun updateThemeMode(mode: AppThemeMode) = saveUpdatedSettings { it.copy(themeMode = mode) }

    fun updateDefaultColor(color: LightColor) = saveUpdatedSettings { it.copy(defaultColor = color) }

    fun updateDefaultBrightness(percent: Int) =
        saveUpdatedSettings { it.copy(defaultBrightness = TorchTiming.clampBrightness(percent)) }

    fun updateAnimationsEnabled(enabled: Boolean) =
        saveUpdatedSettings { it.copy(animationsEnabled = enabled) }

    fun updateOpenFullScreenOnPower(enabled: Boolean) =
        saveUpdatedSettings { it.copy(openFullScreenOnPower = enabled) }

    fun resetSettings() {
        val defaults = preferencesStore.resetDefaults()
        _uiState.update {
            it.copy(
                settings = defaults,
                selectedColor = defaults.defaultColor,
                brightnessPercent = defaults.defaultBrightness
            )
        }
    }

    private fun saveUpdatedSettings(transform: (UserSettings) -> UserSettings) {
        val updated = transform(_uiState.value.settings)
        preferencesStore.saveSettings(updated)
        _uiState.update { it.copy(settings = updated) }
    }

    private fun stopSignalJobs() {
        sosJob?.cancel()
        sosJob = null
        strobeJob?.cancel()
        strobeJob = null
        _uiState.update {
            it.copy(
                isSosRunning = false,
                sosLightPhaseOn = false,
                sosStageLabel = "Ready",
                isStrobeRunning = false,
                strobeLightPhaseOn = false
            )
        }
    }

    override fun onCleared() {
        stopSignalJobs()
        super.onCleared()
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/MainActivity.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.viewModels
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.core.splashscreen.SplashScreen.Companion.installSplashScreen
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.torchpro.flashlight.controller.ScreenTorchController
import com.torchpro.flashlight.ui.theme.TorchProTheme
import com.torchpro.flashlight.viewmodel.TorchViewModel

class MainActivity : ComponentActivity() {

    private val viewModel: TorchViewModel by viewModels()
    private lateinit var screenTorchController: ScreenTorchController

    override fun onCreate(savedInstanceState: Bundle?) {
        installSplashScreen()
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        screenTorchController = ScreenTorchController(window)

        setContent {
            val uiState by viewModel.uiState.collectAsStateWithLifecycle()
            val lightActive = uiState.isTorchOn ||
                uiState.isFullScreenActive ||
                uiState.isSosRunning ||
                uiState.isStrobeRunning

            LaunchedEffect(lightActive, uiState.brightnessPercent, uiState.isFullScreenActive) {
                screenTorchController.applyLightState(lightActive, uiState.brightnessPercent)
                screenTorchController.setImmersiveMode(uiState.isFullScreenActive)
            }

            TorchProTheme(themeMode = uiState.settings.themeMode) {
                TorchProApp(
                    uiState = uiState,
                    onTogglePower = viewModel::toggleScreenTorch,
                    onOpenFullScreen = viewModel::openFullScreenTorch,
                    onCloseFullScreen = viewModel::closeFullScreenTorch,
                    onSelectColor = viewModel::selectColor,
                    onSetBrightness = viewModel::setBrightness,
                    onSetMaxBrightness = viewModel::setMaxBrightness,
                    onSetSosSpeed = viewModel::setSosSpeed,
                    onStartSos = viewModel::startSos,
                    onStopSos = viewModel::stopSos,
                    onSetStrobeFrequency = viewModel::setStrobeFrequency,
                    onStartStrobe = viewModel::startStrobe,
                    onStopStrobe = viewModel::stopStrobe,
                    onTurnAllOff = viewModel::turnAllOff,
                    onUpdateThemeMode = viewModel::updateThemeMode,
                    onUpdateDefaultColor = viewModel::updateDefaultColor,
                    onUpdateDefaultBrightness = viewModel::updateDefaultBrightness,
                    onUpdateAnimations = viewModel::updateAnimationsEnabled,
                    onUpdateOpenFullScreen = viewModel::updateOpenFullScreenOnPower,
                    onResetSettings = viewModel::resetSettings
                )
            }
        }
    }

    override fun onStop() {
        viewModel.onHostStopped()
        screenTorchController.restoreSystemDefaults()
        super.onStop()
    }

    override fun onDestroy() {
        screenTorchController.restoreSystemDefaults()
        super.onDestroy()
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/theme/Color.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight.ui.theme

import androidx.compose.ui.graphics.Color

val TorchBackground = Color(0xFF080B12)
val TorchAmoledBackground = Color(0xFF000000)
val TorchSecondaryBackground = Color(0xFF111827)
val TorchCardBackground = Color(0xFF182235)
val TorchNeonYellow = Color(0xFFDFFF00)
val TorchElectricBlue = Color(0xFF00BFFF)
val TorchWhite = Color(0xFFFFFFFF)
val TorchSecondaryText = Color(0xFFAAB4C5)
val TorchBorderSubtle = Color(0x22FFFFFF)
val TorchDangerRed = Color(0xFFFF4D4F)
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/theme/Type.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val TorchTypography = Typography(
    headlineLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Bold,
        fontSize = 28.sp,
        lineHeight = 34.sp,
        letterSpacing = (-0.5).sp
    ),
    titleLarge = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 20.sp,
        lineHeight = 26.sp
    ),
    titleMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.SemiBold,
        fontSize = 16.sp,
        lineHeight = 22.sp
    ),
    bodyMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Normal,
        fontSize = 14.sp,
        lineHeight = 20.sp
    ),
    labelMedium = TextStyle(
        fontFamily = FontFamily.SansSerif,
        fontWeight = FontWeight.Medium,
        fontSize = 12.sp,
        lineHeight = 16.sp
    )
)
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/theme/Theme.kt',
    language: 'kotlin',
    category: 'Core Kotlin',
    content: `package com.torchpro.flashlight.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import com.torchpro.flashlight.model.AppThemeMode

private fun torchColorScheme(mode: AppThemeMode) = darkColorScheme(
    primary = TorchNeonYellow,
    onPrimary = TorchBackground,
    secondary = TorchElectricBlue,
    onSecondary = TorchBackground,
    background = if (mode == AppThemeMode.AMOLED_BLACK) TorchAmoledBackground else TorchBackground,
    onBackground = TorchWhite,
    surface = if (mode == AppThemeMode.AMOLED_BLACK) TorchBackground else TorchSecondaryBackground,
    onSurface = TorchWhite,
    surfaceVariant = TorchCardBackground,
    onSurfaceVariant = TorchSecondaryText,
    outline = TorchBorderSubtle,
    error = TorchDangerRed
)

@Composable
fun TorchProTheme(
    themeMode: AppThemeMode = AppThemeMode.DARK_PREMIUM,
    content: @Composable () -> Unit
) {
    MaterialTheme(
        colorScheme = torchColorScheme(themeMode),
        typography = TorchTypography,
        content = content
    )
}
`,
  },
];
