# Interactive refinement and ten additional investigations

See the [Phase 1 activities](phase-one.md) for the extended instruments and textbook comparison exercises. See the [follow-up review](textbook-exploration.md) for the latest exploration controls and textbook checks. The initial verification counts below describe the earlier build.

The [catalogue](../../src/simulations/catalogue.ts) now contains 30 labs. The [14 required investigations](../requirements/srs.md) retain their original acceptance cases. [ACT-15 through ACT-30](additions.md) extend the guest workflow. This is an engineering audit of controls, models and local textbook coverage. Classroom evaluation and independent subject approval remain open.

[Orbit](../design/orbit.png) · [Titration](../design/titration.png) · [Displacement](../design/displacement.png) · [Custom probability event](../design/custom-event.png) · [Circuit comparison](../design/circuit.png)

## How to explore

Use the [graph controls](../architecture/visualization.md#graph-navigation-and-playback) to fit, pan, zoom or expand a plot. Try walking both vectors, tracing a titration curve or scrubbing through a rotation.

Open **Try a challenge** to reveal a goal. Change settings, ask for a hint or try another solution after success. The feedback uses model state. **Pin readings** keeps one reference in the current tab per lab across both modes. Differences use the precision of the displayed readings. **Reuse setup** restores inputs and any custom design, resets time and clears interventions and the current sample. Run the seeded batch again to reproduce it. Recording remains an explicit action. Only guide targets recorded in the current Experiment attempt earn credit.

Dragging a coloured handle changes a real input. The labelled controls provide the keyboard alternative and allow more precise entry. A graph pin is a measurement. Use its named action to apply the point or jump to the indicated time. The applicable slider range and step limit these actions. When handles overlap, separate them with the corresponding fields.

## Audit of the first twenty labs

The Boolean lab established a useful pattern. Students can change a model, observe consequences, compare alternatives and explain a prediction. The initial audit found that many instruments only displayed results and several plots had no way to use a measurement in a new trial. The following changes supplement the reference and challenge features.

| Activity | Limitation found | Interaction to try |
| --- | --- | --- |
| 01 | Reading a graph required a second search on the timeline | Pin a time on either trace and jump there. Catch a descending ball above release. |
| 02 | Adjusting the signed step indirectly moved the point | [Drag both points, enter a custom rule, zoom and compare slopes](custom-expressions.md#secants--tangents--act-02). Playback stops at a nonzero step. |
| 03 | Logarithmic input made a desired pH hard to reproduce | Pin a pH on the scale and apply the corresponding hydronium concentration. |
| 04 | Vector components could only be entered separately | Drag tips with either order and compare component and parallelogram views. |
| 05 | Shifts and sampling required parameter edits | Drag the shift and sample markers. A custom expression can also sample a pinned input. |
| 06 | A histogram concealed movement within a class | Drag any of eight raw observations. Compare mean and spread before crossing a boundary. |
| 07 | Moving a constraint required algebra first | Choose a point for the first boundary. The nearest available whole limit applies. |
| 08 | Only preset winning events were available | Select winning faces or ordered pairs and rescore a sample or its complement. Custom selections stay outside guide credit. |
| 09 | Launch direction and magnitude were separate | Drag the velocity tip on the aiming tool, then run the trajectory. |
| 10 | Water level could only be read | Drag the fill line and reverse heat flow with the temperature controls. |
| 11 | A side view hid the displaced prism | Rotate the tank and compare the wet portion with the measured displaced volume. |
| 12 | Compression and temperature changes were indirect | Pull the piston, choose a point on the curve or inspect the 3D chamber. |
| 13 | Reading levels and choosing a transition were separate tasks | Drag initial and final levels independently and reverse an emission. |
| 14 | A time reading was separate from the intervention controls | Jump to either trace and compare rates before and after a change. |
| 15 | The supply was a passive display | Drag its dial to change the current and match a charge at a different duration. |
| 16 | Reversing bounds usually required a preset | Pull the endpoints past one another and compare integral with geometric area. |
| 17 | Pressure sign had to be inferred from a numeric setting | Move either liquid surface through equilibrium. |
| 18 | Examining a partial sum left the full sequence selected | Pin an index to truncate the sequence there. |
| 19 | The free board already supported equivalent designs, but preset outputs lacked a quick target | Obtain opposite intermediate and final signals. Pin readings to compare settings separately from board equivalence. |
| 20 | A sampled second could only be inspected | Set the end time from the graph and replay a seed for two half-lives. |

## Selection and textbook checks

The [ranked backlog](../curriculum/consolidated/refinement-ranking.md) covers all 104 groups remaining after ACT-20. Three mathematics investigations connect motion of points, matrix columns and simultaneous equations. Four physics investigations expose force thresholds, alternative circuits, displacement and orbital geometry. Three chemistry investigations connect mixtures, dilution and indicator readings. These objectives provide distinct experiments using the available graph, field and observation tools. Electric fields and induction remain promising follow-ups. The two instruments would need additional spatial field representations and sign checks.

The Grade 11 mathematics contents on local PDF pp. 5–8 give section starts and printed pages below. The catalogue uses a different unit sequence. Complex numbers and trigonometric graphs lack matching headings in this edition. Physics and chemistry page pairs below give printed pages followed by local PDF pages. Candidate IDs retain their original group identity even where an investigation covers only part of the proposal.

| Activity | Local textbook evidence | Scope and independent check |
| --- | --- | --- |
| 21 · Plane Transformations | Mathematics 11 §§6.2–6.4, pp. 315, 322, 337 | Translate, reflect in a coordinate axis or rotate around the origin. A positive quarter turn takes (1, 2) to (−2, 1). The triangle keeps area 3. Only a reflection reverses orientation. |
| 22 · Matrix Studio | Mathematics 11 §§3.2, 3.7, 4.1, pp. 137, 192, 209 | The 2 × 2 map accepts decimals. The workbench also handles rectangular matrices and three unknowns. Rows (1, 2) and (3, 4) give determinant −2. The vector (1, −1) maps to (−1, −1). Dependent columns have no inverse. |
| 23 · Linear Systems | Mathematics 11 §§3.5–3.6, pp. 174, 188 | Two nonvertical lines with whole slopes and intercepts. Slopes 1 and −1 with intercepts 1 and 3 meet at (1, 2). Parallel and coincident cases use exact integer tests. |
| 24 · Friction Track | Physics 11 §§4.1–4.2, pp. 112–114 / 118–120 | Horizontal instantaneous model. At 5 kg and static coefficient 0.5, the limit is 24.5 N. A 25 N push with kinetic coefficient 0.4 yields 1.08 m/s². No incline or integration after a stop. |
| 25 · DC Circuit Bench | Physics 11 §6.4, Activity 6.10, pp. 250–252 / 256–258 | Ideal two-resistor series or parallel network. At 12 V with 2 and 4 ohms, total currents are 2 and 9 A respectively. Open switch current is zero. |
| 26 · Hydraulic Press | Physics 12 §3.2, pp. 85–87 / 91–93 | Incompressible liquid without losses or head differences. A 100 N input over 4 cm gives 400 N over 1 cm at four times the area. Each side transfers 4 J. |
| 27 · Planetary Orbits | Physics 12 §2.4, pp. 55–57 / 61–63 | One solar mass, negligible planet mass. At 4 AU semi-major axis the period is 8 years. Equal time sectors have equal swept area. Playback advances mean anomaly at a common presentation rate. Read physical time in years. |
| 28 · Isotope Mixer | Chemistry 11 §1.4.2 Example 1.2, pp. 13–14 / 23–24 | Silver-107 at 51.84% and silver-109 at 48.16% yield 107.868131072 u using the example masses. Only the 100-dot picture rounds the mixture to whole percentages. |
| 29 · Weak Acids & Bases | Chemistry 12 §1.2.2, pp. 22–31 / 30–39 | Positive quadratic root for one weak acid or base at 25 °C. Neglect water autoionisation and nonideal activity. With constant 0.000018, dilution from 0.1 to 0.001 mol/L crosses the five percent criterion. |
| 30 · Titration Bench | Chemistry 12 §§1.5.2–1.5.3, Experiment 1.1, pp. 46–48 / 54–56 | Strong monoprotic acid and strong base at 25 °C. 10 mL of 0.1 mol/L HCl reaches pH 7 at 10 mL of 0.1 mol/L NaOH. One further 0.05 mL drop gives pH above 10. Charge balance includes water. Indicator colours are illustrative. |

## Verification

[Model tests](../../src/simulations/investigations/models.test.ts) use exact checks for discrete outcomes and explicit precision for computed values, including a five-decimal swept-area check by independent numerical integration. [Challenge tests](../../src/simulations/challenges.test.ts) verify an unsolved default and a valid solution for every activity. [Browser checks](../../e2e/refinement.spec.ts) exercise dragging, pinned readings, feedback, custom events, clock jumps, orbital playback and 3D controls. The synthetic swipe uses Chromium's touch protocol. The shared browser suite also exercises Firefox, including taps at 360 CSS pixels. Physical devices, screen readers and classroom use still need separate review.

The production build, formatting, lint and type checks passed. All 121 unit tests passed, including [boundary rendering](../../src/simulations/investigations/bounds.test.ts) for the ten new labs. The production Playwright run passed 255 checks. Firefox skipped the Chromium-specific continuous swipe check. The same swipe passed in Chromium.
