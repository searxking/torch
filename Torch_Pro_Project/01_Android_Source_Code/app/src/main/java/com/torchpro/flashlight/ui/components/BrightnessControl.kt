package com.torchpro.flashlight.ui.components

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
