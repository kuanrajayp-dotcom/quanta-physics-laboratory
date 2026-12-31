# Learning guide

Open `index.html` in your browser, or serve the repository with `python3 -m http.server 8000` and navigate to `/`. Choose the original experiments or the Rabi oscillation lab.

These exercises use idealized models in reduced units (ℏ = m = 1 where applicable). They illustrate concepts; they are not physical lab measurements.

## 1. Uncertainty principle
Select Heisenberg Uncertainty Principle. Set chirp to zero and vary the position standard deviation. Observe that momentum standard deviation changes inversely and the displayed uncertainty product remains near 0.5. Increase chirp and observe a larger product. Explain why squeezing position does not violate the uncertainty bound.

## 2. Single-qubit measurement
Select Quantum Superposition. Set polar angle to 90 degrees, phase to zero, and phase rate to zero. In X basis the first outcome has probability 1. Switch to Z basis and observe equal probabilities. Explain why relative phase matters in X basis but not Z basis.

## 3. Rectangular tunnelling barrier
Select Quantum Tunnelling. Use barrier height 3, energy 1.5 and width 1. Record transmission and reflection; their sum should be approximately 1. Increase the width and compare the transmission. Interpret the wave density in the barrier without assuming a classical trajectory.

## 4. Double slit interference
Select Double-Slit Experiment. Set visibility to 1 and compare the displayed intensity and detections with which-path marking off and on. Full marking removes the interference term, while the diffraction envelope remains.

## 5. Bell correlations
Select Bell's Theorem. Set Bob's angle to 45 degrees and run batches of pairs. Compare the ideal CHSH prediction (about 2.828) with the finite-sample estimate. Explain why random sampling creates fluctuations and why this model is not a loophole-free physical Bell experiment.

## 6. Driven two-level system (Rabi oscillations)
Open the Rabi experiment. Set Ω = 1 rad/µs and Δ = 0. Predict and observe an excited-state probability of approximately 1 at t = π µs. Next set Δ = 1 rad/µs, and locate the first peak around t = π/√2 µs; its probability should be 0.5. Compare Δ = −1, then set Ω = 0. Export the CSV and inspect the probability columns, which should sum to one within rounding error. Discuss why real systems with relaxation or dephasing need a more detailed model.

## Reporting an observation
Record experiment name, parameter values, expected prediction, actual displayed result, browser/device, and reproducible steps. Open a GitHub issue if you discover a discrepancy or usability problem. Do not include private data.
