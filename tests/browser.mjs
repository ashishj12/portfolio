import { baseURL, launch, monitor } from "./support.mjs";
import assert from "node:assert/strict";
const browser = await launch();
try {
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
  });
  const verify = monitor(page);
  await page.goto(baseURL);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("canvas").count(), 0);
  await page.keyboard.press("Tab");
  assert(await page.locator(".skip:focus-visible").count());
  await page.keyboard.press("Enter");
  await page.waitForURL("**/#main");
  await page.locator(".scroll").click();
  const model = page.locator(".model canvas");
  await model.waitFor();
  await model.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await page.waitForFunction(() => document.querySelector(".exhibit button"));
  const first = page.locator(".exhibit button").first();
  await first.hover();
  await page.locator(".preview button").first().waitFor();
  assert.equal(await first.getAttribute("aria-pressed"), "false");
  await page.mouse.move(0, 0);
  await page.locator(".preview").waitFor({ state: "detached" });
  const rect = await model.boundingBox();
  assert(rect.width > 300 && rect.height > 300);
  await page.mouse.click(rect.x + rect.width / 2, rect.y + rect.height / 2);
  await page.locator(".focused").waitFor({ timeout: 4000 });
  for (const button of await page.locator(".exhibit button").all()) {
    await button.focus();
    const prev = await button.getAttribute("aria-pressed");
    await page.keyboard.press("Enter");
    assert.notEqual(await button.getAttribute("aria-pressed"), prev);
  }
  const extension = await model.evaluateHandle((el) =>
    el.getContext("webgl2").getExtension("WEBGL_lose_context"),
  );
  await extension.evaluate((ext) => ext.loseContext());
  await page.locator(".staticModel").waitFor();
  await extension.evaluate((ext) => ext.restoreContext());
  await extension.dispose();
  await page.locator(".exhibit button").first().waitFor();
  await page.locator(".staticModel").waitFor({ state: "detached" });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.locator(".staticModel").waitFor();
  assert.equal(await page.locator("canvas").count(), 0);
  await page.waitForFunction(
    () => document.getAnimations().length === 0,
    null,
    { timeout: 1000 },
  );
  assert.equal(await page.evaluate(() => document.getAnimations().length), 0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await model.waitFor();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator(".staticModel").waitFor();
  assert.equal(await page.locator("canvas").count(), 0);
  await page.locator(".mobileMenu summary").click();
  await page.keyboard.press("Escape");
  assert.equal(await page.locator(".mobileMenu nav").isVisible(), false);
  await page.locator(".mobileMenu summary").click();
  await page.locator('.mobileMenu a[href="#work"]').click();
  await page.waitForURL("**/#work");
  await page.locator("#mockmate h3 a").click();
  await page.waitForURL("**/work/mockmate");
  await page.locator(".case .back").first().click();
  await page.waitForURL("**/#mockmate");
  await page.setViewportSize({ width: 1440, height: 900 });
  const title = page.locator("#mockmate h3 a");
  await title.hover();
  await page.waitForFunction(
    () => {
      const link = document.querySelector("#mockmate h3 a");
      return (
        link &&
        getComputedStyle(link, "::after").transform ===
          "matrix(1, 0, 0, 1, 0, 0)"
      );
    },
    null,
    { timeout: 3000 },
  );
  const preview = page.locator("#mockmate .inspect");
  await preview.focus();
  await page.keyboard.press("Enter");
  assert.equal(await preview.getAttribute("aria-expanded"), "true");
  await page.locator("#mockmate .plates button").first().click();
  assert.equal(await preview.getAttribute("aria-expanded"), "false");
  await page.locator("#mockmate .notes summary").click();
  await page.locator("#mockmate .notes[open] p").waitFor({ timeout: 2000 });
  await page.locator(".masthead > nav a[href='#work']").click();
  await page.waitForURL("**/#work");
  await title.click();
  await page.locator(".case h1").waitFor();
  await page.goBack();
  await page.waitForURL("**/#work");
  await page.locator("#work").waitFor({ timeout: 5000 });
  verify();
  console.log(
    "3D selection, keyboard input, context loss and restore, reduced motion, resize and mobile navigation passed",
  );
} finally {
  await browser.close();
}
