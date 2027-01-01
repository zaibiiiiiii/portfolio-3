const { chromium } = require("playwright");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 });
  await page.goto("https://www.novusguard.co.uk", { waitUntil: "networkidle", timeout: 90000 });
  await wait(4500);
  await page.screenshot({ path: "/tmp/novus-site.png" });
  await browser.close();
  console.log("done");
})();
