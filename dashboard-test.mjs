import { chromium } from "playwright";
import assert from "node:assert/strict";
const b = await chromium.launch({
  executablePath: process.env.CHROME || "/usr/bin/chromium",
});
try {
  for (const width of [1440, 390]) {
    const p = await b.newPage({
      locale: "fr-FR",
      viewport: { width, height: 950 },
    });
    p.setDefaultTimeout(5000);
    await p.goto("http://localhost:5173/app");
    await p.locator(".curve").waitFor();
    await p.waitForTimeout(1200);
    await p.screenshot({ path: "/tmp/dash" + width + ".png", fullPage: true });
    assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
    await p.getByLabel("Modifier Hôtel").click();
    await p.locator("[name=amount]").fill("300");
    await p.getByText("Enregistrer").click();
    await p.reload();
    await p.locator(".meter b").waitFor();
    assert.equal(await p.locator(".meter b").innerText(), "82 %");
    assert.match(await p.locator(".readout").innerText(), /12\s580/);
    await p.getByLabel("Filtrer par catégorie").selectOption("Transport");
    await p.locator(".row").nth(1).waitFor({ state: "detached" });
    assert.equal(await p.locator(".row").count(), 1);
    await p.getByLabel("Période").fill("2020-01");
    await p.getByText("Aucune opération").waitFor();
    console.log(width, "OK");
  }
} finally {
  await b.close();
}
