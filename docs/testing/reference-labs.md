# TASK-010 · Reference lab checks

16 December 2026 · Local production build from task-010-reference-labs, model versions 1.0. Node 24 on Linux, Playwright headless Chromium and Firefox. Run `npm run check` followed by `npm run test:e2e`. The [reference evidence](../curriculum/consolidated/verification-results.md) and [chemistry intervals](../curriculum/grade-12/chemistry/extraction-report.md) supply the calculations and curriculum sections.

## AC-14 · Reference cases

| Investigation | Inputs and comparison | Observed in model tests |
| --- | --- | --- |
| ACT-01 · SIM-PH-03 | From rest at 4.9, 19.6, 44.1 and 78.4 m, g = 9.8 m/s². Compare with √(2h/g) and −gt to ten decimal places. | 1, 2, 3 and 4 s, with ground clamping and matching negative velocities. Starting at 4.9 m with +9.8 m/s gives 9.8 m at 1 s and reverses direction. |
| ACT-02 · SIM-M12-06 | At a = 1, h = ±0.1 compare x² secants to the explicit difference quotient to ten decimal places. | Slopes 1.9 and 2.1 around tangent slope 2. The normal slope is −0.5. At zero the quadratic has a vertical normal and absolute value has no tangent. Zero step rejected. |
| ACT-03 · SIM-CH12-02 | Compare √Kw at 25 and 37 °C. Use the unrounded concentration ratio for classification. Check neutral pH to three displayed decimals. | 7.000 and 6.801 respectively. At pH 4 both methyl orange and bromcresol green transition. Six inclusive intervals at 25 °C. No interval extrapolation at 37 °C. Nonpositive and nonfinite hydronium rejected. |

See [model and registration tests](../../src/simulations/reference.test.ts), [component tests](../../src/app/App.test.tsx), [lab workflows](../../e2e/labs.spec.ts) and [shell workflows](../../e2e/shell.spec.ts).

## Integration evidence

- AC-02, AC-03 and AC-10. Registry IDs, initial settings and presets checked for the three modules. The two static models reuse the existing workspace without a running clock. The chemistry comparison added optional supplementary table cells for the indicator summary. The shared path still needs a formal change-list review for NFR-09.
- AC-04 through AC-09. Guided completion exercised in each lab. Browser checks cover stepping, pausing on visibility changes and navigation, 4.9 and 19.6 m impact capture, the resulting 9.8 m/s² estimate, invalid steps and concentrations, duplicate observations, reset and restart. Session tests cover isolation, cancellation, confirmation and refresh. The maths workflow preserves 50 distinct records through ten mode changes and navigation.
- AC-11 and AC-13. A component fixture rejects the first module load, retries and checks that a different workspace retains its records. Browser checks cover keyboard entry, closing Help and 360 px layouts. Network deployment failures and full assistive technology evaluation remain open.

These checks provide initial integration evidence. Full release acceptance still needs the remaining eleven models, independent subject review, physical device measurements, usability testing and regression evidence. The synthetic visibility event tests the pause handler. It does not measure real browser throttling.
