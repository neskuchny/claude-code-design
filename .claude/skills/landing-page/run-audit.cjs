#!/usr/bin/env node
// Runs landing-audit.js in headless Chromium at 1440×900 and 390×844 — the fallback for Phase 5 when
// Chrome DevTools MCP is not available.
//
//   node .claude/skills/landing-page/run-audit.cjs artifacts/<slug>/index.html [--shots <dir>] [--offline]
//
// Uses Playwright if it can be required, else Puppeteer. Prints one JSON line per width and saves a
// full-page screenshot per width to <dir> (default .claude/landing-audit/). --offline blocks every
// request that is not file:// — shows what the page looks like when web fonts or CDNs fail.
// Exit code: 2 if any width FAILs, 1 if any WARNs, 0 if all OK.
'use strict';
const fs = require('fs');
const path = require('path');
const { pathToFileURL } = require('url');

const args = process.argv.slice(2);
const target = args.find((a) => !a.startsWith('--') && args[args.indexOf(a) - 1] !== '--shots');
if (!target) {
  console.error('usage: node run-audit.cjs <page.html | http(s) url> [--shots <dir>] [--offline]');
  process.exit(64);
}
const shotsDir = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : path.join('.claude', 'landing-audit');
const offline = args.includes('--offline');
const url = /^https?:\/\//.test(target) ? target : pathToFileURL(path.resolve(target)).href;
const slug = /^https?:\/\//.test(target) ? 'page' : path.basename(path.dirname(path.resolve(target)));

const source = fs.readFileSync(path.join(__dirname, 'landing-audit.js'), 'utf8');
const audit = `(${source.slice(source.indexOf('async () =>'))})()`;

const SIZES = [
  { w: 1440, h: 900 },
  { w: 390, h: 844 },
];

async function withPlaywright() {
  const { chromium } = require('playwright');
  const browser = await chromium.launch();
  return {
    browser,
    async open({ w, h }) {
      const phone = w <= 480;
      const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone });
      if (offline) await ctx.route('**/*', (route) => (route.request().url().startsWith('file:') ? route.continue() : route.abort()));
      const page = await ctx.newPage();
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => {});
      return page;
    },
  };
}

async function withPuppeteer() {
  const puppeteer = require('puppeteer');
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  return {
    browser,
    async open({ w, h }) {
      const phone = w <= 480;
      const page = await browser.newPage();
      await page.setViewport({ width: w, height: h, deviceScaleFactor: 1, isMobile: phone, hasTouch: phone });
      if (offline) {
        await page.setRequestInterception(true);
        page.on('request', (req) => (req.url().startsWith('file:') ? req.continue() : req.abort()));
      }
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForNetworkIdle({ timeout: 8000 }).catch(() => {});
      return page;
    },
  };
}

(async () => {
  let driver;
  try {
    driver = await withPlaywright();
  } catch (e1) {
    try {
      driver = await withPuppeteer();
    } catch (e2) {
      console.error('Needs Playwright or Puppeteer. Install one: npm i -D playwright && npx playwright install chromium');
      process.exit(69);
    }
  }
  fs.mkdirSync(shotsDir, { recursive: true });
  let worst = 0;
  try {
    for (const size of SIZES) {
      const page = await driver.open(size);
      const result = await page.evaluate(audit);
      const shot = path.join(shotsDir, `${slug}-${size.w}${offline ? '-offline' : ''}.png`);
      await page.screenshot({ path: shot, fullPage: true });
      console.log(JSON.stringify({ ...result, screenshot: shot }));
      worst = Math.max(worst, result.verdict === 'FAIL' ? 2 : result.verdict === 'WARN' ? 1 : 0);
      await page.close();
    }
  } finally {
    await driver.browser.close();
  }
  process.exit(worst);
})();
