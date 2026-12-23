package com.torchpro.flashlight.ui.screens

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
                text = "${uiState.activeMode.label} · ${uiState.selectedColor.displayName} · ${uiState.brightnessPercent}%",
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
