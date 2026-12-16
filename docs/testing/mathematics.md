# TASK-012 · Mathematics verification

Build under test is the TASK-012 working tree based on `a66dbde`, built with Node 24.22.2 and Vite on Linux. All five modules use model version 1. The [SRS §7.2](../requirements/srs.md) supplies independent fixtures. [Curriculum checks](../curriculum/consolidated/verification-results.md) document the source sections and separate editorial decisions from textbook claims.

## FR-14, NFR-01 · AC-14

Each linked Vitest file exercises its model directly. Counts and categories must match exactly. The verified decimal summaries below are exactly representable. Vector comparisons use Vitest decimal precision of 10 places for length and 7 for the independently rounded angle. Displayed values use up to six significant digits.

| Activity | Input and expected result | Observed result |
| --- | --- | --- |
| [ACT-04 · SIM-M-17](../../src/simulations/vectors/model.test.ts) | Add (2,5) and (7,3) in both orders. Expect (9,8), length √145. Reverse (2,5) to cancel it. | Pass · (9,8) both ways, 12.0416 units, 41.6335°. Cancellation gave zero and undefined direction. |
| [ACT-05 · SIM-M-01](../../src/simulations/functions/model.test.ts) | Floor at −1.2 and −1 should yield −2 and −1. Absolute value shifted by (2,1) should give 1 at 2. Exclude 1 for the hole and 2 for the reciprocal. | Pass · −2, −1 and 1. The open point is (1,2). Both exclusions returned undefined with separate curve paths. |
| [ACT-06 · SIM-M-10](../../src/simulations/statistics/model.test.ts) | Use 16,12,8,18,5,9,24,20 and width 10. Expect mean 14, population variance 37.75, midpoint estimate 13.75 and counts 3,3,2. Move 20 to 19. | Pass · all initial values matched. New counts 3,4,1, raw mean 13.875 and estimated mean 12.5. Identical values gave zero spread. |
| [ACT-07 · SIM-M-26](../../src/simulations/linear/model.test.ts) | Maximize x+y subject to x+2y ≤ 4, x−y ≤ 1 and nonnegativity. Expect 3 at (2,1). Change 4 to 7 for 5 at (3,2). | Pass · both optima matched. x ≥ 2 and x ≤ 1 was infeasible. The quadrant gave an unbounded objective and x+y ≤ 1 gave an optimal edge. |
| [ACT-08 · SIM-M-13](../../src/simulations/probability/model.test.ts) | Enumerate die ≥ 4 and two dice totalling 2. Expect 3/6 and 1/36. Repeat 100 trials with seed 42. | Pass · both probabilities matched. Observed proportion was undefined before Run. Ordered outcomes, counts and running proportions repeated exactly. |

The linear solver intersects pairs of boundaries and tests all extreme recession directions separately from the plot bounds. Coefficients have magnitude at most 12. Nonzero integer determinants have magnitude 1–288, so distinct rational vertex coordinates differ by at least 1/288². The 10⁻⁹ comparison tolerance covers floating-point rounding while staying below that separation. The reciprocal curve is sampled for display only. Its probe evaluates the formula directly.

## Browser workflows

[Playwright](../../e2e/mathematics.spec.ts) exercises the production build in Chromium and Firefox at 360 × 800 CSS pixels. Each guided sequence uses the labelled presets in the test. Both modes, blank input, reset, keyboard activation, duplicate recording, completion, restart, row retention and page width cover parts of AC-03 through AC-09 and AC-13. For AC-12 the first run alone earns no replay credit. Repeat reproduces the sequence, then seed 73 requires a new run. A change in frequency is never required.

Independent subject review, physical devices, screen readers and controlled performance measurements remain untested. These checks cover the implemented cases only.

**Pass.** The final production regression run passed all 46 browser cases, including ten mathematics workflows across the two browsers. All 28 Vitest cases passed. The additional Chromium layout check at 1280 and 360 CSS pixels found no page overflow in the five new labs.
