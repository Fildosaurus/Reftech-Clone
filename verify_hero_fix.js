const { chromium } = require('playwright');

async function verifyHeroFix() {
    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }
    });

    // Get original website data
    const originalPage = await context.newPage();
    await originalPage.goto('https://reftech.cz', { waitUntil: 'networkidle' });
    await originalPage.waitForTimeout(3000);

    // Close cookie modal if present
    try {
        const cookieButton = await originalPage.locator('button:has-text("Přijmout"), button:has-text("Accept"), .cookie-accept, .cookie-btn').first();
        if (await cookieButton.isVisible()) {
            await cookieButton.click();
            await originalPage.waitForTimeout(1000);
        }
    } catch (e) {}

    // Get updated recreation data
    const recreationPage = await context.newPage();
    await recreationPage.goto('file:///' + __dirname + '/index.html', { waitUntil: 'networkidle' });
    await recreationPage.waitForTimeout(2000);

    // Extract font information from both
    const originalFontInfo = await originalPage.evaluate(() => {
        const h1 = document.querySelector('h1');
        if (!h1) return null;
        const computed = window.getComputedStyle(h1);
        return {
            fontFamily: computed.fontFamily,
            fontSize: computed.fontSize,
            fontWeight: computed.fontWeight,
            lineHeight: computed.lineHeight,
            color: computed.color,
            textContent: h1.textContent?.trim()
        };
    });

    const recreationFontInfo = await recreationPage.evaluate(() => {
        const h1 = document.querySelector('h1');
        if (!h1) return null;
        const computed = window.getComputedStyle(h1);
        return {
            fontFamily: computed.fontFamily,
            fontSize: computed.fontSize,
            fontWeight: computed.fontWeight,
            lineHeight: computed.lineHeight,
            color: computed.color,
            textContent: h1.textContent?.trim()
        };
    });

    // Take new screenshots for comparison
    await originalPage.screenshot({
        path: 'original_hero_updated.png',
        clip: { x: 0, y: 0, width: 1920, height: 800 }
    });

    const recreationHero = await recreationPage.locator('.hero').first();
    if (await recreationHero.isVisible()) {
        await recreationHero.screenshot({ path: 'recreation_hero_updated.png' });
    }

    console.log('\n=== COMPARISON RESULTS ===');
    console.log('\nORIGINAL:');
    console.log(`Font Family: ${originalFontInfo?.fontFamily}`);
    console.log(`Font Size: ${originalFontInfo?.fontSize}`);
    console.log(`Font Weight: ${originalFontInfo?.fontWeight}`);
    console.log(`Line Height: ${originalFontInfo?.lineHeight}`);
    console.log(`Color: ${originalFontInfo?.color}`);

    console.log('\nRECREATION (UPDATED):');
    console.log(`Font Family: ${recreationFontInfo?.fontFamily}`);
    console.log(`Font Size: ${recreationFontInfo?.fontSize}`);
    console.log(`Font Weight: ${recreationFontInfo?.fontWeight}`);
    console.log(`Line Height: ${recreationFontInfo?.lineHeight}`);
    console.log(`Color: ${recreationFontInfo?.color}`);

    // Check if they match
    const fontFamilyMatch = originalFontInfo?.fontFamily?.includes('Poppins') && recreationFontInfo?.fontFamily?.includes('Poppins');
    const fontSizeMatch = originalFontInfo?.fontSize === recreationFontInfo?.fontSize;
    const fontWeightMatch = originalFontInfo?.fontWeight === recreationFontInfo?.fontWeight;
    const colorMatch = originalFontInfo?.color === recreationFontInfo?.color;
    const lineHeightMatch = originalFontInfo?.lineHeight === recreationFontInfo?.lineHeight;

    console.log('\n=== MATCH STATUS ===');
    console.log(`Font Family Match: ${fontFamilyMatch ? '✅' : '❌'}`);
    console.log(`Font Size Match: ${fontSizeMatch ? '✅' : '❌'}`);
    console.log(`Font Weight Match: ${fontWeightMatch ? '✅' : '❌'}`);
    console.log(`Color Match: ${colorMatch ? '✅' : '❌'}`);
    console.log(`Line Height Match: ${lineHeightMatch ? '✅' : '❌'}`);

    const overallMatch = fontFamilyMatch && fontSizeMatch && fontWeightMatch && colorMatch && lineHeightMatch;
    console.log(`\nOVERALL HERO MATCH: ${overallMatch ? '✅ SUCCESS' : '❌ NEEDS MORE WORK'}`);

    await browser.close();
}

verifyHeroFix().catch(console.error);