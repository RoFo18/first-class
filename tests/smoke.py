# Phone smoke test: 390x844, Wikimedia photos stubbed (the build box can't reach them).
# Opens every requirement, checks every image loads, runs every test to the end, and fails on any page error.
# Needs a local server on :8765 serving site/. Screenshots go to /tmp/fc-*.png.
import asyncio, base64, sys
from playwright.async_api import async_playwright
URL = "http://localhost:8765/index.html"
SHOTS = {"bandages": "firstaid", "hitches": "knots", "lashings": "lashings", "plants": "plants"}
PNG = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+ip1sAAAAASUVORK5CYII=")
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path="/usr/bin/google-chrome", args=["--no-sandbox"])
        ctx = await b.new_context(viewport={"width": 390, "height": 844}, has_touch=True, is_mobile=True, device_scale_factor=2)
        stub = "--stub" in sys.argv
        if stub: await ctx.route("**/*wikimedia.org/**", lambda r: r.fulfill(status=200, content_type="image/png", body=PNG))
        page = await ctx.new_page(); errs = []
        page.on("pageerror", lambda e: errs.append(str(e)))
        page.on("console", lambda m: m.type == "error" and errs.append(m.text))
        await page.goto(URL); await page.wait_for_selector(".row")
        await page.screenshot(path="/tmp/fc-home.png", full_page=True)
        keys = await page.eval_on_selector_all(".row", "els => els.map(e => e.dataset.k)")
        answered = 0
        for k in keys:
            await page.click(f"[data-k={k}]"); await page.wait_for_selector(".title")
            for im in await page.query_selector_all(".card img"): await im.scroll_into_view_if_needed()
            await page.wait_for_timeout(250)
            broken = await page.eval_on_selector_all(".card img", "els => els.filter(i => !(i.complete && i.naturalWidth)).map(i => i.src)")
            if broken: errs.append(f"{k} broken images {broken}")
            if k in SHOTS: await page.screenshot(path=f"/tmp/fc-{SHOTS[k]}.png", full_page=True)
            await page.click("#test")
            for i in range(200):
                if await page.query_selector("#backreq"): break
                if await page.query_selector("[data-o]"):
                    try: await page.wait_for_function("[...document.querySelectorAll('.photo img')].every(i => i.complete && i.naturalWidth)", timeout=4000); qimg = 0
                    except Exception: qimg = 1
                    if qimg: errs.append(f"{k} broken question image")
                    await page.click("[data-o='1']")
                elif await page.query_selector("[data-s]"):
                    while await page.query_selector("[data-s]"): await page.click("[data-s]")
                elif await page.query_selector("[data-l]"):
                    n = len(await page.query_selector_all("[data-l]"))
                    for j in range(n): await page.click(f"[data-l='{j}']"); await page.click(f"[data-r='{j}']")
                await page.wait_for_selector("#next"); answered += 1
                await page.click("#next")
            else: errs.append(f"{k} test never finished")
            await page.click("#backreq"); await page.wait_for_selector("#done")
            await page.click(".back"); await page.wait_for_selector(".row")
        print("requirements:", len(keys), "answers given:", answered)
        print("errors:", errs)
        await b.close()
        sys.exit(1 if errs else 0)
asyncio.run(main())
