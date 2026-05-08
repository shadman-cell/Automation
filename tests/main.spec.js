import { test, expect } from '@playwright/test';

// Landing page test
test('Home page', async ({ page }) => {
  await page.goto('https://www.workspaceit.com/', {
    waitUntil: 'domcontentloaded',
  });

  await expect(page).toHaveTitle(
    /Best Web Development & Software Company in Bangladesh/
  );

  await expect(page).toHaveURL('https://www.workspaceit.com/');
});

// Navigate to Message From the Board and return home
test('Navigate to Message From the Board and return home', async ({ page }) => {

  // Open website
  await page.goto('https://www.workspaceit.com/', {
    waitUntil: 'domcontentloaded',
  });

  // Hover on About Us
  const aboutMenu = page.getByRole('link', {
    name: 'About Us',
    exact: true,
  });

  await expect(aboutMenu).toBeVisible();
  await aboutMenu.hover();

  // Locate submenu
  const boardLink = page.getByRole('link', {
    name: 'Message from the board',
    exact: true,
  });

  // Wait until submenu becomes visible
  await expect(boardLink).toBeVisible();

  // Click submenu
  await boardLink.click();

  // Verify navigation
  await expect(page).toHaveURL(/message-from-the-board/);

  // Wait for page fully loaded
  await page.waitForLoadState('domcontentloaded');

  // Click logo to return homepage
  await page.locator('a[href="/"]').first().click();

  // Verify homepage
  await expect(page).toHaveURL('https://www.workspaceit.com/');
});