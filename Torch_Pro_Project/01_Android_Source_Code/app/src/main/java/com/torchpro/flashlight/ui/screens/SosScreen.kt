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
