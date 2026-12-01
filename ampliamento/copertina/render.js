const { chromium } = require('playwright');
(async () => {
  const [,, inp, out, png] = process.argv;
  const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://' + inp, { waitUntil: 'networkidle' }); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: out, width: process.env.CW, height: '9.25in', printBackground: true, preferCSSPageSize: true });
  if (png) { await p.setViewportSize({ width: 1199, height: 888 }); await p.screenshot({ path: png }); }
  await b.close();
})();
