package com.torchpro.flashlight

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createAndroidComposeRule
import androidx.compose.ui.test.onNodeWithContentDescription
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import org.junit.Rule
import org.junit.Test

class TorchUiTest {

    @get:Rule
    val composeRule = createAndroidComposeRule<MainActivity>()

    @Test
    fun homeScreenDisplaysCoreControls() {
        composeRule.onNodeWithText("Torch Pro").assertIsDisplayed()
        composeRule.onNodeWithContentDescription("Toggle Screen Torch").assertIsDisplayed()
        composeRule.onNodeWithText("Brightness").assertIsDisplayed()
    }

    @Test
    fun canNavigateToSosStrobeAndSettings() {
        composeRule.onNodeWithText("SOS").performClick()
        composeRule.onNodeWithText("SOS Signal").assertIsDisplayed()

        composeRule.onNodeWithText("Strobe").performClick()
        composeRule.onNodeWithText("Strobe Mode").assertIsDisplayed()

        composeRule.onNodeWithText("Torch").performClick()
        composeRule.onNodeWithContentDescription("Settings").performClick()
        composeRule.onNodeWithText("Settings").assertIsDisplayed()
    }
}
