# Unified Virtual Lab project handoff

**Student account extension · DEC-029** — The [student backend](backend.md) adds optional username accounts, single-use recovery codes, cross-device workspaces, personal notebooks, reports and learning checks for all 90 labs. Earlier browser-only storage rules still describe guest sessions. Teacher workflows remain outside this extension.

See the [75-lab refinement audit](experiments/refinement-audit.md) for textbook references, student actions and model limits.

Unified Virtual Lab: An Interactive Simulation Platform for Grade 11–12 Science and Mathematics is a fourth-year software engineering capstone at Adama Science and Technology University, Ethiopia. The team of seven or more is delivering a working browser product and a Software Requirements Specification (SRS). The project lead manages deadlines and team availability. Use the [MVP backlog](experiments/mvp-backlog.md) for the 14 required simulations and guided investigations (DEC-011 and DEC-014).

## Resume work

[ACT-76–90](experiments/workshop.md) adds six physics, six chemistry and three mathematics investigations across three new learning paths.

[ACT-61–75](experiments/frontier.md) adds five labs per subject and three paths through the new material.

[Phase 3](experiments/phase-three.md) adds help beside parameter controls, a revised Ball Trajectory display, favorites, recent visits, 18 learning paths and printable reports. For guests, only starred lab IDs persist in browser storage. Download a report before ending a session.

[Phase 2](experiments/phase-two.md) revisits ACT-31–60 with eight expanded investigations and 22 prediction exercises. The guide includes worked examples, screenshots and model limits.

The catalogue has 90 labs. Read the [ACT-76–90 guide](experiments/workshop.md), the [ACT-61–75 guide](experiments/frontier.md), the [ACT-46–60 review](experiments/studio.md) and the [ACT-31–45 review](experiments/expansion.md) for the latest additions, data sources and limits. The [ranked inventory](curriculum/consolidated/refinement-ranking.md) has 49 groups left. Run the model checks and browser workflows when changing a lab.

The [Phase 1 review](experiments/phase-one.md) covers 23 earlier investigations. The browser tests in [curriculum.spec.ts](../e2e/curriculum.spec.ts) cover all 23. Preserve the distinction between the guided rate experiment and the separate gas model. No scope decision about accounts or backend storage has been made.

See the [seven-lab review](experiments/textbook-exploration.md) for textbook examples, model limits and catalogue views. The changes preserve all 30 routes. Evaluation remains deferred. Run `npm run check` before the production browser suite to refresh the preview build.

The [graph controls and playback guide](architecture/visualization.md#graph-navigation-and-playback) covers the mathematics labs and selected science plots. Keep the graph probe and playback separate from recorded results. The secant approach deliberately edits the signed step.

[Free wiring](experiments/custom-expressions.md#free-wiring) lets students extend the Grade 12 logic circuits, predict outputs and check equivalent designs. [Custom expressions](experiments/custom-expressions.md) are available in Function Families, [Secants & Tangents](experiments/custom-expressions.md#secants--tangents--act-02) and Boolean Networks. See the [ACT-19 reference columns](experiments/custom-expressions.md#textbook-practice) for the new construction and practice activities. The local PDF duplicates the NAND table in Figure 5.33.

TASK-012 adds [five mathematics investigations](testing/mathematics.md). TASK-013 adds [Ball Trajectory](testing/ball-trajectory.md). TASK-014 through TASK-018 add [five physics and chemistry investigations](testing/investigations.md). All 14 core investigations are implemented. TASK-019 adds [trial comparison and keyboard navigation](testing/interface.md). Review its outstanding screen-reader and device checks. [TASK-020 scientific checks](testing/scientific-review.md) cover all 14 activities. Independent subject sign-off remains open. Review the [TASK-021 performance and guest-session results](testing/performance.md). Classroom evaluation is deferred. The current focus is [backlog additions](experiments/additions.md). The second expansion brought the catalogue to 30 labs. See the [interaction audit and ten further investigations](experiments/refinement.md) and the [remaining backlog](curriculum/consolidated/refinement-ranking.md). Review the [graph controls and KaTeX conventions](architecture/visualization.md#interactive-graphs-and-equations) when adding another investigation. The 14 required activities remain the baseline.

Read [current status](project-status.md), the [decision register](decisions/decision-register.md), [roadmap](roadmap.md) and [working SRS](requirements/srs.md). Check Git status and the files relevant to the task. Prefer newer established decisions over historical suggestions. Record unresolved differences for discussion.

Codex collaborates directly with the team on planning, research, design, implementation, testing, deployment and defense. Explain trade-offs, challenge costly assumptions and recommend the next decision. Discuss scope, backlog, stack, persistence, architecture, shared contract changes, deployment and consequential requirement changes with the project lead before implementation. Proceed independently on reversible details within agreed work. Update affected documents and retain rationale in the register. Preserve user changes and source files. Commits and pushes require authorization.

## Product and engineering direction

Read the [architecture records](architecture/README.md) before design or implementation. The first working version runs in the browser without a backend. Offline support is secondary. The [current design](design/README.md) and [contribution guide](../CONTRIBUTING.md) cover the scaffold. Use the [simulation development guide](experiments/developing-a-simulation.md) and [review record](testing/reference-review.md) when adding a module.

Students should be able to investigate a relationship, predict an outcome, vary a parameter and interpret evidence. Teachers may demonstrate activities. Prefer direct access to core learning. Establish an actual persistence or access requirement before adding accounts, servers or a database. See [vision and vocabulary](project-vision.md) and [feature priorities](scope.md).

The working approach pairs free exploration with guided experimentation using the same model. Measure distinct simulations, learning activities and verified curriculum mappings separately. Treat a catalogue group as a proposal that may need narrowing. A single activity can cover only part of a group.

Demonstrate reuse through a complete investigation followed by a contrasting model. Share registration, input validation, reset, observation capture and presentation where justified. A static relationship can respond to input changes without a clock. Time-dependent models must behave consistently across rendering rates. Keep scientific calculations testable outside the UI. Document which extensions fit existing interfaces and what had to change. Prefer lightweight browser execution, keyboard access and testing on representative hardware. Evaluate the team’s existing web and 3D skills alongside bundle cost, licensing and maintenance when comparing stacks.

## Evidence and delivery

DEC-013 superseded the full extraction pilot in DEC-008. The two Claude-assisted working catalogues guide discovery. Follow the [analysis index](curriculum/consolidated/README.md) and inspect relevant pages of the [registered textbooks](curriculum/textbook-manifest.json) on demand. The catalogue inventory is preliminary and potentially incomplete. Preserve original page references and record actual PDF positions and printed labels separately.

For each shortlisted activity, trace the source claim to a learning objective, model, requirements and acceptance tests. Record assumptions, units, valid inputs, constants, edge cases and limitations. Check scientific correctness independently, especially when printed examples disagree. Prefer analytical solutions where suitable. Document numerical accuracy, stochastic seeds and justified tolerances where applicable. Distinguish AI-assisted source checks, automated tests and human review. See [specifications](experiments/README.md) and [testing](testing/README.md).

Maintain the SRS alongside the product. Gather credible research on Ethiopian laboratory access and compare relevant educational platforms before making academic claims. Create original learning materials and record third-party licences and attribution. Retain evidence of model validation, framework reuse, accessibility, performance, deployment, demonstration workflows and known limitations for the defense.
