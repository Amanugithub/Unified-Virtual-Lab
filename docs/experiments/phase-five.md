# Phase 5 · Interaction and curriculum audit

All 90 default Explore scenes were checked at 320 and 1280 CSS pixels. The review looked for horizontal page overflow, missing or overlapping readings, small diagram labels, graph captions, accessible controls and a way for students to vary the model. The [first 75 investigations](refinement-audit.md) and [workshop](workshop.md) give teaching checks and assumptions. This pass preserves the existing illustration style.

## Findings and changes

- **Phone usability.** In the first 320 px pass, 47 labs had a drag marker narrower than 24 px. Visible size alone does not measure the hit area. Shared SVG handles now have extra transparent touch space and preserve the initial grab offset. Narrow fixed diagrams can enlarge and scroll locally. The page stays at the device width. Graphs keep their own controls.
- **Graphs.** A fixed-height label cut off the end of the sampling axis on phones. Horizontal titles now wrap outside the SVG. Closely spaced values retain distinct captions when zoomed. The plot keeps every grid line when it skips a crowded caption.
- **Motion.** The precision of a slider used to determine how long a sweep took. ACT-81, 82, 84 and 86 now run schematic motion over 4–6 seconds. ACT-87 plays 120 simulated seconds in 12 seconds. ACT-33 runs at half speed on both approaching and separating trajectories. Drag a moving cart to scrub its current branch. Contact separates branches because the same location can occur twice.
- **Mathematics.** ACT-45 lets students select a binomial coefficient by touch or keyboard and see which parents contribute. ACT-57 compares a hand-picked sample with a generated draw. Its 100 scores use a readable button grid. The chart and saved observations keep the generated draw.
- **Science.** ACT-51 opens at a camera angle that separates the projected methane labels. ACT-84 links drift to anode and cathode polarity and adds eight sample classifications with feedback. The strong-acid example in the quantitative meter is hydrochloric acid. The qualitative task includes sulfuric acid, as in the book.

## Evidence and limits

The source column lists 85 topic links and five extensions. The review compared the topic register with the local science book text and the tables of contents in both mathematics books. These are section-level checks. They do not establish coverage of every exercise, independent scientific certification or classroom effectiveness. The five extensions remain outside the textbook coverage count. Some anchored activities include extra models, such as integer production in ACT-90.

- Physics 11 §4.6 covers impulse and elastic and inelastic impacts. In ACT-33 two equal 1 kg carts starting at 4 and 0 m/s exchange velocities at unit restitution. Momentum stays at 4 kg·m/s. The first cart receives −4 N·s.
- Chemistry 12 Experiment 2.1, printed pages 68–69, includes three metals, distilled water and four solutions. The classification task covers those eight. The dilute meter excludes water background current and electrode reactions. At 0.01 mol/L NaCl, 2 cm² plates 2 cm apart and 2 V, 1.264 mS gives 2.528 mA.
- Mathematics 11 §§8.2–8.4 and Mathematics 12 §3.4 support counting and sampling. Row four, column two gives 6 from 3 + 3. Picking scores 40 and 65 gives a mean of 52.5, which is 7.4 below the synthetic population mean.

## Activity register

The interaction column gives one concrete entry point in each default setup. Open the aiming panel for ACT-09. Plot counts include interactive surfaces, even when more than one appears in a lab. In the original scan 81 labs exposed drag markers and the other nine used picking, trials, wiring or 3D controls.

| Activity | Topic | Interaction | Plots |
| --- | --- | --- | --- |
| [ACT-01 Free Fall](../../src/simulations/free-fall/index.tsx) | Physics 11 · Unit 3, §3.4 | Drag “Jump to time” | 2 |
| [ACT-02 Secants & Tangents](../../src/simulations/derivatives/index.tsx) | Mathematics 12 · Unit 2 | Drag “Point A” | 1 |
| [ACT-03 pH & Indicators](../../src/simulations/ph/index.tsx) | Chemistry 12 · §§1.2.1 and 1.5.1 | Drag “Solution pH” | 1 |
| [ACT-04 Planar Vectors](../../src/simulations/vectors/index.tsx) | Mathematics 11 §§5.2–5.3 | Drag “A” | 1 |
| [ACT-05 Function Families](../../src/simulations/functions/index.tsx) | Mathematics 11 §§1.3, 2.3 | Drag “Shift” | 1 |
| [ACT-06 Distribution & Spread](../../src/simulations/statistics/index.tsx) | Mathematics 11 §§7.2–7.4 | Drag “Value 1” | 1 |
| [ACT-07 Linear Programming](../../src/simulations/linear/index.tsx) | Mathematics 12 §§4.1–4.2 | Drag “Limit I” | 1 |
| [ACT-08 Probability Experiments](../../src/simulations/probability/index.tsx) | Mathematics 11 §§8.5–8.7 | Run and compare random batches | 1 |
| [ACT-09 Ball Trajectory](../../src/simulations/ball/index.tsx) | Physics 12 · §2.1 | Drag “Velocity” | 1 |
| [ACT-10 Calorimetry](../../src/simulations/calorimetry/index.tsx) | Physics 11 §§5.3, 5.6 | Drag “Water mass” | 0 |
| [ACT-11 Buoyancy](../../src/simulations/buoyancy/index.tsx) | Physics 12 §3.3 | Drag “Immersion depth” | 0 |
| [ACT-12 Gas Laws](../../src/simulations/gas/index.tsx) | Chemistry 11 §3.3 | Drag “Volume” | 1 |
| [ACT-13 Hydrogen Spectra](../../src/simulations/spectra/index.tsx) | Chemistry 11 §§1.5.3–4 | Drag “Initial level” | 1 |
| [ACT-14 Dynamic Equilibrium](../../src/simulations/equilibrium/index.tsx) | Chemistry 11 Unit 5 | Drag “Jump to time” | 2 |
| [ACT-15 Electrolysis](../../src/simulations/electrolysis/index.tsx) | Chemistry 12 §§2.3–2.4 | Drag “Current” | 1 |
| [ACT-16 Area & Accumulation](../../src/simulations/area/index.tsx) | Mathematics 12 §2.3 | Drag “Start” | 1 |
| [ACT-17 Pressure Columns](../../src/simulations/pressure/index.tsx) | Physics 12 §§3.1–3.2 | Drag “Gas arm” | 1 |
| [ACT-18 Sequences & Series](../../src/simulations/sequences/index.tsx) | Mathematics 12 Unit 1 | Drag “Stop at term” | 1 |
| [ACT-19 Boolean Networks](../../src/simulations/logic/index.tsx) | Physics 12 §5.6 | Wire gates and test inputs | 0 |
| [ACT-20 Radioactive Decay](../../src/simulations/decay/index.tsx) | Physics 11 §7.2 | Drag “Set elapsed time” | 1 |
| [ACT-21 Plane Transformations](../../src/simulations/investigations/lab21.tsx) | Mathematics 11 §§6.2–6.4 | Drag “Anchor” | 1 |
| [ACT-22 Matrix Studio](../../src/simulations/investigations/lab22.tsx) | Mathematics 11 §§3.2–3.7 and 4.1–4.6 | Drag “Column 1” | 1 |
| [ACT-23 Linear Systems](../../src/simulations/investigations/lab23.tsx) | Mathematics 11 §§3.5–3.6 | Drag “Intercept 1” | 1 |
| [ACT-24 Friction Track](../../src/simulations/investigations/lab24.tsx) | Physics 11 §§4.1–4.2 | Drag “Push” | 1 |
| [ACT-25 DC Circuit Bench](../../src/simulations/investigations/lab25.tsx) | Physics 11 §6.4 | Drag “Voltage” | 0 |
| [ACT-26 Hydraulic Press](../../src/simulations/investigations/lab26.tsx) | Physics 12 §3.2 | Drag “Input piston” | 0 |
| [ACT-27 Planetary Orbits](../../src/simulations/investigations/lab27.tsx) | Physics 12 §2.4 | Drag “Planet” | 1 |
| [ACT-28 Isotope Mixer](../../src/simulations/investigations/lab28.tsx) | Chemistry 11 §1.4.2 | Drag “Lighter fraction” | 0 |
| [ACT-29 Weak Acids & Bases](../../src/simulations/investigations/lab29.tsx) | Chemistry 12 §1.2.2 | Drag “Set concentration” | 1 |
| [ACT-30 Titration Bench](../../src/simulations/investigations/lab30.tsx) | Chemistry 12 §§1.5.2–1.5.3 | Drag “Added volume” | 1 |
| [ACT-31 Electric Fields](../../src/simulations/expansion/lab31.tsx) | Physics 11 §§6.2–6.3 | Drag “Charge A” | 0 |
| [ACT-32 Electromagnetic Induction](../../src/simulations/expansion/lab32.tsx) | Physics 12 §§4.4–4.6 | Drag “Magnet” | 1 |
| [ACT-33 Momentum & Collisions](../../src/simulations/expansion/lab33.tsx) | Physics 11 §4.6 | Drag a cart through its motion | 0 |
| [ACT-34 Simple Harmonic Motion](../../src/simulations/expansion/lab34.tsx) | Extension | Drag “Mass phase” | 1 |
| [ACT-35 Fluid Flow](../../src/simulations/expansion/lab35.tsx) | Physics 12 §3.4 | Drag “Outlet diameter” | 1 |
| [ACT-36 Molecule Builder](../../src/simulations/expansion/lab36.tsx) | Chemistry 11 §§6.2.1–2 and 6.2.6 | Rotate and compare molecular structures | 0 |
| [ACT-37 Atomic Orbitals](../../src/simulations/expansion/lab37.tsx) | Chemistry 11 §§1.6.2–3 and 1.7 | Choose quantum numbers and inspect orbitals | 0 |
| [ACT-38 Periodic Table](../../src/simulations/expansion/lab38.tsx) | Chemistry 11 §§1.7–1.8 | Drag “Select as A” | 1 |
| [ACT-39 Ionic Bonding](../../src/simulations/expansion/lab39.tsx) | Chemistry 11 §2.2 | Transfer electrons and check charge | 0 |
| [ACT-40 Electrochemical Cells](../../src/simulations/expansion/lab40.tsx) | Chemistry 12 Unit 2 | Drag “Left concentration” | 1 |
| [ACT-41 Conic Sections](../../src/simulations/expansion/lab41.tsx) | Extension | Drag “Cut height” | 1 |
| [ACT-42 Trigonometric Graphs](../../src/simulations/expansion/lab42.tsx) | Extension | Drag “Unit radius” | 1 |
| [ACT-43 Derivative Optimization](../../src/simulations/expansion/lab43.tsx) | Mathematics 12 §2.2 | Drag “Design” | 1 |
| [ACT-44 Function Composition](../../src/simulations/expansion/lab44.tsx) | Mathematics 11 §§1.4–1.6 | Drag “Function input” | 1 |
| [ACT-45 Counting & Combinations](../../src/simulations/expansion/lab45.tsx) | Mathematics 11 §§8.2–8.4 | Select a coefficient and inspect its parents | 0 |
| [ACT-46 Rotational Dynamics](../../src/simulations/studio/lab46.tsx) | Physics 12 §2.3 | Drag “Radius” | 1 |
| [ACT-47 Motor & Generator](../../src/simulations/studio/lab47.tsx) | Physics 12 Unit 4 | Drag “Set orientation” | 1 |
| [ACT-48 Capacitor Lab](../../src/simulations/studio/lab48.tsx) | Physics 11 §6.6 | Drag “Plate gap” | 1 |
| [ACT-49 Nuclear Structure](../../src/simulations/studio/lab49.tsx) | Physics 11 Unit 7 | Drag “Change isotope” | 1 |
| [ACT-50 Semiconductor Lab](../../src/simulations/studio/lab50.tsx) | Physics 12 §§5.1–5.2 | Drag “Set bias” | 1 |
| [ACT-51 Molecular Geometry](../../src/simulations/studio/lab51.tsx) | Chemistry 11 §2.3 | Attach atoms and rotate the resulting shape | 0 |
| [ACT-52 Water Quality](../../src/simulations/studio/lab52.tsx) | Chemistry 12 §5.2.2 | Drag “Inspect day” | 2 |
| [ACT-53 Crystal Structures](../../src/simulations/studio/lab53.tsx) | Chemistry 11 Unit 2 | Drag “Change cell side” | 1 |
| [ACT-54 Corrosion & Protection](../../src/simulations/studio/lab54.tsx) | Chemistry 12 Unit 2 | Drag “Inspect day” | 1 |
| [ACT-55 Polymerization](../../src/simulations/studio/lab55.tsx) | Chemistry 12 §§4.1–4.3 | Drag “Build to this step” | 1 |
| [ACT-56 Complex Plane](../../src/simulations/studio/lab56.tsx) | Extension | Drag “z” | 1 |
| [ACT-57 Sampling Techniques](../../src/simulations/studio/lab57.tsx) | Mathematics 12 §3.4 | Pick scores and compare sample errors | 1 |
| [ACT-58 Savings & Borrowing](../../src/simulations/studio/lab58.tsx) | Mathematics 12 §§5.2–5.3 | Drag “Inspect month” | 1 |
| [ACT-59 Triangle Solver](../../src/simulations/studio/lab59.tsx) | Extension | Drag “Vertex C” | 0 |
| [ACT-60 Integration Applications](../../src/simulations/studio/lab60.tsx) | Mathematics 12 §2.3 | Drag “Inspect strip” | 1 |
| [ACT-61 Work & Energy](../../src/simulations/frontier/lab61.tsx) | Physics 11 §4.4 | Drag “Slide block” | 1 |
| [ACT-62 Circular Motion](../../src/simulations/frontier/lab62.tsx) | Physics 11 §3.5 | Drag “Turn particle” | 1 |
| [ACT-63 Heating & Cooling Curves](../../src/simulations/frontier/lab63.tsx) | Physics 11 §§5.5–5.6 | Drag “Set heat” | 1 |
| [ACT-64 Stability & Tipping](../../src/simulations/frontier/lab64.tsx) | Physics 12 §1.1 | Drag “Move load” | 1 |
| [ACT-65 Transformer Lab](../../src/simulations/frontier/lab65.tsx) | Physics 12 §4.6 | Drag “Wind primary” | 1 |
| [ACT-66 Rutherford Scattering](../../src/simulations/frontier/lab66.tsx) | Chemistry 11 §§1.3.1–1.3.2 | Drag “Aim beam” | 1 |
| [ACT-67 Photoelectric Effect](../../src/simulations/frontier/lab67.tsx) | Chemistry 11 Unit 1 | Drag “Extraction energy” | 1 |
| [ACT-68 Molecular Orbital Builder](../../src/simulations/frontier/lab68.tsx) | Chemistry 11 §2.5.2 | Place electrons and test bond order | 0 |
| [ACT-69 Collision Theory](../../src/simulations/frontier/lab69.tsx) | Chemistry 11 §4.3 | Drag “Inspect time” | 2 |
| [ACT-70 Buffer Solutions](../../src/simulations/frontier/lab70.tsx) | Chemistry 12 §1.3.2 | Drag “Weak acid amount” | 1 |
| [ACT-71 Vector Geometry](../../src/simulations/frontier/lab71.tsx) | Mathematics 11 Unit 5 | Drag “Circle radius” | 1 |
| [ACT-72 Rational Algebra](../../src/simulations/frontier/lab72.tsx) | Mathematics 11 §§2.1–2.3 | Drag “Root a” | 1 |
| [ACT-73 Differentiation Workshop](../../src/simulations/frontier/lab73.tsx) | Mathematics 12 §2.1 | Drag “Evaluation point” | 1 |
| [ACT-74 Related Rates](../../src/simulations/frontier/lab74.tsx) | Mathematics 12 §2.2 | Drag “Water level” | 1 |
| [ACT-75 Ratio & Proportion](../../src/simulations/frontier/lab75.tsx) | Mathematics 12 §5.1 | Drag “Buy this amount” | 2 |
| [ACT-76 Force Equilibrium](../../src/simulations/workshop/lab76.tsx) | Physics 11 §4.3 | Drag “Left anchor” | 1 |
| [ACT-77 Magnetic Fields](../../src/simulations/workshop/lab77.tsx) | Physics 12 §§4.1–4.2 | Drag “Move magnet” | 0 |
| [ACT-78 Electromagnets](../../src/simulations/workshop/lab78.tsx) | Physics 12 §4.3 | Drag “Plate gap” | 1 |
| [ACT-79 Heat Transfer](../../src/simulations/workshop/lab79.tsx) | Physics 11 §5.2 | Drag “Insulation” | 2 |
| [ACT-80 Thermal Expansion](../../src/simulations/workshop/lab80.tsx) | Physics 11 §5.4 | Drag “Joint stop” | 1 |
| [ACT-81 Radar & Ultrasound](../../src/simulations/workshop/lab81.tsx) | Physics 12 Unit 1 | Drag “Near target” | 1 |
| [ACT-82 Metallic Bonding](../../src/simulations/workshop/lab82.tsx) | Chemistry 11 §2.4 | Drag “Slide lattice” | 1 |
| [ACT-83 Salt Hydrolysis](../../src/simulations/workshop/lab83.tsx) | Chemistry 12 §1.4 | Drag “mol/L” | 1 |
| [ACT-84 Electrical Conductivity](../../src/simulations/workshop/lab84.tsx) | Chemistry 12 Experiment 2.1 | Adjust plate spacing and classify samples | 1 |
| [ACT-85 Redox Balancing](../../src/simulations/workshop/lab85.tsx) | Chemistry 12 §2.1.3 | Drag “Water” | 0 |
| [ACT-86 Vapor Pressure & Boiling](../../src/simulations/workshop/lab86.tsx) | Chemistry 11 §3.4 | Drag “Pressure piston” | 2 |
| [ACT-87 Soap & Detergents](../../src/simulations/workshop/lab87.tsx) | Chemistry 12 §3.4.9 · Experiments 3.6–3.7 | Drag “Dose” | 1 |
| [ACT-88 Line & Distance Explorer](../../src/simulations/workshop/lab88.tsx) | Mathematics 11 Unit 5 · Vector applications | Drag “External point” | 2 |
| [ACT-89 Business Mathematics](../../src/simulations/workshop/lab89.tsx) | Mathematics 12 Unit 5 · Business applications | Drag “Sell units” | 2 |
| [ACT-90 Applied Linear Programming](../../src/simulations/workshop/lab90.tsx) | Mathematics 12 §§4.1–4.2 | Drag “Production plan” | 1 |

## Repeat the checks

Run `npm run check` for the model tests, accessible markup checks, lint and build. The instrument limit tests render each field at its minimum and maximum, then all minima and all maxima together. They catch invalid output and formula errors. They complement the known-value, conservation and challenge tests.

Run `npm run test:e2e -- e2e/catalogue-audit.spec.ts e2e/graphs.spec.ts e2e/refinement.spec.ts e2e/viewport.spec.ts` after building. The browser sweep samples default states. Detailed gestures are exercised in selected labs. Browser emulation leaves real-device ergonomics and classroom use open.
