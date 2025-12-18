import { test } from '@playwright/test';

test('take a screenshot of the calculator', async ({ page }) => {
  await page.goto('http://localhost:5173/');
  await page.screenshot({ path: 'calculator-screenshot.png' });
});
