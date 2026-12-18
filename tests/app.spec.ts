import { test, expect } from "@playwright/test";
import { tools } from "../app/catalog";
for (const width of [360, 1280]) {
  test("navigation and alignment at " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page).toHaveURL("/");
    await expect(page.locator(".welcome h1")).toHaveText("SPINCULT");
    await expect(page.getByText("START NOW")).toHaveCount(0);
    await expect(page.locator("nav .row")).toHaveCount(tools.length);
    await expect(page.locator("nav")).toBeVisible();
    await expect(page.locator(".viewport")).toHaveCount(0);
    await page.locator(".row button").first().click();
    await expect(page.getByText("Favorites", { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByText("Favorites", { exact: true })).toBeVisible();
    for (const tool of tools) {
      if (!(await page.locator("nav").isVisible()))
        await page.locator(".menu").click();
      await page
        .locator('nav a[href="/app/' + tool.slug + '"]')
        .last()
        .click();
      await expect(page.locator("h1")).toContainText(tool.name);
      await expect(page).toHaveTitle(tool.pageTitle + " | SPINCULT");
      await expect(page.locator('meta[name="description"]')).toHaveAttribute(
        "content",
        tool.description,
      );
      await expect(page.locator(".guide h2").first()).toHaveText(
        tool.guideHeading,
      );
      if (width < 780) await expect(page.locator("nav")).toBeHidden();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      if (!tool.items.length) continue;
      const wheel = page.locator(".viewport").first();
      await wheel.click();
      await expect(page.locator(".primary").first()).toBeEnabled();
      const offset = await page
        .locator(".unit")
        .first()
        .evaluate((el) => {
          const arrow = el.querySelector(".arrow")!.getBoundingClientRect(),
            wheel = el.querySelector(".disc")!.getBoundingClientRect();
          return Math.abs(
            arrow.x + arrow.width / 2 - wheel.x - wheel.width / 2,
          );
        });
      expect(offset).toBeLessThan(1);
    }
    expect(errors).toEqual([]);
  });
}
test("custom saves, removal, reset, sharing and editing", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/app/custom-wheel");
  await page.getByLabel("Wheel title").fill("Test");
  await page.locator("textarea").fill("A\nB\nC");
  await page.locator(".primary").click();
  await page.getByText("Save", { exact: true }).click();
  await page.getByLabel("Allow removal").check();
  await expect(page.getByText("REMOVE", { exact: true })).toHaveCount(0);
  await page.locator(".primary").click();
  await page.getByText("REMOVE", { exact: true }).click();
  await expect(page.locator("svg path")).toHaveCount(2);
  await page.getByText("RESET", { exact: true }).click();
  await expect(page.locator("svg path")).toHaveCount(3);
  await page.getByText("Shuffle", { exact: true }).click();
  const items = await page.locator("svg").innerHTML();
  await page.getByText("SHARE WHEEL").click();
  await expect(page.getByRole("status")).toContainText("Link copied");
  const url = await page.evaluate(() => navigator.clipboard.readText());
  await page.goto("/app");
  await expect(page).toHaveURL("/");
  await page.goto(url);
  await expect(page.locator(".wheelTitle")).toHaveText("Test");
  expect(await page.locator("svg").innerHTML()).toEqual(items);
  await page.getByText("Edit", { exact: true }).click();
  await page.getByLabel("Wheel title").fill("Second");
  await page.locator(".primary").click();
  await page.getByText("Save", { exact: true }).click();
  await expect(page.locator("select option")).toHaveCount(3);
});
test("independent dice, keyboard, ticks and stop", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.addInitScript(() => {
    const original = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function () {
      const o = original.call(this);
      const schedule = o.frequency.setValueAtTime.bind(o.frequency);
      o.frequency.setValueAtTime = (value, time) => {
        document.body.dataset.frequency = String(value);
        return schedule(value, time);
      };
      return o;
    };
  });
  await page.goto("/app/dice-roller");
  await page.locator(".bar button").click();
  await page.reload();
  await expect(page.locator(".bar button")).toContainText("Sound on");
  const dice = page.locator(".disc");
  const before = await dice.last().getAttribute("style");
  await page.locator(".primary").first().click();
  await expect(page.locator(".primary").first()).toBeDisabled();
  await expect(page.locator("body")).toHaveAttribute("data-frequency", "1300");
  await expect(page.locator(".primary").first()).toBeEnabled();
  await expect(page.locator("body")).toHaveAttribute("data-frequency", "880");
  expect(await dice.last().getAttribute("style")).toBe(before);
  await page.locator("h1").click();
  await page.keyboard.press("Space");
  await expect(page.locator(".primary:disabled")).toHaveCount(2);
});
test("switching tools mid-spin never transfers motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/app/food-wheel");
  await page.locator(".primary").click();
  await expect(page.locator(".primary")).toBeDisabled();
  await page.locator('a[href="/app/magic-8-ball"]').click();
  await expect(page.locator("h1")).toContainText("MAGIC 8");
  await expect(page.locator(".primary")).toBeEnabled();
  const rotation = await page.locator(".disc").getAttribute("style");
  await page.waitForTimeout(200);
  expect(await page.locator(".disc").getAttribute("style")).toEqual(rotation);
  await page.locator(".viewport").click();
  await expect(page.locator(".primary")).toBeDisabled();
  await expect(page.locator(".eight")).toHaveCSS("transform", "none");
});
test("Food keeps each illustration and color through removal and reset", async ({
  page,
}) => {
  await page.goto("/app/food-wheel");
  const sectors = page.locator(".disc svg > g:has(text)");
  const artwork = () =>
    sectors.evaluateAll((groups) =>
      Object.fromEntries(
        groups.map((g) => [
          g.querySelector("text")!.textContent,
          [
            g.querySelector("path")!.getAttribute("fill"),
            JSON.stringify(
              Array.from(g.querySelectorAll(":scope > g > g *"), (node) => [
                node.tagName,
                node
                  .getAttributeNames()
                  .sort()
                  .map((key) => [key, node.getAttribute(key)]),
              ]),
            ),
          ],
        ]),
      ),
    );
  const original = await artwork();
  expect(Object.keys(original)).toHaveLength(12);
  expect(new Set(Object.values(original).map((pair) => pair[1])).size).toBe(12);
  await page.getByLabel("Allow removal").check();
  const remove = page.getByRole("button", { name: "REMOVE", exact: true });
  for (let n = 11; n >= 2; n--) {
    await page.locator(".primary").click();
    await remove.click();
    await expect(sectors).toHaveCount(n);
    for (const [name, art] of Object.entries(await artwork()))
      expect(art).toEqual(original[name]);
  }
  await page.locator(".primary").click();
  await expect(page.locator(".primary")).toBeEnabled();
  await expect(remove).toHaveCount(0);
  await page.getByRole("button", { name: "RESET", exact: true }).click();
  expect(await artwork()).toEqual(original);
});
test("Magic 8 ends with a chime only when sound is enabled", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const original = AudioContext.prototype.createOscillator;
    AudioContext.prototype.createOscillator = function () {
      const osc = original.call(this);
      const schedule = osc.frequency.setValueAtTime.bind(osc.frequency);
      osc.frequency.setValueAtTime = (value, time) => {
        const log = document.body.dataset;
        log.notes = (log.notes ?? "") + Math.round(value) + ",";
        return schedule(value, time);
      };
      return osc;
    };
  });
  await page.goto("/app/magic-8-ball");
  const spin = page.locator(".primary");
  await spin.click();
  await expect(spin).toBeEnabled();
  expect(await page.locator("body").getAttribute("data-notes")).toBeNull();
  await page.locator(".bar button").click();
  await spin.click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-notes",
    "659,659,988,988,1319,1319,",
  );
  await page.locator(".bar button").click();
  await spin.click();
  await expect(spin).toBeEnabled();
  await expect(page.locator("body")).toHaveAttribute(
    "data-notes",
    "659,659,988,988,1319,1319,",
  );
});

test("Roll Both places each die face under its own arrow", async ({ page }) => {
  await page.goto("/app/dice-roller");
  const roll = page.getByRole("button", { name: "ROLL BOTH" });
  const order = [
    [2, 1, 4, 3, 5, 6],
    [4, 1, 5, 3, 6, 2],
  ];
  for (let i = 0; i < 6; i++) {
    const indices = [i, 5 - i];
    await page.evaluate(
      (indices) => {
        const random = Math.random;
        Math.random = () => {
          const index = indices.shift()!;
          if (!indices.length) Math.random = random;
          return (index + 0.5) / 6;
        };
      },
      [...indices],
    );
    await roll.click();
    await expect(roll).toBeEnabled();
    const faces = await page.locator(".twins svg").evaluateAll((discs) =>
      discs.map((svg) => {
        const groups = Array.from(
          svg.querySelectorAll<SVGGElement>(":scope > g > g"),
        );
        const top = groups.sort(
          (a, b) => a.getScreenCTM()!.f - b.getScreenCTM()!.f,
        )[0];
        const rect = svg.getBoundingClientRect();
        return [
          top.childElementCount,
          Math.abs(top.getScreenCTM()!.e - rect.left - rect.width / 2) < 1,
        ];
      }),
    );
    expect(faces).toEqual(indices.map((index, j) => [order[j][index], true]));
  }
});
test("Activity Wheel keeps the old link and favorite", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "spincult:favorites",
      JSON.stringify(["workout-wheel"]),
    ),
  );
  await page.goto("/app/workout-wheel");
  await expect(page).toHaveURL(/\/app\/activity-wheel$/);
  await expect(page.locator("h1")).toContainText("ACTIVITY WHEEL");
  await expect(
    page.locator("nav details").first().locator("summary"),
  ).toHaveText("Favorites");
  await expect(page.locator('nav a[href="/app/activity-wheel"]')).toHaveCount(
    2,
  );
  await expect(page.locator(".disc svg text")).toHaveText([
    "WALKING",
    "RUNNING",
    "CYCLING",
    "SWIMMING",
    "STRENGTH",
    "YOGA",
    "STRETCHING",
    "RESTDAY",
  ]);
});

test("100 choices on mobile, saved and shared", async ({ page, context }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/app/custom-wheel");
  const names = Array.from(
    { length: 100 },
    (_, i) => "Účastník číslo " + (i + 1) + " 🍀",
  );
  const input = page.locator("textarea");
  await input.fill([...names, "Extra"].join("\n"));
  await expect(page.locator(".primary")).toBeDisabled();
  await input.fill(names.join("\n"));
  await page.locator(".primary").click();
  await expect(page.locator(".disc path")).toHaveCount(100);
  await page.getByText("Save", { exact: true }).click();
  await page.reload();
  await page.locator("select").selectOption({ index: 1 });
  await page.locator(".choiceKey summary").click();
  await expect(page.locator(".choiceKey bdi")).toHaveText(names);
  await page.getByText("SHARE WHEEL").click();
  await expect(page.getByRole("status")).toContainText("Link copied");
  const url = await page.evaluate(() => navigator.clipboard.readText());
  await page.goto("/");
  await page.goto(url);
  await expect(page.locator(".choiceKey bdi")).toHaveText(names);
  await page.getByLabel("Allow removal").check();
  await page.locator(".primary").click();
  await page.getByText("REMOVE", { exact: true }).click();
  await expect(page.locator(".disc path")).toHaveCount(99);
  await page.getByText("RESET", { exact: true }).click();
  await expect(page.locator(".disc path")).toHaveCount(100);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    360,
  );
});
test("duel scores only completed rounds, resets and centers both hands", async ({page})=>{
  await page.goto("/app/rock-paper-scissors");
  await page.evaluate(()=>{Math.random=()=>0.1});
  await page.getByRole("button",{name:"Rock",exact:true}).click();
  await expect(page.locator(".duel [role=status]")).toContainText("Tie");
  for(let n=1;n<=3;n++){
    await page.getByRole("button",{name:"Paper",exact:true}).click();
    await expect(page.locator(".duel b")).toHaveText([String(n),"0"]);
  }
  await expect(page.locator(".duel .disc").first()).toHaveCSS("transform","matrix(-1, 0, 0, -1, 0, 0)");
  await expect(page.locator(".duel .disc").last()).toHaveCSS("transform",/matrix\(0.5, -0.866025,/);
  await page.getByText("PLAY AGAIN").click();
  await expect(page.locator(".duel b")).toHaveText(["0","0"]);
  await page.getByText("Scissors",{exact:true}).click();
  await expect(page.locator(".duel b")).toHaveText(["0","1"]);
});
test("Country Wheel picks a flag and capital",async({page})=>{
 await page.goto("/app/country-wheel");
 await page.evaluate(()=>{Math.random=()=>0});
 await page.locator(".atlas .primary").click();
 await expect(page.locator(".destination")).toContainText("Afghanistan");
 await expect(page.locator(".destination")).toContainText("Kabul");
 await page.evaluate(()=>{Math.random=()=>0.99999});
 await page.locator(".atlas .viewport").click();
 await expect(page.locator(".destination")).toContainText("Zimbabwe");
 await expect(page.locator(".destination")).toContainText("Harare");
});

test("Zombie wheel centers each time and rotates its endings across reloads", async ({page})=>{
 await page.addInitScript(()=>{
  const original=window.setTimeout.bind(window);
  window.setTimeout=((fn:TimerHandler,ms?:number,...args:unknown[])=>original(fn,ms===390||ms===1450?1:ms,...args)) as typeof window.setTimeout;
 });
 await page.goto('/app/zombie-survival-wheel');
 const seen=Array.from({length:24},()=>new Set<string>());
 for(let round=0;round<3;round++){
  if(round)await page.reload();
  await page.waitForFunction(()=>!!document.querySelector<HTMLButtonElement>('#spin')?.onclick);
  for(let i=0;i<24;i++){
   await page.evaluate(i=>{
    Object.defineProperty(crypto,'getRandomValues',{configurable:true,value:()=>[i]});
    document.querySelector<HTMLButtonElement>('#spin')!.click();
   },i);
   await page.waitForFunction(()=>!document.querySelector<HTMLButtonElement>('#spin')!.disabled);
   const result=await page.evaluate(()=>({
    angle:parseFloat(document.querySelector<HTMLElement>('#face')!.style.transform.slice(7)),
    joke:document.querySelector('#line')!.textContent!,
    dead:document.querySelector('.outbreak')!.classList.contains('dead')
   }));
   expect((result.angle+i*15)%360).toBe(0);
   expect(result.dead).toBe(i===12);
   seen[i].add(result.joke);
  }
 }
 expect(new Set(seen.flatMap(group=>[...group])).size).toBe(72);
});

test("Next Life Wheel aligns all animals and rotates fortunes across reloads", async ({page})=>{
 await page.goto('/app/next-life-wheel');
 await expect(page.locator('.nextLife .arrow + .viewport + .primary')).toHaveText('SPIN');
 const seen=Array.from({length:16},()=>new Set<string>());
 for(let round=0;round<3;round++){
  if(round)await page.reload();
  await page.waitForFunction(()=>!!document.querySelector<HTMLButtonElement>('#spin')?.onclick);
  for(let i=0;i<16;i++){
   await page.evaluate(i=>{
    Object.defineProperty(crypto,'getRandomValues',{configurable:true,value:()=>[i]});
    document.querySelector<HTMLButtonElement>('#spin')!.click();
   },i);
   await page.waitForFunction(()=>!document.querySelector<HTMLButtonElement>('#spin')!.disabled);
   const result=await page.evaluate(()=>({
    angle:parseFloat(document.querySelector<HTMLElement>('#face')!.style.transform.slice(7)),
    joke:document.querySelector('#line')!.textContent!,
    label:document.querySelector('#time')!.textContent!
   }));
   expect((result.angle+i*22.5)%360).toBe(0);
   expect(result.label).toContain('cat panda frog rabbit lion koala penguin pig fox owl dog tiger monkey cow bear raccoon'.split(' ')[i]);
   seen[i].add(result.joke);
  }
 }
 expect(new Set(seen.flatMap(group=>[...group])).size).toBe(48);
});
