import type { ProjectFile } from './androidConfigFiles';

export const ANDROID_UI_KOTLIN_FILES: ProjectFile[] = [
  {
    path: 'app/src/main/java/com/torchpro/flashlight/TorchProApp.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight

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
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/components/PowerButton.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.PowerSettingsNew
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchCardBackground
import com.torchpro.flashlight.ui.theme.TorchElectricBlue
import com.torchpro.flashlight.ui.theme.TorchNeonYellow

@Composable
fun PowerButton(
    isOn: Boolean,
    animationsEnabled: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val pulseTransition = rememberInfiniteTransition(label = "torch_pulse")
    val pulseScale by pulseTransition.animateFloat(
        initialValue = 1f,
        targetValue = 1.08f,
        animationSpec = infiniteRepeatable(tween(1200), RepeatMode.Reverse),
        label = "pulse_scale"
    )
    val outerScale = if (isOn && animationsEnabled) pulseScale else 1f
    val buttonBg by animateColorAsState(
        targetValue = if (isOn) TorchNeonYellow else TorchCardBackground,
        animationSpec = tween(200),
        label = "button_bg"
    )
    val iconTint by animateColorAsState(
        targetValue = if (isOn) TorchBackground else TorchNeonYellow,
        animationSpec = tween(200),
        label = "icon_tint"
    )

    Box(modifier = modifier.size(210.dp), contentAlignment = Alignment.Center) {
        if (isOn) {
            Box(
                modifier = Modifier
                    .size(204.dp)
                    .scale(outerScale)
                    .background(
                        brush = Brush.radialGradient(
                            colors = listOf(
                                TorchNeonYellow.copy(alpha = 0.42f),
                                TorchElectricBlue.copy(alpha = 0.16f),
                                Color.Transparent
                            )
                        ),
                        shape = CircleShape
                    )
            )
        }
        Surface(
            onClick = onClick,
            modifier = Modifier.size(148.dp),
            shape = CircleShape,
            color = buttonBg,
            border = BorderStroke(
                width = 2.dp,
                color = if (isOn) TorchElectricBlue else TorchNeonYellow.copy(alpha = 0.5f)
            )
        ) {
            Box(contentAlignment = Alignment.Center) {
                Icon(
                    imageVector = Icons.Rounded.PowerSettingsNew,
                    contentDescription = "Toggle Screen Torch",
                    tint = iconTint,
                    modifier = Modifier.size(60.dp)
                )
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/components/BrightnessControl.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.components

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.model.TorchTiming
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchElectricBlue
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun BrightnessControl(
    brightnessPercent: Int,
    onBrightnessChange: (Int) -> Unit,
    onMaxBrightness: () -> Unit,
    modifier: Modifier = Modifier
) {
    Column(modifier = modifier.fillMaxWidth(), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Brightness", style = MaterialTheme.typography.titleMedium, color = TorchWhite)
            Row(
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Text("$brightnessPercent%", color = TorchNeonYellow, style = MaterialTheme.typography.titleMedium)
                OutlinedButton(
                    onClick = onMaxBrightness,
                    colors = ButtonDefaults.outlinedButtonColors(contentColor = TorchElectricBlue)
                ) {
                    Text("Max")
                }
            }
        }
        Slider(
            value = brightnessPercent.toFloat(),
            onValueChange = { onBrightnessChange(it.toInt()) },
            valueRange = TorchTiming.MIN_BRIGHTNESS.toFloat()..TorchTiming.MAX_BRIGHTNESS.toFloat(),
            colors = SliderDefaults.colors(
                thumbColor = TorchNeonYellow,
                activeTrackColor = TorchNeonYellow,
                inactiveTrackColor = TorchSecondaryText.copy(alpha = 0.25f)
            )
        )
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(6.dp)
        ) {
            TorchTiming.BRIGHTNESS_PRESETS.forEach { preset ->
                val selected = brightnessPercent == preset
                OutlinedButton(
                    onClick = { onBrightnessChange(preset) },
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.outlinedButtonColors(
                        containerColor = if (selected) TorchNeonYellow else TorchBackground,
                        contentColor = if (selected) TorchBackground else TorchSecondaryText
                    )
                ) {
                    Text("$preset%", modifier = Modifier.padding(vertical = 2.dp))
                }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/components/ColorSelector.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Check
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun ColorSelectorRow(
    selectedColor: LightColor,
    onSelectColor: (LightColor) -> Unit,
    modifier: Modifier = Modifier
) {
    Row(
        modifier = modifier.horizontalScroll(rememberScrollState()),
        horizontalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        LightColor.entries.forEach { lightColor ->
            val isSelected = lightColor == selectedColor
            Column(
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(6.dp),
                modifier = Modifier.clickable { onSelectColor(lightColor) }
            ) {
                Surface(
                    shape = CircleShape,
                    border = BorderStroke(
                        width = if (isSelected) 2.5.dp else 1.dp,
                        color = if (isSelected) TorchNeonYellow else TorchSecondaryText.copy(alpha = 0.35f)
                    ),
                    color = lightColor.color,
                    modifier = Modifier.size(44.dp)
                ) {
                    if (isSelected) {
                        Box(contentAlignment = Alignment.Center) {
                            Icon(
                                imageVector = Icons.Rounded.Check,
                                contentDescription = "Selected",
                                tint = if (lightColor.useDarkContent) TorchBackground else TorchWhite,
                                modifier = Modifier.size(20.dp)
                            )
                        }
                    }
                }
                Text(
                    text = lightColor.displayName.substringBefore(" "),
                    fontSize = 11.sp,
                    color = if (isSelected) TorchNeonYellow else TorchSecondaryText
                )
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/HomeScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.Fullscreen
import androidx.compose.material.icons.rounded.Settings
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.R
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.TorchUiState
import com.torchpro.flashlight.ui.components.BrightnessControl
import com.torchpro.flashlight.ui.components.ColorSelectorRow
import com.torchpro.flashlight.ui.components.PowerButton
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchCardBackground
import com.torchpro.flashlight.ui.theme.TorchElectricBlue
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun HomeScreen(
    uiState: TorchUiState,
    onTogglePower: () -> Unit,
    onOpenFullScreen: () -> Unit,
    onSelectColor: (LightColor) -> Unit,
    onSetBrightness: (Int) -> Unit,
    onSetMaxBrightness: () -> Unit,
    onOpenSettings: () -> Unit,
    onOpenColors: () -> Unit,
    onOpenSos: () -> Unit,
    onOpenStrobe: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(horizontal = 20.dp, vertical = 16.dp),
        verticalArrangement = Arrangement.spacedBy(20.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Row(
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(
                    painter = painterResource(R.drawable.ic_torch_logo),
                    contentDescription = null,
                    tint = TorchNeonYellow
                )
                Column {
                    Text("Torch Pro", style = MaterialTheme.typography.titleLarge, color = TorchWhite)
                    Text("Screen Torch · Zero Permissions", style = MaterialTheme.typography.labelMedium, color = TorchSecondaryText)
                }
            }
            IconButton(onClick = onOpenSettings) {
                Icon(Icons.Rounded.Settings, contentDescription = "Settings", tint = TorchWhite)
            }
        }

        Column(
            modifier = Modifier.fillMaxWidth(),
            horizontalAlignment = Alignment.CenterHorizontally,
            verticalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            PowerButton(
                isOn = uiState.isTorchOn,
                animationsEnabled = uiState.settings.animationsEnabled,
                onClick = onTogglePower
            )
            Text(
                text = if (uiState.isTorchOn) "Screen Torch ON" else "Screen Torch OFF",
                style = MaterialTheme.typography.titleMedium,
                color = if (uiState.isTorchOn) TorchNeonYellow else TorchWhite
            )
            Text(
                text = "\${uiState.activeMode.label} · \${uiState.selectedColor.displayName} · \${uiState.brightnessPercent}%",
                style = MaterialTheme.typography.bodyMedium,
                color = TorchSecondaryText
            )
            Button(
                onClick = onOpenFullScreen,
                colors = ButtonDefaults.buttonColors(
                    containerColor = TorchNeonYellow,
                    contentColor = TorchBackground
                ),
                modifier = Modifier.padding(top = 6.dp)
            ) {
                Icon(Icons.Rounded.Fullscreen, contentDescription = null)
                Text("  Open Full-Screen Light")
            }
        }

        Card(
            colors = CardDefaults.cardColors(containerColor = TorchCardBackground),
            shape = RoundedCornerShape(20.dp)
        ) {
            BrightnessControl(
                brightnessPercent = uiState.brightnessPercent,
                onBrightnessChange = onSetBrightness,
                onMaxBrightness = onSetMaxBrightness,
                modifier = Modifier.padding(18.dp)
            )
        }

        Card(
            colors = CardDefaults.cardColors(containerColor = TorchCardBackground),
            shape = RoundedCornerShape(20.dp)
        ) {
            Column(
                modifier = Modifier.padding(18.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween
                ) {
                    Text("Light Color", style = MaterialTheme.typography.titleMedium, color = TorchWhite)
                    Text(uiState.selectedColor.displayName, color = TorchElectricBlue, style = MaterialTheme.typography.labelMedium)
                }
                ColorSelectorRow(selectedColor = uiState.selectedColor, onSelectColor = onSelectColor)
            }
        }

        Text(
            text = "Uses your device display as the light source. Offline, private, and requests zero Android permissions. Does not control the rear camera LED.",
            style = MaterialTheme.typography.labelMedium,
            color = TorchSecondaryText
        )
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/FullScreenTorchScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.TorchTiming
import com.torchpro.flashlight.ui.components.ColorSelectorRow
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun FullScreenTorchScreen(
    color: LightColor,
    brightnessPercent: Int,
    onSelectColor: (LightColor) -> Unit,
    onSetBrightness: (Int) -> Unit,
    onTurnOff: () -> Unit
) {
    Box(
        modifier = Modifier
            .fillMaxSize()
            .background(color.color)
            .padding(24.dp)
    ) {
        Surface(
            color = TorchBackground.copy(alpha = 0.86f),
            shape = RoundedCornerShape(24.dp),
            modifier = Modifier
                .align(Alignment.BottomCenter)
                .fillMaxWidth()
        ) {
            Column(
                modifier = Modifier.padding(18.dp),
                verticalArrangement = Arrangement.spacedBy(12.dp),
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                ColorSelectorRow(selectedColor = color, onSelectColor = onSelectColor)
                Slider(
                    value = brightnessPercent.toFloat(),
                    onValueChange = { onSetBrightness(it.toInt()) },
                    valueRange = TorchTiming.MIN_BRIGHTNESS.toFloat()..TorchTiming.MAX_BRIGHTNESS.toFloat()
                )
                Button(
                    onClick = onTurnOff,
                    colors = ButtonDefaults.buttonColors(
                        containerColor = TorchNeonYellow,
                        contentColor = TorchBackground
                    ),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Text("Turn Off Screen Light ($brightnessPercent%)")
                }
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/ColorModesScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchCardBackground
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun ColorModesScreen(
    selectedColor: LightColor,
    brightnessPercent: Int,
    onSelectColor: (LightColor) -> Unit,
    onLaunchFullScreen: () -> Unit
) {
    LazyColumn(
        modifier = Modifier
            .fillMaxSize()
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        item {
            Text("Color Light Modes", style = MaterialTheme.typography.headlineLarge, color = TorchWhite)
            Text("Instant screen color switching at $brightnessPercent% brightness.", color = TorchSecondaryText)
        }
        items(LightColor.entries) { colorOption ->
            val selected = colorOption == selectedColor
            Surface(
                onClick = { onSelectColor(colorOption) },
                color = TorchCardBackground,
                shape = RoundedCornerShape(16.dp),
                border = BorderStroke(
                    width = if (selected) 2.dp else 1.dp,
                    color = if (selected) TorchNeonYellow else TorchSecondaryText.copy(alpha = 0.2f)
                ),
                modifier = Modifier.fillMaxWidth()
            ) {
                Row(
                    modifier = Modifier.padding(16.dp),
                    horizontalArrangement = Arrangement.spacedBy(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Box(
                        modifier = Modifier
                            .size(40.dp)
                            .background(colorOption.color, CircleShape)
                    )
                    Column(modifier = Modifier.weight(1f)) {
                        Text(colorOption.displayName, style = MaterialTheme.typography.titleMedium, color = TorchWhite)
                        Text(colorOption.description, style = MaterialTheme.typography.bodyMedium, color = TorchSecondaryText)
                    }
                    if (selected) {
                        Text("Active", color = TorchNeonYellow, style = MaterialTheme.typography.labelMedium)
                    }
                }
            }
        }
        item {
            Button(
                onClick = onLaunchFullScreen,
                colors = ButtonDefaults.buttonColors(containerColor = TorchNeonYellow, contentColor = TorchBackground),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text("Illuminate Full Screen")
            }
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/SosScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.SosSpeed
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchCardBackground
import com.torchpro.flashlight.ui.theme.TorchDangerRed
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun SosScreen(
    isRunning: Boolean,
    isLightOn: Boolean,
    stageLabel: String,
    speed: SosSpeed,
    selectedColor: LightColor,
    onSpeedChange: (SosSpeed) -> Unit,
    onStart: () -> Unit,
    onStop: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(18.dp)
    ) {
        Text("SOS Signal", style = MaterialTheme.typography.headlineLarge, color = TorchWhite)
        Text(
            "Screen-based Morse code visual signaling (··· --- ···). Stops automatically when leaving or backgrounding the app.",
            style = MaterialTheme.typography.bodyMedium,
            color = TorchSecondaryText
        )

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(220.dp)
                .background(
                    color = if (isRunning && isLightOn) selectedColor.color else TorchCardBackground,
                    shape = RoundedCornerShape(24.dp)
                ),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = if (isRunning) stageLabel else "SOS Ready",
                style = MaterialTheme.typography.headlineLarge,
                color = if (isRunning && isLightOn && selectedColor.useDarkContent) TorchBackground else TorchWhite
            )
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
            SosSpeed.entries.forEach { option ->
                val selected = option == speed
                OutlinedButton(
                    onClick = { onSpeedChange(option) },
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.outlinedButtonColors(
                        containerColor = if (selected) TorchNeonYellow else TorchBackground,
                        contentColor = if (selected) TorchBackground else TorchSecondaryText
                    )
                ) {
                    Text(option.label)
                }
            }
        }

        Button(
            onClick = if (isRunning) onStop else onStart,
            colors = ButtonDefaults.buttonColors(
                containerColor = if (isRunning) TorchDangerRed else TorchNeonYellow,
                contentColor = if (isRunning) TorchWhite else TorchBackground
            ),
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(if (isRunning) "Stop SOS Signal" else "Start SOS Signal")
        }

        Text(
            "Notice: Visual display signal only. Does not call or alert emergency services.",
            style = MaterialTheme.typography.labelMedium,
            color = TorchSecondaryText
        )
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/StrobeScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Slider
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.StrobePreset
import com.torchpro.flashlight.model.TorchTiming
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchCardBackground
import com.torchpro.flashlight.ui.theme.TorchDangerRed
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun StrobeScreen(
    isRunning: Boolean,
    isLightOn: Boolean,
    frequencyHz: Int,
    selectedColor: LightColor,
    onFrequencyChange: (Int) -> Unit,
    onStart: () -> Unit,
    onStop: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Text("Strobe Mode", style = MaterialTheme.typography.headlineLarge, color = TorchWhite)

        Surface(color = TorchCardBackground, shape = RoundedCornerShape(14.dp)) {
            Text(
                text = "Safety Warning: Rapidly flashing lights may affect individuals with photosensitive epilepsy. Stop immediately if you experience discomfort.",
                style = MaterialTheme.typography.labelMedium,
                color = TorchNeonYellow,
                modifier = Modifier.padding(14.dp)
            )
        }

        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(190.dp)
                .background(
                    color = if (isRunning && isLightOn) selectedColor.color else TorchCardBackground,
                    shape = RoundedCornerShape(24.dp)
                ),
            contentAlignment = Alignment.Center
        ) {
            Text(
                text = if (isRunning) "\$frequencyHz Hz Active" else "Strobe Off",
                style = MaterialTheme.typography.titleLarge,
                color = if (isRunning && isLightOn && selectedColor.useDarkContent) TorchBackground else TorchWhite
            )
        }

        Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.fillMaxWidth()) {
            StrobePreset.entries.forEach { preset ->
                val selected = frequencyHz == preset.frequencyHz
                OutlinedButton(
                    onClick = { onFrequencyChange(preset.frequencyHz) },
                    modifier = Modifier.weight(1f),
                    colors = ButtonDefaults.outlinedButtonColors(
                        containerColor = if (selected) TorchNeonYellow else TorchBackground,
                        contentColor = if (selected) TorchBackground else TorchSecondaryText
                    )
                ) {
                    Text(preset.label)
                }
            }
        }

        Column {
            Text("Speed: \$frequencyHz Hz", color = TorchWhite, style = MaterialTheme.typography.titleMedium)
            Slider(
                value = frequencyHz.toFloat(),
                onValueChange = { onFrequencyChange(it.toInt()) },
                valueRange = TorchTiming.MIN_STROBE_HZ.toFloat()..TorchTiming.MAX_STROBE_HZ.toFloat()
            )
        }

        Button(
            onClick = if (isRunning) onStop else onStart,
            colors = ButtonDefaults.buttonColors(
                containerColor = if (isRunning) TorchDangerRed else TorchNeonYellow,
                contentColor = if (isRunning) TorchWhite else TorchBackground
            ),
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(if (isRunning) "Stop Strobe" else "Start Strobe")
        }
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/SettingsScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.BuildConfig
import com.torchpro.flashlight.model.AppThemeMode
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.UserSettings
import com.torchpro.flashlight.ui.components.BrightnessControl
import com.torchpro.flashlight.ui.components.ColorSelectorRow
import com.torchpro.flashlight.ui.theme.TorchNeonYellow
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun SettingsScreen(
    settings: UserSettings,
    onThemeChange: (AppThemeMode) -> Unit,
    onDefaultColorChange: (LightColor) -> Unit,
    onDefaultBrightnessChange: (Int) -> Unit,
    onAnimationsChange: (Boolean) -> Unit,
    onOpenFullScreenChange: (Boolean) -> Unit,
    onResetDefaults: () -> Unit,
    onOpenAbout: () -> Unit,
    onOpenPrivacy: () -> Unit,
    onBack: () -> Unit
) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(16.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = TorchWhite)
            }
            Text("Settings", style = MaterialTheme.typography.headlineLarge, color = TorchWhite)
        }

        Text("Theme", style = MaterialTheme.typography.titleMedium, color = TorchWhite)
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            AppThemeMode.entries.forEach { mode ->
                val selected = mode == settings.themeMode
                OutlinedButton(
                    onClick = { onThemeChange(mode) },
                    colors = ButtonDefaults.outlinedButtonColors(
                        contentColor = if (selected) TorchNeonYellow else TorchSecondaryText
                    )
                ) {
                    Text(mode.label)
                }
            }
        }

        HorizontalDivider()
        Text("Default Light Color", style = MaterialTheme.typography.titleMedium, color = TorchWhite)
        ColorSelectorRow(selectedColor = settings.defaultColor, onSelectColor = onDefaultColorChange)

        HorizontalDivider()
        BrightnessControl(
            brightnessPercent = settings.defaultBrightness,
            onBrightnessChange = onDefaultBrightnessChange,
            onMaxBrightness = { onDefaultBrightnessChange(100) }
        )

        HorizontalDivider()
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Enable UI Animations", color = TorchWhite)
            Switch(checked = settings.animationsEnabled, onCheckedChange = onAnimationsChange)
        }
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text("Open Full-Screen on Power ON", color = TorchWhite)
            Switch(checked = settings.openFullScreenOnPower, onCheckedChange = onOpenFullScreenChange)
        }

        HorizontalDivider()
        TextButton(onClick = onOpenAbout) { Text("About Torch Pro", color = TorchWhite) }
        TextButton(onClick = onOpenPrivacy) { Text("Privacy Policy", color = TorchWhite) }
        TextButton(onClick = onResetDefaults) { Text("Reset Preferences to Default", color = TorchNeonYellow) }
        Text(
            "Version \${BuildConfig.VERSION_NAME} (\${BuildConfig.VERSION_CODE}) · Zero Permissions",
            style = MaterialTheme.typography.labelMedium,
            color = TorchSecondaryText
        )
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/AboutScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.BuildConfig
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun AboutScreen(onBack: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = TorchWhite)
            }
            Text("About Application", style = MaterialTheme.typography.headlineLarge, color = TorchWhite)
        }
        Text("Torch Pro – Flashlight", style = MaterialTheme.typography.titleLarge, color = TorchWhite)
        Text("Version \${BuildConfig.VERSION_NAME} · com.torchpro.flashlight", color = TorchSecondaryText)
        Text(
            "Torch Pro is a 100% offline, zero-permission Android Screen Torch utility built with Kotlin and Jetpack Compose. It uses your device screen as the light source with adjustable brightness, seven light colors, Morse SOS signaling, and strobe modes.",
            color = TorchSecondaryText
        )
        Text(
            "Note on Camera LED: This zero-permission edition intentionally does not request CAMERA permission and does not control the physical rear camera LED.",
            color = TorchSecondaryText
        )
    }
}
`,
  },
  {
    path: 'app/src/main/java/com/torchpro/flashlight/ui/screens/PrivacyPolicyScreen.kt',
    language: 'kotlin',
    category: 'Compose UI',
    content: `package com.torchpro.flashlight.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ArrowBack
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.ui.theme.TorchSecondaryText
import com.torchpro.flashlight.ui.theme.TorchWhite

@Composable
fun PrivacyPolicyScreen(onBack: () -> Unit) {
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState())
            .padding(20.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onBack) {
                Icon(Icons.AutoMirrored.Rounded.ArrowBack, contentDescription = "Back", tint = TorchWhite)
            }
            Text("Privacy Policy", style = MaterialTheme.typography.headlineLarge, color = TorchWhite)
        }
        Text(
            "Torch Pro – Flashlight collects, stores, transmits, or shares zero personal information. The app operates 100% offline with zero Android runtime permissions.",
            color = TorchSecondaryText
        )
        Text(
            "Local Storage: Only your display preferences (theme, default light color, default brightness, animation toggle, and full-screen preference) are stored privately on your device inside app-private SharedPreferences.",
            color = TorchSecondaryText
        )
        Text(
            "Permissions: None. No CAMERA, INTERNET, LOCATION, MICROPHONE, CONTACTS, SMS, STORAGE, PHONE, NOTIFICATIONS, or WRITE_SETTINGS permissions are requested.",
            color = TorchSecondaryText
        )
        Text(
            "Third Parties: No analytics SDKs, advertising SDKs, crash reporters, or cloud services are included.",
            color = TorchSecondaryText
        )
    }
}
`,
  },
  {
    path: 'app/src/test/java/com/torchpro/flashlight/TorchLogicUnitTest.kt',
    language: 'kotlin',
    category: 'Tests',
    content: `package com.torchpro.flashlight

import com.torchpro.flashlight.model.AppThemeMode
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.SosSpeed
import com.torchpro.flashlight.model.TorchTiming
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class TorchLogicUnitTest {

    @Test
    fun brightnessIsClampedToSafeRange() {
        assertEquals(10, TorchTiming.clampBrightness(-25))
        assertEquals(10, TorchTiming.clampBrightness(0))
        assertEquals(50, TorchTiming.clampBrightness(50))
        assertEquals(100, TorchTiming.clampBrightness(140))
    }

    @Test
    fun brightnessWindowLevelMapsCorrectly() {
        assertEquals(0.1f, TorchTiming.brightnessToWindowLevel(10), 0.001f)
        assertEquals(0.75f, TorchTiming.brightnessToWindowLevel(75), 0.001f)
        assertEquals(1.0f, TorchTiming.brightnessToWindowLevel(100), 0.001f)
    }

    @Test
    fun sosSequenceContainsExactNinePulses() {
        val activePulses = TorchTiming.SOS_SEQUENCE.filter { it.isLightOn }
        assertEquals(9, activePulses.size)
        assertEquals(listOf(1, 1, 1, 3, 3, 3, 1, 1, 1), activePulses.map { it.units })
    }

    @Test
    fun strobeHalfPeriodMatchesFrequency() {
        assertEquals(250L, TorchTiming.strobeHalfPeriodMs(2))
        assertEquals(100L, TorchTiming.strobeHalfPeriodMs(5))
        assertEquals(50L, TorchTiming.strobeHalfPeriodMs(10))
        assertTrue(TorchTiming.strobeHalfPeriodMs(99) >= 33L)
    }

    @Test
    fun enumsResolveSafelyWithFallback() {
        assertEquals(LightColor.PURE_WHITE, LightColor.fromId("unknown"))
        assertEquals(LightColor.RED, LightColor.fromId("red"))
        assertEquals(SosSpeed.STANDARD, SosSpeed.fromId(null))
        assertEquals(AppThemeMode.DARK_PREMIUM, AppThemeMode.fromId("invalid"))
        assertEquals(7, LightColor.entries.size)
    }
}
`,
  },
  {
    path: 'app/src/androidTest/java/com/torchpro/flashlight/TorchUiTest.kt',
    language: 'kotlin',
    category: 'Tests',
    content: `package com.torchpro.flashlight

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import org.junit.Rule
import org.junit.Test

class TorchUiTest {

    @get:Rule
    val composeRule = createAndroidComposeRule<MainActivity>()

    @Test
    fun homeScreenDisplaysCoreControls() {
        composeRule.onNodeWithText("Torch Pro").assertIsDisplayed()
        composeRule.onNodeWithContentDescription("Toggle Screen Torch").assertIsDisplayed()
        composeRule.onNodeWithText("Brightness").assertIsDisplayed()
    }

    @Test
    fun canNavigateToSosStrobeAndSettings() {
        composeRule.onNodeWithText("SOS").performClick()
        composeRule.onNodeWithText("SOS Signal").assertIsDisplayed()

        composeRule.onNodeWithText("Strobe").performClick()
        composeRule.onNodeWithText("Strobe Mode").assertIsDisplayed()

        composeRule.onNodeWithText("Torch").performClick()
        composeRule.onNodeWithContentDescription("Settings").performClick()
        composeRule.onNodeWithText("Settings").assertIsDisplayed()
    }
}
`,
  },
];
