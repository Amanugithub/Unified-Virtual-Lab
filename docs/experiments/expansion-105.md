# Mechanics and chemistry · ACT-96–105

This batch extends the [activity register](additions.md) with two five-lab paths. [Electronics and energy](electronics.md) was implemented first and has IDs 91–95. All three paths support Explore, guided observations, Orbit practice, predictions, comparisons and reports. The source anchors refer to the local student textbooks. The activities and numerical examples are original teaching models. Independent subject review remains pending.

## Phase 1 · Mechanics and fluids

| Lab | Textbook section | Try it and check the result |
| --- | --- | --- |
| 96 · Vector Products | Physics 11 §2.4 | With lengths 3 and 4, turn the pair from 60° to 120°. The dot product changes from 6 to −6. The parallelogram area stays at 6√3. Swap the factors to reverse the orange normal. |
| 97 · Rotational Kinematics | Physics 12 §2.2, equations 2.10–2.18 | At 2 s, move the marker from 2 m to 1 m. Tangential velocity falls from 4 to 2 m/s while angular velocity stays at 2 rad/s. Try the reversal and pause as the rate crosses zero. |
| 98 · Surface Gravity | Physics 12 §2.5, equations 2.24–2.25 | Move the probe up one Earth radius above Earth. Gravity falls to 2.4525 m/s². Change the test mass and check that only weight changes. |
| 99 · Density & Layering | Physics 12 §3.1, figure 3.9 and tables 3.1–3.2 | In three 16 cm layers the bottom of a 900 kg/m³ block sits 20 cm below the surface. At 1,100 kg/m³ it settles at 36 cm. The pressure probe reads 4.7088 kPa at the floor in both trials. |
| 100 · Pressure Vessels | Physics 12 §3.5, pp. 107–111 | Start at 50 kPa gauge. Raising temperature from 300 to 600 K doubles absolute pressure. Compare 200 kPa gauge when sealed with 125 kPa for the ideal valve and zero after the disc opens. |

The cross vector is drawn at one third scale. Disc rotation has constant angular acceleration. The gravity model treats the planet as a nonrotating sphere with mass and radius in Earth units. The layered column assumes a fixed cross section, sharp interfaces and negligible level change. It balances the weight of an 8 cm block against the weight of displaced liquid and tests for floor contact. In the pressure model a temperature selects an instant in a fresh idealized heating run with ambient pressure 100 kPa. Equipment design and transient flows are outside the model.

[Physics models](../../src/simulations/mechanics/models.ts) · [Physics checks](../../src/simulations/mechanics/models.test.ts)

## Phase 3 · Molecular and chemical behaviour

| Lab | Textbook section | Try it and check the result |
| --- | --- | --- |
| 101 · Electron Configuration Builder | Chemistry 11 §1.7, pp. 41–47 | Select Build carbon. Fill 1s and 2s and pair both remaining electrons in one 2p box. Move one electron to a second box with parallel spin to satisfy Hund’s rule. |
| 102 · Hybridization | Chemistry 11 §2.5.1 | Rotate ethyne, ethene and methane. Angles decrease from 180° to 120° to about 109.47°. The number of remaining p orbitals falls from two to one to zero. |
| 103 · Intermolecular Forces | Chemistry 11 §2.3.2, pp. 107–111 | Compare the dispersion minimum at one reference length with aligned water near 0.833. Flip one partner. The directional contribution vanishes in this model. |
| 104 · Acid–Base Theories | Chemistry 12 §§1.1.1–1.1.3, pp. 3–14 | Compare water as a proton acceptor and as a donor. In the boron trifluoride and ammonia case, the Lewis view shows a donated lone pair and zero protons transferred. |
| 105 · Preferential Discharge | Chemistry 12 §§2.2.1–2.2.3, experiment 2.2 | At 100 C with graphite in copper sulfate, compare 0.518215 mmol copper to 0.259108 mmol oxygen. A copper anode dissolves by the same amount deposited. Compare the two chloride limits at equal charge. |

The electron builder checks neutral atoms through calcium. Each spin position holds one electron. Equivalent orbitals can be permuted. Carbon hybrid lobes show directions and omit small back lobes. The dimensionless pair potential uses an illustrative directional attraction and a short-range repulsion. Its coefficients do not measure boiling points. Transfer progress counts selected one-to-one reaction events independently of equilibrium. The virtual cell uses 96,485 C/mol, one half-reaction per electrode and unit current efficiency. Actual product selectivity depends on electrode material, concentration and overpotential.

[Chemistry models](../../src/simulations/molecular/models.ts) · [Chemistry checks](../../src/simulations/molecular/models.test.ts) · [Phone interactions](../../e2e/workshop.spec.ts)
