import { readFileSync } from 'node:fs';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { parse } from 'yaml';

// Assertions read expected values from the content file, so they track whatever Max has edited.
const frontmatter = readFileSync(new URL('../src/content/home.md', import.meta.url), 'utf8').split(/^---$/m)[1];
const content = parse(frontmatter);

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test('introduces Max with name, credentials, and client status', async ({ page }) => {
  await expect(page).toHaveTitle(`${content.name}, ${content.credentials} | ${content.practiceName}`);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(`${content.name}, ${content.credentials}`);
  await expect(page.getByText(content.tagline)).toBeVisible();
  await expect(page.locator('.status')).toHaveAttribute('data-status', content.clientStatus);
});

test('shows the headshot, or initials when there is none', async ({ page }) => {
  const headshot = page.getByRole('img', { name: `Photo of ${content.name}` });
  if (content.photo) {
    await expect(headshot).toBeVisible();
    expect(await headshot.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    // Rendered as a circle regardless of the uploaded photo's proportions.
    const box = (await headshot.boundingBox())!;
    expect(Math.abs(box.width - box.height)).toBeLessThanOrEqual(1);
  } else {
    await expect(headshot).toHaveCount(0);
    await expect(page.locator('.monogram')).toBeVisible();
  }
});

test('renders every content section', async ({ page }) => {
  for (const heading of ['About me', 'What I can help with', 'How I work', 'The practical stuff', 'Getting in touch']) {
    await expect(page.getByRole('heading', { level: 2, name: heading })).toBeVisible();
  }
  for (const item of content.helpWith) {
    await expect(page.locator('.tags li', { hasText: item })).toBeVisible();
  }
  for (const approach of content.approaches) {
    await expect(page.getByText(approach.description)).toBeVisible();
  }
});

test('contact links point at the right email and phone', async ({ page }) => {
  await expect(page.getByTestId('contact-email')).toHaveAttribute('href', `mailto:${content.email}`);
  const digits = content.phone.replace(/\D/g, '');
  await expect(page.getByTestId('contact-phone')).toHaveAttribute('href', `tel:+1${digits}`);
});

test('shows the full office address', async ({ page }) => {
  const { street, city, state, zip } = content.office;
  await expect(page.locator('#contact address')).toHaveText(`${street}${city}, ${state} ${zip}`);
});

test('shows the crisis notice', async ({ page }) => {
  const notice = page.getByTestId('crisis-notice');
  await expect(notice).toContainText('911');
  await expect(notice.getByRole('link', { name: '988' })).toHaveAttribute('href', 'tel:988');
});

test('every nav link targets a section that exists', async ({ page }) => {
  const hrefs = await page.getByRole('navigation', { name: 'Sections' }).getByRole('link').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')),
  );
  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    await expect(page.locator(href!)).toHaveCount(1);
  }
});

test('has no detectable accessibility violations', async ({ page }) => {
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa']).analyze();
  expect(results.violations).toEqual([]);
});
