"""Local browser regression checks. Requires Python Playwright and Chromium."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

source = Path(__file__).resolve().parents[1] / 'legacy' / 'index.html'
with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True, executable_path=os.environ.get("CHROMIUM_PATH") or None,
        args=['--no-sandbox'] if os.environ.get('CHROMIUM_PATH') else [],
    )
    for width, height in [(1280, 800), (390, 844)]:
        page = browser.new_page(viewport={"width": width, "height": height})
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto(source.as_uri())
        page.locator('#pick').wait_for()
        for idx in range(12):
            page.select_option('#pick', str(idx))
            page.wait_for_function("document.querySelectorAll('#metrics .metric').length === 3")
            assert page.locator('#metrics').inner_text().strip()
            if idx in [2, 7, 10]:
                page.locator('#measure').click()
            if idx == 3:
                page.locator('#alice').click()
                page.locator('#bob').click()
            if idx in [5, 9]:
                page.locator('#mark').click()
            if idx in [7, 11]:
                page.locator('#batch').click()
                page.wait_for_timeout(35)
            assert not errors, errors
        for idx in [1,2,3,4,5]:
            page.locator(f'[data-page="{idx}"]').click()
            page.wait_for_timeout(50)
            assert not errors, errors
        for _ in range(12):
            page.locator('[data-answer="0"]').click()
            page.locator('#advance').click()
        assert 'ASSESSMENT COMPLETE' in page.locator('main').inner_text()
        assert not errors, errors
        page.close()
        print(f'Passed: {width}x{height}, 12 experiments and all navigation sections')
    browser.close()
