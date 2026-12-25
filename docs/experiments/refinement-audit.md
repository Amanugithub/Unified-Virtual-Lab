# Simulation refinement audit · ACT-01 to ACT-75

## What the review covered

The audit compares each lab's student action, model assumptions and source references with the project’s curriculum inventory. It uses the [first 30 investigations](textbook-exploration.md), [expansion](expansion.md), [studio](studio.md), [Phase 2 review](phase-two.md) and [latest 15 activities](frontier.md). The table links to each implementation. Its last column gives a question or boundary to check when teaching the activity.

70 activities have a textbook topic anchor. ACT-34, 41, 42, 56 and 59 are extensions. Individual features can also extend an anchored lesson, including the washers in ACT-60 and the quantitative scattering path in ACT-66. Section references indicate topic coverage only. Direct textbook checks were selective, including phase changes, equilibrium of a body, atomic experiments, collision theory and buffers. Independent subject review and classroom evaluation remain open.

## Findings and changes

- **A single endpoint hid intermediate states.** ACT-11 now exposes partial immersion and support forces. ACT-24 separates the component of weight down the ramp from the normal load. ACT-63 connects the energy scale to heating and cooling time.
- **The scene and controls were disconnected.** Editable charts now have a draggable current point. Dragging updates the inputs behind the readings. The keyboard probe still inspects the plot independently. In ACT-18 the full range stays available while End reaches the last computed term.
- **Depth and orientation were hard to judge.** ACT-41 and ACT-64 connect a side view to the rotating model. ACT-62 separates circular motion from release along a tangent. ACT-67 shows slowing in a retarding field.
- **A textbook comparison was missing.** ACT-66 now covers cathode rays alongside nuclear scattering. Cross the fields and check the undeflected spot before changing the speed. The electron beam assumes small angles and constant longitudinal speed. The alpha trajectory uses a fixed nucleus.
- **The new activities needed a way to test reasoning.** ACT-61 through ACT-75 ask for a prediction, compute both readings, explain the difference and let students load either setup. No observation is recorded by guessing or dragging.

## Activity review

| Activity | Topic anchor | Student action | Teaching check or boundary |
| --- | --- | --- | --- |
| [ACT-01 Free Fall](../../src/simulations/free-fall/index.tsx) | Physics 11 · Unit 3, §3.4 | Vary height and compare fall times | Separate acceleration from final speed. |
| [ACT-02 Secants & Tangents](../../src/simulations/derivatives/index.tsx) | Mathematics 12 · Unit 2 | Move the secant points on a custom curve | Check both sides of a corner before inferring a derivative. |
| [ACT-03 pH & Indicators](../../src/simulations/ph/index.tsx) | Chemistry 12 · §§1.2.1 and 1.5.1 | Drag the acidity marker through indicator ranges | Indicator colour alone gives an interval. |
| [ACT-04 Planar Vectors](../../src/simulations/vectors/index.tsx) | Mathematics 11 §§5.2–5.3 | Move vector tips and reconstruct the resultant | Check signs after crossing an axis. |
| [ACT-05 Function Families](../../src/simulations/functions/index.tsx) | Mathematics 11 §§1.3, 2.3 | Shift a graph and test a custom rule | A finite window can hide domain breaks. |
| [ACT-06 Distribution & Spread](../../src/simulations/statistics/index.tsx) | Mathematics 11 §§7.2–7.4 | Drag an outlier and compare measures of spread | Distinguish location from variability. |
| [ACT-07 Linear Programming](../../src/simulations/linear/index.tsx) | Mathematics 12 §§4.1–4.2 | Move individual constraint boundaries | Compare feasible corners before choosing an optimum. |
| [ACT-08 Probability Experiments](../../src/simulations/probability/index.tsx) | Mathematics 11 §§8.5–8.7 | Run and compare batches of random trials | Keep recorded outcomes independent of graph gestures. |
| [ACT-09 Ball Trajectory](../../src/simulations/ball/index.tsx) | Physics 12 · §2.1 | Aim the launch vector and follow the flight | Check horizontal motion separately from vertical motion. |
| [ACT-10 Calorimetry](../../src/simulations/calorimetry/index.tsx) | Physics 11 §§5.3, 5.6 | Mix samples and change their heat capacities | Test energy balance before averaging temperatures. |
| [ACT-11 Buoyancy](../../src/simulations/buoyancy/index.tsx) | Physics 12 §3.3 | Drag immersion depth through the waterline | Distinguish a slack support from downward restraint. |
| [ACT-12 Gas Laws](../../src/simulations/gas/index.tsx) | Chemistry 11 §3.3 | Move the piston and hold one gas variable fixed | Use absolute temperature for proportionality. |
| [ACT-13 Hydrogen Spectra](../../src/simulations/spectra/index.tsx) | Chemistry 11 §§1.5.3–4 | Change levels and compare spectral lines | Distinguish the photon energy from either level energy. |
| [ACT-14 Dynamic Equilibrium](../../src/simulations/equilibrium/index.tsx) | Chemistry 11 Unit 5 | Disturb the system and compare opposing rates | Equal rates can coexist with unequal amounts. |
| [ACT-15 Electrolysis](../../src/simulations/electrolysis/index.tsx) | Chemistry 12 §§2.3–2.4 | Vary current and time at fixed total charge | Compare charge with the deposited amount. |
| [ACT-16 Area & Accumulation](../../src/simulations/area/index.tsx) | Mathematics 12 §2.3 | Change bounds and partition count | Track sign when a curve crosses the axis. |
| [ACT-17 Pressure Columns](../../src/simulations/pressure/index.tsx) | Physics 12 §§3.1–3.2 | Move the open arm across equilibrium | Check the sign of the pressure difference. |
| [ACT-18 Sequences & Series](../../src/simulations/sequences/index.tsx) | Mathematics 12 Unit 1 | Drag the final term and compare partial sums | A finite sum cannot establish convergence. |
| [ACT-19 Boolean Networks](../../src/simulations/logic/index.tsx) | Physics 12 §5.6 | Wire gates and toggle inputs | Check the full truth table for equivalence. |
| [ACT-20 Radioactive Decay](../../src/simulations/decay/index.tsx) | Physics 11 §7.2 | Move time along the expected decay curve | Distinguish expected fraction from a random count. |
| [ACT-21 Plane Transformations](../../src/simulations/investigations/lab21.tsx) | Mathematics 11 §§6.2–6.4 | Move a reference point and transform a figure | Check which distances and angles survive. |
| [ACT-22 Matrix Studio](../../src/simulations/investigations/lab22.tsx) | Mathematics 11 §§3.2–3.7 and 4.1–4.6 | Edit entries and move column vectors | Contrast a singular map with an invertible one. |
| [ACT-23 Linear Systems](../../src/simulations/investigations/lab23.tsx) | Mathematics 11 §§3.5–3.6 | Drag intercepts until lines become parallel | Separate coincident lines from inconsistent equations. |
| [ACT-24 Friction Track](../../src/simulations/investigations/lab24.tsx) | Physics 11 §§4.1–4.2 | Tilt the ramp and change the applied force | Compare the static limit with sliding friction. |
| [ACT-25 DC Circuit Bench](../../src/simulations/investigations/lab25.tsx) | Physics 11 §6.4 | Change voltage and build a circuit | Trace current through branches before combining resistances. |
| [ACT-26 Hydraulic Press](../../src/simulations/investigations/lab26.tsx) | Physics 12 §3.2 | Move the output piston and vary area ratio | Gaining force costs displacement. |
| [ACT-27 Planetary Orbits](../../src/simulations/investigations/lab27.tsx) | Physics 12 §2.4 | Scrub orbital phase and compare positions | Equal time intervals need not give equal arcs. |
| [ACT-28 Isotope Mixer](../../src/simulations/investigations/lab28.tsx) | Chemistry 11 §1.4.2 | Drag isotopic abundance and inspect mean mass | Check that the result falls between isotope masses. |
| [ACT-29 Weak Acids & Bases](../../src/simulations/investigations/lab29.tsx) | Chemistry 12 §1.2.2 | Compare ionisation as concentration changes | Distinguish strength from concentration. |
| [ACT-30 Titration Bench](../../src/simulations/investigations/lab30.tsx) | Chemistry 12 §§1.5.2–1.5.3 | Add small volumes around equivalence | An indicator endpoint can differ from equivalence. |
| [ACT-31 Electric Fields](../../src/simulations/expansion/lab31.tsx) | Physics 11 §§6.2–6.3 | Move the probe and reverse its charge | Separate field direction from force direction. |
| [ACT-32 Electromagnetic Induction](../../src/simulations/expansion/lab32.tsx) | Physics 12 §§4.4–4.6 | Change flux through the coil | A steady flux alone induces no voltage. |
| [ACT-33 Momentum & Collisions](../../src/simulations/expansion/lab33.tsx) | Physics 11 §4.6 | Compare velocities on both sides of impact | Check momentum separately from kinetic energy. |
| [ACT-34 Simple Harmonic Motion](../../src/simulations/expansion/lab34.tsx) | Extension | Compare oscillations with different amplitudes | Extension using an ideal restoring force. |
| [ACT-35 Fluid Flow](../../src/simulations/expansion/lab35.tsx) | Physics 12 §3.4 | Change pipe section and elevation | Separate pressure change due to height from that due to speed. |
| [ACT-36 Molecule Builder](../../src/simulations/expansion/lab36.tsx) | Chemistry 11 §§6.2.1–2 and 6.2.6 | Rotate structures and change oxygen linkage | Naming practice covers selected families. |
| [ACT-37 Atomic Orbitals](../../src/simulations/expansion/lab37.tsx) | Chemistry 11 §§1.6.2–3 and 1.7 | Place electrons and inspect occupancy feedback | Orbital pictures represent distributions. |
| [ACT-38 Periodic Table](../../src/simulations/expansion/lab38.tsx) | Chemistry 11 §§1.7–1.8 | Compare elements across a period | Check exceptions to simple trends. |
| [ACT-39 Ionic Bonding](../../src/simulations/expansion/lab39.tsx) | Chemistry 11 §2.2 | Balance donor and acceptor counts and reverse the field | Distinguish mobile ions from fixed sites. |
| [ACT-40 Electrochemical Cells](../../src/simulations/expansion/lab40.tsx) | Chemistry 12 Unit 2 | Drag concentrations across powers of ten | Compare open-circuit voltage with current flow. |
| [ACT-41 Conic Sections](../../src/simulations/expansion/lab41.tsx) | Extension | Vary a conic and inspect its geometry | Extension linking plane and spatial views. |
| [ACT-42 Trigonometric Graphs](../../src/simulations/expansion/lab42.tsx) | Extension | Rescale the graph and compare periods | Extension linking phase and horizontal scale. |
| [ACT-43 Derivative Optimization](../../src/simulations/expansion/lab43.tsx) | Mathematics 12 §2.2 | Change the design variable and inspect extrema | Include admissible endpoints. |
| [ACT-44 Function Composition](../../src/simulations/expansion/lab44.tsx) | Mathematics 11 §§1.4–1.6 | Drag the input through two composed functions | Reverse the order and recheck the domain. |
| [ACT-45 Counting & Combinations](../../src/simulations/expansion/lab45.tsx) | Mathematics 11 §§8.2–8.4 | Compare ordered and unordered selections | State whether repetition is permitted. |
| [ACT-46 Rotational Dynamics](../../src/simulations/studio/lab46.tsx) | Physics 12 §2.3 | Move the force and change the rotating body | Equal torque can give different angular acceleration. |
| [ACT-47 Motor & Generator](../../src/simulations/studio/lab47.tsx) | Physics 12 Unit 4 | Compare a driven coil and a spinning generator | Check the phase of the output. |
| [ACT-48 Capacitor Lab](../../src/simulations/studio/lab48.tsx) | Physics 11 §6.6 | Change the dielectric under different connections | Identify whether charge or voltage stays fixed. |
| [ACT-49 Nuclear Structure](../../src/simulations/studio/lab49.tsx) | Physics 11 Unit 7 | Compare isotopes and mass defects | Use binding energy per nucleon for comparisons. |
| [ACT-50 Semiconductor Lab](../../src/simulations/studio/lab50.tsx) | Physics 12 §§5.1–5.2 | Change doping and inspect diode response | The illustrative diode omits breakdown. |
| [ACT-51 Molecular Geometry](../../src/simulations/studio/lab51.tsx) | Chemistry 11 §2.3 | Complete a Lewis diagram and rotate the shape | Central lone pairs affect geometry. |
| [ACT-52 Water Quality](../../src/simulations/studio/lab52.tsx) | Chemistry 12 §5.2.2 | Compare nutrient and waste pulses | Pond parameters are illustrative. |
| [ACT-53 Crystal Structures](../../src/simulations/studio/lab53.tsx) | Chemistry 11 Unit 2 | Change crystal size on the density plot | Account for sites shared across unit cells. |
| [ACT-54 Corrosion & Protection](../../src/simulations/studio/lab54.tsx) | Chemistry 12 Unit 2 | Scratch coatings and compare protection | Exposure units do not predict service life. |
| [ACT-55 Polymerization](../../src/simulations/studio/lab55.tsx) | Chemistry 12 §§4.1–4.3 | Change monomer and chain length in the plot | The drawing truncates long chains. |
| [ACT-56 Complex Plane](../../src/simulations/studio/lab56.tsx) | Extension | Move complex values and compare operations | Extension linking multiplication with rotation and scale. |
| [ACT-57 Sampling Techniques](../../src/simulations/studio/lab57.tsx) | Mathematics 12 §3.4 | Repeat sampling and inspect variability | A larger sample alone cannot correct biased selection. |
| [ACT-58 Savings & Borrowing](../../src/simulations/studio/lab58.tsx) | Mathematics 12 §§5.2–5.3 | Change interest and follow monthly balances | Separate the periodic rate from the quoted annual rate. |
| [ACT-59 Triangle Solver](../../src/simulations/studio/lab59.tsx) | Extension | Compare possible triangles for the given data | Extension covering ambiguous side and angle information. |
| [ACT-60 Integration Applications](../../src/simulations/studio/lab60.tsx) | Mathematics 12 §2.3 | Compare integration rules and refine subdivisions | Numerical agreement alone cannot prove exactness. |
| [ACT-61 Work & Energy](../../src/simulations/frontier/lab61.tsx) | Physics 11 §4.4 | Drag the block or scrub travel on its graph | Include thermal transfer in the energy balance. |
| [ACT-62 Circular Motion](../../src/simulations/frontier/lab62.tsx) | Physics 11 §3.5 | Turn the particle and drag its released position | After release the velocity follows the tangent. |
| [ACT-63 Heating & Cooling Curves](../../src/simulations/frontier/lab63.tsx) | Physics 11 §§5.5–5.6 | Reverse energy flow and change playback power | Check elapsed time during phase plateaus. |
| [ACT-64 Stability & Tipping](../../src/simulations/frontier/lab64.tsx) | Physics 12 §1.1 | Move the centre of mass in elevation and rotate the body | The threshold predicts tipping onset only. |
| [ACT-65 Transformer Lab](../../src/simulations/frontier/lab65.tsx) | Physics 12 §4.6 | Drag the winding count with a fixed load | An ideal transformer conserves power across its two sides. |
| [ACT-66 Rutherford Scattering](../../src/simulations/frontier/lab66.tsx) | Chemistry 11 §§1.3.1–1.3.2 | Aim alpha particles and balance a cathode beam | Distinguish nuclear repulsion from electric and magnetic deflection. |
| [ACT-67 Photoelectric Effect](../../src/simulations/frontier/lab67.tsx) | Chemistry 11 Unit 1 | Change work function and retard emitted electrons | Photon flux and stopping voltage play different roles. |
| [ACT-68 Molecular Orbital Builder](../../src/simulations/frontier/lab68.tsx) | Chemistry 11 §2.5.2 | Arrange spins and compare nitrogen with oxygen | Valence ordering is limited to the supplied diatomics. |
| [ACT-69 Collision Theory](../../src/simulations/frontier/lab69.tsx) | Chemistry 11 §4.3 | Compare catalysed rates as temperature changes | Half-time follows the selected kinetic model. |
| [ACT-70 Buffer Solutions](../../src/simulations/frontier/lab70.tsx) | Chemistry 12 §1.3.2 | Change both buffer components and dose acid or base | Test exhaustion against the water control. |
| [ACT-71 Vector Geometry](../../src/simulations/frontier/lab71.tsx) | Mathematics 11 Unit 5 | Drag the anchor, radius and point along the line | Check tangency separately from two intersections. |
| [ACT-72 Rational Algebra](../../src/simulations/frontier/lab72.tsx) | Mathematics 11 §§2.1–2.3 | Move common and residual roots on separate tracks | Retain original exclusions after cancellation. |
| [ACT-73 Differentiation Workshop](../../src/simulations/frontier/lab73.tsx) | Mathematics 12 §2.1 | Drag the evaluation point on a custom composition | Check the domain before comparing slopes. |
| [ACT-74 Related Rates](../../src/simulations/frontier/lab74.tsx) | Mathematics 12 §2.2 | Change the fill level and compare vessel shapes | The cone tip is singular and excluded. |
| [ACT-75 Ratio & Proportion](../../src/simulations/frontier/lab75.tsx) | Mathematics 12 §5.1 | Change equal shares on the inverse graph | A fixed fee breaks direct proportionality with quantity. |

## Verification and follow-up

66 activities expose a draggable handle at 360 px in Chromium and 1280 px in Firefox. ACT-09 keeps the velocity tip inside its expandable aiming panel. ACT-08 and 57 use repeated experiments. ACT-19 uses gate wiring. ACT-36, 37, 39, 45, 51 and 68 use rotation, selection or construction. The handle check deliberately excludes these nine activities.

Run `npm run check` and `npm run test:e2e -- e2e/catalogue-audit.spec.ts e2e/refinement.spec.ts e2e/phase-two.spec.ts e2e/graphs.spec.ts`. The census checks each default Explore scene for a visible readings panel, page overflow, formula errors and browser exceptions. It checks for visible drag handles where expected. The separate drag tests check input changes and preservation of observation history on representative apparatus.

For follow-up, test whether students can explain the difference between a probe and an edit, recognise a slack support, and predict the beam direction before moving a field control. Check the controls with touch and keyboard users. The census cannot establish whether a student understands a model.
