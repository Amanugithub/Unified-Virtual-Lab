# Investigations 46–60

The [catalogue mapping](additions.md) links five new investigations per subject to the [ranked inventory](../curriculum/consolidated/refinement-ranking.md). The 60 live investigations leave 64 candidate groups in reserve. The 14 required SRS activities remain unchanged.

In Explore, vary one control at a time and pin a reading for comparison. Experiment provides two reproducible trials and a question to explain the difference. The examples below are model checks. Section numbers refer to the project copies of the student books. The Grade 11 mathematics contents do not identify dedicated units for complex numbers or triangle solving, so both activities are labelled as extensions.

See [Phase 2](phase-two.md) for the additional experiments and predictions.

## Physics

| Activity and source | Experiment and limits |
| --- | --- |
| ACT-46 Rotational Dynamics · Physics 12 §2.3 | Apply 2 N tangentially at 1 m to a 2 kg disc of radius 1 m. Acceleration falls from 2 to 1 rad/s² on switching to a hoop. A radial force gives zero torque. The extra load is a point mass and the bearing is frictionless. |
| ACT-47 Motor & Generator · Physics 12 Unit 4, Figure 4.20 | Compare a 100-turn coil of area 100 cm² in a 0.5 T field at 600 rpm with a 2 A motor. Peak EMF is 10π V. At 270° the commutator changes torque from −1 to +1 N·m. Playback scans prescribed angles and does not solve a motor speed equation. |
| ACT-48 Capacitor Lab · Physics 11 §6.6 | Compare single, series and parallel networks. A 100 cm² air capacitor with 1 mm separation has about 0.08854 nF. The RC extension reaches 63.2% of supply in one time constant. Each edit recalculates the transient from its initial state. |
| ACT-49 Nuclear Structure · Physics 11 Unit 7 | Compare isotopes. Hydrogen atom masses cancel electron masses to first order. Mass defect in u multiplied by 931.494 gives binding in MeV. Helium-4 gives about 28.296 MeV. The cluster is schematic. Missing masses block recording. Binding alone cannot establish stability. |
| ACT-50 Semiconductor Lab · Physics 12 §§5.1–5.2 | Switch donors to acceptors and test the product of normalized carrier densities. The separate ideal diode model uses a 25.85 mV thermal voltage. Doping the sample does not set junction parameters. Breakdown and series resistance are excluded. |

The [local mass table](../../src/simulations/studio/masses.ts) contains 408 entries from [NIST Atomic Weights and Isotopic Compositions](https://physics.nist.gov/cgi-bin/Compositions/stand_alone.pl?ele=&ascii=ascii2&isotype=all). Keys combine proton and neutron counts. The subset spans 1–28 protons and 0–36 neutrons, excluding estimates marked with a hash. The display omits measurement uncertainties.

## Chemistry

| Activity and source | Experiment and limits |
| --- | --- |
| ACT-51 Molecular Geometry · Chemistry 11 §2.3 | Choose from ten molecules and complete the central Lewis diagram. Terminal lone pairs are supplied. Methane, ammonia and water each have four central domains with representative angles of 109.47°, 107° and 104.5°. The model uses molecular gas-phase PCl₅. |
| ACT-52 Water Quality · Chemistry 12 §5.2.2 | Compare nutrient and organic waste pulses in a mixed pond. The daily model uses 9 mg/L air equilibrium, 22% potential decay and illustrative algae and nutrient indices. The first day with 9 mg/L oxygen, 10 mg/L demand, no nutrients and no air exchange ends at 6.71 mg/L. This exercise cannot establish water safety or measured BOD. |
| ACT-53 Crystal Structures · Chemistry 11 Figure 2.29 | Inspect layers of NaCl and CsCl, then count shared sites. Their conventional cells contain four and one formula units respectively. The packing extension uses identical touching spheres for elemental cubic cells. |
| ACT-54 Corrosion & Protection · Chemistry 12 Unit 2 | Compare damaged paint, galvanizing and copper. At three illustrative exposure units per day, 30 zinc units protect a scratch for ten days. These qualitative indices cannot predict service life. |
| ACT-55 Polymerization · Chemistry 12 §§4.1–4.3 | Add vinyl monomers and track substituents. Ten ethene units contribute 280.5 g/mol before end groups. The display shows up to six recent units. Each step adds one monomer until the feed runs out. No reaction rates or branching are modelled. |

## Mathematics

| Activity and source | Experiment and limits |
| --- | --- |
| ACT-56 Complex Plane · extension | Drag two inputs. Multiplying 2 + i by i gives −1 + 2i. Division by zero disables recording. The argument is undefined at zero. Powers use positive integers. |
| ACT-57 Sampling Techniques · Mathematics 12 §3.4 | Compare five designs on the same 100 synthetic scores. Proportional sampling of 30 selects 18 from A and 12 from B. Seeds reproduce the sample. Repeated errors estimate bias and variability. A census has zero sampling error. |
| ACT-58 Savings & Borrowing · Mathematics 12 §§5.2–5.3 | Follow the monthly ledger. At 12% nominal annual interest, 12,000 birr grows to 13,521.90 birr in a year without deposits. Cash flows occur at month end. The classroom model omits fees and taxes and rounds only for display. |
| ACT-59 Triangle Solver · extension | Compare SSS, SAS, ASA and SSA. With A = 30° and b = 4, a = 1, 2 or 3 yields zero, one or two solutions. The diagram shows both valid bases. Dragging the apex starts a new SSS problem. |
| ACT-60 Integration Applications · Mathematics 12 §2.3 with washer extension | Compare rectangular strips and washers against analytic integrals. A line from zero to height 2 over length 3 encloses area 3 and generates a cone of volume 4π. Lifting both curves preserves area and changes volume. The sweep reveals a partial surface while readings refer to a full turn. |

## Verification

Run `npm run check` for formatting, lint, tests, types and build. Run `npm run test:e2e` for the browser suite. The [model checks](../../src/simulations/studio/studio.test.ts) include conservation, exact cases and numerical convergence. The [browser tests](../../e2e/studio.spec.ts) cover each new lab, including invalid states and mobile controls. Classroom evaluation remains deferred.
