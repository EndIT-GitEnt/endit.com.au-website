import assert from "node:assert/strict";
import { chromium } from "playwright";

assert.ok(process.argv[2], "Usage: node scripts/smoke-layout.mjs <local Worker URL>");
const { hostname, origin, protocol } = new URL(process.argv[2]);
assert.ok(
  ["http:", "https:"].includes(protocol) && ["127.0.0.1", "localhost", "[::1]"].includes(hostname),
  "The Worker URL must use a loopback address",
);

const appPaths = ["/apps/pocket-key-manager", "/apps/mini-rent-ledger"];
const paths = ["/", ...appPaths, "/apps/mini-rent-ledger/privacy"];
const viewports = [
  { width: 320, columns: 1 },
  { width: 768, columns: 2 },
  { width: 1440, columns: 3 },
];

const browser = await chromium.launch();
try {
  const page = await browser.newPage({ serviceWorkers: "block" });
  page.setDefaultTimeout(10_000);
  await page.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort(),
  );

  for (const { width, columns } of viewports) {
    await page.setViewportSize({ width, height: 900 });
    for (const path of paths) {
      try {
        const response = await page.goto(origin + path);
        assert.ok(response?.ok(), `Expected a successful response, got ${response?.status()}`);

        const { scrollWidth, clientWidth } = await page.evaluate(async () => {
          await document.fonts.ready;
          return {
            scrollWidth: document.documentElement.scrollWidth,
            clientWidth: document.documentElement.clientWidth,
          };
        });
        assert.ok(
          scrollWidth <= clientWidth,
          `Page scrolls horizontally (document ${scrollWidth}px, viewport ${clientWidth}px)`,
        );

        if (appPaths.includes(path)) {
          const audienceSection = page.locator("section").filter({
            has: page.getByRole("heading", { level: 2, name: /^Who uses / }),
          });
          const cardHeadings = audienceSection.getByRole("heading", { level: 3 });
          await cardHeadings.first().waitFor();
          const tops = await cardHeadings.evaluateAll((headings) =>
            headings.map((heading) => heading.getBoundingClientRect().top),
          );
          assert.ok(tops.length >= 3, "Expected at least three audience cards");
          assert.equal(
            tops.filter((top) => Math.abs(top - tops[0]) < 1).length,
            columns,
            "Unexpected number of audience cards in the first row",
          );
        }
      } catch (error) {
        throw new Error(`${path} at ${width}px: ${error.message}`);
      }
    }
  }

  console.log(`Rendered ${paths.length} pages at ${viewports.length} widths without overflow.`);
} finally {
  await browser.close();
}
