import { test, expect } from "@playwright/test";

test("Reservation Page has heading", async ({ page }) => {
  await page.goto("http://localhost:5173");
  const h2Ele = page.locator("h2");
  await expect(h2Ele).toHaveText(/Reservation List/);
});
