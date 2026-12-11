import { test, expect } from '@playwright/test';

// Pierwszy test strony (rozdzielczości z playwright.config.mjs: 1280×800 i 390×844).
test('wpisany bieg 5,2 km w 28:36 jest na liście z tempem 5:30 min/km', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Dziennik biegów' })).toBeVisible();

  const dist = page.locator('#dist');
  const time = page.locator('#time');
  const save = page.getByRole('button', { name: 'Zapisz bieg' });
  for (const field of [page.locator('#date'), dist, time, save, page.locator('#list'), page.locator('#week')]) {
    await expect(field).toBeVisible();
  }

  await dist.fill('5,2');
  await time.fill('28:36');
  await save.click();

  const first = page.locator('#list li').first();
  await expect(first).toContainText('5:30');
  await expect(first).toContainText('min/km');

  const noHorizontalScroll = await page.evaluate(
    () => document.documentElement.scrollWidth <= document.documentElement.clientWidth,
  );
  expect(noHorizontalScroll).toBe(true);
});
