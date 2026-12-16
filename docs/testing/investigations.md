# Physics and chemistry verification

The [traceability table](README.md) links model version 1 and browser tests for each investigation. Fixtures come from [SRS §7.2](../requirements/srs.md) and the [source review](../curriculum/consolidated/verification-results.md). Runs use Node 24 on Linux and the Vite production build in Chromium and Firefox. Exact counts, classifications and guide credit must match. Numerical tests specify absolute decimal precision per comparison. Human review and physical device measurements remain open.

## ACT-10 · TASK-014 · Calorimetry

Pass. With a 0.05 kg sample at 200 °C and 0.40 kg of water at 20 °C the calibrated example gives 22.4 °C, 4018.56 J transferred and 452.54 J/(kg·K) to two decimals. Doubling the water mass reduces the final temperature. A cold sample reverses heat flow. Equal temperatures give zero heat and indeterminate specific heat. Tests reject zero mass. The thermometer spans 0–100 °C in 20 °C intervals.

## ACT-11 · TASK-015 · Buoyancy

Pass. A 2 kg object of volume 0.001 m³ at g = 9.8 m/s² reads 19.6 N in air and 9.8 N in water. The linear balance scale spans at least the air weight. Free release at 0.5 kg gives half immersion. Forced full immersion gives a slack string. Separate coin tests convert the 8.630 g and 7.800 g equivalents to 10.40 g/cm³ to two decimals.

## ACT-12 · TASK-016 · Gas Laws

Pass. At 300 K, 1 mol and R = 8.314 J/(mol·K), halving 0.024942 m³ doubled pressure from 100 to 200 kPa. At 100 kPa the 600 K state reached 0.049884 m³, twice the 300 K volume. The piston uses a linear litre scale. The depth shading and short particle movement are schematic. Nonpositive inputs are rejected.

## ACT-13 · TASK-017 · Hydrogen Spectra

Pass. Levels 3 and 2 give 656.917 nm in either direction with the textbook constants. The atomic energy change reverses sign while photon energy remains positive. Level 2 to 1 is ultraviolet and 4 to 3 is infrared. Equal levels show no photon or line. The model check compares against 656.92 nm to two decimals, within the textbook’s 1 nm allowance.

## ACT-14 · TASK-018 · Dynamic Equilibrium

The illustrative reaction A ⇌ B uses synthetic rate constants of 2 and 1 s⁻¹ at fixed temperature and volume. Initial concentrations of 1 and 2 mol/L give equal rates of 2 mol/(L·s). The model test adds 1 mol/L A at 1 s, checks the immediate net production of 2 mol/(L·s) and verifies B is within 0.001 mol/L of 8/3 three seconds later. A second dose increases the conserved total from 4 to 4.5 mol/L. The solution is analytical. Doubling both rates halves the time to the same concentration without changing the limit. Tests compare concentrations to twelve decimal places and reject negative starting concentrations and nonpositive rate factors.

The browser workflow requires the initial balance, immediate response and a later reading within tolerance. It exercises simultaneous events, paused playback, stepping, seeking, changing the future timeline, mode switching, reset, invalid input and retention of a recorded event history. The comparison after the third reading uses model predictions at one second, labelled separately from student observations.

## Integration checks

The four static labs use the same browser workflow at 360 × 800 CSS pixels. It tests keyboard selection and recording, input recovery, duplicate rejection, completion, restart and row retention. Chromium layout checks at 360 and 1280 CSS pixels found no horizontal page overflow for the five new investigations. These checks cover parts of AC-03 through AC-10 and AC-13 in addition to the model fixtures under AC-14. Independent scientific review, physical device testing, performance benchmarks and classroom evaluation are separate delivery checks.

**Pass.** TASK-018 passed 43 unit and component tests and 62 production browser cases. The catalogue test opened all 14 labs in Explore and Experiment in both Chromium and Firefox.
