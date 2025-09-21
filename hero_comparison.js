const { chromium } = require('playwright');

async function compareHeroSections() {
    const browser = await chromium.launch();
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 }
    });

    // Screenshot original Reftech.cz hero section
    const originalPage = await context.newPage();
    await originalPage.goto('https://reftech.cz', { waitUntil: 'networkidle' });

    // Wait for page to fully load and close any cookie modal
    await originalPage.waitForTimeout(3000);

    // Try to close cookie modal if present
    try {
        const cookieButton = await originalPage.locator('button:has-text("Přijmout"), button:has-text("Accept"), .cookie-accept, .cookie-btn').first();
        if (await cookieButton.isVisible()) {
            await cookieButton.click();
            await originalPage.waitForTimeout(1000);
        }
    } catch (e) {
        console.log('No cookie modal found or error closing it');
    }

    // Take screenshot of hero section only
    const heroSelector = 'header, .hero, .hero-section, main section:first-child, .main-banner, .top-section';
    let heroElement = null;

    // Try different selectors to find hero section
    const selectors = [
        '.hero',
        '.hero-section',
        'main section:first-child',
        'section:first-child',
        '.main-banner',
        '.top-section'
    ];

    for (const selector of selectors) {
        try {
            heroElement = await originalPage.locator(selector).first();
            if (await heroElement.isVisible()) {
                break;
            }
        } catch (e) {
            continue;
        }
    }

    if (heroElement && await heroElement.isVisible()) {
        await heroElement.screenshot({ path: 'original_hero.png' });
        console.log('Original hero section screenshot saved as original_hero.png');
    } else {
        // Fallback to partial page screenshot
        await originalPage.screenshot({
            path: 'original_hero.png',
            clip: { x: 0, y: 0, width: 1920, height: 800 }
        });
        console.log('Original hero section (partial page) screenshot saved as original_hero.png');
    }

    // Screenshot recreation hero section
    const recreationPage = await context.newPage();
    await recreationPage.goto('file:///' + __dirname + '/index.html', { waitUntil: 'networkidle' });
    await recreationPage.waitForTimeout(2000);

    // Try to find and screenshot hero section
    try {
        const recreationHero = await recreationPage.locator('.hero').first();
        if (await recreationHero.isVisible()) {
            await recreationHero.screenshot({ path: 'recreation_hero.png' });
            console.log('Recreation hero section screenshot saved as recreation_hero.png');
        }
    } catch (e) {
        // Fallback to partial page screenshot
        await recreationPage.screenshot({
            path: 'recreation_hero.png',
            clip: { x: 0, y: 0, width: 1920, height: 800 }
        });
        console.log('Recreation hero section (partial page) screenshot saved as recreation_hero.png');
    }

    // Extract detailed font information from original
    const originalFontInfo = await originalPage.evaluate(() => {
        const getComputedStyleForSelector = (selector) => {
            const element = document.querySelector(selector);
            if (!element) return null;

            const computed = window.getComputedStyle(element);
            return {
                fontFamily: computed.fontFamily,
                fontSize: computed.fontSize,
                fontWeight: computed.fontWeight,
                lineHeight: computed.lineHeight,
                letterSpacing: computed.letterSpacing,
                textAlign: computed.textAlign,
                color: computed.color,
                textContent: element.textContent?.trim().substring(0, 100)
            };
        };

        const heroSelectors = [
            'h1',
            '.hero h1',
            '.hero-title',
            '.main-title',
            '.hero .title',
            'main h1',
            'section h1'
        ];

        const results = {};
        heroSelectors.forEach(selector => {
            const info = getComputedStyleForSelector(selector);
            if (info && info.textContent) {
                results[selector] = info;
            }
        });

        return results;
    });

    // Extract font information from recreation
    const recreationFontInfo = await recreationPage.evaluate(() => {
        const getComputedStyleForSelector = (selector) => {
            const element = document.querySelector(selector);
            if (!element) return null;

            const computed = window.getComputedStyle(element);
            return {
                fontFamily: computed.fontFamily,
                fontSize: computed.fontSize,
                fontWeight: computed.fontWeight,
                lineHeight: computed.lineHeight,
                letterSpacing: computed.letterSpacing,
                textAlign: computed.textAlign,
                color: computed.color,
                textContent: element.textContent?.trim().substring(0, 100)
            };
        };

        const heroSelectors = [
            'h1',
            '.hero h1',
            '.hero-title',
            '.main-title',
            '.hero .title',
            'main h1',
            'section h1'
        ];

        const results = {};
        heroSelectors.forEach(selector => {
            const info = getComputedStyleForSelector(selector);
            if (info && info.textContent) {
                results[selector] = info;
            }
        });

        return results;
    });

    console.log('\n=== ORIGINAL HERO FONT ANALYSIS ===');
    console.log(JSON.stringify(originalFontInfo, null, 2));

    console.log('\n=== RECREATION HERO FONT ANALYSIS ===');
    console.log(JSON.stringify(recreationFontInfo, null, 2));

    await browser.close();
}

compareHeroSections().catch(console.error);