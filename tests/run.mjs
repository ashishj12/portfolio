import { spawn } from "node:child_process";
import { once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";
import { createRequire } from "node:module";
import { createServer } from "node:net";

const require = createRequire(import.meta.url);
const socket = createServer().listen(0, "127.0.0.1");
await once(socket, "listening");

const { port } = socket.address();
await new Promise((resolve) => socket.close(resolve));
process.env.TEST_URL = "http://127.0.0.1:" + port;

const server = spawn(
  process.execPath,
  [
    require.resolve("next/dist/bin/next"),
    "start",
    "-H",
    "127.0.0.1",
    "-p",
    String(port),
  ],
  { stdio: "inherit" },
);

try {
  for (let attempt = 0; ; attempt++) {
    if (server.exitCode !== null || attempt === 100)
      throw new Error(
        "Production server failed to start. Run npm run build first.",
      );
    const response = await fetch(process.env.TEST_URL).catch((error) => {
      if (error.cause?.code !== "ECONNREFUSED") throw error;
    });
    if (response?.ok) break;
    await delay(150);
  }
  if (!["firefox", "webkit"].includes(process.env.BROWSER))
    await import("./browser.mjs");
  await import("./fallback.mjs");
} finally {
  server.kill();
}
