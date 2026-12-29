#!/usr/bin/env bash
set -euo pipefail

cd "$(dirname "${BASH_SOURCE[0]}")"

if [[ -z "${CAPTURE_URL:-}" || -z "${CAPTURE_DIR:-}" ]]; then
  echo "Set CAPTURE_URL and CAPTURE_DIR." >&2
  exit 1
fi

now_ms() { date +%s%3N; }
timed() {
  local label="$1"; shift
  local start end status=0
  start="$(now_ms)"
  set +e
  "$@"
  status=$?
  set -e
  end="$(now_ms)"
  printf '[timing] %s: %d ms\n' "$label" "$((end - start))" >&2
  return "$status"
}

timed "prepare capture directory" mkdir -p "$CAPTURE_DIR"

node_start="$(now_ms)"
set +e
node - <<'NODE'
const { createRequire } = require('node:module');
const { readFileSync, mkdirSync } = require('node:fs');
const { join } = require('node:path');

const runtimeDir = join(process.env.HOME || '', '.local/share/omgithub-playwright');
const requireRuntime = createRequire(join(runtimeDir, 'package.json'));
const { chromium } = requireRuntime('playwright');

const configFile = process.platform === 'darwin' ? 'metal.json' : 'linux.json';
const config = JSON.parse(readFileSync(join(runtimeDir, configFile), 'utf8'));
if (process.platform === 'linux') {
  process.env.DISPLAY ||= ':' + readFileSync(join(runtimeDir, 'display'), 'utf8').trim();
}

const targetUrl = process.env.CAPTURE_URL;
const outputDir = process.env.CAPTURE_DIR;
mkdirSync(outputDir, { recursive: true });

const started = Date.now();
function logTiming(label, from = started) {
  console.log(`[timing] ${label}: ${Date.now() - from} ms`);
}
function transient(error, message) {
  const value = error instanceof Error ? error : new Error(message || String(error));
  if (message && error instanceof Error) value.message = message;
  value.exitCode = 75;
  return value;
}

const views = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 844, height: 390 },
];

(async () => {
  let browser;
  let exitCode = 0;
  try {
    const launchAt = Date.now();
    try {
      browser = await chromium.launch({ ...config.browser.launchOptions, timeout: 30000 });
    } catch (error) {
      throw transient(error, `Browser launch failed: ${error.message}`);
    }
    logTiming('browser launch', launchAt);

    for (const view of views) {
      const viewAt = Date.now();
      let context;
      try {
        const contextAt = Date.now();
        try {
          context = await browser.newContext({
            viewport: { width: view.width, height: view.height },
            screen: { width: view.width, height: view.height },
            deviceScaleFactor: 1,
          });
        } catch (error) {
          throw transient(error, `Could not create ${view.name} browser context: ${error.message}`);
        }
        logTiming(`${view.name} context`, contextAt);

        const pageAt = Date.now();
        const page = await context.newPage();
        logTiming(`${view.name} page`, pageAt);
        page.setDefaultTimeout(30000);

        const pageErrors = [];
        const failedRequests = [];
        page.on('pageerror', error => pageErrors.push(error.message));
        page.on('response', response => {
          const status = response.status();
          if (status < 400) return;
          try {
            if (new URL(response.url()).origin !== new URL(targetUrl).origin) return;
          } catch { return; }
          failedRequests.push(`HTTP ${status}: ${response.url()}`);
        });

        const navAt = Date.now();
        let response;
        try {
          response = await page.goto(targetUrl, { waitUntil: 'load', timeout: 45000 });
        } catch (error) {
          throw transient(error, `Navigation failed for ${targetUrl}: ${error.message}`);
        }
        if (!response) throw Object.assign(new Error(`No response loading ${targetUrl}`), { exitCode: 75 });
        if (!response.ok()) {
          const status = response.status();
          const retryable = [408, 429, 500, 502, 503, 504].includes(status);
          throw Object.assign(new Error(`HTTP ${status} loading ${targetUrl}`), { exitCode: retryable ? 75 : 1 });
        }
        logTiming(`${view.name} navigation`, navAt);

        const readyAt = Date.now();
        try {
          await page.locator('body').waitFor({ state: 'visible', timeout: 15000 });
          await page.waitForFunction(() => !document.fonts || document.fonts.status === 'loaded', null, { timeout: 15000 });
          await page.waitForFunction(() => {
            const canvas = document.querySelector('canvas');
            const start = document.querySelector('#start-screen');
            const started = document.querySelector('#app')?.classList.contains('started');
            const startVisible = Boolean(start) && getComputedStyle(start).display !== 'none' && start.getBoundingClientRect().width > 0;
            return Boolean(canvas) && canvas.width > 0 && canvas.height > 0 && (startVisible || started);
          }, null, { timeout: 25000 });
        } catch (error) {
          throw Object.assign(error, { exitCode: 1 });
        }
        logTiming(`${view.name} rendered`, readyAt);

        const startButton = page.locator('#start-screen #start-btn');
        if (await startButton.isVisible().catch(() => false)) {
          const startAt = Date.now();
          try {
            await startButton.click({ timeout: 8000 });
          } catch (error) {
            throw Object.assign(new Error(`Could not start ${view.name} view: ${error.message}`), { exitCode: 1 });
          }
          try {
            await page.waitForFunction(() => document.querySelector('#app')?.classList.contains('started'), null, { timeout: 8000 });
          } catch (error) {
            throw Object.assign(new Error(`${view.name} view did not enter gameplay: ${error.message}`), { exitCode: 1 });
          }
          // The arrival card starts just after launch and lasts ~3.6s. Wait it
          // out so the capture shows the live world + HUD, while the welcome
          // toast is still on screen.
          await page.waitForTimeout(4300);
          logTiming(`${view.name} start + arrival`, startAt);
        } else {
          await page.waitForTimeout(800);
        }

        if (pageErrors.length) {
          throw Object.assign(new Error(`${view.name} page errors: ${pageErrors.join('; ')}`), { exitCode: 1 });
        }
        if (failedRequests.length) {
          throw Object.assign(new Error(`${view.name} failed requests: ${failedRequests.join('; ')}`), { exitCode: 1 });
        }

        const shotAt = Date.now();
        const shotPath = join(outputDir, `final-${view.name}.png`);
        try {
          await page.screenshot({ path: shotPath, type: 'png', timeout: 30000 });
        } catch (error) {
          if (error.name === 'TimeoutError' || !browser.isConnected()) {
            throw transient(error, `Screenshot failed for ${view.name}: ${error.message}`);
          }
          throw Object.assign(error, { exitCode: 1 });
        }
        logTiming(`${view.name} screenshot`, shotAt);

        let bytes;
        try { bytes = readFileSync(shotPath); } catch {}
        if (!bytes || bytes.length < 24 || bytes.subarray(0, 8).toString('hex') !== '89504e470d0a1a0a') {
          throw Object.assign(new Error(`Capture did not produce a valid PNG: ${shotPath}`), { exitCode: 1 });
        }
        console.log(`Captured ${view.name} ${view.width}x${view.height} -> ${shotPath}`);
      } finally {
        if (context) await context.close().catch(error => console.error(`Context close failed: ${error.message}`));
        logTiming(`${view.name} total`, viewAt);
      }
    }
  } catch (error) {
    console.error(error?.stack || String(error));
    exitCode = Number.isInteger(error?.exitCode) ? error.exitCode : 1;
  } finally {
    if (browser) {
      const closeAt = Date.now();
      try {
        await browser.close();
        logTiming('browser close', closeAt);
      } catch (error) {
        console.error(`Browser close failed: ${error.message}`);
        if (!exitCode) exitCode = 75;
      }
    }
  }
  process.exitCode = exitCode;
})();
NODE
node_status=$?
set -e
printf '[timing] browser capture process: %d ms\n' "$(( $(now_ms) - node_start ))" >&2
exit "$node_status"
