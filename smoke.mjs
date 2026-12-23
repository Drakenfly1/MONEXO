import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
});
const p = await browser.newPage();
p.setDefaultTimeout(4000);
const errors = [];
p.on("pageerror", (e) => errors.push(e.message));
const base = "http://localhost:5173";
try {
  for (const width of [1360, 390]) {
    await p.setViewportSize({ width, height: 940 });
    for (const path of [
      "/",
      "/tarifs",
      "/faq",
      "/fonctionnalites",
      "/assistant",
      "/app",
    ]) {
      await p.goto(base + path);
      await p.waitForSelector("header,main");
      if (path === "/") {
        await p.waitForTimeout(1100);
        await p.screenshot({ path: "/tmp/home" + width + ".png" });
        for (const selector of [
          ".show",
          ".fan > div:last-child",
          "footer",
          "header",
        ]) {
          await p.locator(selector).scrollIntoViewIfNeeded();
          await p.waitForTimeout(400);
        }
        assert.equal(
          await p
            .locator(".show")
            .evaluate((el) => getComputedStyle(el).opacity),
          "1",
        );
      }
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        path,
      );
    }
    await p.getByText("Ajouter").click();
    await p.locator("[name=name]").fill("Test");
    await p.locator("[name=amount]").fill("150");
    await p.getByText("Enregistrer").click();
    await p.reload();
    await p
      .getByText(/^200\s€/, { exact: true })
      .first()
      .waitFor();
    await p.goto(base + "/tarifs");
    await p.getByText("Essayer Family").click();
    await p.getByText("Confirmer").click();
    await p.getByText("Analyses").click();
    await p.getByText("Exporter CSV").waitFor();
    await p.evaluate(() => localStorage.clear());
  }
  assert.deepEqual(errors, []);
  console.log("OK");
} finally {
  await browser.close();
}
