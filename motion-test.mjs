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
