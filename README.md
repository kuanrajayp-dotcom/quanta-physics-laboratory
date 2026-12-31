# QUANTA Physics Laboratory

Browser-based quantum physics education project with interactive scientific simulations and visualizations.

## Repository status

This is a private development repository. The earlier standalone QUANTA source is preserved in `legacy/index.html`, byte-for-byte matching the original archived file (Git blob `c47ada1177ba73723d9af258b3c136b59eb67445`). It is not the current production version. The current deployment has a separate modular source tree whose full contents must still be recovered. No public release or open-source license has yet been established.

## Run the recovered version

From the repository root, run `python3 -m http.server 8000`, then open `http://localhost:8000/legacy/` in a browser. This version does not require a build step.

## Verify

Run `python3 scripts/check-legacy.py` with Python 3 and Node.js installed. This checks inline JavaScript syntax, not browser functionality or the scientific accuracy of the models. Run `node --test scripts/test-physics.cjs` for seven regression tests covering Born probabilities, basis measurements, Bell CHSH, path marking, rectangular barrier flux and analytical transmission, Hermite polynomials, and entropy. All seven passed locally on the recovered source. These are representative checks, not complete scientific validation.

For a local Chromium smoke test, install Python Playwright (`python -m pip install playwright==1.51.0`), install its browser (`python -m playwright install chromium`), then run `python scripts/browser-smoke.py`. GitHub Actions is configured to execute syntax, numerical and browser checks. Local browser execution could not be verified because Chromium was unavailable; consult the workflow for CI results.

## Development priorities

- Recover and verify the complete modular source from the current production deployment.
- Document equations, units, approximations, and limitations for each experiment.
- Test representative simulation outputs and mobile/accessibility behavior.
- Review third-party assets and licensing before any public release.

See CONTRIBUTING.md and SECURITY.md for development and reporting procedures.

The project is intended for educational exploration, not as a substitute for validated scientific research software.
