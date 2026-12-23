package com.torchpro.flashlight

import com.torchpro.flashlight.model.AppThemeMode
import com.torchpro.flashlight.model.LightColor
import com.torchpro.flashlight.model.SosSpeed
import com.torchpro.flashlight.model.TorchTiming
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class TorchLogicUnitTest {

    @Test
    fun brightnessIsClampedToSafeRange() {
        assertEquals(10, TorchTiming.clampBrightness(-25))
        assertEquals(10, TorchTiming.clampBrightness(0))
        assertEquals(50, TorchTiming.clampBrightness(50))
        assertEquals(100, TorchTiming.clampBrightness(140))
    }

    @Test
    fun brightnessWindowLevelMapsCorrectly() {
        assertEquals(0.1f, TorchTiming.brightnessToWindowLevel(10), 0.001f)
        assertEquals(0.75f, TorchTiming.brightnessToWindowLevel(75), 0.001f)
        assertEquals(1.0f, TorchTiming.brightnessToWindowLevel(100), 0.001f)
    }

    @Test
    fun sosSequenceContainsExactNinePulses() {
        val activePulses = TorchTiming.SOS_SEQUENCE.filter { it.isLightOn }
        assertEquals(9, activePulses.size)
        assertEquals(listOf(1, 1, 1, 3, 3, 3, 1, 1, 1), activePulses.map { it.units })
    }

    @Test
    fun strobeHalfPeriodMatchesFrequency() {
        assertEquals(250L, TorchTiming.strobeHalfPeriodMs(2))
        assertEquals(100L, TorchTiming.strobeHalfPeriodMs(5))
        assertEquals(50L, TorchTiming.strobeHalfPeriodMs(10))
        assertTrue(TorchTiming.strobeHalfPeriodMs(99) >= 33L)
    }

    @Test
    fun enumsResolveSafelyWithFallback() {
        assertEquals(LightColor.PURE_WHITE, LightColor.fromId("unknown"))
        assertEquals(LightColor.RED, LightColor.fromId("red"))
        assertEquals(SosSpeed.STANDARD, SosSpeed.fromId(null))
        assertEquals(AppThemeMode.DARK_PREMIUM, AppThemeMode.fromId("invalid"))
        assertEquals(7, LightColor.entries.size)
    }
}
