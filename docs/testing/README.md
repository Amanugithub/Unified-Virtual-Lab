# Verification approach

For each selected model, record a reference calculation, input units, expected output and tolerance. Include domain boundaries and explain invalid-input behavior. Check model results independently of rendering.

Verify each applicable lifecycle control, the mapping from observations to table rows and graph points, and agreement between Explore and Experiment modes under the same inputs. Use the SRS requirement ID and simulation specification to trace each acceptance result. The [SRS](../requirements/srs.md) defines evaluation profiles and thresholds in section 4, acceptance cases in section 7 and evidence fields in section 8. The [test stack](../architecture/technology.md) includes Vitest, React Testing Library and Playwright. Isolated design probes leave product acceptance results unchanged.

## Additional investigations

See [the sixteen additions](../experiments/additions.md) for ACT-15 through ACT-30. The [interaction checks](../experiments/refinement.md#verification) cover challenges, dragging, comparisons and the new scientific models. The [graph tests](../../e2e/graphs.spec.ts) check local KaTeX and MathML on all 30 entries, narrow layouts, labelled plots, touch, mouse and keyboard inspection. Historical TASK-019–021 results apply to the original 14.

## TASK-021 · Performance, reliability and privacy

See [the benchmark and session checks](performance.md) for NFR-03, NFR-04, NFR-07 and NFR-08, the resource traces and the limits of desktop emulation.

## TASK-020 · Scientific review

See the [activity results](scientific-review.md) for reference derivations, boundary cases, cross-mode readings, frame sampling, seeded replay and pending subject reviews.

## TASK-019 · Interface and accessibility

See [the verification record](interface.md) for the 14 guided keyboard workflows, responsive trial comparison, actual browser zoom, contrast measurements and remaining checks.

## TASK-009 · Local verification, 15 December 2026

Shell version 0.1.0 on Linux with Node 24.22.2 and npm 12.2.2. A clean offline installation from the lockfile in a separate directory passed `npm run check` including formatting, ESLint, strict TypeScript, four Vitest checks and a production Vite build. The generated application JavaScript was 274.40 kB before compression and 87.65 kB with gzip. This excludes CSS, fonts and images. No controlled load benchmark was performed.

| Check | Evidence | Result |
| --- | --- | --- |
| FR-01, FR-02 · catalogue metadata | [Registry tests](../../src/simulations/catalogue.test.ts) compare SIM, ACT and curriculum links against §7.2, check uniqueness and valid filter intersections | 2 passed |
| FR-01, FR-11 · navigation | [Component tests](../../src/app/App.test.tsx) cover search recovery, filter retention and unknown mode | 2 passed |
| FR-01, FR-04, FR-13, NFR-06 · route and layout smoke tests | [Playwright](../../e2e/shell.spec.ts) checks all 14 links, entry by keyboard, mode navigation, refresh, help dismissal, invalid routes, matching filters and overflow at 360 × 800 | 3 passed in Chromium 160 and 3 passed in Firefox 162, headless |

[Review screenshots](../design/README.md) came from a separate Chromium export. These checks cover portions of the requirements. They do not establish model accuracy, guided completion, accessibility compliance or performance on school equipment. GitHub Actions is configured for pushes and pull requests. No remote workflow was run in this task.

## TASK-011 · Reference review

The [review record](reference-review.md) reports 18 unit and component tests and 32 Playwright results across Chromium and Firefox. The extension fixture exercises a fourth test-only module, with no additional shipped activity.

## Implementation and test records

TASK-010 passed 16 unit and component checks and 20 production browser checks across Chromium and Firefox. See the [reference lab report](reference-labs.md) for limits and remaining review. As each behavior is implemented, add a row per case and build. Link the evidence record containing the section 8 fields. Include ACT and SIM identifiers for individual investigations. Keep the reference calculations in the [verification results](../curriculum/consolidated/verification-results.md) separate from observed product outputs.

| Requirement | Case and activity | Implementation path | Test path or manual procedure | Build and evidence | Result |
| --- | --- | --- | --- | --- | --- |
| FR-14, NFR-01 | AC-14 · ACT-01 · SIM-PH-03 | [Module](../../src/simulations/free-fall/) | [Model checks](../../src/simulations/reference.test.ts) and [workflow](../../e2e/labs.spec.ts) | [TASK-010](reference-labs.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-02 · SIM-M12-06 | [Module](../../src/simulations/derivatives/) | [Model checks](../../src/simulations/reference.test.ts) and [workflow](../../e2e/labs.spec.ts) | [TASK-010](reference-labs.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-03 · SIM-CH12-02 | [Module](../../src/simulations/ph/) | [Model checks](../../src/simulations/reference.test.ts) and [workflow](../../e2e/labs.spec.ts) | [TASK-010](reference-labs.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-04 · SIM-M-17 | [Module](../../src/simulations/vectors/) | [Model](../../src/simulations/vectors/model.test.ts) and [workflow](../../e2e/mathematics.spec.ts) | [TASK-012](mathematics.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-05 · SIM-M-01 | [Module](../../src/simulations/functions/) | [Model](../../src/simulations/functions/model.test.ts) and [workflow](../../e2e/mathematics.spec.ts) | [TASK-012](mathematics.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-06 · SIM-M-10 | [Module](../../src/simulations/statistics/) | [Model](../../src/simulations/statistics/model.test.ts) and [workflow](../../e2e/mathematics.spec.ts) | [TASK-012](mathematics.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-07 · SIM-M-26 | [Module](../../src/simulations/linear/) | [Model](../../src/simulations/linear/model.test.ts) and [workflow](../../e2e/mathematics.spec.ts) | [TASK-012](mathematics.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-08 · SIM-M-13 | [Module](../../src/simulations/probability/) | [Model](../../src/simulations/probability/model.test.ts) and [workflow](../../e2e/mathematics.spec.ts) | [TASK-012](mathematics.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-09 · SIM-PH12-04 | [Module](../../src/simulations/ball/) | [Model checks](../../src/simulations/ball/model.test.ts) and [workflow](../../e2e/ball.spec.ts) | [TASK-013](ball-trajectory.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-10 · SIM-PH-13 | [Module](../../src/simulations/calorimetry/) | [Model](../../src/simulations/calorimetry/model.test.ts) and [workflow](../../e2e/static-labs.spec.ts) | [TASK-014](investigations.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-11 · SIM-PH12-17 | [Module](../../src/simulations/buoyancy/) | [Model](../../src/simulations/buoyancy/model.test.ts) and [workflow](../../e2e/static-labs.spec.ts) | [TASK-015](investigations.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-12 · SIM-CH-15 | [Module](../../src/simulations/gas/) | [Model](../../src/simulations/gas/model.test.ts) and [workflow](../../e2e/static-labs.spec.ts) | [TASK-016](investigations.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-13 · SIM-CH-04 | [Module](../../src/simulations/spectra/) | [Model](../../src/simulations/spectra/model.test.ts) and [workflow](../../e2e/static-labs.spec.ts) | [TASK-017](investigations.md) | Reference checks passed |
| FR-14, NFR-01 | AC-14 · ACT-14 · SIM-CH-18 | [Module](../../src/simulations/equilibrium/) | [Model](../../src/simulations/equilibrium/model.test.ts) and [workflow](../../e2e/equilibrium.spec.ts) | [TASK-018](investigations.md) | Reference checks passed |
