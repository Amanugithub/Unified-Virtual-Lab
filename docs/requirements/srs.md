# Unified Virtual Lab · Software Requirements Specification

**Student account extension · DEC-029** — The [student backend](../backend.md) adds optional username accounts, single-use recovery codes, cross-device workspaces, personal notebooks, reports and learning checks for all 90 labs. Earlier browser-only storage rules still describe guest sessions. Teacher workflows remain outside this extension.

**MVP baseline 1.0 · TASK-007 · 15 December 2026**

Adama Science and Technology University · Fourth-year software engineering capstone

Unified Virtual Lab: An Interactive Simulation Platform for Grade 11–12 Science and Mathematics

This document defines the behavior to build and the evidence required for acceptance. It is a working engineering baseline under DEC-012. Stakeholder sign-off, classroom evaluation and implementation test results are pending.

## 1. Purpose and context

Students in Ethiopian Grades 11 and 12 should be able to vary a mathematical or scientific quantity, predict an outcome, observe the result and explain it using recorded evidence. UVL complements classroom instruction and physical laboratory practice. The capstone deliverables are this specification and a working browser application.

A 2016 Wolaita Zone study involving 56 chemistry teachers, 75 students and five principals identified limited equipment, laboratory space and practical class time among barriers to chemistry practical work. This is local evidence for investigating a complementary learning tool. National prevalence and UVL’s effect on learning remain unmeasured. [Anza et al., International Journal of Education and Management Engineering 6(6), pp. 53–63](https://www.mecs-press.org/ijeme/ijeme-v6-n6/v6n6-6.html)

The [decision register](../decisions/decision-register.md) establishes the audience, browser delivery and selected scope. The [backlog](../experiments/mvp-backlog.md) supplies the required interactions and exclusions for each investigation. Section 7 supplies test cases. Both apply together. The [verification results](../curriculum/consolidated/verification-results.md) supply page references, constants and corrections. Where imported catalogues suggest broader functionality, the selected backlog and decisions take precedence. For example, linear programming appears only under Grade 12 mathematics, the equilibrium activity uses synthetic rates, and extra presets do not count as additional simulations.

## 2. Product boundary and users

| Actor | Goal | Access |
| --- | --- | --- |
| Student | Find a topic, explore a model and complete an investigation | Guest in a browser tab |
| Teacher | Demonstrate the same model, compare trials and reset for another demonstration | Same guest controls as a student |
| Contributor | Add and verify a simulation using documented extension points | Development and test environment |
| Subject reviewer | Check curriculum links, assumptions and reference results | Review documents and exercise the guest workflow |

The release contains 14 distinct simulations, each with Explore, Experiment and one guided activity. Measurement and reflection occur within these modes. Students may answer prediction and conclusion prompts orally or on paper. Completion records the learner’s acknowledgment of the final prompt in the current session. It makes no claim about mastery.

**Working defaults for this baseline.** Use English labels and SI units where applicable, with explicit conversions for textbook units. Load the application and selected content over a network. Allow ordinary browser navigation between activities. Keep observations within the running page. The selected workflows require neither an identity service nor durable learner storage. Hosting must deliver the application and content. DEC-010 governs implementation choices.

**Post-MVP extension.** [Phase 3](../experiments/phase-three.md) adds parameter explanations, favorites, recent visits, learning paths, annotated comparisons and a local HTML report. A deliberate star action stores only catalogue IDs as browser preferences. The guest data boundary in NFR-07 still applies to simulation inputs, observations, notes, history and progress. A user-requested report is a separate downloaded file.

**Deferred scope.** Accounts, saved progress, grading, assignments, teacher dashboards, shared-state links, CSV export, regression tools, additional languages and guaranteed offline startup require separate scope decisions. A slope calculation prescribed by an investigation remains required. See [scope](../scope.md).

## 3. Functional requirements

Each “shall” is a release requirement. Use the acceptance identifiers in the last column to collect evidence.

| ID | Required behavior | Check |
| --- | --- | --- |
| FR-01 | The catalogue shall list each simulation once, show its title and applicable grade, subject and topic, and filter by these three dimensions. Active filters intersect. Shared entries match only valid grade–subject pairs. A learner can clear an empty result and open either mode. | AC-01 |
| FR-02 | A contributor shall be able to register a uniquely identified simulation, its model, supported controls, visualization, observable fields, activity and curriculum references through documented extension points. Duplicate IDs and unresolved activity references shall fail validation with the offending ID. | AC-02 |
| FR-03 | Explore shall expose editable parameters, units, permitted values, model assumptions and linked visual and numeric outputs. A valid edit shall update every dependent output from the same model state. | AC-03 |
| FR-04 | Experiment shall present the objective, prediction prompt, ordered instructions, observation task and conclusion question. Learners can revisit steps. Switching mode shall preserve valid settings, model state, rows and guided position, pausing any running clock. | AC-04 |
| FR-05 | Both modes shall allow explicit capture of a valid trial into a labelled table. Each row shall preserve the attempt, investigation stage, inputs, applicable constants, result, units and run context needed to interpret it. Required plots and diagrams shall correspond to the displayed values. | AC-05 |
| FR-06 | Reset shall restore the simulation’s declared initial settings, time and run state. Timed activities shall support play, pause, resume and one documented time step while paused. Static activities shall update on valid input. Trial batches shall expose run and repeat. | AC-06 |
| FR-07 | Invalid, incomplete, nonfinite and out-of-range inputs shall identify the affected field and explain the correction. Block execution and capture of the invalid state. Preserve earlier rows. Label mathematically undefined results and avoid plotting invented values across discontinuities. | AC-07 |
| FR-08 | The application shall isolate each simulation’s work in the current tab, explain the retention boundary before first capture, and provide separate actions to clear that simulation’s rows and end the whole session. Both actions shall allow cancellation before deleting data. | AC-08 |
| FR-09 | Guided completion shall require reviewing all steps, recording at least two observations from distinct trials or investigation stages in Experiment and acknowledging the conclusion prompt. Show missing steps or observations. A learner shall be able to restart guidance independently of model reset. | AC-09 |
| FR-10 | The selected simulation shall identify its supported curriculum topic, model limitations and any illustrative data. A change in units or constants shall be visible in the current reading and in subsequent records. | AC-10 |
| FR-11 | On missing content or failed loading, the application shall identify the affected simulation, offer retry and return to the catalogue, and prevent unintended replacement or duplication of work. | AC-11 |
| FR-12 | Seeded trials shall expose the seed, event and batch size. Repeating a batch with the same settings shall reproduce counts and the running sequence within the same model version. | AC-12 |
| FR-13 | A user shall be able to operate every investigation with keyboard controls, including alternatives for dragging, choosing points, taking readings and advancing steps. | AC-13 |
| FR-14 | Each registered simulation shall implement its matching section 7 activity, including all interactions in the corresponding backlog entry, its observation outputs and boundary behavior. | AC-14 |

## 4. Quality requirements

### Evaluation profiles

These are proposed engineering benchmarks selected for repeatability. They are assumptions pending measurements on school equipment. Record the actual CPU, RAM, operating system, browser version, viewport, connection profile and build identifier with each run.

- **Desktop D** uses a two-core computer with 4 GB RAM, integrated graphics, a 1366 × 768 CSS-pixel viewport, keyboard and pointer. Use a production build in Chromium and Firefox, recording the specific releases tested. If emulated, label the run and retain physical-device validation as outstanding.
- **Narrow N** uses a 360 × 800 CSS-pixel viewport with touch input or labelled touch emulation. Also check desktop at 200% browser zoom.
- **Network L** uses 5 Mbit/s download, 1 Mbit/s upload and 100 ms round-trip latency. Start with an empty browser cache for cold tests. Use the same hosting environment throughout a comparison.

| ID | Acceptance threshold and measurement | Evidence |
| --- | --- | --- |
| NFR-01 · Scientific correctness | For every activity, pass the section 7 reference and boundary checks. Check model outputs before display rounding and record the independent derivation. Numerical approximations require an error bound tied to the model. | AC-14 and per-activity calculation records |
| NFR-02 · Reproducibility | Compare identical settings in both modes. For timed models compare states at equal simulated times using 30 and 60 display callbacks per second. Apply section 7 tolerances. For seeded batches require identical ordered results. | AC-03, AC-06, AC-12 |
| NFR-03 · Initial delivery | On D with L, the catalogue shall accept a filter within 5 s of navigation in at least four of five cold runs per browser. Opening each of ACT-01 through ACT-03 shall enable its first control within 4 s in four of five uncached selections. Measure from activation through usable rendering. | Browser timings and network traces |
| NFR-04 · Responsiveness | On D after load, measure 20 valid control changes per reference activity per browser with 20 existing rows. At least 19 of 20 changes shall update both the reading and visualization within 200 ms of input. Use the first painted frame reflecting the edit. | Input and paint timings for ACT-01 through ACT-03 |
| NFR-05 · Accessibility | Complete all 14 activities with keyboard only on D. Require visible focus, logical navigation, accessible names and units, announced errors, text equivalents for colour and a numeric or textual alternative for each essential graphic. Normal text contrast shall be at least 4.5:1. | AC-13, contrast measurements and assistive-technology walkthrough of the three reference activities |
| NFR-06 · Layout and compatibility | Run AC-01 through AC-11 where applicable on both D browsers. On N and at 200% zoom, open all 14, edit a value and record a row. Controls and instructions shall remain reachable without overlap or page-wide horizontal scrolling. Tables and plots may scroll within labelled regions. | Browser and viewport checklist with screenshots of failures |
| NFR-07 · Data minimization | Use the guest workflows without supplying personal data. No learner inputs, seeds, observations or progress shall enter application URLs, network payloads, persistent browser stores or application logs. Inspect requests and stores before and after ending a session. | AC-08 plus network and storage inspection |
| NFR-08 · Reliability | In each reference activity, record 50 rows, reset the model, switch modes ten times and leave and return through the catalogue. All 50 rows shall retain their original values and order. A failed load followed by retry shall add zero rows. | AC-05, AC-08, AC-11 and row comparison |
| NFR-09 · Extensibility | Demonstrate one added investigation using already supported capabilities with zero edits to shared framework behavior. Registration data, the new module, its activity and tests may change. Rerun earlier workflow checks. | AC-02, change list and regression results |
| NFR-10 · Usability | In a planned formative test, at least four of five representative learners shall independently locate a specified activity, capture two trials and identify the relevant comparison within ten minutes each. Record anonymous task outcomes and observed obstacles. | Facilitated task sheet and aggregate results, with participant type and any proxy use disclosed |

Benchmark failures require a recorded correction or an explicit revision of the threshold and rationale. Unavailable hardware or participants leave the relevant check unverified. These targets describe evaluation conditions and carry no claim of classroom performance.

## 5. External interfaces and data

| Interface | Information and behavior |
| --- | --- |
| Catalogue ↔ learner | Grade–subject pairs, topic, title, available modes, current filters, empty results, loading and recovery. Returning through the catalogue restores filters. |
| Workspace ↔ learner | Objective, current mode, units, input limits, controls, assumptions, visualization, accessible readings, observation table and guided progress. Pointer and keyboard actions must reach equivalent states. |
| Application ↔ content host | Load the catalogue and selected investigation resources over HTTPS in deployment. A network failure during selection invokes FR-11. Local development transport is an implementation concern. |
| Contributor ↔ framework | Validate a unique simulation ID, valid curriculum mappings, activity ID, parameter definitions, defaults, outputs and supported lifecycle actions. Reject an invalid default or missing required field before exposing the entry. |
| Curriculum ↔ evidence | Retain the SIM and ACT identifiers, textbook ID, printed page label, one-based PDF position and verification record in project documentation. Display grade, subject, topic and relevant source section in the activity. Keep original textbook files outside the product. |

### Observation and retention rules

A trial is a snapshot taken by the learner. Store its order, simulation and activity identifiers, mode, parameter values with units, measured or computed outputs and relevant context. Include simulation time for timed readings, seed and batch size for probability, and controlled variables for comparison experiments. Preserve enough precision to reconstruct a graph point. A later edit must never relabel an earlier row. Label unavailable quantities explicitly. A valid zero vector, for example, can be recorded with undefined direction.

Rows survive model reset, guidance restart, mode changes and in-application navigation during the running page’s lifetime. Each simulation has its own table. Restarting guidance begins a new attempt with zero qualifying rows while retaining prior rows for comparison. Only rows captured in Experiment during the active attempt count toward completion. Capturing an unchanged state twice counts once. Use the activity’s required stages when it needs more than two records, including balance, immediate response and later equilibrium for ACT-14. Clearing the current table also resets that attempt’s observation count and completion flag. Ending the session clears all tables, guided progress and model state, and returns to the initial catalogue. A fresh page load, refresh or new tab starts empty. Explain this before the learner records data. The MVP requires no cross-device recovery, remote learner API or durable account store.

## 6. System models and principal workflows

### Learner journey

1. A student opens the catalogue, filters by curriculum and chooses a simulation. A shared group opens the same model from either supported curriculum route.
2. In Explore, the student varies an input and interprets its visual and numerical effects. In Experiment, the student predicts an outcome and follows the investigation using the same model.
3. The student captures two or more observations, compares them and acknowledges the conclusion question. Returning to the catalogue pauses any running model.
4. A teacher can follow the same workflow to demonstrate a phenomenon. Model reset repeats a demonstration while preserving comparisons. End session prepares a shared computer for another learner.

### State transitions

| Starting state and event | Required result |
| --- | --- |
| Catalogue → choose group | Show loading. On success open the requested group and mode. Only the latest selection may replace the active workspace. |
| Loading → failure or navigation away | Present recovery for an active failure. Ignore late results for abandoned selections. Retain other groups’ work. |
| Ready → valid static edit | Refresh all dependent views and readings together. |
| Ready or paused → play | Advance by simulated time. Prevent a second simultaneous run of the same model. |
| Running → pause, change mode, navigate away or hide the page | Freeze the model. Resume only on explicit action and exclude elapsed background time. |
| Paused → step | Advance one declared interval or stop earlier at the physical boundary. Remain paused or finished. |
| Timed model → change initial conditions | Pause and start a new trial at time zero using valid settings. Preserve earlier observations. ACT-14 additions are interventions at the current simulated time. |
| Valid state → invalid edit → correction | Suspend affected actions, explain the error and keep the last valid state distinguishable. A valid correction restores use without reloading. |
| Ready → run probability batch → complete | Produce one ordered batch. Repeating uses the same initial seed. A new seed starts a separate batch. |
| Any loaded model → reset | Return to initial values and ready state. Preserve mode, guidance and prior observations. |
| Guided attempt → acknowledge conclusion | Mark complete only after all steps and the required qualifying captures. Restart returns to the first step. |

### Logical relationships

A curriculum topic can point to several simulations. A simulation can map to multiple grade–subject pairs and uses a specialized scientific model in both modes. Each selected simulation has one required activity. A session contains distinct simulation workspaces. Each workspace has a current model state, guided attempt and ordered observations. An observation refers to the state at capture time. These relationships describe behavior independently of the storage or rendering technology.

## 7. Acceptance criteria

### 7.1 Cross-cutting scenarios

| ID | Procedure and pass condition |
| --- | --- |
| AC-01 | In a fresh tab, find 14 distinct entries. Filter separately by grade, subject and topic, then combine them. The exact matches agree with section 7.2. Gas laws appears under Grade 11 chemistry and Grade 12 physics. It is absent under Grade 12 chemistry. Clear a zero-match filter combination and recover all entries. |
| AC-02 | Register a second model using available capabilities. Inspect the change list and run its activity from the catalogue. Try duplicate IDs, a missing activity and an out-of-range default in separate fixtures. Validation identifies each defect and prevents invalid publication. |
| AC-03 | Use the same preset, inputs and run context in each mode. Compare outputs to section 7.2 and verify that visual markers, readings and the applicable units agree. |
| AC-04 | Begin an experiment, review its objective and prediction, advance a step, change mode and return. The valid state, steps and rows survive. Repeat the demonstration as a guest without signing in. |
| AC-05 | Record two trials with different settings. Change one setting again, then reset. Both original rows remain intact. Compare the recorded values to the corresponding plot or diagram readings, including axis labels and units. |
| AC-06 | On ACT-01, ACT-09 and ACT-14, pause, step and resume. Verify elapsed time, background pause and end conditions. On ACT-02 change h directly. On ACT-08 run and repeat a batch. Reset each and verify its declared initial state. |
| AC-07 | Enter a blank required field, nonnumeric text, a nonfinite value and an out-of-range value through applicable inputs. Verify actionable feedback, blocked capture and recovery. Probe the ACT-05 hole and pole and check line breaks and undefined readings. |
| AC-08 | Record in two groups, revisit both and verify isolation. Cancel clear, then confirm it in one group. Check the other group is unaffected. Cancel and then confirm end session. Verify a clean catalogue and empty workspaces. Independently verify fresh-tab and refresh behavior after capture. |
| AC-09 | Try completion before visiting all steps, with one guided row, with two identical captures of that state and with only Explore rows. Each attempt identifies what is missing. Complete all steps, capture all required guided rows from distinct states and acknowledge the conclusion. For ACT-14 verify that the initial balance and immediate response alone leave the later equilibrium observation outstanding. Restart and verify that old rows remain visible but no longer count. |
| AC-10 | Check every displayed curriculum pair and section against the verification record. Confirm that ACT-09 exposes the selected gravity, ACT-12 identifies schematic particles and ACT-14 labels synthetic rates. Check recorded constants remain associated with the correct row. |
| AC-11 | Fail a selected resource request after recording elsewhere. Return to the catalogue, retry successfully and check earlier data. Delay one selection until after a second opens. The late response must leave the latest group active. |
| AC-12 | Run 100 fair-die trials with a fixed seed twice. The ordered outcomes, counts and graph agree. Change the seed and verify the recorded seed and total. A different frequency is permitted, never required. |
| AC-13 | Use keyboard only to filter, open, adjust controls, move a probe or vector, capture, review and clear rows. Confirm visible focus and access to all prompts, errors and numerical equivalents. Inspect the activity’s essential meaning without colour. |
| AC-14 | For each row below, open the named group from a supported catalogue route. Complete the backlog investigation with at least two qualifying guided captures, check the reference case in both modes and exercise the boundary case. Record a separate outcome per activity. |

### 7.2 Activity requirements and traceability

Every row is governed by FR-01 through FR-11 and FR-13 through FR-14 where applicable. FR-12 applies to ACT-08. FR-02 is demonstrated at integration level. Each ACT identifier doubles as the acceptance case suffix under AC-14. References to mathematics, physics and chemistry use M, P and C with the grade number. These are explicit pairs, so C11 and P12 do not imply C12 or P11.

| Activity | Simulation | Curriculum | Required trial and expected observation | Boundary or contrasting case |
| --- | --- | --- | --- | --- |
| ACT-01 | SIM-PH-03 | P11 | Release from rest at 4.9 and 19.6 m with g = 9.8 m/s². Times are 1 and 2 s. Height versus time squared has slope 4.9 m/s². The second impact velocity is −19.6 m/s with upward positive. | Stop at ground contact. On an upward start show velocity changing sign at the apex. |
| ACT-02 | SIM-M12-06 | M12 | For x² at 1, steps −0.1 and +0.1 give slopes 1.9 and 2.1 around tangent slope 2. | Reject zero step. At zero, abs(x) has no tangent slope and x² has a vertical normal. |
| ACT-03 | SIM-CH12-02 | C12 | At equal ion concentrations and 25 and 37 °C, report neutral pH 7.000 and 6.801 respectively. At 25 °C and pH 4.0 both methyl orange and bromcresol green are in transition. | Reject zero concentration. Use the selected temperature’s neutral point. Do not extrapolate indicator colours to 37 °C. |
| ACT-04 | SIM-M-17 | M11, P11 | Add (2,5) and (7,3) in both orders. Both diagrams give (9,8) and magnitude √145 in the chosen unit. | Opposite inputs give magnitude 0 and undefined direction. |
| ACT-05 | SIM-M-01 | M11 | Compare floor at −1.2 and −1, giving −2 and −1. Probe shifted absolute value abs(x−2)+1 at x = 2 to obtain 1. | Show a hole at (1,2) for (x²−1)/(x−1) and a pole at 2 for 1/(x−2). Neither permits a continuous stroke across the exclusion. |
| ACT-06 | SIM-M-10 | M11, M12 | For 16,12,8,18,5,9,24,20 obtain mean 14 and descriptive variance 37.75. Bins [0,10), [10,20), [20,30) have counts 3,3,2 and midpoint mean 13.75. Move 20 to 19 and obtain counts 3,4,1. | Each observation enters exactly one bin. Identical observations yield zero standard deviation. Reject empty data and nonpositive class widths. |
| ACT-07 | SIM-M-26 | M12 | Maximize x+y for nonnegative x,y with x+2y ≤ 4 and x−y ≤ 1. The maximum is 3 at (2,1). Change the first limit to 7 and obtain 5 at (3,2). | Distinguish x ≥ 2 with x ≤ 1 from maximizing x+y over the whole nonnegative quadrant. Maximizing x+y under x+y ≤ 1 in that quadrant yields an optimal edge. |
| ACT-08 | SIM-M-13 | M11 | Compare enumerated probabilities of at least 4 on one fair die (1/2) and total 2 on two fair dice (1/36). Repeat a seeded batch under AC-12. | Before any trials the observed proportion is undefined. Do not require an observed proportion to equal the theoretical one. |
| ACT-09 | SIM-PH12-04 | P12 | Use a preset with horizontal and vertical components 15 and 20 m/s, g = 10 m/s². At 1.6 s displacement is (24,19.2) m. Exchange components for a second level-ground trial. Ranges are both 60 m, flight times 4 and 3 s. | Start above ground with horizontal motion only. From 5 m at this gravity, stop at 1 s. |
| ACT-10 | SIM-PH-13 | P11 | Mix a 0.05 kg sample at 200 °C with 0.40 kg water at 20 °C using water specific heat 4186 J/(kg·K). For an observed 22.4 °C infer about 453 J/(kg·K). Doubling water mass for the same sample lowers the final temperature. | Equal starting temperatures give zero heat transfer and an indeterminate inferred heat capacity. Reject zero mass. |
| ACT-11 | SIM-PH12-17 | P12 | Compare air and immersed readings for a 0.001 m³, 2 kg object in water of density 1000 kg/m³ at g = 9.8 m/s². Tension falls from 19.6 to 9.8 N. For the coin, air and immersed mass readings of 8.630 and 7.800 g in water at 1.000 g/cm³ give density 10.40 g/cm³. | At 0.5 kg and the same volume, the free object floats half submerged. A string from above cannot provide negative tension. |
| ACT-12 | SIM-CH-15 | C11, P12 | At 1 mol and 300 K with R = 8.314 J/(mol·K), reduce volume from 0.024942 to 0.012471 m³. Pressure rises from 100 to 200 kPa. At constant pressure doubling absolute temperature doubles volume. | Reject zero volume or nonpositive absolute temperature. Label the particle view as schematic. |
| ACT-13 | SIM-CH-04 | C11, P12 | Compare hydrogen transitions 3 → 2 and 2 → 3. Both give about 657 nm using the verified constants. Atomic energy changes sign and photon energy stays positive. | Equal levels produce no line or photon. Explicitly identify the 2 → 1 ultraviolet transition as outside the visible range. |
| ACT-14 | SIM-CH-18 | C11 | With synthetic rate constants 2 and 1 s⁻¹, initial A = 1 and B = 2 mol/L give equal rates. Add 1 mol/L of A. Initial net production of B is 2 mol/(L·s) and B approaches 8/3 mol/L. | For the later observation, use the first reading within 0.001 mol/L of the new limit or any subsequent reading before another intervention. At 3 s after addition B is within 0.001 mol/L of 8/3. Doubling both rate constants preserves that limit. Conserve A+B between additions and reject negative concentrations. |

**Comparison rules.** Counts, IDs, categorical labels and unsupported states must match exactly. For deterministic numerical readouts compare against the independently calculated value rounded to the specified display precision. Allow half a unit of the last shown digit for values rounded in the source. Preserve sufficient digits to distinguish the stated trials. Use the 1 nm textbook comparison allowance for ACT-13 as documented in TASK-005. ACT-14’s 0.001 mol/L bound follows from a remaining difference of (2/3)exp(−9) mol/L at 3 s. Record any model-specific solver tolerance, its derivation and convergence evidence before accepting a numerical approximation.

## 8. Verification records and change control

**Initial status.** All product checks are untested. The table assigns implementation responsibilities for planning. As code and tests land, link their paths and results to these IDs in the [testing guide](../testing/README.md). For FR-14 retain a separate link for every SIM and ACT pair in section 7.2.

| Responsibility | Requirements | Verification |
| --- | --- | --- |
| Catalogue, content loading and recovery | FR-01, FR-11 | AC-01, AC-11, NFR-03, NFR-06 |
| Registration and content validation | FR-02 | AC-02, NFR-09 |
| Controls, model execution and visualization | FR-03, FR-06, FR-07, FR-12, FR-13 | AC-03, AC-06, AC-07, AC-12, AC-13, NFR-02, NFR-04, NFR-05 |
| Guided activities and curriculum information | FR-04, FR-09, FR-10 | AC-04, AC-09, AC-10, NFR-10 |
| Observation table and session lifecycle | FR-05, FR-08 | AC-05, AC-08, NFR-07, NFR-08 |
| Individual models and activity content | FR-14 | AC-14, ACT-01 through ACT-14, NFR-01 |

For each execution record the build, requirement and acceptance IDs, activity, source or test fixture, browser and device, exact inputs, expected result, tolerance, observed result, outcome and evidence location. Use **untested**, **pass**, **fail** or **blocked**. Track AI-assisted page checks, automated model checks, browser workflows and human review separately. A checked source calculation is a reference for future tests.

For delivery, collect AC-01 through AC-14 evidence, all 14 activity results, NFR-01 through NFR-10 measurements and the framework extension change list. Resolve failed checks or document the approved change and affected requirement IDs. The [testing guide](../testing/README.md) describes the testing approach.

The [project vision](../project-vision.md) defines curriculum topic, model, simulation, learning activity and assessment. The [textbook manifest](../curriculum/textbook-manifest.json) identifies the six local sources. The [Grade 12 chemistry report](../curriculum/grade-12/chemistry/extraction-report.md) details the indicator intervals and pH calculations. Changes to the selected backlog, learning modes, data lifetime or measurable targets must update the relevant decision, requirements and acceptance cases together.
