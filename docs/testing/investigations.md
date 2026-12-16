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
