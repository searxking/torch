package com.torchpro.flashlight.ui.screens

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
