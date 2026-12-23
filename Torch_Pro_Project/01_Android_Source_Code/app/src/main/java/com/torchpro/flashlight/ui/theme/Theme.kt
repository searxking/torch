package com.torchpro.flashlight.ui.theme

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
