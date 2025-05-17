// playwright-localhost-firefox-snapshot.spec.js
// Automates visiting localhost:8080, takes a screenshot, and saves HTML, CSS, and JS using Playwright/Firefox
import { test, expect } from '@playwright/test';
import fs from 'fs';

const BASE_URL = 'http://localhost:8080';

// Utility to save content to file
async function saveToFile(filename, content) {
  await fs.promises.writeFile(filename, content, 'utf8');
}

test('Snapshot homepage with Firefox', async ({ page, browserName }) => {
  if (browserName !== 'firefox') test.skip();
  await page.goto(BASE_URL);

  // Screenshot
  await page.screenshot({ path: 'localhost-homepage-firefox.png', fullPage: true });

  // HTML
  const html = await page.content();
  await saveToFile('localhost-homepage.html', html);

  // CSS (grab all <link rel="stylesheet"> and <style> tags)
  const cssLinks = await page.$$eval('link[rel="stylesheet"]', links => links.map(l => l.href));
  let cssContent = '';
  for (const href of cssLinks) {
    try {
      const resp = await page.evaluate(async (href) => {
        const r = await fetch(href); return r.ok ? await r.text() : '';
      }, href);
      cssContent += resp + '\n';
    } catch {}
  }
  const styleTags = await page.$$eval('style', tags => tags.map(t => t.textContent));
  cssContent += styleTags.join('\n');
  await saveToFile('localhost-homepage.css', cssContent);

  // JS (grab all <script src> and inline <script> tags)
  const jsLinks = await page.$$eval('script[src]', scripts => scripts.map(s => s.src));
  let jsContent = '';
  for (const src of jsLinks) {
    try {
      const resp = await page.evaluate(async (src) => {
        const r = await fetch(src); return r.ok ? await r.text() : '';
      }, src);
      jsContent += resp + '\n';
    } catch {}
  }
  const inlineScripts = await page.$$eval('script:not([src])', tags => tags.map(t => t.textContent));
  jsContent += inlineScripts.join('\n');
  await saveToFile('localhost-homepage.js', jsContent);
});
