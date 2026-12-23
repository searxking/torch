package com.torchpro.flashlight.ui.screens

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
            "Version ${BuildConfig.VERSION_NAME} (${BuildConfig.VERSION_CODE}) · Zero Permissions",
            style = MaterialTheme.typography.labelMedium,
            color = TorchSecondaryText
        )
    }
}
