"""End-to-end regression smoke check of the launcher and Rabi exercise."""
from pathlib import Path
import csv
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser = p.chromium.launch(
        headless=True, executable_path=os.environ.get("CHROMIUM_PATH") or None,
        args=['--no-sandbox'] if os.environ.get('CHROMIUM_PATH') else [],
    )
    for width, height in [(1280, 800), (390, 844)]:
        page = browser.new_page(viewport={"width": width, "height": height}, accept_downloads=True)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.goto((root / 'index.html').as_uri())
        page.get_by_role('link', name='Run experiment').click()
        assert page.title().startswith('Rabi Oscillations')
        assert page.locator('#excited').inner_text() == '0.0%'
        page.locator('#time').fill('3.14')
        assert page.locator('#excited').inner_text() == '100.0%'
        page.locator('#delta').fill('1')
        assert page.locator('#ceiling').inner_text() == '50.0%'
        page.get_by_role('button', name='Resonance').click()
        assert page.locator('#ceiling').inner_text() == '100.0%'
        page.locator('#omega').fill('0')
        assert page.locator('#excited').inner_text() == '0.0%'
        assert 'drive off' in page.locator('#period').inner_text()
        page.locator('#omega').fill('1')
        page.get_by_role('button', name='Reset time').click()
        page.get_by_role('button', name='Play').click()
        page.wait_for_function("Number(document.querySelector('#time').value) > 0")
        page.get_by_role('button', name='Pause').click()
        with page.expect_download() as dl:
            page.get_by_role('button', name='Export CSV').click()
        with open(dl.value.path(), newline='') as f:
            rows = list(csv.DictReader(f))
        assert len(rows) == 401
        assert rows[0]['time_us'] == '0.000000'
        assert rows[-1]['time_us'] == '12.000000'
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth')
        page.get_by_role('link', name='QUANTA / LAB').click()
        assert page.get_by_role('link', name='Open laboratory').is_visible()
        assert not errors, errors
        page.close()
        print(f'Passed Rabi experiment at {width}×{height}, including playback, controls, CSV and navigation.')
    browser.close()
