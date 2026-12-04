import { expect, type Locator, type Page } from "@playwright/test";

// Presses an arrow key in a radio group and holds it until the option is
// checked, as a real key press does. Radix moves the focus (and so the choice)
// a moment after keydown; an instant keyup can come first and leave the option
// focused but not chosen.
export async function pressArrow(page: Page, key: string, option: Locator) {
  await page.keyboard.down(key);
  await expect(option).toBeFocused();
  await expect(option).toBeChecked();
  await page.keyboard.up(key);
}
