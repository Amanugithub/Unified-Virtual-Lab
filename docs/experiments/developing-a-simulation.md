# Developing a simulation

Start from the [backlog](mvp-backlog.md), the matching [SRS §7.2 case](../requirements/srs.md) and [checked textbook references](../curriculum/consolidated/verification-results.md). Keep the existing SIM and ACT IDs. The [extension test](../../src/framework/extension.test.tsx) is a runnable example of a small static module. See [free fall](../../src/simulations/free-fall/index.tsx) for timed execution and [pH](../../src/simulations/ph/index.tsx) for logarithmic input.

## 1. Pick a module boundary

Create `src/simulations/<slug>/model.ts`, `index.tsx` and `model.test.ts`. Use the existing catalogue entry. Add one literal import to [registry.ts](../../src/simulations/registry.ts) when the module works. For example, a module for the approved vector activity would use the following entry.

```ts
'SIM-M-17': () => import('./vectors'),
```

Keep the pure model independent of React, browser timers and display precision. Describe units, input limits, sign conventions, assumptions and exclusions. Write tests from an independent reference calculation and at least one boundary case before drawing the view. Use a justified numerical tolerance. Categorical results must agree exactly.

## 2. Describe the activity

Default-export a [Definition](../../src/framework/contracts.ts) from the module's index. Use named exports for model functions.

- Include the SIM ID, activity ID, version, textbook section and model notes. Change the model version for changed numerical behavior.
- Declare numeric fields with distinct keys and labels, units, finite bounds, initial values and positive slider increments. Options map to consecutive values starting at the minimum with the declared step. Logarithmic fields need a positive minimum. Use `reject` for excluded values such as a zero denominator.
- A preset returns the entire valid input set. The framework checks each preset against the initial state. Test any transformations that depend on the current inputs separately.
- For static models omit `clock`. A timed module supplies a positive step in seconds and a duration calculated from the inputs. Evaluate at the supplied simulated time. Keep clocks and navigation in the host. The current implementation supports finite durations. For bounded seeded trials supply a pure `batch(inputs)` function instead of a clock. See [probability](../../src/simulations/probability/) for validation, ordered outcomes, the optional third view argument and replay evidence. The host blocks pre-run capture. For timed changes declare actions in `clock.actions`. The optional fourth view argument contains the timeline. See [dynamic equilibrium](../../src/simulations/equilibrium/) for ordered events, trace sampling and evidence checks.
- Return a scene and labelled readings from the same calculation. Include equivalent text for meaningful graphics. Supply extra comparison data in `extraCells`. Use stable, unique column names across inputs, readings and extra cells. Use an explicit reason for undefined values. Individual modules never mutate earlier records.

## 3. Guide the learner

Supply a prediction, ordered actionable steps, at least two distinct observation targets and a conclusion that asks learners to interpret evidence. Each target has a visible label, an `accepts(row)` predicate and a `summary(row)` that reports the captured reading with units. Use mutually exclusive predicates on raw inputs and time. The first matching unfilled target gets the record. A repeated state cannot earn another target. Choose presets that make every target reachable.

The host handles attempts, step order, confirmation, clearing and recording. Experiment counts its current attempt only. Explore can compare all rows. Previous attempts stay in the table until cleared. Guided analysis receives just the current attempt. Do not infer mastery from a completion flag.

## 4. Verify before review

1. Run `npm run check`. Check registration, defaults, presets and curriculum pairs. Never edit the shared framework merely to special-case a SIM ID.
2. Add a workflow under `e2e/`. Check both modes, a rejected input, explicit capture, duplicates, reset, restart and navigation. Run `npm run test:e2e` after the build. Cover keyboard access, non-colour cues and a 360 px viewport.
3. Check that observations retain their original values, units and order after settings change. Confirm the activity can be completed with its required trials and cannot be completed with repeated copies of one trial.
4. Review the diff. List new capabilities separately from module registration and content. Explain shared interface changes, update the example and rerun existing investigations. Link tests and remaining limitations in [verification records](../testing/README.md).
