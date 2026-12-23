package com.torchpro.flashlight

import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.FlashOn
import androidx.compose.material.icons.rounded.Palette
import androidx.compose.material.icons.rounded.Sos
import androidx.compose.material.icons.rounded.Speed
import androidx.compose.material3.Icon
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.currentBackStackEntryAsState
import androidx.navigation.compose.rememberNavController
import com.torchpro.flashlight.model.AppThemeMode
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.SosSpeed
import com.torchpro.flashlight.model.TorchUiState
import com.torchpro.flashlight.ui.screens.AboutScreen
import com.torchpro.flashlight.ui.screens.ColorModesScreen
import com.torchpro.flashlight.ui.screens.FullScreenTorchScreen
import com.torchpro.flashlight.ui.screens.HomeScreen
import com.torchpro.flashlight.ui.screens.PrivacyPolicyScreen
import com.torchpro.flashlight.ui.screens.SettingsScreen
import com.torchpro.flashlight.ui.screens.SosScreen
import com.torchpro.flashlight.ui.screens.StrobeScreen
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchCardBackground
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryBackground
import com.torchpro.flashlight.ui.theme.TorchSecondaryText

private object Routes {
    const val HOME = "home"
    const val COLORS = "colors"
    const val SOS = "sos"
    const val STROBE = "strobe"
    const val SETTINGS = "settings"
    const val ABOUT = "about"
    const val PRIVACY = "privacy"
}

@Composable
fun TorchProApp(
    uiState: TorchUiState,
    onTogglePower: () -> Unit,
    onOpenFullScreen: () -> Unit,
    onCloseFullScreen: () -> Unit,
    onSelectColor: (LightColor) -> Unit,
    onSetBrightness: (Int) -> Unit,
    onSetMaxBrightness: () -> Unit,
    onSetSosSpeed: (SosSpeed) -> Unit,
    onStartSos: () -> Unit,
    onStopSos: () -> Unit,
    onSetStrobeFrequency: (Int) -> Unit,
    onStartStrobe: () -> Unit,
    onStopStrobe: () -> Unit,
    onTurnAllOff: () -> Unit,
    onUpdateThemeMode: (AppThemeMode) -> Unit,
    onUpdateDefaultColor: (LightColor) -> Unit,
    onUpdateDefaultBrightness: (Int) -> Unit,
    onUpdateAnimations: (Boolean) -> Unit,
    onUpdateOpenFullScreen: (Boolean) -> Unit,
    onResetSettings: () -> Unit
) {
    if (uiState.isFullScreenActive) {
        FullScreenTorchScreen(
            color = uiState.selectedColor,
            brightnessPercent = uiState.brightnessPercent,
            onSelectColor = onSelectColor,
            onSetBrightness = onSetBrightness,
            onTurnOff = onCloseFullScreen
        )
        return
    }

    val navController = rememberNavController()
    val navBackStackEntry by navController.currentBackStackEntryAsState()
    val currentRoute = navBackStackEntry?.destination?.route ?: Routes.HOME
    val showBottomBar = currentRoute in setOf(Routes.HOME, Routes.COLORS, Routes.SOS, Routes.STROBE)

    Scaffold(
        modifier = Modifier.fillMaxSize(),
        containerColor = TorchBackground,
        bottomBar = {
            if (showBottomBar) {
                NavigationBar(containerColor = TorchSecondaryBackground) {
                    val itemColors = NavigationBarItemDefaults.colors(
                        selectedIconColor = TorchBackground,
                        selectedTextColor = TorchNeonYellow,
                        indicatorColor = TorchNeonYellow,
                        unselectedIconColor = TorchSecondaryText,
                        unselectedTextColor = TorchSecondaryText
                    )
                    NavigationBarItem(
                        selected = currentRoute == Routes.HOME,
                        onClick = {
                            onStopSos(); onStopStrobe()
                            navController.navigate(Routes.HOME) { launchSingleTop = true }
                        },
                        icon = { Icon(Icons.Rounded.FlashOn, contentDescription = null) },
                        label = { Text("Torch") },
                        colors = itemColors
                    )
                    NavigationBarItem(
                        selected = currentRoute == Routes.COLORS,
                        onClick = {
                            onStopSos(); onStopStrobe()
                            navController.navigate(Routes.COLORS) { launchSingleTop = true }
                        },
                        icon = { Icon(Icons.Rounded.Palette, contentDescription = null) },
                        label = { Text("Colors") },
                        colors = itemColors
                    )
                    NavigationBarItem(
                        selected = currentRoute == Routes.SOS,
                        onClick = {
                            onStopStrobe()
                            navController.navigate(Routes.SOS) { launchSingleTop = true }
                        },
                        icon = { Icon(Icons.Rounded.Sos, contentDescription = null) },
                        label = { Text("SOS") },
                        colors = itemColors
                    )
                    NavigationBarItem(
                        selected = currentRoute == Routes.STROBE,
                        onClick = {
                            onStopSos()
                            navController.navigate(Routes.STROBE) { launchSingleTop = true }
                        },
                        icon = { Icon(Icons.Rounded.Speed, contentDescription = null) },
                        label = { Text("Strobe") },
                        colors = itemColors
                    )
                }
            }
        }
    ) { innerPadding ->
        NavHost(
            navController = navController,
            startDestination = Routes.HOME,
            modifier = Modifier.padding(innerPadding)
        ) {
            composable(Routes.HOME) {
                HomeScreen(
                    uiState = uiState,
                    onTogglePower = onTogglePower,
                    onOpenFullScreen = onOpenFullScreen,
                    onSelectColor = onSelectColor,
                    onSetBrightness = onSetBrightness,
                    onSetMaxBrightness = onSetMaxBrightness,
                    onOpenSettings = {
                        onTurnAllOff()
                        navController.navigate(Routes.SETTINGS)
                    },
                    onOpenColors = { navController.navigate(Routes.COLORS) },
                    onOpenSos = { navController.navigate(Routes.SOS) },
                    onOpenStrobe = { navController.navigate(Routes.STROBE) }
                )
            }
            composable(Routes.COLORS) {
                ColorModesScreen(
                    selectedColor = uiState.selectedColor,
                    brightnessPercent = uiState.brightnessPercent,
                    onSelectColor = onSelectColor,
                    onLaunchFullScreen = onOpenFullScreen
                )
            }
            composable(Routes.SOS) {
                SosScreen(
                    isRunning = uiState.isSosRunning,
                    isLightOn = uiState.sosLightPhaseOn,
                    stageLabel = uiState.sosStageLabel,
                    speed = uiState.sosSpeed,
                    selectedColor = uiState.selectedColor,
                    onSpeedChange = onSetSosSpeed,
                    onStart = onStartSos,
                    onStop = onStopSos
                )
            }
            composable(Routes.STROBE) {
                StrobeScreen(
                    isRunning = uiState.isStrobeRunning,
                    isLightOn = uiState.strobeLightPhaseOn,
                    frequencyHz = uiState.strobeFrequencyHz,
                    selectedColor = uiState.selectedColor,
                    onFrequencyChange = onSetStrobeFrequency,
                    onStart = onStartStrobe,
                    onStop = onStopStrobe
                )
            }
            composable(Routes.SETTINGS) {
                SettingsScreen(
                    settings = uiState.settings,
                    onThemeChange = onUpdateThemeMode,
                    onDefaultColorChange = onUpdateDefaultColor,
                    onDefaultBrightnessChange = onUpdateDefaultBrightness,
                    onAnimationsChange = onUpdateAnimations,
                    onOpenFullScreenChange = onUpdateOpenFullScreen,
                    onResetDefaults = onResetSettings,
                    onOpenAbout = { navController.navigate(Routes.ABOUT) },
                    onOpenPrivacy = { navController.navigate(Routes.PRIVACY) },
                    onBack = { navController.popBackStack() }
                )
            }
            composable(Routes.ABOUT) {
                AboutScreen(onBack = { navController.popBackStack() })
            }
            composable(Routes.PRIVACY) {
                PrivacyPolicyScreen(onBack = { navController.popBackStack() })
            }
        }
    }
}
