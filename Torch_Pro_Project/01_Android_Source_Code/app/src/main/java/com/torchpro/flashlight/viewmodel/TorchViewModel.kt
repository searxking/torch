package com.torchpro.flashlight.viewmodel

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
