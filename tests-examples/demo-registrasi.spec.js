// @ts-check
import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('https://demo.playwright.dev/todomvc');
});


test.describe('New Todo', () => {
  test('should allow me to add todo items', async ({ page }) => {
    // create locator
    const getNama = page.getByPlaceholder('Nama kamu');
    const getEmail = page.getByPlaceholder('Email');
    const getNomorTelepon = page.getByPlaceholder('Nomor Telepon');
    const getSubjek = page.getByPlaceholder('Subjek');
    const getPesan = page.getByPlaceholder('Pesan Kamu');
    

    // fill Nama.
    await getNama.fill('Nofia Hidayati');
    await getEmail.fill('nofiahidayati15@gmail.com');
    await getNomorTelepon.fill('08123456789');
    await getSubjek.fill('Belum ada subjek');
    await getPesan.fill('Belum ada pesan'); 

  });
});