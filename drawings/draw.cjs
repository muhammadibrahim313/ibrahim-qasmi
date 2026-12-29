// node drawings/draw.cjs            draws all pictures into src/own/art
// node drawings/draw.cjs cup zero   draws only these
// Needs once: npm i --no-save playwright sharp
const { chromium } = require('playwright'), sharp = require('sharp'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), out = path.join(root, 'src/own/art'), b64 = f => fs.readFileSync(f).toString('base64');
const all = Object.assign({}, ...['projects', 'articles', 'papers', 'kaggle', 'wins', 'teach', 'grow'].map(f => require('./' + f + '.cjs')));
const fonts = `@font-face{font-family:pet;font-weight:100 900;src:url(data:font/woff2;base64,${b64(path.join(root, 'src/own/fonts/petrona.woff2'))})}@font-face{font-family:nas;src:url(data:font/woff2;base64,${b64(path.join(__dirname, 'nastaliq.woff2'))})}`;
(async () => {
  const want = process.argv.slice(2), names = Object.keys(all).filter(n => !want.length || want.includes(n)), browser = await chromium.launch();
  for (const n of want) if (!all[n]) console.log('no drawing called', n);
  await Promise.all([0, 1, 2, 3].map(async w => {
    for (let i = w; i < names.length; i += 4) {
      const page = await browser.newPage({ viewport: { width: 560, height: 440 }, deviceScaleFactor: 2 });
      await page.setContent(`<style>${fonts}body{margin:0}</style>${all[names[i]]()}`); await page.evaluate(() => document.fonts.ready); await page.waitForTimeout(120);
      const png = await page.screenshot({ omitBackground: true }); await page.close();
      await sharp(png).resize({ width: 800 }).webp({ quality: 78, alphaQuality: 85, effort: 6, smartSubsample: true }).toFile(path.join(out, names[i] + '.webp'));
    }
  }));
  await browser.close(); console.log(names.length, 'drawn:', names.join(' '));
})();
