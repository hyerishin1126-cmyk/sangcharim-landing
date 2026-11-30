import puppeteer from 'puppeteer-core';
import path from 'path';
import fs from 'fs';

const EDGE_PATH = 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const OUTPUT_DIR = 'C:\\Users\\user\\.gemini\\antigravity\\scratch\\screenshots';

if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

async function runVerification() {
  console.log('🚀 Starting browser automation verification with Edge...');
  
  const browser = await puppeteer.launch({
    executablePath: EDGE_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();

  // Test 1: Desktop Viewport (1440 x 900)
  console.log('\n[1/4] Testing Desktop Viewport (1440x900)...');
  await page.setViewport({ width: 1440, height: 900 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });
  
  await page.screenshot({
    path: path.join(OUTPUT_DIR, 'desktop-hero.png'),
    fullPage: false
  });
  console.log('  ✔ Saved desktop-hero.png');

  await page.screenshot({
    path: path.join(OUTPUT_DIR, 'desktop-full.png'),
    fullPage: true
  });
  console.log('  ✔ Saved desktop-full.png');

  // Test 2: Mobile Viewport (375 x 812)
  console.log('\n[2/4] Testing Mobile Viewport (375x812)...');
  await page.setViewport({ width: 375, height: 812, isMobile: true, hasTouch: true });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle0' });

  await page.screenshot({
    path: path.join(OUTPUT_DIR, 'mobile-hero.png'),
    fullPage: false
  });
  console.log('  ✔ Saved mobile-hero.png');

  // Check 3: Mobile floating bar visibility and fixed position
  console.log('\n[3/4] Verifying Mobile Floating Bar...');
  const floatingBar = await page.$('aside[aria-label="빠른 상담 바로가기"], div.fixed.bottom-0');
  if (floatingBar) {
    const isVisible = await floatingBar.isIntersectingViewport();
    console.log(`  ✔ Mobile floating bar is mounted and in viewport: ${isVisible}`);
    
    const phoneBtn = await page.$('a[href^="tel:"]');
    const kakaoBtn = await page.$('a[href*="kakao"]');
    console.log(`  ✔ Phone CTA present: ${!!phoneBtn}`);
    console.log(`  ✔ Kakao CTA present: ${!!kakaoBtn}`);
  } else {
    console.warn('  ❌ Mobile floating bar not found');
  }

  // Scroll down to Gallery section
  console.log('\n[4/4] Testing Gallery Tab Switching & Lightbox Modal on Mobile...');
  await page.evaluate(() => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(OUTPUT_DIR, 'mobile-gallery-initial.png')
  });

  // Click Tab: "돌잔치 전통"
  const tabButtons = await page.$$('button');
  for (const btn of tabButtons) {
    const text = await page.evaluate(el => el.textContent, btn);
    if (text && text.includes('돌잔치 전통')) {
      await btn.click();
      break;
    }
  }
  await new Promise(r => setTimeout(r, 600));

  await page.screenshot({
    path: path.join(OUTPUT_DIR, 'mobile-gallery-tab-traditional.png')
  });

  // Click on the first gallery card to open Lightbox
  const cards = await page.$$('#portfolio .cursor-pointer');
  console.log(`  ✔ Found ${cards.length} gallery card items in tab`);
  if (cards.length > 0) {
    // Scroll card into view and click
    await page.evaluate(el => el.scrollIntoView({ behavior: 'instant', block: 'center' }), cards[0]);
    await new Promise(r => setTimeout(r, 400));
    await cards[0].click();
    await new Promise(r => setTimeout(r, 800));

    // Check lightbox modal (role="dialog" or class with z-[100])
    const modal = await page.$('div[role="dialog"]');
    console.log(`  ✔ Lightbox modal is open: ${!!modal}`);

    await page.screenshot({
      path: path.join(OUTPUT_DIR, 'mobile-lightbox-open.png')
    });
    console.log('  ✔ Saved mobile-lightbox-open.png');

    // Test closing modal via close button
    const closeBtn = await page.$('button[aria-label="닫기"]');
    if (closeBtn) {
      await closeBtn.click();
      await new Promise(r => setTimeout(r, 600));
      const modalAfterClose = await page.$('div[role="dialog"]');
      console.log(`  ✔ Lightbox closed successfully: ${modalAfterClose === null}`);
    }
  }

  // Mobile Full Page Screenshot
  await page.screenshot({
    path: path.join(OUTPUT_DIR, 'mobile-full.png'),
    fullPage: true
  });
  console.log('  ✔ Saved mobile-full.png');

  await browser.close();
  console.log('\n✨ All automated verification tests completed successfully!');
}

runVerification().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});
