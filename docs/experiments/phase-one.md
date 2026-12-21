# Phase 1 · Curriculum review of 23 labs

This review covers the 23 simulations outside the [earlier seven-lab review](textbook-exploration.md). Together they cover the 30 catalogue entries. For each entry, the review compares an existing interaction with a selected textbook objective or worked problem. It does not certify every exercise in the six books. The [original scientific checks](../testing/scientific-review.md) and [reference cases for the additional labs](refinement.md) remain useful for the original exercises.

Sources are the [local Grade 11 and 12 books](../../references/textbooks/README.md). Pages below are printed page numbers. The two mathematics PDFs are scans. Their visual pages were used to distinguish inequality symbols and read diagrams. Science references use section numbers, table labels and worked examples where the extracted equations were noisy. The lab examples below include teaching extensions. Numerical values made for comparisons are identified separately from book data.

## Eight extended investigations

### DC Circuit Bench · ACT-25

**Physics 11 §6.4, Activity 6.10, pp. 250–252 and the following meter discussion.** The two fixed layouts let students compare currents but did not let them build the circuit used for measurement.

Choose **Build a circuit**. With the default 12 V supply and 4 Ω resistor, select D then E, followed by E then F. Select **Voltmeter**, then D and E. A branch ammeter reads 1.5 A and the red probe reads 6 V relative to black. Reverse the probes to get −6 V. Try **Bridge example** and measure across B and H. Change the bottom right resistor to 4 Ω to balance the bridge.

[Board preview](../design/phase-one/bridge.png) · [Network solver](../../src/simulations/investigations/network.ts)

The nine terminals allow one connection per pair. Another path can use intermediate terminals. Only endpoints join. Ideal wires merge nodes, then the model solves Kirchhoff’s current equations at the remaining connected nodes for a unit source. Total dissipation at unit voltage gives conductance. A short disconnects the supply and prevents recording. Isolated components have no voltage reference. Meter loading, battery resistance and heating are outside this model.

### Planetary Orbits · ACT-27

**Physics 12 §2.4, pp. 55–57, Table 2.2.** Equal time sectors were already visible. The example comparing Earth and Mars needed a common period graph and a way to vary the interval.

Compare **Earth orbit** with **Mars orbit**. The semi-major axes are rounded to 1 and 1.523 AU. With one solar mass, the periods are about 1 and 1.88 years. Keep the axis fixed and vary eccentricity. Compare nearest and farthest speeds, then change the sector duration. The sectors start half a period apart and have the same area for a given duration. Each ellipse is framed independently. Use the graph for absolute size comparisons. Eccentricities are illustrative. [Orbit preview](../design/phase-one/orbit.png)

### Calorimetry · ACT-10

**Physics 11 Table 5.1, §§5.3 and 5.6, Example 5.7.** Anonymous solids and a final thermometer reading obscured how two bodies exchange energy. Compare aluminium, iron, copper, glass and lead with the same starting masses and temperatures. Their specific heats are 900, 448, 385, 837 and 128 J/(kg·K) respectively. The original calibrated mystery sample remains available.

Move **Heat exchanged** halfway. Each body has experienced half its eventual temperature change. The two heat changes cancel at every fraction. The fraction is a visualization of progress, with no assumed rate law. Observations capture the final equilibrium. The model ignores vessel capacity, losses and changes of state. [Mixing preview](../design/phase-one/mix.png)

### Gas Laws · ACT-12

**Chemistry 11 §3.3, Gay-Lussac’s law and Eq. 3.17, Physics 12 §3.1.** The pressure–temperature relationship at fixed volume was missing. Compare **Rigid · 300 K** and **Rigid · 600 K**. At 0.024942 m³ one mole goes from 100 to 200 kPa. The ratio of pressure to absolute temperature stays constant. Compare with the moving piston under fixed pressure. The 24 moving particles illustrate wall collisions and relative speeds. The ideal gas equation supplies the readings. Pause the particles to inspect the vessel. [Rigid vessel preview](../design/phase-one/rigid.png)

### Hydrogen Spectra · ACT-13

**Chemistry 11 §§1.5.3–1.5.4, Example 1.7 and the series table, Physics 12 §1.1.** One transition at a time hid the way lines cluster. Use **Hydrogen line atlas** to compare lines ending at levels 1 to 4. Select a Balmer line and use **Absorb** to choose its reverse. Wavelength and frequency stay the same while the atom’s energy change reverses sign. The strip rescales for each series and uses levels through 6. The line widths indicate selection, with no intensity model. [Spectrum preview](../design/phase-one/atlas.png)

### Dynamic Equilibrium · ACT-14

**Chemistry 11 Unit 5, Activities 5.2–5.3 and Le Chatelier’s principle.** The original one-to-one reaction demonstrates rates and dosing. Compression at fixed temperature would leave its reaction quotient unchanged. **Explore gas equilibrium** instead investigates a separate illustrative exothermic reaction with two monomers forming one dimer.

Start with one mole of each species at 300 K in one litre. At half the volume the immediate quotient is 0.5 while the equilibrium constant is 1. The reaction favors dimer formation. Restore balance and heat to 360 K to favor dissociation. The graph compares final amounts at different volumes. The original clock resumes as a separate experiment when the student returns.

[Equilibrium preview](../design/phase-one/shift.png) · [Model](../../src/simulations/investigations/chemistry.ts)

The synthetic model uses ideal gases, concentration values in mol/L, a 1 mol/L reference and a van ’t Hoff dependence with a constant illustrative enthalpy of −24 kJ/mol. It solves the positive root of the monomer balance with two monomer units per dimer. Pressures are idealized. No time course or real chemical yield is inferred for this example.

### Titration Bench · ACT-30

**Chemistry 12 §§1.5.2–1.5.3, Experiment 1.1, pp. 46–48.** The visible starting concentration and curve gave away the answer to the unknown-acid experiment.

Choose **Identify an unknown**. Each of three practice samples uses 10.0 mL of HCl and 0.100 mol/L NaOH. Record both meniscus readings. Approach the endpoint in 0.05 mL drops. For sample A, 14.05 − 1.20 = 12.85 mL gives 0.1285 mol/L, within the teaching tolerance for a 0.128 mol/L sample. Switch indicators and repeat. Observations retain the sample, indicator, readings and submitted estimate. [Unknown preview](../design/phase-one/assay.png)

The endpoint check requires an indicator change, a delivered volume within 0.1 mL of equivalence and an estimate within 0.001 mol/L of the result inferred from the readings. The finer virtual graduations and tolerances support practice. The static color model omits mixing delays.

### Linear Programming · ACT-07

**Mathematics 12 §4.2, Example 1 and Exercise 4.7, pp. 268 and 270, PDF pages 278 and 280.** The former solver had two closed inequalities and maximization only. Exercise 4.7 requires strict bounds, a third inequality, larger constants and minimization.

| Preset | Result | Reason |
| --- | --- | --- |
| Exercise 4.7a | Supremum 5, no maximum | The corner (3, 2) lies on the excluded second boundary. Feasible points can approach it. |
| Exercise 4.7b | Maximum 21 | The point (3, 6) satisfies the strict second constraint and binds the first and third. |
| Exercise 4.7c | Unbounded below | From (6, 0), moving in direction (3, 2) preserves feasibility and reduces the objective by 80 per step. |

[Graph preview](../design/phase-one/linear.png) · [Solver](../../src/simulations/linear/model.ts) · [Boundary tests](../../src/simulations/linear/model.test.ts)

The graph uses hollow markers for excluded points and dashed lines for open boundaries. The solver first examines the closure in the nonnegative quadrant. It checks strict feasibility on the entire region and again on the optimal face using the mean of the corners plus a positive combination of all eligible rays. This handles an open optimal edge even when neither endpoint is available. Coefficients of the constraint variables remain integers from −12 through 12. Limits and objective coefficients range from −100 through 100. The graph window imposes no optimization bounds.

## Fifteen focused comparison exercises

For these labs the main gap was the ability to test a specific comparison quickly. Each [comparison panel](../../src/simulations/TrialSet.tsx) changes the live simulation. Make a prediction, choose a trial, record the observation and change one setting. **Show model predictions** reveals results calculated from the same models as the lab. These exercises do not replace the existing guide targets.

| Lab | Textbook anchor | Gap and activity |
| --- | --- | --- |
| Free Fall · 01 | Physics 11 §3.4, Activity 3.5 | The standard drops vary height. Keep height fixed and compare fall time at three illustrative gravity settings. |
| Secants & Tangents · 02 | Mathematics 12 §2.1, Activity 2.3, p. 73 | A single secant can conceal a corner. Compare steps ±0.1 and ±0.001 at the same point. At zero on the absolute value graph the two sides disagree. |
| pH & Indicators · 03 | Chemistry 12 §§1.2.1 and 1.5.1, Activity 1.5 | Compare a fixed pH of 7 with the neutral solutions at 25 °C and 37 °C. The temperature comparison extends the indicator activity. |
| Function Families · 05 | Mathematics 11 §§1.3 and 2.3, pp. 48 and 115 | The preset graph could hide a missing value. Probe the shifted point and both neighbors. Compare a removable hole with a pole. |
| Ball Trajectory · 09 | Physics 12 §2.1, Activity 2.1 and Example 2.4 | Explore the equal-range rule beyond the original component pairs. Compare 30°, 45° and 60° at one speed, then raise the launch point to test the assumption of equal elevations. |
| Buoyancy · 11 | Physics 12 §3.3, pp. 97–102 | Vary only the liquid density. Release a 1 kg block of volume 0.001 m³ in illustrative liquids of 800, 1,000 and 1,200 kg/m³. Compare sinking, neutral suspension and flotation. |
| Electrolysis · 15 | Chemistry 12 §§2.3–2.4, Example 2.5 | Alongside the book’s silver and copper comparison, change current and time while holding charge at 193 C. For a given metal the predicted deposited mass stays constant. |
| Area & Accumulation · 16 | Mathematics 12 §2.3, Activity 2.18, p. 127 | Compare midpoint, left and right sums on a single partition. Test when switching sample position reverses an overestimate. |
| Pressure Columns · 17 | Physics 12 §3.2, Example 3.11 | Reverse the manometer problem. Set a common gauge pressure of 600 Pa and compare the height differences required at three densities. |
| Sequences & Series · 18 | Mathematics 12 §1.4.1, Activity 1.8, p. 35 | Compare finite sums and infinite behavior at ratios −1, −0.9, 0.9 and 1. A zero first term is a special case. |
| Boolean Networks · 19 | Physics 12 §5.6, Exercise 5.3 | In the preset two-gate network, replace the first gate without changing the second gate or the inputs. Look for changes hidden by the final gate. The free wiring editor remains available. |
| Radioactive Decay · 20 | Physics 11 §7.2, Activity 7.6 | Inspect up to four successive half-lives within the 120 s run. Compare fractional expected counts with the discrete sampled results. |
| Plane Transformations · 21 | Mathematics 11 Activities 6.2–6.4, pp. 315, 322 and 337 | Compare the same anchor under both coordinate reflections, a quarter turn and a half turn. Track which operations reverse orientation. |
| Hydraulic Press · 26 | Physics 12 §3.2, Example 3.8 and Exercise 3.4 | The earlier limits excluded the car lift. **Car lift · Example 3.8** uses 20 and 2,000 cm² pistons and a 1,000 cm input stroke. A 1,800 kg load under 9.8 m/s² needs 176.4 N at the input, rounded to 180 N in the book. The output travels 10 cm. Compare work at four smaller piston areas. |
| Weak Acids & Bases · 29 | Chemistry 12 §1.2.2, Tables 1.2–1.3 | A free constant alone made species comparisons difficult. Keep concentration fixed and compare acetic, formic and nitrous acids with ammonia and methylamine. Inspect the five percent rule for each. |

## Verification and scope

[Model tests](../../src/simulations/curriculum.test.ts) check bridge balance, signed probes, shorts, power and heat conservation, mass balance, endpoint estimates, orbital motion, constant-volume pressure and spectral reversal. [Browser coverage](../../e2e/curriculum.spec.ts) exercises all 23 routes, including 360 px screens, saved observations, hidden concentrations and the three book optimization cases.

Custom circuits, unknown samples and the gas-shift experiment have independent readings. They use the existing in-memory session and do not earn credit for the original preset tasks. Returning to the original rate experiment preserves its clock position and intervention history. No new account, storage or backend service is involved. Student evaluation remains deferred.
