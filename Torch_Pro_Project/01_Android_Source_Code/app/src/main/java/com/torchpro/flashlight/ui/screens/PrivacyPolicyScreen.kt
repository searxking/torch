package com.torchpro.flashlight.ui.screens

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
