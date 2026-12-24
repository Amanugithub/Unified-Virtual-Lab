# Phase 2 · Refining investigations 31–60

This review follows [Phase 1](phase-one.md). It checks selected objectives in the [local textbooks](../../references/textbooks/README.md) against what a student can vary, observe and explain. The [31–45](expansion.md) and [46–60](studio.md) guides give individual sources and model assumptions. The numbers below are reproducible simulation examples. Coverage is selective and classroom evaluation remains open.

## Eight expanded experiments

### ACT-31 · Electric fields

Physics 11 §§6.2–6.3 distinguishes the field due to the sources from the response of a test charge. Leave the two opposite charges in place. At the midpoint the potential vanishes while the field is 9 N/C to the right. Trace the equipotential and reverse a 1 nC probe. Its horizontal force changes from +9 to −9 nN while the field stays fixed. Move off the midpoint to see potential energy change sign too. Contours use a finite grid and may disappear near a source. Recording at a source is blocked.

### ACT-35 · Fluid flow

Physics 12 §3.4 includes gravitational potential energy. The original level pipe isolated kinetic energy. Start with two 8 cm sections and raise the outlet 2 m. The speed stays constant, so the full pressure drop is 1000 × 9.81 × 2 Pa or 19.62 kPa. The outlet reads 160.38 kPa. Lower the outlet and narrow it to make the two contributions compete. The tracers illustrate steady ideal flow with a schematic vertical scale.

### ACT-37 · Atomic orbitals

Chemistry 11 §1.7 asks students to apply Pauli exclusion and Hund’s rule. A single orbital cloud cannot show how electrons share a subshell. Select 2p and add two identical spins to the same box. The second is rejected. Pair with opposite spin instead and compare this allowed arrangement with the lowest-energy arrangement of two parallel singles. The observation includes the box pattern. The cloud still depicts one spatial orbital. This exercise concerns one subshell at a time.

### ACT-48 · Capacitors

Physics 11 §6.6, Example 6.20 and Activity 6.16 motivate comparing a fixed charge with a fixed voltage. In the [slab experiment](../design/phase-two/dielectric.png), each trial begins with the same charged air capacitor. Slide a dielectric of relative permittivity 4 all the way in. Capacitance quadruples. Starting at 10 V, isolation gives 2.5 V while connection holds 10 V and quadruples charge. Compare the energy signs. Partial insertion treats the two areas as parallel capacitors and neglects fringing. Repeating under the other condition starts again from air.

### ACT-51 · Molecular geometry

Chemistry 11 §2.3 includes the choice of a lone-pair site. Select [SF₄](../design/phase-two/sulfur.png) and move the gold pair between equatorial and axial positions. Count two versus three right-angle neighbours. The axial arrangement is a hypothetical comparison. Ideal domain angles illustrate the preference for the equatorial site. XeF₄ illustrates opposing lone pairs. SO₂ illustrates a bent molecule with equivalent bonds using one expanded-valence Lewis convention.

### ACT-52 · Water quality

Chemistry 12 §5.2.2 and Exercise 5.1 question 8 address the measurement of oxygen demand. The open pond exchanges oxygen with air. In the [sealed model](../design/phase-two/bottle.png), choose Organic waste and incubate five days. A 16 mg/L demand pulse exhausts the undiluted sample. Only a lower bound is available. At 25% sample the loss is about 2.84513 mg/L. Dividing by 0.25 gives 11.3805 mg/L. The model consumes 22% of remaining demand each day and assumes dilution water at 9 mg/L with no demand. These are teaching assumptions.

### ACT-57 · Sampling techniques

Mathematics 12 §3.4 compares sampling methods. Open Compare all five designs to hold population, sample size, seed and repeat count fixed. Select a bar’s method to inspect the actual sample. With 30 observations, proportional stratification includes 12 from group B while convenience sampling includes none. Compare mean error with spread and root mean square error. All methods agree at a census. The synthetic population and repeated draws illustrate sampling error without ranking methods universally.

### ACT-60 · Applications of integration

Mathematics 12 §2.3 connects finite sums with a definite integral. Open [Compare integration rules](../design/phase-two/integration.png) and inspect signed error at different slice counts. For a line from zero to height 2 over length 3, one left rectangle misses 3 square units and one right rectangle adds 3. The midpoint is exact. Revolve the region. The squared radius makes the integrand quadratic, so one midpoint washer underestimates by π cubic units. The washer comparison extends the basic area exercise.

## Prediction exercises in the other 22 labs

Open **Predict and compare**. Choose the direction of change before revealing the computed readings and explanation. Load either setup, change one variable and record a new trial. Loading restores defaults for unspecified controls. The two reference readings stay fixed while the live experiment changes.

| Activity | Question to investigate | Check |
| --- | --- | --- |
| ACT-32 | Reverse magnet motion at one location | Signed EMF reverses |
| ACT-33 | Add 2 m/s to both incoming velocities | Relative speed and energy loss stay fixed |
| ACT-34 | Double spring amplitude | Energy quadruples |
| ACT-36 | Move the hydroxyl group in propanol | Connectivity changes with equal bond counts |
| ACT-38 | Compare Mg and Al against Na | Ionisation energy drops on entering 3p |
| ACT-39 | Double both ion counts | Neutrality and the reduced ratio persist |
| ACT-40 | Scale both concentrations tenfold | The Nernst ratio stays fixed |
| ACT-41 | Raise the cutting plane at fixed tilt | The ellipse rescales at constant eccentricity |
| ACT-42 | Replace sine by tangent | The period halves |
| ACT-43 | Compare cuts either side of 10 cm | The volume derivative changes from positive to negative |
| ACT-44 | Square then take a square root | Both signs of 3 give 3 |
| ACT-45 | Choose two or six of eight | Both counts are 28 |
| ACT-46 | Double the loaded lever arm | Inertia grows faster than torque in this example |
| ACT-47 | Double generator speed | Peak EMF doubles |
| ACT-49 | Compare carbon-12 and iron-56 | Iron-56 has greater binding per nucleon |
| ACT-50 | Increase donor concentration | Equilibrium hole density falls |
| ACT-53 | Double a cubic cell edge | Particle density falls to one eighth |
| ACT-54 | Compare damaged paint and copper | The illustrated iron attack index rises |
| ACT-55 | Change ten ethene units to propene | Each repeat gains the mass of CH₂ |
| ACT-56 | Conjugate a complex number | Modulus stays fixed |
| ACT-58 | Add 500 birr to monthly repayments | Total interest falls |
| ACT-59 | Supplement the included angle | Equal sines preserve area |

ACT-34, ACT-41, ACT-42, ACT-56 and ACT-59 are extensions. Other activities also include illustrative data or optional extensions as described in the two source guides.

## Verification

The [model tests](../../src/simulations/phaseTwo.test.ts) check the prescribed trial pairs and numerical cases. The [browser tests](../../e2e/phase-two.spec.ts) exercise the interactive comparisons, feedback and recording. In rotatable views, use arrow keys or drag to stop automatic rotation. Reset camera restores the initial orientation and scale.
