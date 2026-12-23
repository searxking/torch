package com.torchpro.flashlight.ui.screens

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
        Text("Version ${BuildConfig.VERSION_NAME} · com.torchpro.flashlight", color = TorchSecondaryText)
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
