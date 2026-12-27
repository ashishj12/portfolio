import { baseURL, launch, monitor } from "./support.mjs";
import assert from "node:assert/strict";

async function decodeImages(page) {
  await page.evaluate(async () => {
    // Let the browser reselect srcset candidates after a viewport change.
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    for (const image of document.images) {
      image.loading = "eager";
      await image.decode();
    }
  });
}

const browser = await launch(true);
try {
  const page = await browser.newPage();
  const verify = monitor(page);
  if (process.env.BROWSER === "webkit")
    await page.addInitScript(() => {
      const get = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, ...args) {
        return type === "webgl2" ? null : get.call(this, type, ...args);
      };
    });

  const home = await page.goto(baseURL);
  assert.match(
    home.headers()["content-security-policy"],
    /frame-ancestors 'none'/,
  );

  assert.equal(home.headers()["x-content-type-options"], "nosniff");
  assert.equal(home.headers()["x-powered-by"], undefined);

  assert.equal(
    home.headers()["referrer-policy"],
    "strict-origin-when-cross-origin",
  );

  const card = await page.request.get(baseURL + "/share.png");
  assert.equal(card.headers()["content-type"], "image/png");

  const structuredData = async () =>
    JSON.parse(
      await page
        .locator('script[type="application/ld+json"]')
        .first()
        .textContent(),
    )["@graph"];

  const [author, profile] = await structuredData();
  assert.equal(author.name, "Ashish Kumar");
  assert.equal(profile.mainEntity["@id"], author["@id"]);
  assert.equal(profile.hasPart.length, 4);

  const resume = await page.request.get(baseURL + "/Ashish-Resume.pdf");
  assert(resume.ok());

  assert.match(resume.headers()["content-type"], /^application\/pdf/);
  const invalidImage = await page.request.get(
    baseURL + "/_next/image?url=%2FAshish-Resume.pdf&w=640&q=75",
  );

  assert.equal(invalidImage.status(), 400);
  await page.evaluate(() => document.fonts.ready);

  for (const [width, height] of [
    [320, 690],
    [360, 800],
    [375, 812],
    [390, 844],
    [430, 932],
    [768, 1024],
    [1024, 768],
    [1280, 720],
    [1440, 900],
    [1920, 1080],
  ]) {
    await page.setViewportSize({ width, height });
    await decodeImages(page);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "overflow at " + width,
    );
    assert(
      await page
        .locator("h1")
        .evaluate(
          (el) =>
            el.getBoundingClientRect().right <= innerWidth &&
            el.scrollWidth + el.getBoundingClientRect().left <= innerWidth,
        ),
    );
  }
  assert.equal(await page.locator("article").count(), 4);
  assert.equal(await page.locator(".masthead>nav a").count(), 4);
  assert.equal(
    await page.locator("a.email").getAttribute("href"),
    "mailto:jangidashish38@gmail.com",
  );

  assert.equal(
    await page.locator("a.resume").getAttribute("href"),
    "/Ashish-Resume.pdf",
  );
  await page.locator('.masthead>nav a[href="/about"]').click();
  await page.locator(".staticModel").waitFor();
  assert.equal(await page.locator(".exhibit li").count(), 5);
  assert.equal(await page.locator("canvas").count(), 0);

  await page.locator('.masthead>nav a[href="/contact"]').click();
  await page.waitForURL("**/contact");

  for (const section of ["work", "about", "experience", "contact"]) {
    const route = await page.request.get(baseURL + "/" + section);
    assert.equal(route.status(), 200);
    assert.equal(route.url(), baseURL + "/" + section);
  }

  const response = await page.request.get(baseURL + "/sitemap.xml");
  assert(response.ok());
  
  const sitemap = await response.text();
  for (const path of ["icon.svg", "robots.txt"])
    assert((await page.request.get(baseURL + "/" + path)).ok());
  assert.equal(
    (await page.request.get(baseURL + "/missing-route")).status(),
    404,
  );
  assert.equal(
    (await page.request.get(baseURL + "/work/unknown")).status(),
    404,
  );
  for (const slug of ["mockmate", "relay-cx", "geosense", "edutrack"]) {
    assert(sitemap.includes("/work/" + slug));
    await page
      .locator("#" + slug + " .links a")
      .first()
      .click();
    await page.waitForURL("**/work/" + slug);
    const [, detail] = await structuredData();
    assert(detail.url.endsWith("/work/" + slug));
    assert.equal(
      detail.mainEntity.codeRepository,
      await page.locator(".caseHead a").first().getAttribute("href"),
    );
    assert.equal(await page.locator(".caseBody section").count(), 4);
    assert.equal(await page.locator(".flow li").count(), 4);
    assert.match(
      await page.locator(".caseHead a").first().getAttribute("href"),
      /^https:\/\/github.com\/ashishj12\//,
    );
    await decodeImages(page);
    await page.setViewportSize({ width: 320, height: 690 });
    await decodeImages(page);
    assert(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      "detail overflow " + slug,
    );
    await page.locator(".endCase .back").click();
    await page.waitForURL("**/work");
    await decodeImages(page);
  }
  await page.locator("#work").evaluate((el) => el.scrollIntoView());
  await decodeImages(page);
  verify();
  const plain = await browser.newPage({
    javaScriptEnabled: false,
    viewport: { width: 375, height: 812 },
  });
  await plain.goto(baseURL);
  await plain.locator(".mobileMenu summary").click();
  await plain.locator('.mobileMenu a[href="/#work"]').click();
  await plain.locator("#geosense h3 a").click();
  await plain.waitForURL("**/work/geosense");
  assert.equal(await plain.locator(".caseBody section").count(), 4);
  console.log(
    "Responsive layout, case studies, diagram, images, contact, resume, SEO routes, no-JS navigation and 404 checks passed",
  );
} finally {
  await browser.close();
}
