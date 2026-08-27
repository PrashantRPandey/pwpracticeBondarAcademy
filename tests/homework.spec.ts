import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test('Home page is opened and Welcome message is displayed', async ({ page }) => {
  await expect(page.locator('.title')).toHaveText('Welcome to Petclinic')
  await page.locator('span:has-text("PET TYPES")').click();
  await expect(page.getByRole('heading', { name: 'Pet Types' })).toHaveText('Pet Types');
  await page.locator('button').filter({ hasText: 'Edit' }).first().click();
  await expect(page.getByRole('heading', { name: 'Edit Pet Type' })).toHaveText('Edit Pet Type');
  await page.locator('input[name="name"]').fill('rabbit');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.locator("input[id='0']")).toHaveValue('rabbit');
  await page.locator('button').filter({ hasText: 'Edit' }).first().click();
  await expect(page.getByRole('heading', { name: 'Edit Pet Type' })).toHaveText('Edit Pet Type');
  await page.locator('input[name="name"]').fill('cat');
  await page.getByRole('button', { name: 'Update' }).click();
  await expect(page.locator("//input[@id='0']")).toHaveValue('cat');
});