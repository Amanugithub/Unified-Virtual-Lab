# Phase 6 · Intelligent learning with Orbit

Open **Try a challenge** in any of the 90 labs. **Hint** connects the current reading to a control and, where available, the previous recorded observation. In Experiment, **Ask Orbit for a hint** checks which guide target the current setup would satisfy. For matching named presets it can point out the first different setting. Looking at a hint never counts as evidence.

## Practice with Orbit

The [practice card](../design/orbit-practice.png) offers three steps.

1. **Predict a reading.** Start from the displayed reference and change one setting mentally. Orbit compares the answer with the starting value and the other readings. It can point out a reversed direction or a change with the right direction but wrong size. For categories it names the matching setup. Two missed attempts reveal a worked pair.
2. **Work backward.** Find the setting for a given reading. A correct first prediction advances to a different example when available. After a miss, Orbit repeats the original example with two choices. Boolean Networks uses a binary input, so there is only one alternative.
3. **Test in the lab.** Adjust the real instrument and reopen Orbit. Finish requires a valid reference configuration, the requested reading and the start of the run. Ask for one adjustment at a time. Loading the reference is optional and replaces the active settings and run. Recorded rows remain. Custom setups must be switched back to the standard model to complete this exercise.

Try Hydraulic Press. The input piston has area 10 cm² and the force is 100 N. A 20 cm² output piston delivers 200 N. Choosing 100 N keeps the starting value. Choosing 400 N corresponds to the 40 cm² piston. In the lab set the output area to 20 cm², check the reading and finish. A repeat round swaps the practice examples.

## Recommendations and privacy

[Orbit’s pick](../design/orbit-pick.png) appears in the unfiltered library when there is relevant activity. The order is a missed practice item, an unfinished account check, a practice round in progress, a partially completed guide and then another activity from a related path or grade. Each suggestion explains its reason. A fresh guest visit has no recommendation.

Practice uses local rules and the [lesson catalogue](../../src/learning/lessons.ts). The [coach](../../src/learning/coach.ts) calculates candidate readings with the same lab model used by the instrument. Molecular Geometry also supplies the matching Lewis structure. Advice about the selected response is provisional. It cannot establish why a learner chose it.

Practice answers stay in memory for this session and reset on reload, account change or session end. Practice never submits a server assessment, awards mastery or records observations. Signed-in recommendations also use the existing learning summary. Ordinary lab setting changes still follow existing workspace sync rules. No additional API keys, external inference service or database migration are required.

## Verification

Run `npm run check` and then `npm run test:e2e -- e2e/coaching.spec.ts e2e/lab-orbit.spec.ts e2e/platform.spec.ts`. The catalogue tests validate controls, setup bounds, recordability and distinct readings. Browser tests exercise retry, independent transfer, resumption, changing the instrument, completing practice and clearing guest progress.
