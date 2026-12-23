import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
});
try {
  for (const width of [1360, 390]) {
    const p = await browser.newPage({ viewport: { width, height: 850 } });
    p.setDefaultTimeout(5000);
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.goto("http://localhost:5173");
    await p.locator("header").waitFor();
    if (width === 390) {
      await p.locator(".menu").focus();
      await p.keyboard.press("Enter");
      await p.locator("nav").waitFor();
      await p.keyboard.press("Escape");
      await p.locator("nav").waitFor({ state: "hidden" });
    }
    await p.evaluate(() => document.fonts.ready);
    // Check positions on both sides of the spread and on the return journey.
    const samples = await p.evaluate(async (desktop) => {
      const card = document.querySelector(".fan>div:first-child");
      const anchor = desktop ? document.querySelector(".deck") : card;
      const origin = desktop
        ? anchor.getBoundingClientRect().top
        : card.offsetTop;
      const points = desktop
        ? [0, 0.275, 0.55, 0]
        : [-0.95, -0.75, -0.38, -0.95];
      const positions = [];
      for (const t of points) {
        scrollTo(0, origin + t * innerHeight);
        await new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          ),
        );
        positions.push(card.getBoundingClientRect().left);
      }
      return positions;
    }, width > 900);
    const [start, mid, end, back] = samples;
    assert(Math.abs(start - end) > 45, JSON.stringify(samples));
    assert(
      mid > Math.min(start, end) && mid < Math.max(start, end),
      JSON.stringify(samples),
    );
    assert(Math.abs(start - back) < 2, JSON.stringify(samples));
    for (const selector of [
      ".banner",
      ".flow",
      ".show",
      ".fan>div:last-child",
      "footer",
      "header",
    ]) {
      await p
        .locator(selector)
        .evaluate((el) => el.scrollIntoView({ block: "center" }));
      await p.waitForTimeout(350);
    }
    assert(
      await p
        .locator("footer .stars")
        .evaluate((el) => el.classList.contains("paused")),
    );
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.reload();
    await p.locator(".show").waitFor();
    assert.equal(
      await p.evaluate(
        () =>
          document.getAnimations().filter((a) => a instanceof CSSAnimation)
            .length,
      ),
      0,
    );
    assert.equal(
      await p.locator(".show").evaluate((el) => getComputedStyle(el).opacity),
      "1",
    );
    await p.locator("header .btn").click();
    await p.getByText("Ajouter").click();
    await p.keyboard.press("Escape");
    assert.equal(await p.locator("dialog").evaluate((el) => el.open), false);
    p.on("dialog", (d) => d.accept());
    await p.getByRole("button", { name: "Supprimer Hôtel" }).click();
    await p.getByText("Hôtel", { exact: true }).waitFor({ state: "detached" });
    assert.deepEqual(errors, []);
    console.log(width, "OK");
    await p.close();
  }
} finally {
  await browser.close();
}
