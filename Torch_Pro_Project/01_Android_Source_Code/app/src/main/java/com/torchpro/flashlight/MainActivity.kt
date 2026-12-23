package com.torchpro.flashlight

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
