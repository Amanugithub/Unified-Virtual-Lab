# TASK-013 · Ball Trajectory

ACT-09 · SIM-PH12-04 · Physics 12 §2.1 · model 1

The [source check](../curriculum/consolidated/verification-results.md#sim-ph12-04--ball-trajectory-and-measurement) and [SRS §7.2](../requirements/srs.md) define the fixtures. The [workspace preview](../design/ball.png) shows the high arc at 1.6 s. The model uses the rounded velocity components from Example 2.4. A manually entered rounded angle can give slightly different components.

## FR-14, NFR-01 and AC-14

[Model tests](../../src/simulations/ball/model.test.ts) run against the analytic solution for a point with constant downward acceleration. The positive ground crossing determines the flight time even for elevated starts. The rendered curve is the corresponding quadratic Bézier. One distance scale applies to both axes. The arrow diagram uses a separate velocity scale.

| Input | Expected | Observed |
| --- | --- | --- |
| Level start, 15 m/s across and 20 m/s up, g = 10 m/s² | At 1.6 s, x = 24 m, y = 19.2 m, vertical velocity = 4 m/s | Pass · all three matched |
| Same launch, then exchange components | Both ranges 60 m, flight times 4 and 3 s, peaks 20 and 11.25 m | Pass · all six matched |
| Horizontal at 25 m/s from 5 m with g = 10 m/s² | Stop at 1 s, horizontal distance 25 m, vertical change −5 m | Pass · later samples remained at the crossing |
| Horizontal at ground level and vertical from ground level | Zero flight time and zero horizontal range respectively | Pass · both zero |
| Start 5 m above ground at 20 m/s and 30°, g = 9.8 m/s² | x = 10√3 t and y = 5 + 10t − 4.9t² | Pass · sampled at 30 and 60 Hz through 2 s |

Integer and exactly representable preset results use equality. Remaining numerical comparisons use ten decimal places to allow for floating-point arithmetic. Ground contact is the final sample. Its velocity is the incoming velocity. The model excludes impact response, spin, drag and rolling.

## Workflow coverage

[Browser tests](../../e2e/ball.spec.ts) use the production build on Linux with Node 24.22.2, based on TASK-012 commit `0072f89`. Desktop checks cover keyboard time probing, rejection of incomplete or duplicate evidence, comparison of recorded flights, guide restart, navigation and preservation of gravity after edits. At 360 × 800 CSS pixels the workflow covers pause, a 0.1 s step, resume, the elevated landing, a grounded start, invalid speed and reset. These checks exercise AC-03 through AC-10 and AC-13 in part. The shared clock disables playback and seeking for a zero-duration flight.

Physical device measurements, assistive technology and independent subject review remain untested.

**Pass.** All 32 unit and component tests and all 50 browser cases passed, including both ACT-09 workflows in Chromium and Firefox.
