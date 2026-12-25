# Investigations 61–75

This expansion uses 15 entries from the [ranked inventory](../curriculum/consolidated/refinement-ranking.md). The [activity register](additions.md) maps each lab to its candidate IDs. The catalogue now has 75 labs across 15 learning paths. The 14 required investigations remain unchanged.

Each row below identifies a local textbook topic and a check students can reproduce. The interactive models, examples and numerical constants are teaching choices. A topic link indicates partial coverage. Independent subject review and student evaluation are still pending.

## Energy in motion

| Activity | Textbook link | Try this | Scope |
| --- | --- | --- | --- |
| ACT-61 Work & Energy | Physics 11 §4.4 | A 2 kg block descending a 5 m ramp at 30° starts with 49.05 J. Drag it down and add the three energy readings. | Sliding from rest in constant gravity. The controls keep gravity above sliding resistance. |
| ACT-62 Circular Motion | Physics 11 §3.5 | At 4 m/s on a 2 m circle the acceleration is 8 m/s². Release at 90° and coast for half a second. The particle travels 2 m left. | Uniform speed with instantaneous release. Arrows show directions only. |
| ACT-63 Heating & Cooling Curves | Physics 11 §§5.5–5.6 | Heat 1 kg from −20 °C. Melting begins at 42 kJ and ends at 376 kJ. Half the water has boiled at 1924 kJ. | Atmospheric pressure, constant heat capacities, no heat loss. The finite energy supply can leave larger samples partially boiled. |
| ACT-64 Stability & Tipping | Physics 12 §1.1, Figure 1.1 | With a 2 m base and centred mass 1 m above it, the line of weight crosses the edge at 45°. | Static test with sufficient grip. Rotate the proposed orientation to inspect the geometry. No falling dynamics. |
| ACT-65 Transformer Lab | Physics 12 §4.6 | Double the secondary winding with 12 V input and a 24 Ω load. Both sides transfer 24 W. Disconnect the load and check current. | Ideal sinusoidal transformer. Power uses RMS quantities. |

## From atoms to solutions

| Activity | Textbook link | Try this | Scope |
| --- | --- | --- | --- |
| ACT-66 Rutherford Scattering | Chemistry 11 §§1.3.1–1.3.2 | A head-on 5 MeV alpha particle turns 45.504 fm from a fixed gold nucleus. Reverse the impact parameter to mirror the path. | Single repulsive Coulomb orbit. The exact trajectory extends the qualitative topic. For cathode rays, balance 0.05 mT with 500 V/m at 10 million m/s. The beam assumes uniform fields and small deflections. |
| ACT-67 Photoelectric Effect | Chemistry 11 Unit 1 | At 400 nm the photon energy is 3.0996 eV. With a 2.3 eV work function, 1 V stops collection. | Single photons and the fastest electrons. The packet display illustrates outcomes without modelling a current distribution. |
| ACT-68 Molecular Orbital Builder | Chemistry 11 §2.5.2 | Compare nitrogen with oxygen. In oxygen try pairing both highest electrons in one orbital. Check the feedback and correct the spins. | Homonuclear second-period valence orbitals. Formal ion filling uses neutral ordering. Orbitals above 2p are excluded. |
| ACT-69 Collision Theory | Chemistry 11 §4.3 | At the reference conditions the rate constant is 0.05 per second. At 13.86 seconds about half remains. | Illustrative first-order kinetics and Arrhenius scaling, with excess solid. Particles represent fractions, with no microscopic trajectory prediction. |
| ACT-70 Buffer Solutions | Chemistry 12 §1.3.2 | Compare 10 mmol of each component with water. Add 20 mmol of base to the mixture to reach about pH 12. | Ideal monoprotic equilibrium in 1 L at 25 °C. A charge-balance calculation includes water outside the useful buffer range. |

## Quantities and change

| Activity | Textbook link | Try this | Scope |
| --- | --- | --- | --- |
| ACT-71 Vector Geometry | Mathematics 11 Unit 5 | Move a horizontal line from height 1 to 3 to 4 across a circle of radius 3. Count the crossings. | A unit direction vector and an origin-centred circle. Intersection classification extends the vector construction. |
| ACT-72 Rational Algebra | Mathematics 11 §§2.1–2.3 | In double cancellation, test both open circles. The extension gives 1 at each, while the original expression remains undefined. | Factored quadratic family. The domain always follows the original denominator. |
| ACT-73 Differentiation Workshop | Mathematics 12 §2.1 | Divide the square by x plus one. At 2 the slope is 8/9. Change the check step and compare. | Two editable rules using the shared [expression parser](custom-expressions.md). Symmetric differences can be misleading at a cusp or discontinuity. |
| ACT-74 Related Rates | Mathematics 12 §2.2 | At half height the cone has one quarter of the cylinder surface area. Check that its level rises four times as fast. | Similar triangles, constant flow and no leaks. Drag the fill level from 10% to 100%. The cone tip is singular. |
| ACT-75 Ratio & Proportion | Mathematics 12 §5.1 | Buy 5 kg at 20 birr/kg plus 60 birr for delivery. Four equal shares cost 40 birr each. | Ideal division before currency rounding. The fee percentage uses the total bill. |

## Verification

[Model tests](../../src/simulations/frontier/models.test.ts) check independent values, limiting cases and conservation. [Browser checks](../../e2e/frontier.spec.ts) exercise small-screen comparisons, manual spins and a custom derivative report. The shared science and keyboard suites cover both modes and guided observations.
