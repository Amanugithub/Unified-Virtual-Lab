# Mukera Labs

Mukera Labs is an Ethiopian software engineering capstone for Grade 11–12 mathematics, physics and chemistry. Explore 120 interactive labs, run guided experiments and save reports. Mukera Labs starts in light mode. Use the [appearance toggle](docs/design/README.md#mukera-labs) in the header to switch themes. Your browser remembers your choice.

**Student account extension · DEC-029** — The [student backend](docs/backend.md) adds optional username accounts, single-use recovery codes, cross-device workspaces, personal notebooks, reports and learning checks for all 120 labs. Earlier browser-only storage rules still describe guest sessions. Teacher workflows remain outside this extension.

With Node 24 and local PostgreSQL tools installed, run `npm ci --ignore-scripts`, then `npm run api:local` and `npm run dev -- --strictPort` in separate terminals. Open [Sign in](http://localhost:5173/#/student) to create an account.

See the [75-lab refinement audit](docs/experiments/refinement-audit.md) for textbook references, student actions and model limits.

## Current stage

The team has [checked curriculum evidence and calculations](docs/curriculum/consolidated/verification-results.md) for the 14 target simulations and six alternatives. The [Grade 12 chemistry review](docs/curriculum/grade-12/chemistry/README.md) maps all five units. The [MVP backlog](docs/experiments/mvp-backlog.md) defines 14 required investigations. The [SRS](docs/requirements/srs.md) sets acceptance criteria for each investigation. The [architecture proposal](docs/architecture/README.md) covers browser delivery, simulation contracts and rendering. The [current design](docs/design/README.md) uses a single featured scene and a searchable [gallery and compact list](docs/experiments/textbook-exploration.md#finding-an-experiment). The 14 core labs and 106 [additional investigations](docs/experiments/additions.md) bring the catalogue to **120 labs** in Explore and Experiment. [Interactive refinement](docs/experiments/refinement.md) adds draggable apparatus, optional challenges with hints, live comparisons, custom probability events and rotatable volume views. [Interactive graphs](docs/architecture/visualization.md#interactive-graphs-and-equations) support mouse, touch and keyboard inspection. Each lab includes locally rendered KaTeX equations. [Free Fall](docs/design/reference-labs/explore.png) has time controls and synchronized plots. [Secants & Tangents](docs/experiments/custom-expressions.md#secants--tangents--act-02) supports 12 presets, custom functions, draggable points and an animated approach from either side. [pH & Indicators](docs/design/reference-labs/indicators.png) compares temperatures and indicator intervals. The [five mathematics investigations](docs/testing/mathematics.md) cover vectors, functions, distribution, optimization and probability. [Ball Trajectory](docs/design/ball.png) compares flight time, height and range. [Further investigations](docs/testing/investigations.md) cover the remaining physics and chemistry topics. Records stay in memory until cleared, refreshed or the session ends.

[Industrial chemistry](docs/experiments/industrial.md) connects equilibrium, electrolysis, solubility, recycling and materials production through five guided investigations.

[Applied science and everyday decisions](docs/experiments/applied.md) adds investigations in household energy, nuclear reactions, radiation protection, taxation and atom economy.

[Materials and environmental science](docs/experiments/environment.md) adds two polymer investigations and three labs on nitrogen, radiative balance and atmospheric chemistry.

[Mechanics and fluids and molecular and chemical behaviour](docs/experiments/expansion-105.md) cover rotating systems, pressure, bonding and reaction models. [Electronics and energy](docs/experiments/electronics.md) adds Grade 12 investigations in switching, diode applications, rectification, amplification and electrochemistry.

[ACT-76–90](docs/experiments/workshop.md) adds six physics, six chemistry and three mathematics investigations across three new learning paths.

[ACT-61–75](docs/experiments/frontier.md) adds five labs per subject and three paths through the new material.

[Phase 3](docs/experiments/phase-three.md) adds help beside parameter controls, a revised Ball Trajectory display, favorites, recent visits, 24 learning paths and printable reports. Guest work stays in memory. [Phase 7](docs/testing/phase-seven.md) adds an optional download of all 120 labs under Help, plus keyboard shortcuts and 3D rendering improvements. Download a report before ending a session.

[Phase 2](docs/experiments/phase-two.md) revisits ACT-31–60 with eight expanded investigations and 22 prediction exercises. The guide includes worked examples, screenshots and model limits.

The [latest 15 labs](docs/experiments/studio.md) cover rotational mechanics, electronic devices, molecular geometry, water quality, sampling, savings and other topics. See the worked examples and model limits for each investigation.

The [previous 15 labs](docs/experiments/expansion.md) include electric field mapping, rotatable orbitals, cone slicing and a custom two-function editor.

The [Phase 1 curriculum review](docs/experiments/phase-one.md) covers the other 23 labs, including circuit construction, unknown-acid titration, gas equilibrium, linear programming and 15 comparison exercises.

The [textbook exploration review](docs/experiments/textbook-exploration.md) covers the matrix workbench, probability event builder and five further lesson updates.

Students can [compare recorded trials](docs/testing/interface.md) side by side. The [scientific review](docs/testing/scientific-review.md) and [performance, reliability and privacy checks](docs/testing/performance.md) document the tested builds, results and remaining human checks.

[Free wiring](docs/experiments/custom-expressions.md#free-wiring) lets students extend the Grade 12 logic circuits, predict outputs and check equivalent designs. [Custom expressions](docs/experiments/custom-expressions.md) are available in Function Families and Boolean Networks. Grade, parameter and trial selectors share an animated dropdown.

## Run locally

Use Node 24 and npm from the repository root.

```sh
npm ci --ignore-scripts
npm run dev
```

Open the local address printed by Vite. Use `npm run check` for formatting, lint, tests, type checking and the production build. After building, `npm run preview` serves the static files in `dist/`. Guest access needs no API or special route rewrites. See [contribution guidelines](CONTRIBUTING.md) for browser tests and conventions.

## Working in this repository

1. Start with the [project handoff](docs/project-handoff.md). Check [project status](docs/project-status.md), [scope](docs/scope.md) and the [decision register](docs/decisions/decision-register.md) before taking a task.
2. Use the [roadmap](docs/roadmap.md) to coordinate work across subjects. Follow [AGENTS.md](AGENTS.md) and the [curriculum guide](docs/curriculum/README.md) for contributions.
3. Link each substantial change to a requirement, decision or source record. Include evidence and validation results in the review and update project status.

| Location | Purpose |
| --- | --- |
| docs/project-vision.md | Educational goals and vocabulary |
| docs/requirements/ | Software requirements specification (SRS) and acceptance criteria |
| docs/curriculum/, schemas/curriculum/, scripts/ | Textbook inventories, future schemas and extraction utilities |
| references/textbooks/ | Local source PDFs, excluded from Git |
| docs/architecture/, docs/experiments/, docs/testing/ | Technical decisions and framework probes, selected simulation specifications and verification guidance |
