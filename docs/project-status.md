# Project status

**Simulation expansion** — The catalogue now includes 120 labs across 24 learning paths. [Industrial chemistry](experiments/industrial.md) adds ACT-116–120 and completes the three-phase batch. [Applied science and everyday decisions](experiments/applied.md) adds ACT-111–115. [Materials and environmental science](experiments/environment.md) adds five Grade 12 chemistry investigations, ACT-106–110. The previous 15 cover [mechanics and fluids, molecular and chemical behaviour](experiments/expansion-105.md) and [electronics and energy](experiments/electronics.md).

The [homepage carousel](design/README.md#e--catalogue-and-workspace) now rotates through 18 featured labs with replayable animations and static reduced-motion views.

**[Mukera Labs](design/README.md#mukera-labs)** — The new identity appears in the header, startup screen, favicon, page titles, reports and API documentation. The header switches between light and dark themes throughout the platform, including offline labs. Previous project names in the original requirements and historical records refer to the same project.

**[Phase 7 · Performance and accessibility](testing/phase-seven.md)** — Help offers an optional offline download for all 120 labs. Keyboard shortcuts reach search, lab sections and camera controls. Student pages load on demand and offscreen models pause.

**[Phase 6 · Intelligent learning](experiments/phase-six.md)** — All 120 labs offer Orbit practice with model-based predictions, feedback and hands-on checks. The library recommends a next step from practice, guided work and available account results. Practice is session-only.

**[Phase 5 · Interaction and curriculum audit](experiments/phase-five.md)** — All 90 labs have a recorded interaction and parameter-limit checks. Mobile diagrams can enlarge locally. Students can scrub cart collisions, choose binomial coefficients, compare hand-picked samples and classify materials by conductivity.

**[Hydraulic Press](design/README.md#hydraulic-press)** — Drag either piston or play a stroke to compare force and travel. Example 3.8 adds a car platform and lift meter.

**[Navigation and playback](design/README.md#navigation-paths-and-playback)** — The responsive header keeps Help within reach. All 18 learning paths have illustrated previews and search. Playback controls stay above the scene as students scroll through plots.

**Phase 4 · Personality** — Twelve illustrated labs across [the original series](design/featured-labs.png) and [six new scenes](design/featured-labs-2.png) rotate across visits. [Subject cues](design/README.md#voice-and-subject-cues) add distinct motion and feedback to physics, chemistry and mathematics. [Orbit’s expressions](design/README.md#orbit-in-the-lab) react to challenges, hints and trial recordings. Select Orbit in **My discoveries** to say hello.

**Learning rewards** · [My discoveries](design/README.md#learning-rewards) connects all 120 labs to illustrated observation cards, twelve achievement badges and three subject mastery emblems. Guest collections last for the session. Student accounts reuse synced workspaces, notebook entries and server checks.

**Student account extension · DEC-029** — The [student backend](backend.md) adds optional username accounts, single-use recovery codes, cross-device workspaces, personal notebooks, reports and learning checks for all 120 labs. Earlier browser-only storage rules still describe guest sessions. Teacher workflows remain outside this extension.

See the [75-lab refinement audit](experiments/refinement-audit.md) for textbook references, student actions and model limits.

UVL is an ASTU browser-based mathematics, physics and chemistry capstone for Ethiopian Grades 11–12. DEC-011 establishes the 14-simulation MVP backlog. The SRS is a working baseline. All 14 core investigations and 76 [additional labs](experiments/additions.md) are live in both modes. See the [handoff](project-handoff.md).

The [visual refinement](design/README.md#interaction-and-motion) adds camera orientation guides, frame-based playback, redesigned parameter help and a revised library. [Preview the catalogue](design/refinement/home.jpg) and [inspect the 3D view](design/refinement/orientation.jpg).

[ACT-76–90](experiments/workshop.md) adds six physics, six chemistry and three mathematics investigations across three new learning paths.

[ACT-61–75](experiments/frontier.md) adds five labs per subject and three paths through the new material.

[Phase 3](experiments/phase-three.md) adds help beside parameter controls, a revised Ball Trajectory display, favorites, recent visits, 18 learning paths and printable reports. For guests, only starred lab IDs persist in browser storage. Download a report before ending a session.

[Phase 2](experiments/phase-two.md) revisits ACT-31–60 with eight expanded investigations and 22 prediction exercises. The guide includes worked examples, screenshots and model limits.

The [previous expansion](experiments/studio.md) adds five investigations per subject after [ACT-31–45](experiments/expansion.md). All 120 labs support guest exploration and guided experiments. Complex Plane and Triangle Solver are extensions, as are selected activities within other labs. The [ranking](curriculum/consolidated/refinement-ranking.md) records the reserve groups before this expansion.

[Phase 1](experiments/phase-one.md) reviewed the remaining 23 catalogue entries against selected textbook activities. Eight labs have deeper investigations and fifteen have new comparison exercises. The hydraulic press now accommodates the full car lift problem. This completed targeted coverage of the first 30 labs. Human evaluation remains deferred.

The [textbook review](experiments/textbook-exploration.md) extends seven investigations. Students can combine events, replay trials, manipulate matrices and compare solution methods. The catalogue offers animated previews, activity groups, subject and grade groups, alphabetical ordering and a compact list.

[Free wiring](experiments/custom-expressions.md#free-wiring) lets students extend the Grade 12 logic circuits, predict outputs and check equivalent designs. [Custom expressions](experiments/custom-expressions.md) are available in Function Families, [Secants & Tangents](experiments/custom-expressions.md#secants--tangents--act-02) and Boolean Networks. Boolean Networks includes gate symbols, four textbook circuits, three construction challenges and [six practice activities](experiments/custom-expressions.md#textbook-practice). Grade, parameter and trial selectors share an animated dropdown.

[Graph navigation and playback](architecture/visualization.md#graph-navigation-and-playback) initially covered 11 mathematics labs and ten science labs including Friction Track and Planetary Orbits. Ball Trajectory includes an optional height graph linked to flight time.

## Completed

TASK-001 registered six textbooks and established the planning documents. TASK-002 imported 171 preliminary simulation candidates from two AI-assisted catalogues. TASK-003 mapped them to 124 proposed groups and identified shared tools, domain models and review risks. TASK-004 scored all groups and compared portfolios of 10, 14 and 20 distinct investigations. The [balanced portfolio](curriculum/consolidated/release-portfolios.md) provided the selected groups. Further simulations are optional.

## TASK-005 · Targeted review complete

The [Grade 12 chemistry review](curriculum/grade-12/chemistry/README.md) covers all five units and maps 34 candidate topics to the local PDF. The [evidence report](curriculum/grade-12/chemistry/extraction-report.md) includes source checks and calculated examples for pH and indicator transitions, plus discrepancies across the book. Only that pH group currently counts toward the 14 from Grade 12 chemistry.

The [verification results](curriculum/consolidated/verification-results.md) cover the 14 selected groups and six alternatives. Thirty of the balanced portfolio’s 31 original candidate links have local topic evidence. Grade 11 mathematics has eight units. Credit linear programming and the reserve logic investigation to Grade 12 mathematics and Grade 12 physics respectively. Preserve the original catalogue IDs.

## TASK-006 · Backlog established

The [MVP backlog](experiments/mvp-backlog.md) defines 14 simulations and 14 guided investigations, with acceptance examples and scope boundaries. Linear programming is Grade 12 only. The statistics activity compares raw and grouped data. Dynamic equilibrium uses synthetic rates. Electrolysis and area accumulation are optional additions.

## TASK-007 · Requirements baseline complete

The [SRS](requirements/srs.md) defines 14 functional requirements, 10 quality requirements and acceptance cases for all 14 investigations. DEC-012 and DEC-015 record working decisions. Guest learners and teachers share a workflow. Observations survive reset and in-app navigation until cleared or the page session ends. Stakeholder review, device measurements and full acceptance tests remain outstanding.

## TASK-008A–D · Architecture and technical evaluation complete

The [architecture records](architecture/README.md) cover the stack, browser-only release, extension points and views for all 14 investigations. Strict TypeScript examples passed for timed, static and seeded batch models, row isolation and registry checks. The [library probes](architecture/technology.md) measured isolated imports and tested an explicitly segmented graph in headless Chromium. See TASK-009 for initial bundle and integration checks. Device benchmarking remains open.

## TASK-008E–G · Design and readiness complete

The [design review](design/README.md) records the catalogue iterations, professional rounded layout, learning modes and readiness decision. Use the current shell for design review. Earlier explorations remain reference material.

## TASK-009 · Application scaffold complete

The [React and TypeScript shell](../src/app/App.tsx) serves all 14 entries with search, grade and subject filters, objective pages and a Free Fall workspace preview. That checkpoint used example data only. The [verification log](testing/README.md) records clean local build and browser results. CI is configured and has yet to run remotely.

## TASK-010 · Three reference investigations implemented

ACT-01, ACT-02 and ACT-03 run in Explore and Experiment. The [integration record](architecture/contracts.md) describes shared controls, session data, lazy registration, time sampling and capture. The [verification record](testing/reference-labs.md) covers reference calculations, browser checks and outstanding release criteria.

## TASK-011 · Engineering review complete

The [review record](testing/reference-review.md) covers all three reference labs, guided evidence, keyboard recovery and local regression tests. Use the [simulation development guide](experiments/developing-a-simulation.md) for new modules. Classroom evaluation and independent scientific review remain open.

## TASK-012 · Mathematics implemented

[ACT-04 through ACT-08](testing/mathematics.md) add planar vectors, function families, distribution and spread, graphical linear programming and seeded probability.

## TASK-013 · Ball Trajectory

[ACT-09](testing/ball-trajectory.md) links a measured flight path to the time probe and velocity components. The guided comparison overlays two recorded flights.

## Decisions and open evidence

The project lead owns scheduling and team availability. DEC-010 records the scaffold stack. DEC-019 records the visual direction. DEC-016 establishes the delivery boundary. See the [decision register](decisions/decision-register.md).

The catalogue importer and schema checks passed. The 171 candidates partition into 124 groups. Topic placement, model checks and independent human review are separate milestones. Human review and named textbook editions remain open. The SRS cites local laboratory-access evidence. Broader claims require additional research.

## Interaction polish after TASK-011

The catalogue and all three reference labs now include [interaction feedback](design/README.md#interaction-and-motion). Keyboard replay and reduced motion have browser coverage in `e2e/motion.spec.ts`.

## TASK-014 · Calorimetry

[ACT-10](testing/investigations.md) is live in Explore and Experiment.

## TASK-015 · Buoyancy

[ACT-11](testing/investigations.md) is live in Explore and Experiment.

## TASK-016 · Gas Laws

[ACT-12](testing/investigations.md) is live in Explore and Experiment.

## TASK-017 · Hydrogen Spectra

[ACT-13](testing/investigations.md) is live in Explore and Experiment.

## TASK-018 · Dynamic Equilibrium

[ACT-14](testing/investigations.md) is live in Explore and Experiment.

## TASK-019 · Interface and accessibility

All 14 investigations now support [trial comparison](design/README.md#task-019--comparing-observations). Guided navigation returns focus to the current instruction and completion message. [Keyboard, zoom and accessibility checks](testing/interface.md) passed the automated workflows. Human screen-reader and physical device checks remain open.

## TASK-020 · Scientific review

[Reference calculations and boundary checks](testing/scientific-review.md) passed for all 14 activities. The review corrected numerical edge cases in free fall, derivatives, calorimetry and buoyancy, clarified pH rounding and fixed vector guide credit. Independent human subject review remains open.

## TASK-021 · Performance, reliability and privacy

[Production measurements and guest-session checks](testing/performance.md) cover cold loads, edits, ordered retention, retry, session end and storage. Physical school devices remain unverified. Classroom evaluation is deferred. Current work focuses on adding investigations from the verified candidate backlog.
## Interactive refinement and second expansion

The [interaction audit](experiments/refinement.md) covers the first 20 labs. Ten additional investigations bring the total to 30 with a challenge and live comparison in each. At this stage 94 groups remained in reserve. The original 14 acceptance cases remain in force. No backend, evaluation or new runtime dependency was added.
