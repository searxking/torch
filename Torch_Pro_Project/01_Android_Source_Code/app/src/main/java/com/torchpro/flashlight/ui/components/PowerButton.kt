package com.torchpro.flashlight.ui.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.PowerSettingsNew
import androidx.compose.material3.Icon
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.unit.dp
import com.torchpro.flashlight.ui.theme.TorchBackground
import com.torchpro.flashlight.ui.theme.TorchCardBackground
import com.torchpro.flashlight.ui.theme.TorchElectricBlue
import com.torchpro.flashlight.ui.theme.TorchNeonYellow

@Composable
fun PowerButton(
    isOn: Boolean,
    animationsEnabled: Boolean,
    onClick: () -> Unit,
    modifier: Modifier = Modifier
) {
    val pulseTransition = rememberInfiniteTransition(label = "torch_pulse")
    val pulseScale by pulseTransition.animateFloat(
        initialValue = 1f,
        targetValue = 1.08f,
        animationSpec = infiniteRepeatable(tween(1200), RepeatMode.Reverse),
        label = "pulse_scale"
    )
    val outerScale = if (isOn && animationsEnabled) pulseScale else 1f
    val buttonBg by animateColorAsState(
        targetValue = if (isOn) TorchNeonYellow else TorchCardBackground,
        animationSpec = tween(200),
        label = "button_bg"
    )
    val iconTint by animateColorAsState(
        targetValue = if (isOn) TorchBackground else TorchNeonYellow,
        animationSpec = tween(200),
        label = "icon_tint"
    )

    Box(modifier = modifier.size(210.dp), contentAlignment = Alignment.Center) {
        if (isOn) {
            Box(
                modifier = Modifier
                    .size(204.dp)
                    .scale(outerScale)
                    .background(
                        brush = Brush.radialGradient(
                            colors = listOf(
                                TorchNeonYellow.copy(alpha = 0.42f),
                                TorchElectricBlue.copy(alpha = 0.16f),
                                Color.Transparent
                            )
                        ),
                        shape = CircleShape
                    )
            )
        }
        Surface(
            onClick = onClick,
            modifier = Modifier.size(148.dp),
            shape = CircleShape,
            color = buttonBg,
            border = BorderStroke(
                width = 2.dp,
                color = if (isOn) TorchElectricBlue else TorchNeonYellow.copy(alpha = 0.5f)
            )
        ) {
            Box(contentAlignment = Alignment.Center) {
                Icon(
                    imageVector = Icons.Rounded.PowerSettingsNew,
                    contentDescription = "Toggle Screen Torch",
                    tint = iconTint,
                    modifier = Modifier.size(60.dp)
                )
            }
        }
    }
}
