const path = require('path');
const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: 860, height: 1118, deviceScaleFactor: 1 });
    await page.goto('file://' + path.join(__dirname, 'delay-notice.html'), { waitUntil: 'networkidle0', timeout: 60000 });
    await page.waitForFunction('window.__done === true', { timeout: 30000 });
    const err = await page.evaluate(() => window.__err || null);
    if (err) throw new Error(err);
    console.log('date text:', await page.evaluate(() => window.__text));
    await page.screenshot({ path: path.join(__dirname, 'delay-notice.jpg'), type: 'jpeg', quality: 95, clip: { x: 0, y: 0, width: 860, height: 1118 } });
  } finally {
    await browser.close();
  }
})().catch((e) => { console.error(e); process.exit(1); });
