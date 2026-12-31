# QUANTA Physics Laboratory

An interactive, browser-based educational laboratory for exploring quantum mechanics. The standalone edition runs without a build step or runtime dependencies and is intended for students, educators and independent learners.

## Try it

**[Launch the live open-source laboratory](https://kuanrajayp-dotcom.github.io/quanta-physics-laboratory/)** — no installation required.

For offline use, download the [latest versioned release](https://github.com/kuanrajayp-dotcom/quanta-physics-laboratory/releases/latest) and extract the source archive.

Download or clone the repository and open [index.html](index.html) in a modern browser. The launcher links to the original laboratory and the new Rabi oscillations experiment. Alternatively, from the repository root run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000/ in a browser.

A newer modular demonstration is deployed at https://quanta-physics-laboratory.vercel.app/; the complete source of that edition is not in this repository yet. This repository contains the earlier standalone source, preserved byte-for-byte from the original archive (Git blob `c47ada1177ba73723d9af258b3c136b59eb67445`).

## Explore the original twelve experiments

| Experiment | What to explore |
| --- | --- |
| Schrödinger's wave equation | Gaussian coherent state in a harmonic trap |
| Heisenberg uncertainty | Position and momentum distributions |
| Superposition | Bloch-sphere projection and measurement |
| Entanglement | Singlet correlations |
| Tunnelling | Rectangular barrier scattering |
| Wave-particle duality | Interference and localized detections |
| Pauli exclusion | Spin-orbital filling |
| Born rule | Measurement statistics |
| Harmonic oscillator | Stationary eigenstates |
| Double slit | Diffraction, interference and path marking |
| Measurement | Dephasing versus conditional state selection |
| Bell's theorem | CHSH correlation predictions |

The original app also provides a mathematical playground and a knowledge assessment.

## New: Rabi oscillations

[Run the Rabi experiment](experiments/rabi/index.html) to investigate coherent transitions in an ideal driven two-level system. Vary drive strength, detuning and time, compare the excited-state population with its theoretical maximum, and export the predicted probabilities to CSV. The model is an analytic rotating-wave approximation with no dissipation.

Start with the [learning guide](docs/learning-guide.md). Share reproducible observations, bug reports, or classroom feedback via the [feedback forms](https://github.com/kuanrajayp-dotcom/quanta-physics-laboratory/issues/new/choose).

## Verification

Run the syntax and numerical checks with Python 3 and Node.js:

```sh
python3 scripts/check-legacy.py
node --test scripts/test-physics.cjs scripts/test-rabi.cjs
```

For browser smoke checks, install Python Playwright and Chromium:

```sh
python -m pip install playwright==1.51.0
python -m playwright install chromium
python scripts/browser-smoke.py
python scripts/test-rabi-browser.py
```

GitHub Actions runs syntax, numerical regression, and browser checks. See the [Actions tab](https://github.com/kuanrajayp-dotcom/quanta-physics-laboratory/actions) for current results. The tests cover the recovered original edition and the new Rabi experiment. These are representative checks, not exhaustive scientific or accessibility validation.

## Limits and development

The models are idealized educational demonstrations, using reduced units where appropriate. They do not replace validated research software. The current focus is recovering the modular edition, expanding scientific and accessibility tests, and collecting genuine feedback from students and educators.

The project is maintained by Kuanr Ajay Pratap. See [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md), the [changelog](CHANGELOG.md), and the [issue tracker](https://github.com/kuanrajayp-dotcom/quanta-physics-laboratory/issues) for ongoing development.

## License

The code and documentation in this repository are available under the [MIT License](LICENSE). The separately deployed modular edition and its third-party assets are not included in this release.
