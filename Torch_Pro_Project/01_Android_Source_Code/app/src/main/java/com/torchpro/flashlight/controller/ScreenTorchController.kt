package com.torchpro.flashlight.controller

import android.view.Window
import android.view.WindowManager
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import com.torchpro.flashlight.model.TorchTiming

/**
 * Controls window-scoped screen brightness, keep-screen-on flag, and immersive system bars.
 * Never requires WRITE_SETTINGS, CAMERA, or any runtime permission.
 * Automatically saves and restores the window's prior brightness override.
 */
class ScreenTorchController(private val window: Window) {

    private var savedBrightness: Float? = null
    private var isBrightnessApplied: Boolean = false
    private var isImmersiveApplied: Boolean = false

    fun applyLightState(active: Boolean, brightnessPercent: Int) {
        val params = window.attributes
        if (active) {
            if (!isBrightnessApplied) {
                savedBrightness = params.screenBrightness
                isBrightnessApplied = true
            }
            params.screenBrightness = TorchTiming.brightnessToWindowLevel(brightnessPercent)
            window.attributes = params
            window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        } else {
            restoreSystemDefaults()
        }
    }

    fun updateBrightnessIfActive(active: Boolean, brightnessPercent: Int) {
        if (!active) return
        val params = window.attributes
        params.screenBrightness = TorchTiming.brightnessToWindowLevel(brightnessPercent)
        window.attributes = params
    }

    fun setImmersiveMode(enabled: Boolean) {
        if (enabled == isImmersiveApplied) return
        isImmersiveApplied = enabled
        val controller = WindowCompat.getInsetsController(window, window.decorView)
        if (enabled) {
            controller.systemBarsBehavior =
                WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            controller.hide(WindowInsetsCompat.Type.systemBars())
        } else {
            controller.show(WindowInsetsCompat.Type.systemBars())
        }
    }

    fun restoreSystemDefaults() {
        window.clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (isBrightnessApplied) {
            val params = window.attributes
            params.screenBrightness = savedBrightness ?: WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE
            window.attributes = params
            savedBrightness = null
            isBrightnessApplied = false
        }
        setImmersiveMode(false)
    }
}
