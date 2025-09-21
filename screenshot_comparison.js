const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function takeScreenshots() {
  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 }
  });

  try {
    // Take screenshot of original website
    console.log('Taking screenshot of original website...');
    const page1 = await context.newPage();
    await page1.goto('https://reftech.cz', { waitUntil: 'networkidle' });

    // Wait a bit for any animations or lazy loading
    await page1.waitForTimeout(3000);

    await page1.screenshot({
      path: 'original_reftech.png',
      fullPage: true,
      type: 'png'
    });
    console.log('Original website screenshot saved as original_reftech.png');

    // Take screenshot of recreation
    console.log('Taking screenshot of recreation...');
    const page2 = await context.newPage();
    const localFilePath = `file:///D:/Programování/Test/index.html`;
    await page2.goto(localFilePath, { waitUntil: 'networkidle' });

    // Wait a bit for any animations or lazy loading
    await page2.waitForTimeout(3000);

    await page2.screenshot({
      path: 'recreation_reftech.png',
      fullPage: true,
      type: 'png'
    });
    console.log('Recreation screenshot saved as recreation_reftech.png');

    // Get viewport dimensions and page info for comparison
    const originalInfo = await page1.evaluate(() => ({
      viewport: { width: window.innerWidth, height: window.innerHeight },
      documentHeight: document.documentElement.scrollHeight,
      documentWidth: document.documentElement.scrollWidth,
      title: document.title,
      url: window.location.href
    }));

    const recreationInfo = await page2.evaluate(() => ({
      viewport: { width: window.innerWidth, height: window.innerHeight },
      documentHeight: document.documentElement.scrollHeight,
      documentWidth: document.documentElement.scrollWidth,
      title: document.title,
      url: window.location.href
    }));

    console.log('\n=== COMPARISON INFO ===');
    console.log('Original site info:', JSON.stringify(originalInfo, null, 2));
    console.log('Recreation site info:', JSON.stringify(recreationInfo, null, 2));

  } catch (error) {
    console.error('Error taking screenshots:', error);
  } finally {
    await browser.close();
  }
}

takeScreenshots();