package com.torchpro.flashlight.ui.screens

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
                text = if (isRunning) "$frequencyHz Hz Active" else "Strobe Off",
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
            Text("Speed: $frequencyHz Hz", color = TorchWhite, style = MaterialTheme.typography.titleMedium)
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
