// Opens each Streamlit app like a visitor, and presses the wake-up button if the app sleeps.
// A free Streamlit app sleeps after about 12 hours without a visitor.
// GitHub's machines have Chrome already, so only the small playwright-core is installed there
const { chromium } = require(process.env.CI ? 'playwright-core' : 'playwright');

const APPS = ['neural-hydrology-explorer', 'nano-banana-appuct-marketing', 'edunexus-2', 'data-vue', 'ai-post-creator2-btaji', 'aria-and-allegro-hack', 'dr-well', 'my-baby', 'network-log-translator-1', 'llamaimpact-32-gjlgkbvyt5hsgjnay5yawz', 'teleguide-b8okhxznmhtwhgy9vnpmed', 'humans-to-mars', 'sehat-connect'];

const visit = async (browser, name) => {
  const page = await browser.newPage();
  const running = async () => {
    for (const frame of page.frames()) if (await frame.locator('[data-testid="stApp"] h1, [data-testid="stApp"] h2, [data-testid="stApp"] h3, [data-testid="stApp"] p, [data-testid="stApp"] img').count().catch(() => 0)) return true;
    return false;
  };
  try {
    await page.goto(`https://${name}.streamlit.app/`, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const button = page.getByRole('button', { name: /get this app back up/i });
    let slept = false;
    // A sleeping app needs up to four minutes to start
    for (const end = Date.now() + 240000; Date.now() < end; await page.waitForTimeout(2000)) {
      if (!slept && await button.isVisible().catch(() => false)) { slept = true; await button.click(); }
      if (await running()) { await page.waitForTimeout(5000); return `${slept ? 'woken up' : 'awake'}`; }
    }
    return 'NOT RUNNING';
  } catch (error) {
    return `NOT RUNNING: ${error.message.split('\n')[0]}`;
  } finally {
    await page.close();
  }
};

(async () => {
  const browser = await chromium.launch(process.env.CI ? { channel: 'chrome' } : {});
  const queue = [...APPS], failed = [];
  // Four at a time
  await Promise.all(Array.from({ length: 4 }, async () => {
    while (queue.length) {
      const name = queue.shift(), result = await visit(browser, name);
      console.log(`${name}: ${result}`);
      if (result.startsWith('NOT')) failed.push(name);
    }
  }));
  await browser.close();
  if (failed.length) { console.log(`Please look at: ${failed.join(', ')}`); process.exit(1); }
})();
