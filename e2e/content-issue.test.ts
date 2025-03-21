import { expect, test } from '@nuxt/test-utils/playwright'

test('test 1', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 2', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 3', async ({ page, goto }) => {
  await goto('/about', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'About Content Version 3' })).toBeVisible()
})

test('test 4', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 5', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 6', async ({ page, goto }) => {
  await goto('/about', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'About Content Version 3' })).toBeVisible()
})
test('test 7', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 8', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 9', async ({ page, goto }) => {
  await goto('/about', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'About Content Version 3' })).toBeVisible()
})
test('test 10', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 11', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'Welcome to Nuxt Content Starter' })).toBeVisible()
})

test('test 12', async ({ page, goto }) => {
  await goto('/about', { waitUntil: 'hydration' })
  await expect(page.getByRole('heading', { name: 'About Content Version 3' })).toBeVisible()
})
