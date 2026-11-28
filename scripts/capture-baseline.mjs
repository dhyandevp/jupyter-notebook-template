import { chromium } from "playwright";
import fs from "node:fs/promises";
import path from "node:path";

const BASELINE_DIR = path.resolve(process.cwd(), "visual-baseline");
await fs.mkdir(BASELINE_DIR, { recursive: true });

const browser = await chromium.launch({
  args: ["--no-sandbox", "--disable-setuid-sandbox"]
});

const viewports = [
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1440", width: 1440, height: 900 }
];

const url = "http://localhost:3333/";

for (const vp of viewports) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    reducedMotion: "reduce"
  });
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  // Give extra time for any layout or image rendering to settle
  await page.waitForTimeout(1000);

  // Capture full page
  await page.screenshot({
    path: path.join(BASELINE_DIR, `route-root-${vp.name}.png`),
    fullPage: true
  });

  if (vp.name === "1440") {
    // Save rendered HTML
    const html = await page.content();
    await fs.writeFile(path.join(BASELINE_DIR, "rendered-original.html"), html, "utf-8");

    // Extract computed styles of key elements
    const styles = await page.evaluate(() => {
      const h1 = document.querySelector("h1");
      const heroP = document.querySelector("h1 + p");
      const firstPill = document.querySelector("a[href*='pages.dev']");
      const section = document.querySelector("section");
      const productFrame = document.querySelector("section:nth-of-type(2)");

      function getStyles(el) {
        if (!el) return null;
        const cs = window.getComputedStyle(el);
        return {
          fontFamily: cs.fontFamily,
          fontSize: cs.fontSize,
          fontWeight: cs.fontWeight,
          lineHeight: cs.lineHeight,
          letterSpacing: cs.letterSpacing,
          color: cs.color,
          backgroundColor: cs.backgroundColor,
          borderRadius: cs.borderRadius,
          padding: cs.padding,
          margin: cs.margin
        };
      }

      return {
        h1: getStyles(h1),
        heroP: getStyles(heroP),
        firstPill: getStyles(firstPill),
        section: getStyles(section),
        productFrame: getStyles(productFrame)
      };
    });

    await fs.writeFile(path.join(BASELINE_DIR, "computed-styles.json"), JSON.stringify(styles, null, 2), "utf-8");
  }

  await context.close();
}

console.log("Baseline captured successfully in visual-baseline/");
await browser.close();
