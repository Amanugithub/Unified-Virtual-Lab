# Investigations 31–45

These [15 additions](additions.md) bring the catalogue to 45 active routes at this stage. The [inventory](../curriculum/consolidated/refinement-ranking.md) tracks subsequent additions. A route covers the investigation described below. Some original groups contain further activities.

In Explore, select a preset, pin a reading and change one variable. In Experiment, predict the result, record the two specified conditions and explain the difference. Optional challenges check the current state. Records and comparisons use the existing guest session. Rotation, playback and practice collections are local to their views.

Section references refer to the project copies of the Ethiopian Grade 11 and 12 books. The checks below use model inputs, which can differ from a printed exercise. ACT-34, ACT-41 and ACT-42 are extensions. The local Grade 11 mathematics contents do not establish dedicated units for cone slicing or transformed trigonometric graphs.

See [Phase 2](phase-two.md) for the additional experiments and predictions.

## Physics

[Electric field map](../design/expansion/fields.png)

| Lab | Source and experiment | Calculation and limits |
| --- | --- | --- |
| ACT-31 Electric Fields | Physics 11 §§6.2–6.3. Move two charges and a probe. Reverse polarity, remove a source or sample the midpoint. | With +2 and −2 nC at −2 and +2 m, the origin has 0 V and 9 N/C to the right. Two positives give 18 V and zero field. The vacuum constant is rounded to 9 × 10⁹ in SI units. Curves show direction. Use the numeric reading for field strength. Readings at a nonzero source are undefined. |
| ACT-32 Electromagnetic Induction | Physics 12 §§4.4–4.6. Change the winding, reverse the magnet or motion and open the load. | Illustrative Gaussian flux per turn with width 4 cm. For 2 mWb peak, 100 turns, −4 cm and +4 cm/s, the signed EMF is about −0.121306 V. An open circuit has zero current. The closed model uses a pure resistance. |
| ACT-33 Momentum & Collisions | Physics 11 §4.6. Compare a head-on collision, an overtaking cart and a pair moving apart. | Equal 1 kg carts at 4 and 0 m/s exchange velocities in an elastic collision. Sticking gives 2 m/s each and loses 4 J. Motion is one-dimensional with instantaneous impact. A separating pair receives zero impulse. |
| ACT-34 Simple Harmonic Motion | Extension from Physics 11 §3.5 and Unit 4 spring forces. Drag a mass, replay a cycle and compare elastic and kinetic energy. The original mathematics group also mentions refraction, which is outside this investigation. | With mass 1 kg, stiffness 4 N/m and amplitude 1 m, the period is π seconds and energy is 2 J. No damping. Animation follows phase and the clock reports model time. |
| ACT-35 Fluid Flow | Physics 12 §3.4. Resize the outlet, run flow tracers and compare pressure. | At 1 m/s, density 1000 kg/m³ and inlet pressure 180 kPa, narrowing from 8 to 4 cm gives 4 m/s and 172.5 kPa. The volume flow stays near 5.027 L/s. Steady incompressible flow with no viscosity. This example uses a level pipe. Tracers use an illustrative time scale. |

## Chemistry

[Rotatable orbital](../design/expansion/orbitals.png)

| Lab | Source and experiment | Calculation and limits |
| --- | --- | --- |
| ACT-36 Molecule Builder | Chemistry 11 §§6.2.1–6.2.2 and 6.2.6. Change the oxygen linkage, rotate the model, hide hydrogens and test the systematic name. | Propan-1-ol, propan-2-ol and methoxyethane all have formula C₃H₈O. The builder supports straight-chain alcohols and ethers with 2–6 carbons and idealized tetrahedral geometry. The name checker accepts the displayed naming convention. |
| ACT-37 Atomic Orbitals | Chemistry 11 §§1.6.2–1.6.3 and 1.7. Try a forbidden state, change real orientation, inspect signs and reverse spin. | A 2d state is forbidden. A 3d subshell has five orbitals and each orbital has two angular nodes. Samples use hydrogenic radial probabilities and real angular functions for s, p and d through n = 4. Views are individually scaled and clipped near the 99.3% radial quantile. Signs represent phase. Magnetic number and real orientation are separate controls. |
| ACT-38 Periodic Table | Chemistry 11 §§1.7–1.8, including Figure 1.20. Search or select two elements and inspect exceptions to a period trend. | Mg at 7.646 eV exceeds Al at 5.986 eV. All 118 elements are searchable. The chart and configurations cover H through Kr. The two detached rows show series instead of assigning disputed group numbers. |
| ACT-39 Ionic Bonding | Chemistry 11 §2.2. Add donors and acceptors, reduce a ratio and reverse the field in a crystal or melt. | Three Mg²⁺ and two N³⁻ balance six electrons per Mg₃N₂. Doubling all counts leaves the empirical formula unchanged. Formal charges and drift are schematic. No melting chemistry, electrode reactions or decomposition is predicted. |
| ACT-40 Electrochemical Cells | Chemistry 12 Unit 2, Table 2.3 and Nernst equation. Swap half-cells, remove the bridge and create a concentration cell. | At 298 K the standard Zn/Cu pair reads +1.10 V with Cu on the right. Two copper half-cells at 0.01 and 1 M give +0.05916 V. The meter subtracts left from right. Free energy follows the spontaneous reaction. Activities are approximated by molar concentrations. No sustained current without the bridge. |

The periodic table uses [IUPAC element identities](https://iupac.org/what-we-do/periodic-table-of-elements/) and neutral atom data from the [NIST Atomic Spectra Database](https://physics.nist.gov/PhysRefData/ASD/ionEnergy.html). The [local data](../../src/simulations/expansion/elements.ts) retain ground configurations and first ionisation energies rounded to 0.001 eV through krypton. No remote request is needed to open the lab.

## Mathematics

[Conic section in space and in the cutting plane](../design/expansion/conics.png)

| Lab | Source and experiment | Calculation and limits |
| --- | --- | --- |
| ACT-41 Conic Sections | Geometry extension. Tilt a plane through a double cone, rotate the model and inspect the intersection in plane coordinates. | For a 45° cone, eccentricity is √2 sin θ. Tilts of 0°, 25°, 45° and 65° yield a circle, ellipse, parabola and hyperbola. The solid stops at height ±4. The graph uses the infinite cone. The positive intercept excludes apex cuts. |
| ACT-42 Trigonometric Graphs | Trigonometry extension. Drag the radius, sweep an angle, reflect the curve and move the phase. | The graph input uses degrees. A frequency multiplier of two gives periods of 180° for sine and cosine and 90° for tangent. The graph separates branches at poles. The phase reading uses radians. |
| ACT-43 Derivative Optimization | Mathematics 12 §2.2, especially Figure 2.15 on printed p. 118. Change a design and compare the tangent at endpoints and at the interior optimum. | Revenue 6x − 0.5x² reaches 18 birr at x = 6. An 80 cm perimeter gives a maximum of 400 cm². Cutting 10 cm from each corner of a 60 cm square gives a 40 × 40 × 10 cm box of volume 16,000 cm³. Continuous variables and feasible dimensions only. |
| ACT-44 Function Composition | Mathematics 11 §§1.4–1.6. Edit two rules, reverse composition, perform arithmetic or reflect a line. | With f(x) = 2x + 1 and g(x) = x², input 1 gives 9 or 3 depending on order. Undefined intermediate values propagate. Inversion uses an editable affine rule and requires nonzero slope. Finite graph samples can miss narrow holes. |
| ACT-45 Counting & Combinations | Mathematics 11 §§8.2–8.4. Collect letter selections, change the ordering rule and inspect a coefficient in Pascal’s triangle. | Two of five give 20 ordered pairs and 10 unordered pairs. Row 5 sums to 32. Up to 12 distinct objects, without replacement. Example enumeration stops after 24 entries. The integer counts remain exact. |

## Verification

Run `npm run check` and then `npm run test:e2e`. The [model tests](../../src/simulations/expansion/models.test.ts) check conservation, atom valence, sampling, analytical reference cases and both conic representations. The [interaction tests](../../e2e/expansion.spec.ts) include playback, rotation, search, field reversal, pole handling, custom rules and duplicate counting. Shared tests cover catalogue identity, challenge solutions, guided keyboard use, reference readings and narrow screens. These are automated checks. Classroom evaluation remains deferred.
