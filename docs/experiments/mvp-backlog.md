# MVP simulation backlog

DEC-011 selects **14 required simulations and 14 guided investigations**. Each simulation also supports free exploration. The activity IDs below identify learning tasks independently of simulation IDs. A shared simulation appears under every supported subject and grade in the catalogue and counts once.

Use the [TASK-005 evidence](../curriculum/consolidated/verification-results.md) for page references, formulas, assumptions, rounding and corrections. Candidate IDs preserve the link to the [inventory](../curriculum/consolidated/candidate-inventory.json). They identify the source of an idea. Only the behavior specified below enters the MVP.

## Shared completion criteria

- **Discover and explore (FR-01, FR-03).** Open by grade, subject and topic. Expose labelled parameters, units, valid ranges and relevant assumptions. Provide a keyboard route for dragging or probing. Explain invalid inputs and undefined results at the control or readout.
- **Investigate (FR-04, FR-05).** Each guided activity gives an objective, prediction prompt, repeatable steps, a recordable observation and a conclusion question. Capture the settings and results of at least two trials in a labelled table. Use the specified graph or diagram to interpret the observations. Changing a control preserves prior rows. Clearing observations is an explicit action.
- **Reproduce (FR-06).** Explore and Experiment share the model and visualization. Reset returns the model to its initial state. Time-dependent models provide play, pause and step independent of display frame rate. Probability uses repeatable trial batches. Static models update directly.
- **Verify (FR-02 and model tests).** For each group, check its reference result and at least one edge case below, then complete the guided workflow through the catalogue. Retain evidence of registering a second simulation using existing capabilities without changing framework code. Treat the checks below as acceptance targets pending implementation.

## Reference investigations

Build these first in order. The first establishes the whole student workflow. The next two exercise static mathematics and chemistry-specific interpretation without assuming a running clock.

### SIM-PH-03 · Motion graphs and free fall

Grade 11 physics · PH-03, PH-04 · **ACT-01**

- Set initial height, vertical velocity and constant acceleration. Link a moving marker to position–time and velocity–time graphs. Provide an ideal drop preset with upward positive and g = 9.8 m/s².
- Release from several heights, record elapsed time and plot height against time squared. Use twice the slope to estimate g. Explain how the sign of velocity affects displacement.
- A 19.6 m drop from rest ends at 2 s with velocity −19.6 m/s. Stop at ground contact. Check a trajectory that reverses direction. Defer air resistance and instrument delays.

### SIM-M12-06 · Secants, tangents and rates

Grade 12 mathematics · M12-06, M12-07, M12-08, M12-11 · **ACT-02**

- Choose a quadratic or absolute-value graph, a fixed point and signed step h. Display the secant, slope and, where defined, the analytical tangent and normal.
- Record slopes on both sides of a point as h shrinks. Explain why an apparent corner requires two one-sided checks.
- For x² at 1, h = 0.1 gives 2.1 and h = −0.1 gives 1.9. At the origin abs(x) has no derivative. Reject h = 0 and draw a vertical normal for a horizontal tangent.

### SIM-CH12-02 · pH and indicator transitions

Grade 12 chemistry · CH12-02, CH12-06 · **ACT-03**

- Adjust hydronium concentration on a logarithmic scale. Show hydroxide, pH, pOH and acid–base classification at 25 or 37 °C. Display the six textbook indicator intervals at 25 °C with text and colour.
- Record equal-ion states at both temperatures. Explain the shift in neutral pH, then compare two indicators at one pH at 25 °C.
- Neutral pH is 7.000 and approximately 6.801 respectively. Reject nonpositive concentrations. Label intermediate indicator colours as illustrative. Defer temperature interpolation and titration curves.

## Mathematics and shared geometry

### SIM-M-17 · Planar vectors

Grade 11 mathematics and physics · M-17, PH-01 · **ACT-04**

- Drag or enter two directed vectors. Switch between components, head-to-tail addition and the parallelogram. Show magnitude and direction using a declared axis convention.
- Reverse the order of the displacements and record both resultants. Explain which quantities stay the same.
- (2,5) + (7,3) gives (9,8) in either order. Opposite vectors cancel and have no resultant direction. Defer 3D products.

### SIM-M-01 · Function families and rational graphs

Grade 11 mathematics · M-01, M-04 · **ACT-05**

- Provide shifted absolute value, floor, reciprocal and removable-discontinuity presets. Show parameter changes, a graph probe, domain exclusions and open or closed endpoints.
- Probe both sides of a jump, hole and pole. Record nearby values and describe what happens at the excluded or boundary point.
- Floor of −1.2 is −2. The graph of (x²−1)/(x−1) has a hole at (1,2). Never draw a connecting segment across the pole of 1/(x−2). Defer arbitrary expression entry.

### SIM-M-10 · Distribution and spread

Grades 11 and 12 mathematics · M-10, M-11, M12-18 · **ACT-06**

- Edit observations and equal-width class intervals. Show a histogram, frequency table, exact mean, midpoint estimate, descriptive variance with divisor n and standard deviation.
- Move one observation and compare raw and grouped summaries before and after the change. Explain why grouping can hide variation.
- The eight-value example in TASK-005 gives mean 14 and variance 37.75. Identical values give zero spread. Count each boundary observation once. Defer relative dispersion and skewness (M12-19, M12-20).

### SIM-M-26 · Graphical linear programming

Grade 12 mathematics · M12-22, M12-23 · **ACT-07**

- Adjust coefficients in two-variable linear constraints and an objective. Shade feasible half-planes, show their intersection, list vertices and label optimal points or edges.
- Move a constraint, record the feasible vertices and optimum, then explain which constraint limits the result.
- The verified Grade 12 example maximizes x+y at (2,1) with value 3. Distinguish infeasible constraints, tied optima and an unbounded objective. Retain the group ID for continuity. M-26 has no matching local Grade 11 unit. Defer simplex and spreadsheet tools.

### SIM-M-13 · Probability experiments

Grade 11 mathematics · M-13 · **ACT-08**

- Choose fair coins or dice, an event, trial count and seed. Compare enumerated probability with a running frequency graph and outcome counts.
- Repeat a batch with the same seed, then change it. Record frequencies and explain the difference between a theoretical probability and an observed proportion.
- A die shows at least 4 in three of six possible outcomes. Two dice total 2 in one of 36 ordered outcomes. Show an undefined proportion before the first trial. Use reproducibility and enumeration for tests, never a fixed convergence threshold for a single sample.

## Physics investigations

### SIM-PH12-04 · Ball trajectory and measurement

Grade 12 physics · PH12-04, PH12-05 · **ACT-09**

- Set a virtual ball’s initial height, speed, angle and gravity. Link the 2D path, time probe and velocity components. Provide a ruler and elapsed-time reading.
- Compare two angles with the same initial speed and equal starting and ending heights. Record flight time, peak height and range. Explain the separate roles of the two velocity components.
- With initial components (15,20) m/s and g = 10 m/s², displacement at 1.6 s is (24,19.2) m. For an elevated start, stop at the actual ground crossing. Use ideal point motion. Defer rolling-track dynamics.

### SIM-PH-13 · Calorimetry

Grade 11 physics · PH-13 · **ACT-10**

- Select masses, initial temperatures and a sample material. Show a virtual thermometer, initial and final states and heat transferred. Use insulated mixing with negligible vessel capacity and no phase change.
- Vary the water mass, record final temperature and infer the unknown sample’s specific heat. Compare how much heat each material gains or loses.
- Example 5.7 gives approximately 453 J/(kg·K). Equilibrium stays between the initial temperatures. Equal starting temperatures give no usable estimate. Defer heating curves and electrical heating.

### SIM-PH12-17 · Buoyancy and apparent weight

Grade 12 physics · PH12-17, PH12-18 · **ACT-11**

- Set object mass, volume and liquid density. Switch between free floating and suspended immersion. Display displaced volume, weight, buoyant force and spring-balance reading.
- Compare readings in air and liquid. Record the apparent weight change and weight of displaced liquid, then explain when the balance goes slack.
- An object at half the liquid density floats half submerged. For the verified coin case recover about 10.40 g/cm³. Prevent negative string tension and distinguish mass from force. Defer fluid flow and surface tension.

## Chemistry and cross-subject investigations

### SIM-CH-15 · Gas laws and compressibility

Grade 11 chemistry and Grade 12 physics · CH-15, PH12-11 · **ACT-12**

- Use an ideal-gas piston with fixed amount. Select constant temperature or constant pressure. Pair schematic particles with numerical readings and a pressure–volume or volume–temperature plot.
- Halve volume at fixed temperature, then vary absolute temperature at fixed pressure. Record the controlled variable and explain the change in the plotted relationship.
- At 1 mol, 300 K and 0.024942 m³ expect 100 kPa using R = 8.314 J/(mol·K). Halving volume doubles pressure. Reject nonpositive absolute temperature and volume. Defer real-gas corrections and quantitative collision dynamics.

### SIM-CH-04 · Hydrogen levels and spectra

Grade 11 chemistry and Grade 12 physics · CH-04, PH12-02 · **ACT-13**

- Select two bound hydrogen levels. Link a transition arrow to atomic energy change, photon energy and a labelled spectral line. Identify wavelengths outside the visible range in text.
- Reverse a transition and record energy direction and wavelength. Explain which quantities change sign.
- The 3 → 2 transition gives about 657 nm using textbook constants. Reversing it gives the same wavelength. Equal levels produce no photon. Defer multi-electron atoms, orbital geometry and quantitative line intensities.

### SIM-CH-18 · Dynamic equilibrium

Grade 11 chemistry · CH-18 · **ACT-14**

- Use the [illustrative A ⇌ B model](../curriculum/consolidated/verification-results.md#sim-ch-18--dynamic-equilibrium) at fixed temperature and volume. Display concentrations and both rates over time. Allow a measured addition of A and a control scaling both rate constants equally. Label all rate constants as synthetic.
- Record the initial balance, immediate response to addition and new equilibrium. Compare that change with scaling both rates. Explain why equal rates can coexist with unequal concentrations.
- With forward and reverse constants 2 and 1 s⁻¹ and total concentration 3 mol/L, equilibrium gives A = 1 and B = 2 mol/L. Adding 1 mol/L of A changes the limiting B to 8/3 mol/L. Doubling both rates preserves that limit. Conserve total concentration between additions. Defer quantitative predictions for named chemical systems.

## Integration order and optional scope

1. Complete ACT-01 through ACT-03 as reference workflows. Test the same controls, observation table and reset behavior across continuously changing and static models.
2. Develop planar vectors before the ball trajectory. Reuse the coordinate view for feasible regions, the graph probe for function families and the frequency table for probability. Verify calibration and units separately for the thermometer and spring balance.
3. Reuse the time controls for equilibrium and the observation tools for gases and spectra. Build domain calculations independently so other investigations can proceed in parallel.

**First optional addition:** current, time and deposited mass (SIM-CH12-11). It broadens Grade 12 chemistry into Unit 2 and has a verified equal-charge example. **Second optional addition:** area and accumulation (SIM-M12-15), which reuses the calculus plot and probes. Both are now available as [optional catalogue additions](additions.md).

Pressure Columns, Sequences & Series, Boolean Networks and Radioactive Decay are also implemented as optional activities. Other unselected candidates remain deferred. The [original portfolios](../curriculum/consolidated/release-portfolios.md) preserve the trade-offs. Additional guided tasks within an existing investigation do not increase the simulation count.
