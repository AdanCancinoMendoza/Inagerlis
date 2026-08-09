import puppeteer from 'puppeteer';

(async () => {
    try {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        await page.setViewport({ width: 375, height: 812 });
        await page.goto('http://localhost:5173', { waitUntil: 'networkidle2' });

        const sections = await page.evaluate(() => {
            const getRect = (el) => {
                const rect = el.getBoundingClientRect();
                const style = window.getComputedStyle(el);
                return {
                    id: el.id,
                    tag: el.tagName,
                    class: el.className,
                    y: rect.y,
                    height: rect.height,
                    position: style.position,
                    display: style.display,
                    flexDirection: style.flexDirection
                };
            };

            const results = [];
            document.querySelectorAll('section').forEach(sec => {
                results.push({ section: getRect(sec) });
            });

            // Get h2 elements specifically
            document.querySelectorAll('h2').forEach((h2, i) => {
                results.push({ h2: getRect(h2), text: h2.innerText });
            });

            return results;
        });

        console.log(JSON.stringify(sections, null, 2));
        await browser.close();
    } catch (err) {
        console.error(err);
    }
})();
