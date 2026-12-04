import type { FileChooser, Page } from "@playwright/test";

// Opens a file chooser with `open` (a key press or a click) and returns it.
// Playwright starts catching file choosers when someone waits for one, but it
// does not wait until the browser is ready. A key pressed at once could come
// first, and the chooser was then never caught: 15 of 240 tries failed without
// the round trip to the browser below, and 0 of 240 with it (#396).
export async function openFileChooser(page: Page, open: () => Promise<void>): Promise<FileChooser> {
  const chooser = page.waitForEvent("filechooser");
  await page.evaluate(() => new Promise((resolve) => setTimeout(resolve, 0)));
  await open();
  return chooser;
}
