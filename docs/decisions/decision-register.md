# Decision register

| ID | Decision | Status | Rationale or evidence needed |
| --- | --- | --- | --- |
| DEC-001 | Ethiopian Grade 11–12 curriculum | Established | Defines the intended learners and textbook sources. |
| DEC-002 | Mathematics, physics and chemistry | Established | Bounds content to the six available grade-subject combinations. |
| DEC-003 | Browser-based platform | Established | Gives learners a common delivery environment. |
| DEC-004 | Project lead manages scheduling and team availability | Established | The lead updated the original one-month estimate to roughly six weeks and owns scheduling. Work proceeds by milestone. |
| DEC-005 | Hybrid exploration and guided experimentation | Working decision | One simulation can support free investigation and structured evidence collection. |
| DEC-006 | Shared framework with specialized scientific models | Working decision | Reuse controls and analytical tools while preserving model-specific behavior. |
| DEC-007 | Separate curriculum topics, models, simulations and activities | Working decision | Multiple activities and topics may share one simulation. Assessments separately evaluate understanding. |
| DEC-008 | Comprehensive curriculum analysis before simulation selection | Superseded | Originally a working decision. DEC-013 replaces the full extraction and pilot workflow. |
| DEC-009 | Machine-readable JSON and human-readable Markdown curriculum artifacts | Working decision | Support validation and cross-book comparison alongside educator review. |
| DEC-010 | [First-release stack](../architecture/technology.md) | Adopted for TASK-009 | React, strict TypeScript, Vite and React Router support browser-only delivery. Use local Inter and Lucide for typography and consistent symbols. Defer graph libraries to model integration. |
| DEC-011 | [MVP simulation backlog](../experiments/mvp-backlog.md) | Established | Following TASK-005 and the project lead’s delegation of TASK-006, retain all 14 groups with one guided investigation each. Use the supported Grade 12 mapping for linear programming and explicitly illustrative equilibrium rates. Optional additions require a separate decision. |
| DEC-012 | [SRS baseline 1.0](../requirements/srs.md) | Working decision | TASK-007 maps the 14 investigations to acceptance checks. Stakeholder review and measurements on representative devices remain pending. |
| DEC-013 | Reuse the two supplied catalogues and verify claims against registered textbooks | Established | Avoid duplicate extraction. The project lead requested a book-wide Grade 12 chemistry review because the initial analysis only partly covered Units 2–5. |
| DEC-014 | Target 14 distinct simulations using the balanced portfolio | Established | The project lead accepted 14 as the working target. Additional simulations are optional. Count activities and presets separately from simulations. |
| DEC-015 | Guest access and observations held in the running page | Working decision | All 14 investigations and teacher demonstrations fit one session. Keep rows across in-app navigation and reset. Explain loss on refresh and provide an explicit end-session action for shared devices. Revisit if saved progress or cross-device use enters scope. |
| DEC-016 | [Browser-only first version](../architecture/README.md) | Established | The lead agreed to defer a backend and database. Keep future saved progress and assignments separate from guest work. Account for offline use without prioritizing it over core workflows. |
| DEC-017 | [Simulation contracts](../architecture/contracts.md) | Working decision | Use a registry and static, timed and batch execution with shared evidence handling. Validate through contrasting integrations before stabilizing the contracts. |
| DEC-018 | [Visualization strategy](../architecture/visualization.md) | Working decision | The lead supports selective 3D and iterative visual design. Trial gas laws first if beneficial. Preserve accessible 2D measurement and compare multiple design directions before implementation. |
| DEC-019 | [Design and scaffold review](../design/README.md) | Working decision | Following feedback on illustration density, use one featured scene, a searchable list, restrained colours and rounded controls. CSS variables suffice for the shell. The lead authorized work through TASK-009. Live simulation execution begins in TASK-010. |
| DEC-020 | [Reference lab integration](../architecture/contracts.md) | Working decision | TASK-010 uses independent TypeScript models, lazy registration and shared numeric controls. Use native SVG for these linear plots. Revisit chart dependencies when a later lab needs additional capabilities. |
