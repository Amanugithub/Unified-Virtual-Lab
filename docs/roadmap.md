# Project roadmap

The project lead manages scheduling and team availability. TASK-001 through TASK-018 are complete. The [MVP backlog](experiments/mvp-backlog.md) defines required and optional investigations.

| Milestone | Subject and requirements work | Engineering and delivery |
| --- | --- | --- |
| Complete · TASK-008A–D | Map the [SRS](requirements/srs.md) to 14 investigations and three execution types. | [Architecture and probes](architecture/README.md) cover the stack, lifecycle and visualization choices. |
| Complete · TASK-008E–G | [Design and review](design/README.md) cover library, modes, visual system and readiness. | Chose one featured scene and a compact catalogue. |
| Complete · TASK-009 | All 14 investigations have entries and objectives. | Browser application shell, test tools and CI configured. |
| Complete · TASK-010 | Trace ACT-01 from prediction through observation and interpretation. | [Tested the three reference labs](testing/reference-labs.md) with shared controls and guided workflows. |
| Complete · TASK-011 | [Reference lab review](testing/reference-review.md) and clearer trial comparisons. | Shared evidence checks, keyboard fixes, extension fixture and contributor guide. |
| Complete · TASK-012 | Planar vectors, function families, statistics, linear programming and probability. | [Mathematics checks](testing/mathematics.md) cover shared coordinate plots, guided comparisons and seeded batches. |
| Complete · TASK-013 | Ball trajectory and measurement, ACT-09. | [Flight checks](testing/ball-trajectory.md) cover playback, calibrated distance and the two-angle comparison. |
| Complete · TASK-014 | Calorimetry, ACT-10. | [Investigation checks](testing/investigations.md) cover the model and guided workflow. |
| Complete · TASK-015 | Buoyancy, ACT-11. | [Investigation checks](testing/investigations.md) cover the model and guided workflow. |
| Complete · TASK-016 | Gas Laws, ACT-12. | [Investigation checks](testing/investigations.md) cover the model and guided workflow. |
| Complete · TASK-017 | Hydrogen Spectra, ACT-13. | [Investigation checks](testing/investigations.md) cover the model and guided workflow. |
| Complete · TASK-018 | Dynamic Equilibrium, ACT-14. | [Investigation checks](testing/investigations.md) cover the model and guided workflow. |
| Parallel development and integration | Subject contributors own their activities, source records and model tests. Cross-review another subject’s assumptions and results. | Coordinate shared UI, data tools and integration. Merge and exercise workflows throughout development. Treat any additions beyond 14 as optional. |
| Delivery | Close requirements traceability, review limitations and prepare the SRS and defense examples. | Test scientific edge cases, accessibility and performance. Deploy, check the deployed workflows and rehearse the demonstration. |

Seven contributors could cover three subjects, framework, visualization, integration and quality assurance. Each contributor maintains evidence for their work.

## Platform experience

[Phase 3](experiments/phase-three.md) follows the two curriculum review passes. Students can find and revisit labs, follow optional sequences, inspect parameter meanings, annotate trials, compare changes and download a report. Classroom evaluation and account-based features remain separate decisions.

## Additional catalogue work

[ACT-21 through ACT-30](experiments/refinement.md) complete the second expansion to 30 investigations. The [selection record](curriculum/consolidated/refinement-ranking.md) leaves 94 groups in reserve. Every lab includes an independent challenge and a live comparison. Classroom evaluation and backend decisions remain deferred.


[ACT-15 through ACT-20](experiments/additions.md) implement the six verified expansion candidates within the existing guest workflow. [Interactive graphs and equations](architecture/visualization.md#interactive-graphs-and-equations) apply across the expanded catalogue. The original 14 remain the required baseline.

## From working labs to release

The [SRS evaluation profiles and acceptance criteria](requirements/srs.md) govern these phases. Keep results tied to the tested build. Label browser emulation, independent review and real learner sessions separately. Retain unresolved checks in the [verification records](testing/README.md).

| Phase | Goals | Evidence needed to close |
| --- | --- | --- |
| TASK-019 · [Interface and accessibility](testing/interface.md) · human checks open | Make finding a lab, following a guide and comparing two observations easy in every investigation. Preserve keyboard focus, labels, measurement units and reduced motion. | Open and edit all 14 labs, record and compare trials in Chromium and Firefox. Check keyboard operation, 360 × 800 touch layouts and 200% zoom. Verify 4.5 to 1 text contrast and assistive technology in ACT-01 through ACT-03. Record untested device checks. |
| TASK-020 · [Scientific review](testing/scientific-review.md) · automated checks passed, subject review open | Verify each of the 14 model versions against an independently derived reference and a boundary case. Check signs, units, constants, graphs, rounding and guide credit. | Link every ACT to the local textbook section, expected calculation, tolerance, observed output and regression test. Check 30 and 60 Hz sampling and seeded repeatability. Track independent subject review separately. |
| TASK-021 · [Performance, reliability and privacy](testing/performance.md) · emulated desktop, physical validation open | Measure the production build using SRS profiles D and L. Verify guest data stays in memory. | In each browser achieve 4 of 5 cold catalogue loads within 5 s and reference lab opens within 4 s. With 20 rows, at least 19 of 20 updates per reference lab must paint within 200 ms. Retain 50 ordered rows through reset, ten mode changes and navigation. Inspect requests, storage and logs before and after session end. |
| TASK-022 · Classroom evaluation (deferred) | Prepare a neutral task sheet, observe five representative learners and prioritize obstacles. | At least four of five independently find a specified lab, record two trials and explain the comparison within ten minutes each. Keep anonymous results, identify proxy participants and retest fixes. |
| TASK-023 · Release and defense | Assemble the release candidate, reproducible build, hosting instructions, rollback procedure, traceability report and demonstration. | Run the full suite on a clean checkout. Smoke-test direct links, assets and recovery on the intended host. Rehearse a demonstration of all three execution types. Report outstanding risks and obtain deployment authorization before public release. |
