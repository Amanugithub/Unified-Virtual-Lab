# TASK-011 · Reference investigation review

16 December 2026 · Engineering review of the three reference labs based on TASK-010 commit `25e16ca`. Local Linux production build with Node 24. Reviewed desktop screenshots, numerical behavior, keyboard controls, guided flow, mobile overflow and observation handling. Classroom testing and independent subject approval remain separate.

| Finding | Change | Verification |
| --- | --- | --- |
| The guide displayed raw capture counts even when duplicate trials could not complete the activity. | Each comparison shows a pending state or its recorded result. Prior attempts remain in the table. Restarting removes their influence from guided analysis. | The chemistry workflow records repeated and cross-mode states, then restarts. Free Fall checks that the prior gravity estimate disappears on restart. |
| The signed-step slider returned to its previous valid value after reaching zero. A second arrow press left the edit stuck at zero. | Let the slider follow the draft while capture is blocked. Switch sides reverses the sign without changing the selected function or point. | Both browsers traversed −0.01, 0 and +0.01. The signed-step and guide tests reproduced the original failures in Chromium before the fixes. |
| Comparing a moving point with both motion graphs was difficult. | Added time cursors, scene height labels, direction feedback and consistent keyboard steps. | Keyboard stepping advances by 0.1 s. End selects impact and the guided plot uses the active attempt. |
| Overlapping slopes and temperature changes could be hard to interpret. | Show the secant quotient, distinguish normal and tangent strokes and explain coincident lines. Show temperature-specific neutral pH alongside the current classification. | At a fixed hydronium concentration of 10⁻⁷ mol/L the 37 °C reading stays at pH 7.000 and is basic relative to 6.801. |
| Playback rebuilt unchanged trial rows and column alignment relied on insertion order. | Render the observation table separately, align columns by name and reuse unchanged content. | Each lab retained 50 inputs in order after reset, ten mode changes and navigation in both browsers. No timing claim is inferred. |

## Verification and reuse

- `npm run check` passed formatting, ESLint, strict TypeScript, production build and 18 unit/component tests.
- `npm run test:e2e` passed 16 workflows in each browser, 32 results total. See [review regressions](../../e2e/review.spec.ts) and [reference workflows](../../e2e/labs.spec.ts).
- The [extension fixture](../../src/framework/extension.test.tsx) adds a square-area model, a temporary catalogue entry and a loader. It exercises guided completion through the normal router, controls and observation table. Only the fixture supplies the extra registration and activity. The shipped catalogue stays at 14 entries. Validation also rejects invalid presets, nonpositive logarithmic bounds and duplicate target labels.
- The [updated screens](../design/README.md) are design evidence. Real device performance, assistive-technology walkthroughs, representative learners and subject review are still outstanding.
