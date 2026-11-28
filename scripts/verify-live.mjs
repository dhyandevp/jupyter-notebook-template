import { chromium } from "playwright";
import fs from "node:fs/promises";
import fsSync from "node:fs";
import path from "node:path";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const BASELINE_DIR = path.resolve(process.cwd(), "visual-baseline");
const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-setuid-sandbox"]
});

const viewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 }
];

const url = "https://jupyter.dhyandev.sbs/";
const results = [];
const consoleErrors = [];

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: "reduce"
  });
  const page = await context.newPage();

  page.on("console", msg => {
    if (msg.type() === "error") {
      consoleErrors.push({ viewport: vp.name, text: msg.text() });
    }
  });

  page.on("pageerror", err => {
    consoleErrors.push({ viewport: vp.name, text: err.message });
  });

  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1000);

  const livePath = path.join(BASELINE_DIR, `live-route-root-${vp.name}.png`);
  const baselinePath = path.join(BASELINE_DIR, `route-root-${vp.name}.png`);
  const diffPath = path.join(BASELINE_DIR, `diff-live-route-root-${vp.name}.png`);

  await page.screenshot({ path: livePath, fullPage: true });
  await context.close();

  // Compare images
  const img1 = PNG.sync.read(fsSync.readFileSync(baselinePath));
  const img2 = PNG.sync.read(fsSync.readFileSync(livePath));

  const width = Math.max(img1.width, img2.width);
  const height = Math.max(img1.height, img2.height);

  const adjustCanvas = (img, targetW, targetH) => {
    if (img.width === targetW && img.height === targetH) return img;
    const adjusted = new PNG({ width: targetW, height: targetH });
    PNG.bitblt(img, adjusted, 0, 0, img.width, img.height, 0, 0);
    return adjusted;
  };

  const adjImg1 = adjustCanvas(img1, width, height);
  const adjImg2 = adjustCanvas(img2, width, height);

  const diff = new PNG({ width, height });
  const numDiffPixels = pixelmatch(
    adjImg1.data,
    adjImg2.data,
    diff.data,
    width,
    height,
    { threshold: 0.1 }
  );

  fsSync.writeFileSync(diffPath, PNG.sync.write(diff));
  const totalPixels = width * height;
  const diffPercent = ((numDiffPixels / totalPixels) * 100).toFixed(3);

  results.push({
    viewport: vp.name,
    baselineDims: `${img1.width}x${img1.height}`,
    liveDims: `${img2.width}x${img2.height}`,
    numDiffPixels,
    totalPixels,
    diffPercent: `${diffPercent}%`,
    diffPath
  });
}

await browser.close();

console.log("CONSOLE_ERRORS:", JSON.stringify(consoleErrors, null, 2));
console.log("DIFF_RESULTS:", JSON.stringify(results, null, 2));
