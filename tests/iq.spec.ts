import { test, expect } from "@playwright/test";

test("IQ Wheel aligns all 16 characters, scores and 48 punchlines", async ({
  page,
}) => {
  await page.goto("/app/iq-wheel");
  const wheel = page.locator(".iqWheel .viewport");
  const labels = wheel.locator("text[lengthAdjust]");
  await expect(labels).toHaveCount(16);
  for (let i = 0; i < 16; i++) {
    await page.evaluate((index) => {
      Math.random = () => (index + 0.5) / 16;
    }, i);
    const lines = new Set<string>();
    for (let j = 0; j < 3; j++) {
      await wheel.click();
      await expect(wheel).toBeEnabled();
      const label = labels.nth(i);
      const name = await page.locator(".iqWheel strong").textContent();
      const score = [
        1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 145, 160,
      ][i];
      await expect(wheel.locator("#num")).toHaveText(String(score));
      expect(name?.toUpperCase()).toBe(
        "IQ " + score + " · " + (await label.textContent()),
      );
      const center = await wheel.boundingBox();
      const point = await label.boundingBox();
      expect(
        Math.abs(point!.x + point!.width / 2 - center!.x - center!.width / 2),
      ).toBeLessThan(3);
      expect(point!.y).toBeLessThan(center!.y + center!.height / 2);
      const line = await page.locator(".iqWheel p").innerText();
      expect(line).toBeTruthy();
      lines.add(line);
    }
    expect(lines.size).toBe(3);
  }
});
