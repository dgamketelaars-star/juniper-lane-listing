// End-to-end checks for the live behaviour of this demo site.
// Run: npm run build && npm run test:e2e   (or: npm run test:e2e -- <deployed url>)
import { startSite, launch, runner, commonDesktop, commonMobile } from "./harness.mjs";
const { base: BASE, stop } = await startSite("/juniper-lane-listing/");
const b = await launch(); const { t, ok, done } = runner();
const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
const errors = []; p.on("pageerror", (e) => errors.push(e.message)); p.on("console", (m) => m.type() === "error" && !m.text().includes("openstreetmap") && errors.push(m.text()));
await p.goto(BASE, { waitUntil: "load" }); await p.waitForSelector("h1");
await commonDesktop(p, t, ok);
await t("gallery: no orphan row", async () => {
  const bottoms = await p.$$eval("#photos li", (l) => l.map((x) => Math.round(x.getBoundingClientRect().bottom)));
  const max = Math.max(...bottoms); ok(bottoms.filter((x) => x === max).length >= 2, bottoms.join());
});
await t("lightbox: arrows wrap, Esc closes, focus returns", async () => {
  await p.locator("#photos li button").nth(0).click();
  await p.waitForSelector("[role=dialog]");
  await p.keyboard.press("ArrowLeft");
  ok((await p.textContent("figcaption")).startsWith("6 / 6"), "wrap");
  await p.keyboard.press("Escape"); await p.waitForTimeout(300);
  ok((await p.locator("[role=dialog]").count()) === 0, "closed");
  ok((await p.evaluate(() => document.activeElement.getAttribute("aria-label")) || "").includes("Front of the house"), "focus");
});
await t("viewing form: errors, focus, success, reset", async () => {
  await p.click("#viewing button[type=submit]");
  ok((await p.locator(".field-error").count()) === 2, "2 errors");
  ok((await p.evaluate(() => document.activeElement.id)) === "name", "focus");
  await p.fill("#name", "Liam Chen"); await p.fill("#email", "liam@x"); await p.click("#viewing button[type=submit]");
  ok((await p.evaluate(() => document.activeElement.id)) === "email", "focus email");
  await p.fill("#email", "liam@example.com"); await p.selectOption("#when", "Saturday");
  await p.click("#viewing button[type=submit]");
  await p.waitForSelector("text=Thank you, Liam");
  await p.click("text=Send another request");
  ok((await p.inputValue("#name")) === "" && (await p.evaluate(() => document.activeElement.id)) === "name", "reset");
});
await t("no console errors", async () => ok(errors.length === 0, errors.join(" | ")));
await commonMobile(b, BASE, t, ok);
await b.close(); stop(); done();
