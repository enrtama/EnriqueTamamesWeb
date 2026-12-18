import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('home page renders content without private details', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(/Enrique\s*Tamames/);
  await expect(page.locator('[data-entry]')).toHaveCount(6);
  await expect(page.locator('[data-project]')).toHaveCount(4);

  const text = await page.locator('body').innerText();
  expect(text).not.toMatch(/Hoytemastraat|Mercatostraat|1062 CG|1056 PW|\+?0{0,2}31\s?6\d{8}/);
});

test('home page has no accessibility violations', async ({ page }) => {
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});

test('unknown path returns the 404 page', async ({ page }) => {
  const res = await page.goto('/does-not-exist');
  expect(res?.status()).toBe(404);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Not found');
});

