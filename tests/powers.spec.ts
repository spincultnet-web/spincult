import { test, expect } from "@playwright/test";

test("Superpower matches 24 sectors and cycles three catches per power", async ({
  page,
}) => {
  await page.goto("/app/superpower-wheel");
  const wheel = page.locator(".superpower .viewport");
  const labels = wheel.locator("text");
  await expect(labels).toHaveCount(24);
  for (let i = 0; i < 24; i++) {
    await page.evaluate((index) => {
      Math.random = () => (index + 0.5) / 24;
    }, i);
    const lines = new Set<string>();
    for (let j = 0; j < 3; j++) {
      await wheel.click();
      await expect(wheel).toBeEnabled();
      const label = labels.nth(i);
      const name = await page.locator(".superpower strong").textContent();
      expect(name?.toUpperCase()).toBe(await label.textContent());
      const center = await wheel.boundingBox();
      const point = await label.boundingBox();
      expect(
        Math.abs(point!.x + point!.width / 2 - center!.x - center!.width / 2),
      ).toBeLessThan(3);
      expect(point!.y).toBeLessThan(center!.y + center!.height / 2);
      const line = await page.locator(".superpower p").innerText();
      expect(line).toBeTruthy();
      lines.add(line);
    }
    expect(lines.size).toBe(3);
  }
});
