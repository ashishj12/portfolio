import { chromium, firefox, webkit } from "playwright";
import assert from "node:assert/strict";
export const baseURL = process.env.TEST_URL;
export function launch(fallback = false) {
  const name = process.env.BROWSER || "chrome";
  if (name === "firefox")
    return firefox.launch({ firefoxUserPrefs: { "webgl.disabled": fallback } });
  if (name === "webkit") return webkit.launch();
  return chromium.launch({
    channel: name === "chromium" ? undefined : name,
    args: [fallback ? "--disable-webgl" : "--enable-unsafe-swiftshader"],
  });
}

export function monitor(page) {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (event) => {
    if (event.type() === "error") errors.push(event.text());
  });
  page.on("response", (response) => {
    if (response.status() >= 400)
      errors.push(response.url() + " " + response.status());
  });
  page.on("requestfailed", (request) =>
    errors.push(request.url() + " " + request.failure()?.errorText),
  );
  return () => assert.deepEqual(errors, []);
}
