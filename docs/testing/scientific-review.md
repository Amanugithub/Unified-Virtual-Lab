# TASK-020 · Scientific review

The automated review covers all 14 activities in the working tree based on `2ddf684`, including the TASK-019 interface changes. Independent subject review is open. See [SRS §§4 and 7](../requirements/srs.md) for NFR-01, NFR-02 and AC-03, AC-06, AC-12 and AC-14.

## Calculation record

Each activity links to its model tests. Each book link opens the corresponding [local evidence record](../curriculum/consolidated/verification-results.md), which gives both printed and PDF page numbers. M, P and C identify mathematics, physics and chemistry. Page numbers below are printed pages. The reference inputs are verification fixtures. A textbook section supports the underlying concept even where the fixture uses different numbers.

[Browser fixtures](../../e2e/science.spec.ts) require exact displayed strings for the selected readings, including units and signs. They compare all readings and plotted geometry between modes. The boundary checks below run directly against unrounded model outputs. Counts, categories and undefined states must agree exactly. A precision of n decimal places in the model tests allows an absolute difference below 0.5 × 10⁻ⁿ in the stated unit. Use half the final displayed unit for rounded sources, with the separate wavelength allowance below. Most readouts use up to six significant digits.

| Activity · version | Local section | Independent calculation and tolerance | Observed result and boundary |
| --- | --- | --- | --- |
| [ACT-01 · 1.1](../../src/simulations/reference.test.ts) | [P11 §3.4, Activity 3.5, pp. 71, 74–75][fall] | Area under the speed graph gives h = ½gt². At g = 9.8, (19.6 − 4.9)/(4 − 1) = 4.9 m/s². Check time and velocity to 10 places. | Pass. Drops took 1 and 2 s. Second impact at 0 m and −19.6 m/s. Upward launch reversed at the apex. Height stayed nonnegative through contact. |
| [ACT-02 · 1.2](../../src/simulations/reference.test.ts) | [M12 §2.1.1, Activities 2.3, 2.6, 2.14][slopes] | (0.81 − 1)/(−0.1) = 1.9 and (1.21 − 1)/0.1 = 2.1 to 10 places. Their midpoint gives derivative 2 and perpendicular slope −½. | Pass. Slopes 1.9, 2.1, 2 and −0.5. Zero step rejected. At zero the modulus has no tangent and the quadratic has a vertical normal. |
| [ACT-03 · 1.0](../../src/simulations/reference.test.ts) | [C12 §§1.2.1, 1.5.1, pp. 15–22, 42–43][ph] | Neutral pH = −½ log₁₀ Kw. For Kw = 10⁻¹⁴ and 2.5 × 10⁻¹⁴ the values are 7 and 6.80103 to 5 places. Display to 3. | Pass. 7.000 and 6.801. At pH 4 both methyl orange and bromcresol green transition. Zero concentration rejected. No 37 °C colours. |
| [ACT-04 · 1](../../src/simulations/vectors/model.test.ts) | [M11 §5.2 p. 260 and P11 Unit 2 pp. 29–30][vectors] | (2 + 7, 5 + 3) = (9,8). Squared length 81 + 64 = 145. Check length to 10 places and angle to 7. | Pass. Both orders gave (9,8), 12.0416 units at 41.6335°. Opposites gave zero and undefined direction. |
| [ACT-05 · 1](../../src/simulations/functions/model.test.ts) | [M11 §§1.3, 2.3, pp. 48–49, 59–60, 115][functions] | −2 ≤ −1.2 < −1. The next interval includes −1. Absolute displacement at the shift is zero plus 1. Cancelling x−1 leaves x+1 only away from 1. Exact. | Pass. −2, −1 and 1. Hole at (1,2) and reciprocal pole at 2. Both graphs split at the exclusion. |
| [ACT-06 · 1](../../src/simulations/statistics/model.test.ts) | [M11 §§7.2–7.4 and M12 §3.1.3 pp. 186–188][stats] | Sum 112, sum of squares 1870. Population variance = 1870/8 − 14² = 37.75. Midpoints give (15 + 45 + 50)/8 = 13.75. Exact. | Pass. Mean 14, variance 37.75, grouped mean 13.75. Moving 20 to 19 changed counts from 3,3,2 to 3,4,1. Identical values gave zero spread. Empty input and nonpositive widths rejected. |
| [ACT-07 · 1](../../src/simulations/linear/model.test.ts) | [M12 §§4.1–4.2, pp. 239, 266–268][linear] | Twice the first inequality plus the second gives 3(x+y) ≤ 2c+1. Feasible intersections attain 3 and 5 at limits 4 and 7. Exact fixture. | Pass. (2,1) and (3,2) attained 3 and 5. Contradictory bounds, improving ray and tied edge yielded distinct results. |
| [ACT-08 · 1](../../src/simulations/probability/model.test.ts) | [M11 §§8.5, 8.7, pp. 440, 453–454][prob] | Faces 4,5,6 give 3/6. Only (1,1) gives total 2 among 36 ordered pairs. Exact counts and sequence replay. | Pass. 0.5 and 1/36. Observed share undefined before running. Seed 42 gave 53/100, seed 73 gave 48/100. |
| [ACT-09 · 1](../../src/simulations/ball/model.test.ts) | [P12 §2.1, pp. 27, 34–37][ball] | At 1.6 s, x = 15 × 1.6 and y = 20 − 5(1.6 − 2)². Symmetry gives flight times 2 × 20/10 and 2 × 15/10. Check positions to 10 places. | Pass. (24,19.2) m. Both ranges 60 m in 4 and 3 s. Horizontal launch from 5 m landed at 1 s. |
| [ACT-10 · 1.1](../../src/simulations/calorimetry/model.test.ts) | [P11 §§5.3, 5.6, Example 5.7][heat] | Water gains 0.4 × 4186 × 2.4 = 4018.56 J to 8 places. Divide by 0.05 × 177.6 to get 452.54 J/(kg·K) to 2 places. The mystery sample is calibrated from this observation. | Pass. 22.4 °C, opposite heats ±4018.56 J and 452.541 J/(kg·K). More water lowered the temperature. Equal starts gave zero heat and indeterminate capacity. Zero mass rejected. |
| [ACT-11 · 1.1](../../src/simulations/buoyancy/model.test.ts) | [P12 §3.3, pp. 97–102, Example 3.14][buoy] | Displaced mass 1 kg reduces the 2 kg load by half. Coin density = 8.630/(8.630 − 7.800) = 10.40 g/cm³ to 2 places. Check force to 10 places. | Pass. 19.6 N in air and 9.8 N immersed. Coin 10.3976 g/cm³. At 0.5 kg the free fraction was ½ and the immersed string slack. |
| [ACT-12 · 1](../../src/simulations/gas/model.test.ts) | [C11 §3.3, pp. 155–157, 160, 168 and P12 §3.1][gas] | One mole at 300 K gives PV = 2494.2 J. Divide by volume then 1000 for kPa. At fixed pressure V/T stays constant. Check pressure to 10 places and volume to 12. | Pass. Halving 0.024942 m³ raised 100 to 200 kPa. At 600 K and 100 kPa volume reached 0.049884 m³. Nonpositive states rejected. Particles are schematic. |
| [ACT-13 · 1](../../src/simulations/spectra/model.test.ts) | [C11 §§1.5.3–4, Example 1.7 and P12 §1.1][light] | Level separation = (5/36) × 2.18 × 10⁻¹⁸ J. Divide (6.63 × 10⁻³⁴)(3 × 10⁸) by this gap and convert m to nm. Check 656.92 nm to 2 places. Allow 1 nm only against the printed wavelength. | Pass. 656.917 nm both ways. Atomic changes −3.02778 and +3.02778 in units of 10⁻¹⁹ J. Photon energy positive. Equal levels produced no photon. 2 → 1 was ultraviolet. |
| [ACT-14 · 1](../../src/simulations/equilibrium/model.test.ts) | [C11 Unit 5, Activities 5.2–5.3 and pp. 247–248][eq] | Synthetic rates 2 and 1 s⁻¹ give B = 2A at balance. After adding 1 mol/L A, total 4 implies B∞ = 8/3. Net B rate decays from 2 as 2 exp(−3t). At 3 s the gap is 0.00008227 mol/L, below 0.001. | Pass. Equal initial rates, immediate +2 mol/(L·s), B = 2.66658 mol/L at 3 s. Doubling rates preserved the limit. Total conserved between additions. Negative inputs rejected. |

## Reproduction and interpretation

- Run `npm run check` followed by `npm run test:e2e -- --workers=4`. Linux, Node 24.22.2, Vite production build. All 52 unit and component tests and all 126 browser cases passed (63 each in Chromium and Firefox). The [keyboard suite](../../e2e/keyboard.spec.ts) completes every guide. The [mathematics suite](../../e2e/mathematics.spec.ts) checks repeated captures and switched vector diagrams. The [equilibrium suite](../../e2e/equilibrium.spec.ts) exercises the later observation after a dose. Guide completion verifies the qualifying observations and learner confirmation. It does not grade explanations.
- The [sampling test](../../src/simulations/sampling.test.tsx) drives the playback clock with 180 and 360 synthetic frame callbacks over six seconds. All 181 shared states including time zero matched exactly. Each sample was checked against the reference equations to 10 decimal places. Motion stops at impact. The reaction receives a dose at 1 s. The post-dose threshold is first reached after ln(2000/3)/3 ≈ 2.1674 s. This is a simulated-time check, independent of device rendering speed.
- A separate integer calculation using modulo 2³² after each multiplication reproduced the face counts for 100 fair-die trials. Seed 42 gave 16, 13, 18, 19, 15, 19. Seed 73 gave 21, 11, 20, 16, 10, 22. The regression compares ordered replay and checks every running proportion from prefix counts. No convergence threshold applies.
- Models use closed forms or finite enumeration. Graph samples do not drive numerical readings. In linear programming, integer constraint coefficients up to 12 bound the nonzero determinant magnitude by 288. Distinct rational coordinates and objective values are separated by at least 1/288², well above the 10⁻⁹ comparison tolerance. The display viewport does not constrain the feasible region.
- The gas calculation follows the inverse pressure–volume relation in the Boyle discussion. See the [source discrepancies][gas] and [chemistry extraction notes](../curriculum/grade-12/chemistry/extraction-report.md). The hydrogen constants come from chemistry. The physics connection is qualitative.

## Corrections under test

- ACT-01 clamps roundoff below ground immediately before contact. ACT-02 uses the tangent to draw the perpendicular line and retains a reciprocal expression when a nonzero slope is too small to invert numerically.
- ACT-03 explains when a non-neutral solution rounds to the neutral pH. Its guide uses concentrations. ACT-04 accepts any diagram while still requiring the two distinct orders and exact components.
- ACT-10 computes the heat exchange from the initial difference and cancels that difference in the capacity ratio. Opposite differences of about 10⁻¹³ °C now retain their signs even when both final readings round to 20 °C.
- ACT-11 treats masses within twice machine epsilon times the larger mass as equal to cover input and multiplication rounding. At 900 kg/m³ both 0.09 kg in 0.0001 m³ and 0.117 kg in 0.00013 m³ remain neutral. Neighbours 10⁻¹² kg away still float or sink.

## Independent subject review

| Discipline | Activities | Status and focus |
| --- | --- | --- |
| Mathematics | 02, 04–08 | Open. Check conventions for undefined values, population variance, feasible sets and randomness. |
| Physics | 01, 04, 09–13 | Open. Check signs, idealizations, measurement units and cross-subject examples. |
| Chemistry | 03, 12–14 | Open. Check indicator intervals, constants, source discrepancies and synthetic kinetics. |

Record the reviewer, date, activity version, independent calculation, findings and disposition before claiming subject approval.

[vectors]: ../curriculum/consolidated/verification-results.md#sim-m-17--planar-vectors
[functions]: ../curriculum/consolidated/verification-results.md#sim-m-01--function-families-and-rational-graphs
[slopes]: ../curriculum/consolidated/verification-results.md#sim-m12-06--secants-tangents-and-rates
[stats]: ../curriculum/consolidated/verification-results.md#sim-m-10--distribution-and-spread
[linear]: ../curriculum/consolidated/verification-results.md#sim-m-26--graphical-linear-programming
[prob]: ../curriculum/consolidated/verification-results.md#sim-m-13--probability-experiments
[fall]: ../curriculum/consolidated/verification-results.md#sim-ph-03--motion-graphs-and-free-fall
[ball]: ../curriculum/consolidated/verification-results.md#sim-ph12-04--ball-trajectory-and-measurement
[heat]: ../curriculum/consolidated/verification-results.md#sim-ph-13--calorimetry
[buoy]: ../curriculum/consolidated/verification-results.md#sim-ph12-17--buoyancy-and-apparent-weight
[gas]: ../curriculum/consolidated/verification-results.md#sim-ch-15--gas-laws-and-compressibility
[light]: ../curriculum/consolidated/verification-results.md#sim-ch-04--hydrogen-levels-and-spectra
[ph]: ../curriculum/consolidated/verification-results.md#sim-ch12-02--ph-and-indicator-transitions
[eq]: ../curriculum/consolidated/verification-results.md#sim-ch-18--dynamic-equilibrium
