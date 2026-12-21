# C · Simulation contracts

Proposed interfaces for TASK-010 trials. The [TypeScript probe](probes/contract.ts) defines data shapes. The [examples](probes/examples.ts) exercise a subset of the invariants below. The [SRS](../requirements/srs.md) governs observable behavior.

## Registration and extension · FR-01, FR-02, FR-10, FR-11

A registry entry pairs a Summary with a loader. Maintain one summary per SIM with ACT ID, title and explicit pair, topic and source links. Match all selected curriculum filters against the **same link**. A C11 and P12 entry must never appear as C12. Preserve the printed and PDF references in the verification record. Use its section in the workspace.

Each loader resolves a module exposing the typed Definition, a view and any required custom editors. The view takes a read-only current snapshot, model-specific plot data, earlier rows and a command dispatcher. Bind the types inside the module before exposing the workspace to the router. Avoid a registry-wide union of every simulation’s inputs.

1. Add the source record and acceptance example. Define the summary and one lazy import, then supply the model, activity, view and tests in the module folder.
2. At build time load all definitions and reject duplicate or unresolved IDs, missing sources, mismatched summary IDs, unknown editor names, missing labels or units, invalid defaults and nonpositive time steps. Run field and cross-field checks on defaults. Report SIM, ACT and offending key. At runtime contain failures to the selected entry.
3. Register a contrasting second module, run prior checks and inspect the diff. Registration, module, evidence and tests may change. A change to shared behavior requires documenting the capability gap and repeating the extension test with an already supported capability. AC-02 and NFR-09 require this evidence.
4. Keep source IDs stable across display changes. Increment the model version for changes to equations, constants, sampling or generator behavior. Record the version with each observation.

## Input and output boundary · FR-03, FR-07, FR-13

Controls edit a draft. Parse a complete field, reject blank or nonfinite numbers and check declared bounds, choices and model-specific constraints before committing. Log controls require a positive minimum. Discrete levels and counts require integer validation. Use explicit unitless labels for ratios. A custom editor handles observations, constraint lists or draggable points and must expose keyboard actions using the same validation. Never evaluate arbitrary user expressions.

On error pause execution, retain the previous valid result with a visible stale label, identify the field and correction, announce the error and disable capture. On correction commit one revision and update readings, diagram and curve from that revision. Use canonical units in the model, convert only at labelled boundaries, round at presentation and include constants and precision with recorded context. Undefined readings carry a reason. A zero vector is valid with undefined direction. A zero secant step is invalid.

## Lifecycle · FR-06, FR-12

| Kind | Commands | Determinism and boundaries |
| --- | --- | --- |
| Static | Edit, capture, reset | Evaluate once on valid change. No clock. A visual transition cannot change a reading. |
| Timed | Play, pause, resume, step, edit, capture, reset and declared interventions | Use elapsed simulated seconds from a monotonic clock anchor. Sample the analytical state at that time. Clamp at duration. An open-ended process returns a null duration. |
| Batch | Run, repeat, change settings, capture, reset | A positive bounded count, event, seed, distribution and generator version determine one ordered batch. Repeat from the initial seed. Compute frequencies from those outcomes. |

For timed models, only one driver can run. Play records the current simulated time and wall-clock origin. Each callback samples the anchored elapsed interval, independent of frame count. Pause freezes time and cancels scheduling. Step advances one declared interval while paused. Hide, change mode or leave pauses automatically. Resume establishes a fresh anchor. Editing an initial condition returns to time zero, discarding future events. After contact require a new trial or reset.

ACT-14 records additions and rate changes at the current simulated time in insertion order. Evaluate each segment from its post-intervention concentrations. With total T and positive forward and reverse constants f and r, B approaches fT/(f+r) with exponential factor exp(−(f+r)Δt). Compute A as T−B. A dose changes T once. Proportional rate changes preserve the limiting ratio. Display the immediate result before advancing. Keep this model synthetic.

For ACT-08, allow capture only after a complete batch. Changing settings invalidates the current batch. A cancelled or superseded batch cannot publish a partial row. The replay probe uses a fixture generator. Select and document a tested generator and unbiased outcome mapping before product acceptance.

## Evidence and progression · FR-04, FR-05, FR-08, FR-09, FR-14

A capture takes a deep copy of one valid revision. Record order, mode, attempt, stage, SIM, ACT, version, inputs, units, constants, readings and execution context. Preserve full numerical precision. The plot reads those same values. Keep trial tables separate from live trajectory samples. A batch row includes the ordered outcomes. A timed row includes elapsed seconds and the intervention history. Earlier rows cannot change when a draft or unit changes.

The guide supplies the objective, prediction, ordered steps, evidence rules and conclusion. The host tracks visited steps and filters rows to the active Experiment attempt. Require at least two distinct states. Compare canonical inputs, constants and execution context, excluding labels, row order, mode and step names. A new label or a repeated identical seed alone earns no additional credit. Match the activity’s labelled targets and show pending comparisons throughout the attempt. Examples include different heights for ACT-01, opposite step signs for ACT-02 and both neutral temperatures for ACT-03. ACT-14 requires initial balance, immediate response and later equilibrium under the SRS tolerance.

| Action | Model | Rows | Guidance |
| --- | --- | --- | --- |
| Switch mode or revisit | Preserve, paused if timed | Preserve | Preserve |
| Reset model | Defaults and ready | Preserve | Preserve |
| Restart guidance | Preserve | Preserve | New attempt, first step |
| Confirm clear table | Preserve | Remove this SIM only | Reset qualifying count and completion |
| Confirm end session | Discard all | Remove all | Discard all attempts |

Cancel leaves state unchanged. Explain loss on refresh before first capture. A fresh page starts empty. Recheck AC-01 through AC-14 and NFR-01 through NFR-10 against the integrated application.

## TASK-010 · Implemented subset

[Definition](../../src/framework/contracts.ts) is the running interface. The earlier probe remains a design study. Register a literal dynamic import keyed by the SIM ID in the [registry](../../src/simulations/registry.ts). Supply the matching ACT, source, version, field bounds, presets, view, evidence checks and guide. The router discards abandoned loads. Unit tests validate the loaded metadata against the catalogue.

[Lab](../../src/framework/Lab.tsx) holds the valid numeric settings and draft strings separately. A view calls a pure model and returns its scene, labelled readings and any supplementary capture cells. Each record retains the inputs, exact elapsed time, module version, displayed values, mode, attempt and stage. The optional clock samples by elapsed time. The optional analysis renders a comparison from saved rows. Static modules omit the clock. Use the same field and observation controls for another module with these capabilities. An optional batch function returns one ordered array of outcome codes. The host stores the run count and codes, passes the result to the view and copies the sequence at capture. Editing valid inputs or resetting removes the live result. Invalid drafts block capture and execution.

The three live modules use local SVG coordinate transforms for the required linear plots. The small set of line, point and axis primitives did not warrant an additional runtime dependency. Reassess plotting libraries for discontinuities, dense data and geometric interactions. The secant plot uses equal pixels per unit on both axes. The free-fall trace uses physical seconds and independently labelled scales.

## TASK-011 · Guide and extension review

Use [the module guide](../experiments/developing-a-simulation.md) for new development. Each guide declares its required comparisons in `targets`. Matching uses the current SIM, ACT, version, attempt, raw field values and time. Each captured state supplies at most one match. The same matches drive progress feedback and completion. The batch event, seed and count are fields in that same identity. Only a matched target consumes the identity. This allows a replay requirement without double credit for identical runs.

Observation columns are aligned by field name, including optional cells that appear only in later trials. The table and analysis are memoized independently of the playback clock. Explore analysis uses all rows. Experiment analysis uses only the active attempt. Draft controls can display invalid values while the model retains the last valid state.

## TASK-018 · Timed changes

A timed definition may supply labelled actions with a kind and numeric value. An action pauses the clock at the displayed time and appends a timestamped event. Seeking replays the same timeline. Making a change after seeking back keeps events through that time and replaces later ones. An edit to initial conditions or reset starts a fresh timeline. Each observation copies only the event history through its timestamp. The evidence key includes the copied events so observations before and immediately after an addition can both count at the same time.

The equilibrium module uses a finite viewing window ending five simulated seconds after the latest change. A further intervention extends that window. Only the model calculates concentrations and rates. The trace includes both sides of each change and the plots mark event times.
## Interactive refinement

The optional challenge on a view contains a goal, a hint, an explanation and a success condition evaluated from model values. A guest session may hold one snapshot of inputs, custom design and formatted readings per lab. Reusing a setup starts at time zero without interventions or batch results. Captured rows and guide evidence are independent. A custom editor may use the current batch to rescore the same outcomes. The guide still excludes custom trials. See the [worked examples](../experiments/refinement.md).

## Exploration controls

The [runtime contract](../../src/framework/contracts.ts) lets a seeded batch opt into `extendTrials`. Probability uses whole-number inputs `count` (1–1,000) and `seed` (0–9,999). Extending regenerates the deterministic sequence at its new length, preserving the previous prefix. Repeat regenerates the current length. A new seed clears the run.

An editor can call `editInputs(changes, true)` to apply compatible values and return to the standard model. Matrix Studio uses this to map a 2 × 2 matrix. Omitting the flag keeps the editor active.

The [Phase 1 comparisons](../experiments/phase-one.md) use the existing scene edit provider. Enumerated choices preserve their actual option values, including the temperature choices of 25 and 37. Static custom editors suspend any preset clock and hide its actions. A custom observation has zero elapsed time and no preset interventions. Returning to the preset restores its independent timeline.
