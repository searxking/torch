package com.torchpro.flashlight.ui.screens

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
