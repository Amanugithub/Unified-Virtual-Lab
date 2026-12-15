# Simulation Topic Catalogue — Grade 11 Mathematics, Physics and Chemistry

*Virtual Lab Platform capstone project (ASTU). Working catalogue v0.1, December 2026. Covers the three Grade 11 student textbooks supplied so far (Mathematics, Physics, Chemistry). Grade 12 books are to be added later in exactly the same format.*

---

## 1. Purpose and how to use this document

This catalogue lists the topics in the Ethiopian Grade 11 Mathematics, Physics and Chemistry student textbooks that benefit from an interactive demonstration, a simulation or a virtual-lab experiment. For each topic it says what to simulate, which controls the student gets, how it can be computed, what the result should look like, how to test it, and where it appears in the textbook.

It is a **starting point, not a final specification**. Every book reference below must be verified against the actual textbook before the topic is implemented. If this catalogue and the book disagree, **the book wins** — record the correction in a changelog.

- **Intended readers:** the coding agent (Astra/Codex) that will implement the platform and the team members who will own simulation packs.
- **Platform context:** one unified, offline-capable web platform for natural-science and social-science students (Mathematics, Physics, Chemistry; Grades 11–12). Notes and practice questions are supplementary; the virtual labs are the core.
- **What this document is not:** it does not reproduce textbook text or figures. All simulations must be built from scratch with original visuals. Do not copy code or assets from existing simulation libraries (the Physics book itself links to PhET simulations in three places; PhET is a benchmark to compare against, not something to copy).

## 2. Source books and citation conventions

**MATH — Mathematics, Student Textbook, Grade 11** (480 PDF pages; scanned images, no text layer).
Units: 1 Further on Relations and Functions · 2 Rational Expressions and Rational Functions · 3 Straight Line and Conic Sections (unit title to be confirmed; contents are §3.1 Straight line, §3.2 Conic sections) · 4 Mathematical Reasoning · 5 Statistics and Probability · 6 Matrices and Determinants · 7 The Set of Complex Numbers · 8 Vectors and Transformation of the Plane (**natural science students only**) · 9 Further on Trigonometric Functions (**natural science only**) · 10 Introduction to Linear Programming (**social science only**) · 11 Mathematical Applications in Business (**social science only**). Units 1–7 are common to both tracks.

**PHYS — Physics, Student Textbook, Grade 11** (2023 edition; 338 PDF pages; text layer partly corrupted).
Units: 1 Physics and Human Society (no simulations needed) · 2 Vectors · 3 Motion in One and Two Dimensions · 4 Dynamics · 5 Heat Conduction and Calorimetry · 6 Electrostatics and Electric Circuit · 7 Nuclear Physics.

**CHEM — Chemistry, Student Textbook, Grade 11** (2023 edition; about 343 PDF pages; mostly clean text).
Units: 1 Atomic Structure and Periodic Properties of the Elements · 2 Chemical Bonding · 3 Physical States of Matter · 4 Chemical Kinetics · 5 Chemical Equilibrium · 6 Some Important Oxygen-Containing Organic Compounds.

**Page numbers.** All page numbers are *printed* page numbers unless prefixed with PDF. Offsets: MATH printed = PDF − 6; PHYS printed = PDF − 6; CHEM printed = PDF − 10.

**Evidence tags used in "Book refs":**
- (TOC) taken from the book's table of contents.
- (Act n.m) / (Exp n.m) a numbered Activity or Experiment in the book, with its page.
- (head) a heading seen in the body text.
- (KW) located by keyword search; treat as approximate (±2 pages) and verify.

**How the extraction was done and its limits.** The Mathematics PDF is scanned, so all of it was read through OCR. The Physics PDF has a damaged text layer, so it was also OCR'd. Chemistry is mostly clean text; about 75 pages were OCR'd. Figures, diagrams, worked examples and end-of-unit exercises were **not** reviewed one by one. OCR errors, missing headings and shifted page numbers are possible. Section start pages come from the tables of contents and are reliable to a page or two; sub-topic pages marked (KW) are less reliable.

## 3. Priority, effort and archetype definitions

**Priority**
- **P0 — engine reference.** The first simulation to build for an archetype, to prove the engine and set the pattern for the rest.
- **P1 — core.** High teaching value (hard to see in a static book, or the real lab is impractical) and strong curriculum weight.
- **P2 — valuable.** Build if capacity allows; often stepper/calculator style or lower marginal value.
- **P3 — optional.** Low simulation value or only marginally interactive.

**Effort** (relative, assuming the archetype engine already exists): **S** one view, few controls · **M** several linked views or a non-trivial solver · **L** 3D, a physics/chemistry solver with validation, or a heavy rule base.

**Archetypes (engine families).** Many simulations share one engine; this is the basis of the platform's "unified" claim.
- **CE — Curve and Function Explorer:** 2D plots driven by parameter sliders, with sampling, asymptote handling and property panels.
- **GC — 2D Geometry Canvas:** draggable points, vectors, shapes, transformations, complex plane.
- **DR — Data and Randomness engine:** datasets, histograms, seeded random experiments, Monte-Carlo runs.
- **LS — Linear Systems and Matrices:** exact (fraction) matrix operations, elimination steppers, 2D/3D geometric view.
- **SY — Symbolic/Step engine:** truth tables, algebra steppers, rule checkers.
- **MS — Mechanics Sandbox:** 1D/2D kinematics and rigid-body dynamics with a fixed-step integrator, forces, friction, collisions.
- **FC — Field and Circuit solvers:** electric field/potential superposition and DC circuit solving (nodal analysis).
- **TH — Thermal model:** conduction, calorimetry energy accounting, phase-change curves.
- **PS — Particle and Stochastic system:** many-particle simulations (gas, kinetics, equilibrium, nuclear decay, chain reactions).
- **MV — 3D Molecular/Orbital/Crystal viewer:** 3D structures, orbitals, lattices, VSEPR shapes.
- **WB — Virtual Wet-lab Bench:** apparatus and reagents, step-by-step protocols, measurement noise, scripted observations.

**Common requirements for every simulation** (platform-level, not repeated in each entry)
1. **Explore mode** (free manipulation), **Guided mode** (steps that follow the book's Activity), **Measure mode** (realistic instruments with reading error, repeated trials, data table export for lab-type items), and **Check mode** (auto-checkable questions).
2. Real-time response to parameter changes (target under 16 ms per frame on a low-end phone); deterministic results from a seed where randomness is used.
3. Units always displayed; sensible parameter ranges with clamping; a Reset button; shareable state.
4. Works offline; keyboard-accessible controls; all text externalised for translation (English first; Amharic and Afaan Oromo later).
5. Each simulation exposes its **assessment hooks** (the quantities and checkpoints a grader can inspect).

## 4. Entry template

Each entry has: **ID and title**, **Priority · Effort · Archetype**, then **Book refs · Concept / why interactive · Simulate / show · Controls · Method · Expected outcome · Validation · Assessment hooks · Links** (to related entries). IDs: M-xx (Mathematics), PH-xx (Physics), CH-xx (Chemistry).

## 4a. Entry index

One row per entry (generated from the entries below). 72 entries in total.

| ID | Title | Priority | Effort | Archetype |
|---|---|---|---|---|
| M-01 | Function Family Explorer | P0 | M | CE |
| M-02 | Inverse Function Mirror | P1 | M | CE |
| M-03 | Function Operations Lab (classification and composition) | P2 | M | CE (with SY for symbolic composition) |
| M-04 | Rational Function Grapher | P1 | M | CE |
| M-05 | Rational Algebra Stepper | P2 | M (depends on a small symbolic engine) | SY |
| M-06 | Line and Distance Explorer | P1 | S–M | GC |
| M-07 | Conic Explorer | P1 | L | CE (with GC for the locus view) |
| M-08 | Cone Slicing 3D Demonstration | P1 | L | MV (3D) with CE view |
| M-09 | Logic Lab | P2 | S–M | SY |
| M-10 | Grouped Data and Charts Builder | P1 | M | DR |
| M-11 | Central Tendency and Dispersion Explorer | P1 | M | DR |
| M-12 | Counting and Binomial Lab | P1 | M | DR (exact integer arithmetic) |
| M-13 | Probability Experiment Lab | P0 | M | DR |
| M-14 | Matrix Lab | P2 | M | LS |
| M-15 | Linear Systems Visualizer and Solver | P1 | L | LS |
| M-16 | Complex Plane Lab | P1 | M | GC |
| M-17 | Vector Lab (2D, optional 3D) | P0 | M | GC |
| M-18 | Vectors with Lines and Circles | P2 | M | GC |
| M-19 | Plane Transformation Studio | P1 | M | GC |
| M-20 | Unit Circle and Trigonometric Graph Linker (with reciprocal functions) | P1 | M | CE (with GC) |
| M-21 | Inverse Trigonometric Functions Explorer | P1 | M | CE |
| M-22 | Trigonometric Graph Transformer | P1 | S–M | CE |
| M-23 | Trigonometric Equation Grapher | P1 | M | CE |
| M-24 | Triangle Solver (sine and cosine rules) | P2 | M | GC |
| M-25 | Simple Harmonic Motion and Refraction (trigonometric applications) | P1 | M | CE (with MS) |
| M-26 | Feasible Region and Linear Programming Optimizer | P1 | M | GC (with LS) |
| M-27 | Business Mathematics Calculators | P3 | S | CE |
| PH-01 | Vector Addition and Resolution Lab | P1 | M | GC (shares code with M-17) |
| PH-02 | Vector Products (dot and cross) | P2 | M | GC (3D view via MV) |
| PH-03 | One-Dimensional Kinematics Lab | P0 | M | MS |
| PH-04 | Free-Fall Lab | P1 | M | MS |
| PH-05 | Uniform Circular Motion | P1 | M | MS |
| PH-06 | Newton's Laws Force Sandbox | P1 | M–L | MS |
| PH-07 | Friction and Inclined Plane Lab | P1 | M | MS |
| PH-08 | Equilibrium of Concurrent Forces | P2 | S–M | MS (with LS for the solve) |
| PH-09 | Work, Energy and Power Lab | P1 | M | MS |
| PH-10 | Mechanical Energy Conservation Explorer | P1 | M | MS |
| PH-11 | Impulse, Momentum and Collisions Lab | P1 | M | MS |
| PH-12 | Heat Transfer Mechanisms | P2 | M | TH |
| PH-13 | Specific Heat and Calorimetry Lab | P1 | M | TH |
| PH-14 | Thermal Expansion | P2 | S–M | TH |
| PH-15 | Phase Change and Latent Heat | P1 | M | TH (with PS particle view) |
| PH-16 | Coulomb's Law Lab | P1 | M | FC |
| PH-17 | Electric Field and Potential Mapper | P1 | L | FC |
| PH-18 | DC Circuit Builder | P0 | L | FC |
| PH-19 | Capacitor Lab | P2 | M | FC |
| PH-20 | Household Circuit Components (resistor colour code, lamp efficiency) | P3 | S | FC |
| PH-21 | Nucleus Builder and Binding Energy | P2 | M | PS (static view) / CE chart |
| PH-22 | Radioactive Decay and Half-Life Lab | P1 | M | PS |
| PH-23 | Nuclear Reactions and Mass–Energy | P1 | M | PS |
| PH-24 | Radiation Safety (time, distance, shielding) | P2 | S | PS / CE |
| CH-01 | Cathode-Ray Tube and Rutherford Scattering | P1 | M | PS (with CE plots) |
| CH-02 | Isotopes and Average Atomic Mass | P2 | S | CE |
| CH-03 | Electromagnetic Radiation and the Photoelectric Effect | P1 | M | CE |
| CH-04 | Atomic Spectra and the Bohr Hydrogen Model | P1 | M | CE |
| CH-05 | Quantum Numbers and Orbital Shapes | P2 | L | MV |
| CH-06 | Electron Configuration Builder | P1 | S–M | CE (diagram view) |
| CH-07 | Periodic Table and Periodic Trends Explorer | P1 | M | CE |
| CH-08 | Ionic Bonding and Properties Lab | P1 | M | WB (with GC) |
| CH-09 | Lewis Structures and Molecular Geometry (VSEPR) | P1 | L | MV |
| CH-10 | Intermolecular Forces and Covalent Compound Properties | P2 | M | WB (with PS view) |
| CH-11 | Metallic Bonding (electron-sea model) | P3 | S | PS |
| CH-12 | Hybridization (Valence Bond Theory) Visualizer | P1 | L | MV |
| CH-13 | Molecular Orbital Diagram Builder | P2 | M | CE (diagram view) |
| CH-14 | Crystal Structures and Unit Cells | P2 | L | MV |
| CH-15 | Gas Laws Particle Simulator | P0 | L | PS |
| CH-16 | Liquids: Vapor Pressure, Boiling and Energy Changes | P1 | M | PS |
| CH-17 | Reaction Rate Lab and Collision Theory | P1 | L | PS (with WB) |
| CH-18 | Chemical Equilibrium Simulator and Le Chatelier's Principle | P1 | L | PS |
| CH-19 | Equilibrium Constant Solver (ICE tables) and Industrial Equilibria | P2 | M | SY |
| CH-20 | Organic Molecule Builder and IUPAC Naming Trainer | P2 | L | MV (with SY) |
| CH-21 | Organic Reactions and Preparations Virtual Lab | P2 | M | WB |

---

## 5. Mathematics catalogue (Grade 11)

### M-01 Function Family Explorer
**Priority:** P0 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH Unit 1 §1.2 *Some additional types of functions* (TOC). Revision on functions p.9 (Act 1.3); exponential and logarithmic functions p.10 (head); power functions pp.11–15 (KW); absolute value (Act 1.6, p.15 — absolute value of numbers; the dedicated absolute-value-function section was not found by OCR, verify around pp.15–17); signum p.18 (KW); greatest integer pp.19–20 (KW).
- **Concept / why interactive:** how a function family changes shape with its parameters (symmetry, domain, range, continuity). Static graphs hide the morphing.
- **Simulate / show:** one explorer with a family selector: power y = a·xⁿ (n even, odd, negative, fractional), absolute value y = a|x − h| + k, signum, greatest integer (floor), exponential y = a·bˣ, logarithm y = log_b x. A property panel shows domain, range, intercepts, even/odd symmetry, monotonicity and discontinuities. A draggable probe point shows coordinates; a value table updates live; a second function can be overlaid for comparison.
- **Controls:** n ∈ {−5…5} plus 1/2, 1/3, 2/3; a ∈ [−5, 5]; h, k ∈ [−10, 10]; base b ∈ (0.1, 10]; probe x; toggles for symmetry axis, table, overlay.
- **Method:** adaptive sampling (≥500 points); break the polyline at jumps and poles; draw open/closed circles at floor and signum jumps; classify properties from the parameter case (closed-form rules).
- **Expected outcome:** changing n morphs the curve and updates statements such as "even function, symmetric about the y-axis, domain all reals". The floor function shows a staircase with correct open/closed endpoints.
- **Validation:** sampled values equal closed-form values; the property classifier is checked on a parameter grid (about 200 cases) against symbolic truth; endpoint rendering at integers.
- **Assessment hooks:** "Which n makes the graph pass through (−1, 1) and (1, −1)?"; "state the range of y = −2|x − 3| + 1"; value-reading questions.
- **Links:** M-02, M-03, M-20, M-22.

### M-02 Inverse Function Mirror
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH Unit 1 §1.1 *Revision on relations* and §1.5 *Inverse functions and their graphs* (TOC), pp.31–36 (KW). Act 1.14 (p.33): reflect the graph of f in the line y = x. One-to-one functions and horizontal line test pp.21–27 (KW). The unit opener (p.2, Figure 1.1) asks the student to express r as a function of the volume of a cone.
- **Concept / why interactive:** the inverse is the reflection of f in y = x; only one-to-one functions have inverse functions; restricting the domain repairs the failure.
- **Simulate / show:** choose f (linear, quadratic, cubic, exponential, rational, restricted trig); plot f, the line y = x and the inverse relation. A draggable point P on f shows its mirror P′ with swapped coordinates. A horizontal line sweeps the graph for the horizontal line test. Domain endpoints can be restricted until f becomes one-to-one, and then f⁻¹ turns solid (a function) instead of dashed (just a relation). A check shows f(f⁻¹(x)) = x.
- **Controls:** preset and parameters; domain endpoints; horizontal-line height; toggle "show inverse relation".
- **Method:** the inverse relation is the set of points (y, x), plotted parametrically. Injectivity is tested numerically from monotone intervals (derivative sign changes); the tool suggests maximal invertible intervals.
- **Expected outcome:** y = x² shows a sideways parabola that fails the vertical line test; restricting to x ≥ 0 gives y = √x.
- **Validation:** |f(f⁻¹(x)) − x| < 1e-9 on valid domains; symmetry about y = x; injectivity detection on known functions.
- **Assessment hooks:** restrict the domain so f is invertible; give f⁻¹(x); compute f⁻¹(3).
- **Links:** M-03, M-21, M-19.

### M-03 Function Operations Lab (classification and composition)
**Priority:** P2 · **Effort:** M · **Archetype:** CE (with SY for symbolic composition)
- **Book refs:** MATH Unit 1 §1.3 *Classification of functions* (TOC) pp.21–27 (KW; horizontal line test pp.22–23) and §1.4 *Composition of functions* (TOC) pp.27–36 (KW).
- **Concept / why interactive:** one-to-one, onto and bijective mappings; f∘g versus g∘f; domains of composites.
- **Simulate / show:** (1) arrow diagram between two finite sets where the student draws arrows and the tool classifies the mapping (one-to-one / onto / bijective / not a function); (2) a function-machine pipeline: input x passes through g then f with intermediate values shown; the composite expression and its domain are displayed; f∘g and g∘f graphs overlaid.
- **Controls:** set editor with drag-to-connect arrows; function presets; x slider.
- **Method:** injective/surjective by counting arrows per element; composite domain = {x ∈ dom g : g(x) ∈ dom f}; symbolic composition for polynomial/rational/power forms through a small expression tree, numeric table otherwise.
- **Expected outcome:** the student sees that f∘g ≠ g∘f in general, and which values drop out of the composite domain.
- **Validation:** composite value equals direct evaluation at random points; classification checked on all small mappings.
- **Assessment hooks:** "find (f∘g)(2)"; "is this mapping onto?".
- **Links:** M-02.

### M-04 Rational Function Grapher
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH Unit 2 §2.3 *Rational functions and their graphs* (TOC) pp.54–66: Rational Functions p.54 (head), Graphs of Rational Functions p.59 (head); Act 2.8 (p.54), 2.9 (p.55), 2.10 (p.58), 2.11 (p.64, solve using the graphs drawn in Example 6); asymptotes pp.56–65 (KW: vertical, horizontal, oblique); domain Act 2.1 (p.38).
- **Concept / why interactive:** asymptotes, holes and sign changes follow from the factors; students rarely connect algebra and graph.
- **Simulate / show:** f(x) = P(x)/Q(x) in factored form. The tool shows zeros, vertical asymptotes, holes (common factors), the horizontal or oblique asymptote (by degree comparison; long division for oblique), intercepts, a sign chart, and end behaviour. A trace point approaches an asymptote with arrows showing f → ±∞.
- **Controls:** up to four numerator and four denominator roots, leading constant a, a "cancel factor" slider that creates a hole, zoom and pan.
- **Method:** factored representation (no root finding); degree rules for asymptotes; polynomial long division; sign chart from test points; clip |y| above a limit and break lines at poles.
- **Expected outcome:** a label such as "vertical asymptotes x = −1 and x = 2; horizontal asymptote y = 1; hole at (3, 0.5)" that matches the book's worked examples.
- **Validation:** textbook examples as test vectors; numeric limit checks f(x ± 1e-6).
- **Assessment hooks:** Act 2.8–2.11 style: identify function type, find domain, asymptotes, solve f(x) > 0 from the sign chart.
- **Links:** M-05, M-01.

### M-05 Rational Algebra Stepper
**Priority:** P2 · **Effort:** M (depends on a small symbolic engine) · **Archetype:** SY
- **Book refs:** MATH Unit 2 §2.1 *Simplification of rational expressions* (TOC) pp.37–49: fundamental property of fractions p.40 (head), operations p.42 (head), decomposition p.46 (head); Act 2.1–2.6 (pp.38–47). §2.2 *Rational equations* pp.49–53 (TOC), Act 2.7 (p.51: state the universal set, solve).
- **Concept / why interactive:** the *reason* for each step (factor, cancel, find LCD, exclude values) matters more than the answer.
- **Simulate / show:** step-by-step simplifier with a named rule at each step and the restrictions stated ("x ≠ 2"); addition and subtraction with LCD; multiplication and division; partial-fraction decomposition (linear, repeated, irreducible quadratic) with the coefficient system displayed; a rational-equation solver that lists excluded values and flags extraneous roots, with an optional graph check (intersection of left and right sides).
- **Controls:** structured expression input, reveal-next-step, hint.
- **Method:** polynomial arithmetic with rational coefficients; integer factorisation up to degree 4; use a small CAS library or restrict to templates if the symbolic engine proves too costly.
- **Expected outcome:** each step annotated with its rule; the final answer states its domain.
- **Validation:** simplified and original expressions agree at random points outside poles; recombining partial fractions reproduces the original.
- **Assessment hooks:** the student enters the next step and the checker validates it.
- **Links:** M-04, CH-19.

### M-06 Line and Distance Explorer
**Priority:** P1 · **Effort:** S–M · **Archetype:** GC
- **Book refs:** MATH Unit 3 §3.1 *Straight line* (TOC) pp.67–76; Coordinate Plane p.70 (head); Act 3.1 (p.69: line through two points), 3.2 (p.71: angle of two intersecting lines), 3.3 (p.73: distance from a point to a line); angle of inclination p.71 (KW); perpendicular distance pp.73, 80–81 (KW).
- **Concept / why interactive:** slope, inclination angle, parallel and perpendicular conditions and point–line distance become measurable by dragging.
- **Simulate / show:** two draggable points define a line with its slope, inclination θ (tan θ = m) and all equation forms. Parallel and perpendicular modes show the conditions m₁ = m₂ and m₁m₂ = −1. A second line gives the angle between lines. A draggable point P shows the foot of the perpendicular, a right-angle marker and d = |Ax₀ + By₀ + C| / √(A² + B²).
- **Controls:** drag points, numeric entry, snap to grid, add second line.
- **Method:** analytic geometry; the general form handles vertical lines.
- **Expected outcome:** the displayed formula value equals the measured length of the perpendicular segment.
- **Validation:** formula versus geometric projection (1e-9); vertical and horizontal edge cases.
- **Assessment hooks:** Act 3.1–3.3.
- **Links:** M-07, M-18.

### M-07 Conic Explorer
**Priority:** P1 · **Effort:** L · **Archetype:** CE (with GC for the locus view)
- **Book refs:** MATH Unit 3 §3.2 *Conic sections* (TOC), pp.77–112. Apollonius of Perga p.68 (head). Locus definitions pp.77–78 (Act 3.4, p.78; Definition 3.5). Circle pp.78–84 (Act 3.5, p.80). Parabola pp.84–93 (Act 3.6, p.84; directrix KW 84–93). Ellipse pp.94–101 (KW; eccentricity 95–99). Hyperbola pp.101–108 (Act 3.7, p.104: rectangle through (±3, 0) and (0, ±4); asymptotes). Translated conics and general equation pp.109–112 (KW). Check pp.89–92 for applications such as projectile paths.
- **Concept / why interactive:** each conic is defined by a locus condition that can be verified live.
- **Simulate / show:** a unified viewer for circle, parabola, ellipse and hyperbola in standard and translated forms showing centre (h, k), radius, a, b, c, vertices, foci, directrix, eccentricity, axes and asymptotes. **Locus mode:** a draggable point P shows live distances (PF = PD for a parabola; PF₁ + PF₂ = 2a for an ellipse; |PF₁ − PF₂| = 2a for a hyperbola). Optional string-and-pins ellipse animation.
- **Controls:** type; a, b, p, h, k; draggable P; toggles for foci, directrix, asymptotes and the auxiliary rectangle.
- **Method:** parametric plotting (circle/ellipse with cos/sin, hyperbola branches with cosh/sinh, parabola with a parameter); c² = a² − b² (ellipse), c² = a² + b² (hyperbola); classify a general second-degree equation (with B = 0 unless the book covers rotation) through coefficients.
- **Expected outcome:** the invariant stays constant as P moves, and the student can read it off.
- **Validation:** points satisfy the equation to 1e-9; invariants hold within tolerance; classification table tests.
- **Assessment hooks:** Act 3.5–3.7: find the centre and radius; sketch a parabola opening up or down; build the hyperbola rectangle.
- **Links:** M-08, M-06.

### M-08 Cone Slicing 3D Demonstration
**Priority:** P1 · **Effort:** L · **Archetype:** MV (3D) with CE view
- **Book refs:** MATH Unit 3 §3.2 introduction pp.67–68 (conic sections as sections of a cone; Apollonius note, p.68 head).
- **Concept / why interactive:** the four conics are cross-sections of one cone; the tilt of the plane decides which one.
- **Simulate / show:** a double-napped cone and an adjustable cutting plane; the resulting section (circle, ellipse, parabola or hyperbola) appears on the cone and in a flat 2D panel together with its eccentricity.
- **Controls:** plane tilt α, height offset, camera rotation, transparency.
- **Method:** with cone half-angle β and α the angle between the plane and the cone axis: α = 90° gives a circle; β < α < 90° an ellipse; α = β a parabola; α < β a hyperbola; e = cos α / cos β. Render in WebGL (for example with Three.js) and intersect analytically.
- **Expected outcome:** continuous transitions between conics with the boundary exactly at α = β.
- **Validation:** classification versus computed e at sample angles; section points satisfy the conic equation.
- **Assessment hooks:** "set the plane so the section is a parabola" (accept within a tolerance).
- **Links:** M-07, CH-14 (shared 3D viewer).

### M-09 Logic Lab
**Priority:** P2 · **Effort:** S–M · **Archetype:** SY
- **Book refs:** MATH Unit 4 §4.1 *Logic* (TOC) pp.113–134: fundamental logical connectives p.117 (head), compound statements p.123 (head), contradiction and tautology p.127 (head), converse and contrapositive p.129 (head), open statements and quantifiers (Act 4.4, p.132); §4.2 *Arguments and validity* pp.134–143 (Act 4.5, p.135; Act 4.6, p.137); truth tables pp.119–143 (KW); Act 4.1 (p.117), 4.2 (p.126: pairs of compound statements), 4.3 (p.129).
- **Concept / why interactive:** truth tables are tedious by hand; instant feedback exposes equivalences.
- **Simulate / show:** a formula builder (¬, ∧, ∨, →, ↔) with a live truth table; classification as tautology, contradiction or contingency; equivalence checking for two statements; converse/inverse/contrapositive generator; argument validity checker that highlights a counterexample row; a quantifier demo over a small finite domain.
- **Controls:** symbol buttons or typed formula, up to four variables, domain editor.
- **Method:** parse to a syntax tree, enumerate 2ⁿ rows, search for a counterexample row (premises true, conclusion false).
- **Expected outcome:** the table highlights rows; the message states "valid" or shows the counterexample.
- **Validation:** known identities (De Morgan, contrapositive) verified exhaustively.
- **Assessment hooks:** Act 4.2, 4.3, 4.6.
- **Links:** none.

### M-10 Grouped Data and Charts Builder
**Priority:** P1 · **Effort:** M · **Archetype:** DR
- **Book refs:** MATH Unit 5 §5.1 *Statistics* (TOC) pp.147–185: types of data p.147 (Act 5.1); introduction to grouped data p.149 (head); Act 5.2 (p.150: frequency of a class); histogram and polygons pp.146–155 (KW); cumulative frequency and ogive pp.150–176 (KW).
- **Concept / why interactive:** the choice of classes changes the picture; tables, histograms, polygons and ogives are different views of one dataset.
- **Simulate / show:** enter, import or generate data; choose class width and start; get the frequency table (class limits and boundaries, mid-values, relative and cumulative frequency) and linked histogram, frequency polygon and less-than ogive. A draggable horizontal line on the ogive reads the median and quartiles.
- **Controls:** class width, first class start, dataset size, editable points, chart type.
- **Method:** binning with a stated boundary convention (confirm the book's convention); recompute every view from one dataset.
- **Expected outcome:** changing the class width updates all views together and the student sees how shape depends on the choice.
- **Validation:** Σf = n; the last cumulative frequency equals n; compare with a reference implementation.
- **Assessment hooks:** Act 5.2; "read the median from the ogive".
- **Links:** M-11.

### M-11 Central Tendency and Dispersion Explorer
**Priority:** P1 · **Effort:** M · **Archetype:** DR
- **Book refs:** MATH Unit 5 §5.1: measures of location for grouped data p.155 (head), mid-value p.158 (head), Act 5.3 (p.157: mean of water-tank heights), Act 5.4 (p.177: median and related measures from a frequency distribution); dispersion pp.178–184 — range advantages and limitations p.179 (head), standard deviation p.178 (head); variance and standard deviation pp.178–184 (KW).
- **Concept / why interactive:** the effect of an outlier on mean versus median, or of spread on the standard deviation, is understood by dragging.
- **Simulate / show:** a dot plot with draggable points and live mean, median, mode, range, variance, standard deviation (confirm whether the book uses the population or sample formula, then match it); an ungrouped-versus-grouped estimate comparison; the effect of adding a constant or scaling the data.
- **Controls:** drag points, add or remove points, transform x → ax + b, toggle grouped or raw.
- **Method:** grouped mean = Σ f·m / Σ f; grouped median by linear interpolation; confirm the book's mode formula; direct formulas for raw data.
- **Expected outcome:** moving one outlier shifts the mean but barely the median; the SD grows with spread; grouped estimates differ slightly from raw values.
- **Validation:** unit tests from the book's worked examples (record input and expected output).
- **Assessment hooks:** Act 5.3–5.4.
- **Links:** M-10.

### M-12 Counting and Binomial Lab
**Priority:** P1 · **Effort:** M · **Archetype:** DR (exact integer arithmetic)
- **Book refs:** MATH Unit 5 §5.2 *Probability* (TOC) pp.185–216: permutation and combination p.186 (head), permutations pp.186–193 (KW), Act 5.7 (p.193: show identities), Pascal's triangle pp.195–196 (KW) with Act 5.8 (p.196: expand (a + b)ⁿ with Pascal's triangle); multiplication and addition principles p.215 (head — verify placement).
- **Concept / why interactive:** counting rules are abstract; a visible tree and a highlighted Pascal's triangle make nPr, nCr and binomial coefficients concrete.
- **Simulate / show:** (1) tree builder: define stages and options and see the number of leaf paths; (2) an arrangement/selection animator for nPr and nCr with n and r sliders; (3) Pascal's triangle that highlights nCr, row sums 2ⁿ and the matching coefficients of (a + b)ⁿ; identity checker (nCr = nC(n − r)).
- **Controls:** n (0–12), r, ordered or unordered, repetition toggle if the book covers it, expansion exponent.
- **Method:** exact big-integer arithmetic; enumerate small cases to verify formulas.
- **Expected outcome:** the number of leaves equals nPr; Pascal entries equal nCr; the expansion matches the triangle row.
- **Validation:** enumeration versus formula for n ≤ 8; big-integer results for n ≤ 20.
- **Assessment hooks:** Act 5.7–5.8; "how many arrangements of …".
- **Links:** M-13.

### M-13 Probability Experiment Lab
**Priority:** P0 · **Effort:** M · **Archetype:** DR
- **Book refs:** MATH Unit 5 §5.2 *Probability* pp.185–216: random experiments and their outcomes p.197 (head; card examples p.198), probability of an event p.202 (head), outcome tables p.210; Act 5.6 (p.186: a fair die is tossed), Act 5.10 (p.200), Act 5.11 (p.205: conditions for two events); sample space pp.185–206 (KW).
- **Concept / why interactive:** empirical frequency fluctuates and settles; small samples mislead.
- **Simulate / show:** virtual coin, die, two dice, spinner, card deck and urn. Run N trials (1 to 10⁵) with animation; an empirical-versus-theoretical bar chart and a convergence plot (law of large numbers). Define events by clicking cells of the 6 × 6 two-dice grid or regions of a Venn diagram; show P(A), P(A ∪ B), P(A ∩ B), mutually exclusive and independent event checks.
- **Controls:** experiment type, trial count, speed, seed, event definition.
- **Method:** seeded pseudo-random generator for reproducibility; exact enumeration for small sample spaces; optional confidence band.
- **Expected outcome:** relative frequency of "sum = 7" wanders at low N and approaches 1/6 as N grows.
- **Validation:** same seed gives the same run; automated tests check frequencies within 3σ of theory; exact probabilities match enumeration.
- **Assessment hooks:** "predict, then run, then compare"; Act 5.6 style questions.
- **Links:** M-12, PH-22, CH-17.

### M-14 Matrix Lab
**Priority:** P2 · **Effort:** M · **Archetype:** LS
- **Book refs:** MATH Unit 6 §6.1 *Matrices* (TOC) pp.219–237: Act 6.1 (p.223), 6.2 (p.224: bookstore table), 6.3 (p.226: properties), 6.4 (p.226: scalar multiplication), 6.5–6.9 (pp.227–235: multiplication); §6.2 *Determinants and their properties* pp.236–245: Act 6.10 (p.241, with Definition 6.11); §6.3 *Inverse of a square matrix*: Act 6.11 (p.243: A·adj(A) = |A|·I), adjoint pp.242–244 (KW).
- **Concept / why interactive:** the row-times-column pattern, the determinant and the inverse are procedures students must see step by step.
- **Simulate / show:** matrix editor (up to 4 × 4); addition, scalar multiple, multiplication with an animation highlighting row i · column j; transpose; determinant by cofactor expansion step by step (confirm whether the book teaches other 3 × 3 shortcuts); for 2 × 2 the unit square mapped to a parallelogram whose area is |det|; adjugate and inverse via A⁻¹ = adj(A) / |A| with the check A·A⁻¹ = I; a singular-matrix warning.
- **Controls:** entries (integers or fractions), operation choice, step-through.
- **Method:** exact rational arithmetic (fractions) to avoid float noise.
- **Expected outcome:** the displayed determinant equals the area scale factor; the check product shows the identity matrix.
- **Validation:** compare with a reference library on random invertible matrices.
- **Assessment hooks:** Act 6.3–6.11.
- **Links:** M-15, M-19.

### M-15 Linear Systems Visualizer and Solver
**Priority:** P1 · **Effort:** L · **Archetype:** LS
- **Book refs:** MATH Unit 6 §6.4 *Systems of equations with two or three variables* (TOC, starts p.246): Act 6.12 (p.247: equivalent systems); row operations and echelon form pp.248–255 (KW); §6.5 *Cramer's rule* (TOC, starts p.259), pp.256–259 and p.264 (KW).
- **Concept / why interactive:** the algebra (elimination) and the geometry (lines or planes meeting) are rarely shown together.
- **Simulate / show:** two variables — draggable lines showing a unique solution, none (parallel) or infinitely many (coincident); three variables — three planes in 3D classified as a point, a line, no solution or a plane. Gauss/Gauss–Jordan stepper with elementary row operations (swap, scale, add multiple) and the "equivalent system" link from Act 6.12; Cramer's rule stepper computing D, Dx, Dy, Dz. Nearly parallel lines illustrate sensitivity.
- **Controls:** coefficients, row-operation buttons, 3D rotation.
- **Method:** exact fractions for RREF; classify by comparing the rank of A and of the augmented matrix; draw planes as clipped quads.
- **Expected outcome:** algebraic result and geometric picture agree at every step.
- **Validation:** residual Ax − b is zero for the computed solution; classification versus rank tests on random systems.
- **Assessment hooks:** solve a system; interpret the outcome (unique, none, infinite).
- **Links:** M-14, PH-08, PH-18, M-26.

### M-16 Complex Plane Lab
**Priority:** P1 · **Effort:** M · **Archetype:** GC
- **Book refs:** MATH Unit 7 *The Set of Complex Numbers* (TOC): §7.1 concept; §7.2 operations (Act 7.1, p.269; multiplication and division p.271 head); §7.3 conjugate and modulus pp.274–277 (KW); §7.4 simplification; §7.5 *Argand diagram and polar representation* (TOC, starts p.283), Argand pp.283, 289–290 (KW), polar pp.285–290 (KW). Check whether de Moivre's theorem and roots are in scope (keyword search did not find them).
- **Concept / why interactive:** complex arithmetic is geometry in the plane: addition is vector addition, multiplication is rotation plus scaling.
- **Simulate / show:** an Argand plane with draggable z₁ and z₂; readouts of Re, Im, modulus and argument; conjugate as a reflection in the real axis; z₁ ± z₂ as a parallelogram; z₁z₂ and z₁/z₂ with the angle and length rule shown; polar ↔ rectangular conversion.
- **Controls:** drag, numeric entry a + bi or r(cos θ + i sin θ), animation sliders.
- **Method:** complex arithmetic with atan2 for arguments; draw angle arcs.
- **Expected outcome:** the product lands where "rotate by arg z₁, scale by |z₁|" predicts.
- **Validation:** |z₁z₂| = |z₁||z₂| and argument addition within 1e-12; polar round trip.
- **Assessment hooks:** conversions; "add z₁ + z₂ graphically".
- **Links:** M-17, M-19.

### M-17 Vector Lab (2D, optional 3D)
**Priority:** P0 · **Effort:** M · **Archetype:** GC
- **Book refs:** MATH Unit 8 (natural science) §8.1 *Revision on vectors and scalars* (TOC, p.293; Act 8.1, p.294); §8.2 *Representation of vectors* pp.295–305: representation p.295 (head), addition p.297 (head; Act 8.2, p.297: a displacement of 3 m north followed by a second displacement; triangle/tip-to-tail rule), multiplication by scalars p.299 (head), Act 8.3 (p.301); §8.3 *Scalar (dot) product* pp.306–311 (KW 306–310); application of the dot product p.308 (head). Confirm whether 3D vectors are in scope.
- **Concept / why interactive:** addition, scaling, components and dot product become measurable by dragging.
- **Simulate / show:** draggable vectors with tail and head; triangle and parallelogram addition and subtraction; scalar multiples; component form with unit vectors i and j; magnitude and direction; dot product with the angle θ and the projection; perpendicular (dot = 0) and parallel checks; polygon method for several vectors.
- **Controls:** drag, numeric edit, scalar k slider, snap, grid scale.
- **Method:** θ = arccos(u·v / |u||v|) with clamping; projection of u on v = u·v / |v|.
- **Expected outcome:** the numeric panel always matches the geometric construction; the sign of the dot product tells acute from obtuse.
- **Validation:** property tests for commutativity and distributivity; angle bounds.
- **Assessment hooks:** Act 8.2 displacement problems; "find the angle between u and v".
- **Links:** PH-01, PH-02, PH-06, M-18, M-16.

### M-18 Vectors with Lines and Circles
**Priority:** P2 · **Effort:** M · **Archetype:** GC
- **Book refs:** MATH Unit 8 §8.4 *Application of vectors* (TOC) pp.311–319: vectors and lines p.313 (head), vectors and circles p.315 (head), tangent line to a circle p.316 (head).
- **Concept / why interactive:** the vector (parametric) form of a line and the tangent-is-perpendicular-to-radius property are clear only when moved.
- **Simulate / show:** line r = r₀ + t·d with a t slider and conversion to Cartesian form; intersection of two lines; circle |r − c| = R; a point P moving on the circle with its tangent drawn; the dot product of radius and tangent direction shown as 0; shortest distance from a point to a line by projection.
- **Controls:** r₀, d, t, centre and radius, point angle on the circle.
- **Method:** vector algebra; tangent condition (r − p)·(p − c) = 0.
- **Expected outcome:** the tangent updates as P moves and always touches the circle at exactly one point.
- **Validation:** |r − c| = R at sampled points; discriminant zero for the tangent.
- **Assessment hooks:** the unit's exercises.
- **Links:** M-06, M-17, M-07.

### M-19 Plane Transformation Studio
**Priority:** P1 · **Effort:** M · **Archetype:** GC
- **Book refs:** MATH Unit 8 §8.5 *Transformation of the plane* (TOC) pp.320–346: translations, reflections, rotations p.322 (head); Act 8.5 (p.327: image of f(x) = eˣ when reflected); Act 8.6 (p.340, Figure 8.37); rotation pp.335–345 (KW).
- **Concept / why interactive:** the effect of a transformation (and the order of a composition) is visual.
- **Simulate / show:** choose a shape (triangle, polygon, custom points) or a function graph and apply translation by (a, b); reflection in the axes, y = x and y = mx + c (if covered); rotation about the origin or any point by θ; compositions in a chosen order. Correspondence lines link each point to its image; coordinate rules such as (x, y) → (x′, y′) are displayed.
- **Controls:** transformation list with parameters, draggable centre, angle slider, step animation.
- **Method:** homogeneous coordinates; for function graphs transform sampled points and warn when the image is not a function.
- **Expected outcome:** pre-image and image are shown together; swapping the order of two transformations changes the result.
- **Validation:** rotations and reflections preserve distances; a reflection applied twice is the identity; composition associativity.
- **Assessment hooks:** "find the image of (2, 3) under a 90° rotation about (1, 1)".
- **Links:** M-02, M-14, M-17.

### M-20 Unit Circle and Trigonometric Graph Linker (with reciprocal functions)
**Priority:** P1 · **Effort:** M · **Archetype:** CE (with GC)
- **Book refs:** MATH Unit 9 (natural science) §9.1 *The functions y = sec x, y = csc x and y = cot x* (TOC, starts p.348): table of functions p.349 (head), vertical asymptotes p.351 (KW).
- **Concept / why interactive:** the graph of sin, cos or tan is the unit-circle point unrolled; reciprocal graphs follow from where the denominators vanish.
- **Simulate / show:** a unit circle with a draggable angle θ; the point (cos θ, sin θ) and the tan θ line; simultaneous tracing of sin, cos and tan graphs; sec, csc and cot drawn as reciprocals with their asymptotes; quadrant signs; domain and range panel; snap to special angles.
- **Controls:** θ slider or drag, degrees/radians, function toggles, trace speed.
- **Method:** parametric drawing; asymptotes from zero crossings of the denominator.
- **Expected outcome:** as θ moves, the graph point moves in sync; sec and tan show asymptotes at π/2 + kπ.
- **Validation:** sin²θ + cos²θ = 1; reciprocal values versus direct computation.
- **Assessment hooks:** "where is csc undefined?".
- **Links:** M-21, M-22, M-23, PH-05.

### M-21 Inverse Trigonometric Functions Explorer
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH Unit 9 §9.2 *Inverse of trigonometric functions* (TOC, around pp.353–361): Act 9.2 (p.354: defining the inverse sine); the summary pp.393–394 lists arcsine, arccosine, arctangent, arccosecant and arcsecant.
- **Concept / why interactive:** inverse trig functions exist only after restricting the domain; the restriction is not arbitrary.
- **Simulate / show:** pick a trig function; show the principal branch (sin on [−π/2, π/2], cos on [0, π], tan on (−π/2, π/2)); plot f, y = x and the inverse; widen the domain to see the horizontal line test fail; evaluate arcsin(x) with markers; composition identities (sin(arcsin x) = x) and where arcsin(sin x) ≠ x.
- **Controls:** function, domain endpoints, x input.
- **Method:** reuse the M-02 mirror engine with trig presets.
- **Expected outcome:** students see why and where identities hold.
- **Validation:** principal ranges; identity tests on valid domains.
- **Assessment hooks:** "find arcsin(−1/2)"; domain and range recall.
- **Links:** M-02, M-20.

### M-22 Trigonometric Graph Transformer
**Priority:** P1 · **Effort:** S–M · **Archetype:** CE
- **Book refs:** MATH Unit 9 §9.3 *Graphs of some trigonometric functions* (TOC) pp.362–373: amplitude pp.362–373 (KW), period pp.362–374 (KW), phase shift pp.370–373 (KW); Act 9.3 (p.370: as kx + b runs from 0 to 2π).
- **Concept / why interactive:** how A, B, C and D change amplitude, period, phase and midline.
- **Simulate / show:** y = A sin(Bx + C) + D (and cos, tan) with sliders; readouts of amplitude |A|, period 2π/|B|, phase shift −C/B and midline D; one full cycle with key points (maximum, minimum, zeros); the reference sin x as a ghost; for tan, asymptote spacing π/|B|. A "match the hidden target curve" challenge.
- **Controls:** A, B, C, D; function choice; degrees or radians.
- **Method:** direct plotting; key points from cycle formulas.
- **Expected outcome:** reading the parameters from a graph matches the formula.
- **Validation:** key points satisfy the function; period detection test.
- **Assessment hooks:** Act 9.3-type questions; "write the equation of this graph".
- **Links:** M-20, M-25.

### M-23 Trigonometric Equation Grapher
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH Unit 9 §9.3 *Applications of graphs in solving trigonometric equations* p.374 (head); Act 9.4 (p.375: general solution from a particular solution, the period and n).
- **Concept / why interactive:** solutions are intersections; the "+ 2πn" pattern is the repetition of the graph.
- **Simulate / show:** plot y = f(x) and a horizontal line y = c (or two functions); intersections are marked in a window; a slider widens the window to reveal the repeating pattern; the general-solution formula appears (x = x₀ + 2πn and x = π − x₀ + 2πn for sine); no solutions when |c| > 1 for sine or cosine; equations with a changed period such as sin 2x = 1/2.
- **Controls:** equation selector, constant c, window range, highlight of a chosen n.
- **Method:** sampling plus bisection for roots; map roots to the general-solution forms.
- **Expected outcome:** each intersection labelled with its n value.
- **Validation:** residual of each root below 1e-9.
- **Assessment hooks:** "solve sin x = −√3/2 on [0, 2π]"; "write the general solution".
- **Links:** M-20, M-22.

### M-24 Triangle Solver (sine and cosine rules)
**Priority:** P2 · **Effort:** M · **Archetype:** GC
- **Book refs:** MATH Unit 9 §9.4 *Applications of trigonometric functions* (TOC): solving triangles p.377 (head); sine and cosine rules pp.381–383 (KW; verify); application problems pp.377–388.
- **Concept / why interactive:** the ambiguous (SSA) case is hard to picture.
- **Simulate / show:** build a triangle by dragging vertices or by entering SSS, SAS, ASA, AAS or SSA; the solver shows each unknown with the rule used; an ambiguous-case animation swings side a to show 0, 1 or 2 triangles; area ½·ab·sin C.
- **Controls:** given parts, vertex drag, side-a slider for the SSA case.
- **Method:** law of cosines and sines; SSA classification through h = b sin A.
- **Expected outcome:** both triangles appear when a lies between h and b.
- **Validation:** angle sum = 180°; recompute sides from the solved triangle.
- **Assessment hooks:** height and distance problems.
- **Links:** M-17, PH-01.

### M-25 Simple Harmonic Motion and Refraction (trigonometric applications)
**Priority:** P1 · **Effort:** M · **Archetype:** CE (with MS)
- **Book refs:** MATH Unit 9 §9.4: optics problem p.387 (head), simple harmonic motion p.388 (head); summary pp.395–396. Physics connection: PHYS §4.4 Hooke's law and varying force pp.134–141 (Act 4.15, p.135).
- **Concept / why interactive:** x(t) = A cos(ωt + φ) is a trigonometric graph that is also a moving mass.
- **Simulate / show:** a mass on a spring (or small-angle pendulum) animated beside the displacement graph, with the velocity and acceleration phase relationships; refraction at a plane boundary with n₁ sin θ₁ = n₂ sin θ₂, total internal reflection and its critical angle. (Confirm what the book's "optics problem" asks before fixing details.)
- **Controls:** A, ω, φ (or m and k to compute ω = √(k/m)), n₁, n₂, incident angle.
- **Method:** analytic solutions; optional numerical check.
- **Expected outcome:** changing k or m changes the period visibly; the ray bends toward the normal in the denser medium.
- **Validation:** a = −ω²x holds; Snell's law and the critical angle checked.
- **Assessment hooks:** period and frequency questions; refraction angle calculation.
- **Links:** M-22, PH-09, PH-10.

### M-26 Feasible Region and Linear Programming Optimizer
**Priority:** P1 · **Effort:** M · **Archetype:** GC (with LS)
- **Book refs:** MATH Unit 10 (social science) §10.1 *Revision on linear graphs* (TOC, starts p.399), §10.2 *Graphical solutions of systems of linear inequalities* (Act 10.2, p.405), §10.3 *Maximum and minimum values*, §10.4 *Real life linear programming problems* (vertex value of P, p.420); feasible region pp.405–423 (KW).
- **Concept / why interactive:** the optimum sits at a vertex; sliding the objective line shows why.
- **Simulate / show:** add up to six linear inequalities and see the shaded feasible polygon with vertices; an objective function P = ax + by drawn as a line that a slider moves; the optimal vertex highlighted; vertex table; infeasible and unbounded detection; word-problem templates (production, diet, transport).
- **Controls:** inequality coefficients and signs, objective coefficients, slider, integer-points toggle.
- **Method:** half-plane intersection by polygon clipping inside a bounding box; evaluate the objective at vertices.
- **Expected outcome:** the line sweeps until it last touches the polygon at the optimal vertex, matching the table.
- **Validation:** brute-force search over feasible grid points; random LPs versus a reference solver.
- **Assessment hooks:** §10.4 word problems.
- **Links:** M-15, M-06.

### M-27 Business Mathematics Calculators
**Priority:** P3 · **Effort:** S · **Archetype:** CE
- **Book refs:** MATH Unit 11 (social science) §11.2 *Compound interest and depreciation* (TOC): compound interest pp.439–442, depreciation pp.448–452 (KW); §11.3 *Saving, investing and borrowing money* (TOC, p.453); §11.4 *Taxation*; Act 11.1 (p.427), 11.2 (p.431), 11.6 (p.454), 11.8 (p.458), 11.10 (p.463).
- **Concept / why interactive:** growth curves and repayment schedules respond to inputs.
- **Simulate / show:** simple versus compound interest curves with compounding frequency; straight-line versus declining-balance depreciation; loan repayment and savings schedules; tax bracket calculator (use the tables printed in the book, and flag where current law may differ).
- **Controls:** principal, rate, time, compounding frequency, depreciation method.
- **Method:** A = P(1 + r/n)^(nt); iterative schedules.
- **Expected outcome:** curve comparison and year-by-year table.
- **Validation:** closed form equals the iterative schedule.
- **Assessment hooks:** the unit's activities.
- **Links:** none. Low simulation value; build last.

---

## 6. Physics catalogue (Grade 11)

*Unit 1 (Physics and Human Society) is descriptive and needs no simulation. Section start pages below come from the Physics table of contents and were checked against the body text: 2.1 p.17 · 2.2 p.21 · 2.3 p.26 · 2.4 p.39 · 3.1 p.48 · 3.2 p.54 · 3.3 p.60 · 3.4 p.70 · 3.5 p.79 · 4.1 p.96 · 4.2 p.112 · 4.3 p.126 · 4.4 p.128 · 4.5 p.144 · 4.6 p.148 · 5.1 p.176 · 5.2 p.179 · 5.3 p.183 · 5.4 p.186 · 5.5 p.196 · 5.6 p.203 · 6.1 p.218 · 6.2 p.225 · 6.3 p.232 · 6.4 p.240 · 6.6 p.270 · 6.7 p.280 · 7.1 p.288 · 7.2 p.299 · 7.3 p.312 · 7.4 p.316 · 7.5 p.323. (A §6.5 heading is missing from the OCR'd contents; the circuit material between p.240 and p.270 includes the Wheatstone bridge at pp.262–263.)*

### PH-01 Vector Addition and Resolution Lab
**Priority:** P1 · **Effort:** M · **Archetype:** GC (shares code with M-17)
- **Book refs:** PHYS Unit 2: §2.1 *Vectors and types of vectors* pp.17–20 (Act 2.1, p.18: classify quantities as scalar or vector; Act 2.2, p.19: displacement on a volleyball field); §2.2 *Graphical method of addition in 2-D* pp.21–25 (Act 2.3, p.23: graph paper, protractor and ruler with the triangle law; Act 2.4, p.23; Act 2.5, p.24: add individual displacements to get the total displacement); §2.3 *Algebraic method of addition in 2-D* pp.26–38 (components and resultant; the section contains several numbered examples).
- **Concept / why interactive:** the graphical (measured) answer and the algebraic (calculated) answer should agree, and students rarely see the measurement error.
- **Simulate / show:** (a) *Graphical:* drag vectors head-to-tail (triangle, polygon) or tail-to-tail (parallelogram) on a grid with a virtual ruler and protractor; in **Measure mode** the readings carry a small error (for example ±0.5 mm and ±0.5°) as in Act 2.3. (b) *Algebraic:* resolve each vector into components using magnitude and angle sliders, sum the components, and show the resultant magnitude and direction with correct quadrant handling. Scenarios: walking path on a field (Act 2.2, 2.5), several forces on a point.
- **Controls:** up to five vectors with magnitude and angle; scale; angle convention (from +x anticlockwise, or compass bearing); ruler/protractor on or off.
- **Method:** R = (ΣFx, ΣFy); θ = atan2(Ry, Rx); the graphical result is computed from the dragged geometry and compared with the exact result.
- **Expected outcome:** the student sees "measured R = 7.8 N at 41°" next to "calculated R = 7.81 N at 40.9°" and understands the difference as measurement error.
- **Validation:** random vector sets versus numeric sums; quadrant tests (all four quadrants, axes).
- **Assessment hooks:** Act 2.3–2.5 numeric answers with a tolerance; "find the third force that gives equilibrium".
- **Links:** M-17, PH-08.

### PH-02 Vector Products (dot and cross)
**Priority:** P2 · **Effort:** M · **Archetype:** GC (3D view via MV)
- **Book refs:** PHYS Unit 2 §2.4 *Product of vectors* pp.39–46 (Act 2.6, p.42: group discussion). Confirm whether both the scalar and the vector product are taught at this level.
- **Concept / why interactive:** the dot product is a projection (work); the cross product is an area with a direction given by the right-hand rule.
- **Simulate / show:** two draggable vectors. Dot: A·B = AB cos θ with the projection of A on B shaded, and a force-and-displacement work analogy. Cross: |A × B| = AB sin θ shown as the area of the parallelogram, and the direction (right-hand rule) in a rotatable 3D view; unit-vector component forms; anticommutativity.
- **Controls:** magnitudes, angle, 3D camera, component entry.
- **Method:** 3D vector arithmetic; right-hand-rule arrow rendered from the cross product.
- **Expected outcome:** the parallelogram area equals |A × B|; swapping the order flips the cross-product arrow.
- **Validation:** A·B = B·A; A × B = −B × A; |A × B|² + (A·B)² = |A|²|B|².
- **Assessment hooks:** compute a dot or cross product; give the direction of a cross product.
- **Links:** M-17, PH-09.

### PH-03 One-Dimensional Kinematics Lab
**Priority:** P0 · **Effort:** M · **Archetype:** MS
- **Book refs:** PHYS Unit 3: §3.1 *Uniformly accelerated motion in 1D* pp.48–53 (Act 3.1, p.49; Act 3.2, p.51: an experiment); §3.2 *Equations of uniformly accelerated motion* pp.54–59; §3.3 *Graphical representation* pp.60–69 (displacement–time graphs from p.60; **Act 3.4, p.69: the book sends students to a free online motion-graph simulation**).
- **Concept / why interactive:** slope of x–t is velocity, slope of v–t is acceleration, and the area under v–t is displacement; students must see the graphs and the motion at the same time.
- **Simulate / show:** a car or runner on a line with initial position, velocity and acceleration. Synchronised x–t, v–t and a–t graphs; a ticker-tape or stroboscopic dot trail; shaded area under v–t with its value; a tangent line on x–t with its slope; a "reverse problem" mode where the student drags the v–t line and the motion follows. **Measure mode** reproduces the Act 3.2 experiment with stopwatch and ruler errors and repeated trials.
- **Controls:** x₀, u, a, time range, playback speed, noise on/off, show ticker tape.
- **Method:** analytic equations v = u + at, s = ut + ½at², v² = u² + 2as; numeric integration only as a cross-check; fixed time step for animation; sign conventions shown.
- **Expected outcome:** a straight v–t line with slope a; the shaded area equals the displacement shown numerically.
- **Validation:** analytic results versus numeric integration (differences below 1e-6 at small time steps); graph slope and area checks.
- **Assessment hooks:** Act 3.1–3.4; read slope and area from a graph; match a described motion to its graphs.
- **Links:** M-01, PH-04.

### PH-04 Free-Fall Lab
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** PHYS Unit 3 §3.4 *Vertical motion* pp.70–78 (Act 3.5, p.74: an experiment; Act 3.6, p.76: drop two balls of different mass from the same height). Check the book's value of g (9.8 or 10 m/s²).
- **Concept / why interactive:** all objects fall together without air resistance; the lab measures g with real-world error.
- **Simulate / show:** drop from a height or throw upward with an initial speed. Air resistance can be switched on to explain why a basketball and a tennis ball differ in air but not in vacuum. **Measure mode:** stopwatch with reaction-time error, repeated trials, average, and an estimate of g from h = ½gt² by regression. Maximum height and flight time for an upward throw; stroboscopic multi-exposure image.
- **Controls:** height, v₀, mass, drag coefficient, gravity.
- **Method:** analytic for no drag; fourth-order Runge–Kutta (RK4) with a small time step (about 1 ms) when drag is on; terminal speed for the quadratic-drag case.
- **Expected outcome:** the two balls land together in vacuum mode; the regression gives g near the book's value with a visible spread.
- **Validation:** analytic versus RK4 at zero drag; terminal-speed formula check.
- **Assessment hooks:** Act 3.5–3.6; "how long does a stone take to fall 20 m?".
- **Links:** PH-03.

### PH-05 Uniform Circular Motion
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** PHYS Unit 3 §3.5 *Uniform circular motion* pp.79–94 (Act 3.9, p.79: a group search task; Act 3.10, p.84: group discussion; Act 3.11, p.88: cars on curves). Confirm whether banked curves are covered.
- **Concept / why interactive:** the velocity changes direction with constant speed, so the acceleration points to the centre.
- **Simulate / show:** a body on a circle with the tangent velocity vector, the inward acceleration vector, period T, frequency and angular speed. A ball on a string: cutting the string makes the ball leave along the tangent. A car on a curve where friction provides the centripetal force and the maximum safe speed is v = √(μrg). Live graphs of a_c versus v and versus r.
- **Controls:** r, v or ω, mass, friction coefficient, cut-string button.
- **Method:** parametric circular motion with a_c = v²/r and F = mv²/r; switch to straight-line motion when the string is cut; friction threshold check.
- **Expected outcome:** the acceleration arrow always points inward; doubling v quadruples a_c.
- **Validation:** |a| = v²/r; T = 2πr/v; the post-cut speed is conserved.
- **Assessment hooks:** required centripetal force; maximum speed on a curve.
- **Links:** PH-06, M-20.

### PH-06 Newton's Laws Force Sandbox
**Priority:** P1 · **Effort:** M–L · **Archetype:** MS
- **Book refs:** PHYS Unit 4 §4.1 *The concept of force and Newton's laws of motion* pp.96–111: Act 4.1 (p.98: a hockey puck sliding on a table), Act 4.2 (p.100: two cans, strings and a fixed beam), Act 4.3 (p.102: inertia demonstrations), Act 4.4 (p.105), Act 4.5 (p.107), Act 4.6 (p.110: normal force on a book).
- **Concept / why interactive:** net force and acceleration, free-body diagrams, and the pairing of action and reaction forces.
- **Simulate / show:** a block on a surface with adjustable applied forces; an automatic free-body diagram; the net force and a = ΣF/m; two connected blocks and a pulley (Atwood machine) with tension; paired third-law forces drawn on *different* bodies; a tablecloth-pull inertia demo.
- **Controls:** masses, applied force and angle, surface friction, pulley setups.
- **Method:** a 2D rigid-body integrator with fixed step (for example 1/240 s) and semi-implicit Euler; constraints solved analytically for the pulley.
- **Expected outcome:** the displayed acceleration equals ΣF/m; the free-body diagram labels each force.
- **Validation:** Atwood a = (m₁ − m₂)g/(m₁ + m₂); momentum and energy conservation when frictionless.
- **Assessment hooks:** identify forces; compute acceleration or tension; name third-law pairs.
- **Links:** PH-07, PH-09.

### PH-07 Friction and Inclined Plane Lab
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** PHYS Unit 4 §4.2 *Frictional force* pp.112–125: Act 4.7 (p.115: relating static friction and normal force), Act 4.8 (p.117: group work), Act 4.9 (p.117: why drive slower in the rainy season), Act 4.10 (p.117: interleaving books). Verify whether inclined-plane problems appear in §4.2 or elsewhere.
- **Concept / why interactive:** static friction rises with the applied force up to a limit and then drops to kinetic friction; μ can be measured from the sliding angle.
- **Simulate / show:** a block on a ramp of adjustable angle with materials of different μₛ and μₖ. A graph of friction force against applied force (rising line, peak, then a lower plateau). The critical angle with tan θ = μₛ. **Measure mode:** find μ using a spring-balance reading (±0.1 N) or the sliding angle. Braking distance d = v²/(2μg) on dry and wet roads (Act 4.9).
- **Controls:** ramp angle, mass, surface pair, applied force, extra normal load.
- **Method:** Coulomb friction with a stick–slip threshold and a velocity cutoff to prevent jitter.
- **Expected outcome:** sliding begins exactly at tan θ = μₛ; the friction graph has the textbook shape.
- **Validation:** a = g(sin θ − μₖ cos θ) once sliding; threshold angle error below 0.1°.
- **Assessment hooks:** determine μₛ from an observed angle; compare stopping distances.
- **Links:** PH-06, PH-09.

### PH-08 Equilibrium of Concurrent Forces
**Priority:** P2 · **Effort:** S–M · **Archetype:** MS (with LS for the solve)
- **Book refs:** PHYS Unit 4 §4.3 *The first condition of equilibrium* pp.126–127 (Act 4.11, p.127: "if an object is at rest, is it necessarily in equilibrium?").
- **Concept / why interactive:** equilibrium means ΣF = 0, including constant-velocity motion; the force polygon closes.
- **Simulate / show:** a weight hung from two cables or a ring pulled by three forces; the student adjusts angles and tensions; the force polygon closes when ΣF = 0; unknown tensions are solved and shown.
- **Controls:** weight, cable angles, draggable cable ends.
- **Method:** solve the 2 × 2 or 3 × 3 linear system for the tensions.
- **Expected outcome:** a polygon-closure indicator; tension rises as the cables become flatter.
- **Validation:** ΣFx = ΣFy = 0 with residual below 1e-9.
- **Assessment hooks:** "find the tension in each cable".
- **Links:** PH-01, M-15.

### PH-09 Work, Energy and Power Lab
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** PHYS Unit 4 §4.4 *Work, energy and power* pp.128–143: Act 4.12 (p.130: can work be positive, negative or zero), Act 4.13 (p.131: net force), Act 4.14 (p.134: constant force over a displacement), Act 4.15 (p.135: varying force, the spring case), Act 4.16 (p.135), Act 4.17 (p.141: discussion).
- **Concept / why interactive:** work is the area under a force–displacement graph; the work–energy theorem links work to kinetic energy.
- **Simulate / show:** a block pulled by a force at an angle (W = Fd cos θ) with the force–displacement graph and its area; a spring (Hooke's law F = kx) with area ½kx²; positive, negative and zero work cases; the work–energy theorem ΔKE = W_net with a live kinetic-energy bar; power P = W/t = Fv with a watt-meter.
- **Controls:** F, θ, d, k, x, mass, μ.
- **Method:** trapezoid integration of F·dx compared with the analytic result; time integration for the dynamic version.
- **Expected outcome:** the shaded area equals the energy transferred, and the KE bar matches.
- **Validation:** ΔKE equals W_net within 1e-6; spring energy equals ½kx².
- **Assessment hooks:** work by an angled force; final speed after a given work.
- **Links:** PH-10, M-17, M-25.

### PH-10 Mechanical Energy Conservation Explorer
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** PHYS Unit 4 §4.5 *Conservation of mechanical energy* pp.144–147 (TOC). The activities numbered 4.17–4.19 (pp.141–152) fall near this section; verify which belong to it.
- **Concept / why interactive:** energy changes form but the total stays constant (without friction).
- **Simulate / show:** a roller-coaster-style track (preset or drawn), a pendulum and a spring-mass system; live bar charts of KE, PE and total energy; a friction toggle showing energy turned into heat; speed at any height v = √(2g(h₀ − h)).
- **Controls:** start height, mass, track shape, friction, spring constant.
- **Method:** energy-based speed along the track; optional integration with friction.
- **Expected outcome:** the total-energy bar is constant without friction and decreases with friction.
- **Validation:** |E(t) − E₀| below 1e-6 J when frictionless; analytic speeds.
- **Assessment hooks:** find speed at the bottom; the height reached.
- **Links:** PH-09, M-25.

### PH-11 Impulse, Momentum and Collisions Lab
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** PHYS Unit 4 §4.6 *Impulse and linear momentum* pp.148–174: Act 4.18 (p.150), Act 4.19 (p.152), Act 4.20 (p.156), Act 4.21 (p.157: real-life examples of elastic collisions), Act 4.22 (p.160: a 60 kg student with a 2 kg book), Act 4.23 (p.163: the inelastic-collision example's assumed loss of kinetic energy). Verify which activities cover impulse versus collisions.
- **Concept / why interactive:** momentum is conserved in every collision; kinetic energy only in elastic ones.
- **Simulate / show:** one-dimensional collisions of two carts with chosen masses and velocities; elastic, partly inelastic (coefficient of restitution e) and perfectly inelastic; bars for momentum and kinetic energy before and after; the impulse–time graph with area J = FΔt; a recoil scenario (Act 4.22).
- **Controls:** m₁, m₂, v₁, v₂, e (0–1).
- **Method:** closed-form final velocities; for the elastic case v₁′ = ((m₁ − m₂)v₁ + 2m₂v₂)/(m₁ + m₂) and its symmetric form; general case with e.
- **Expected outcome:** total momentum is unchanged; kinetic energy unchanged only when e = 1.
- **Validation:** conservation checks within 1e-9; limiting cases (equal masses, very heavy target).
- **Assessment hooks:** compute final velocities; classify the collision.
- **Links:** PH-09, PH-23.

### PH-12 Heat Transfer Mechanisms
**Priority:** P2 · **Effort:** M · **Archetype:** TH
- **Book refs:** PHYS Unit 5 §5.1 *The concept of heat* pp.176–178; §5.2 *Heat transfer mechanisms* pp.179–182 (Act 5.1, p.180: a piece of metal and a piece of wood in the room — why does the metal feel colder; Act 5.2, p.182: hot coffee, water, milk, tea).
- **Concept / why interactive:** conduction, convection and radiation are invisible processes.
- **Simulate / show:** conduction along a rod between a hot and a cold end with a temperature profile over time and the steady-state rate Q/t = kAΔT/L; metal versus wood handle comparison (Act 5.1); a convection cell showing a rising warm current and a sinking cold current; radiation with a black versus a shiny surface warming under a lamp.
- **Controls:** material, length, area, end temperatures, surface colour.
- **Method:** explicit finite-difference solution of the 1D heat equation (respect the stability limit dt ≤ dx²/(2α)); convection as a qualitative animation; radiation qualitative unless the book gives the formula.
- **Expected outcome:** a linear steady-state profile; metals equalise faster.
- **Validation:** steady-state linearity; stability tests.
- **Assessment hooks:** choose the better insulator; compute heat flow.
- **Links:** PH-13, CH-10.

### PH-13 Specific Heat and Calorimetry Lab
**Priority:** P1 · **Effort:** M · **Archetype:** TH
- **Book refs:** PHYS Unit 5 §5.3 *Heat capacity and specific heat capacity* pp.183–185; §5.6 *Calorimetry* pp.203–217 with §5.6.1 *Measuring specific heat capacity* and §5.6.2 *Measuring specific latent heat*; Act 5.3 (p.208: uses of specific heat), Act 5.4 (p.212: devise and carry out an investigation).
- **Concept / why interactive:** a real calorimetry experiment needs a heater, a thermometer, a balance and time; heat loss makes the result systematically off.
- **Simulate / show:** a calorimeter with water; drop in a heated metal sample (choose or hide the metal, mass and temperature) and plot temperature against time to the equilibrium temperature; compute the metal's specific heat; an immersion heater with a joulemeter (Q = Pt) to measure the specific heat of water. A **heat-loss toggle** shows the systematic error and a correction. Thermometer reading error ±0.1 °C; effect of stirring.
- **Controls:** masses, initial temperatures, metal, heater power, insulation quality.
- **Method:** energy balance with the equilibrium formula T_f = (m₁c₁T₁ + m₂c₂T₂)/(m₁c₁ + m₂c₂); optional Newton cooling for loss.
- **Expected outcome:** the computed specific heat falls within the error bars of the true value; switching on heat loss shifts it.
- **Validation:** energy conservation; equilibrium formula checks.
- **Assessment hooks:** compute c from data; discuss sources of error.
- **Links:** PH-15, CH-16.

### PH-14 Thermal Expansion
**Priority:** P2 · **Effort:** S–M · **Archetype:** TH
- **Book refs:** PHYS Unit 5 §5.4 *Thermal expansion* pp.186–195 (linear, area and volume expansion; verify bimetallic strips and the behaviour of water).
- **Concept / why interactive:** the effect is tiny in reality; exaggeration makes it visible while the true value stays on screen.
- **Simulate / show:** a rod, a plate and a sphere heated by ΔT with an exaggerated view and the true ΔL = αL₀ΔT shown; a bimetallic strip bending; expansion gaps in railway tracks and bridges.
- **Controls:** material (use the coefficient table from the book), L₀, ΔT, exaggeration factor.
- **Method:** the expansion formulas; qualitative bending for the bimetallic strip.
- **Expected outcome:** ΔL linear in ΔT; area and volume coefficients close to 2α and 3α.
- **Validation:** formulas and coefficient relations.
- **Assessment hooks:** compute the length change; size an expansion gap.
- **Links:** PH-13.

### PH-15 Phase Change and Latent Heat
**Priority:** P1 · **Effort:** M · **Archetype:** TH (with PS particle view)
- **Book refs:** PHYS Unit 5 §5.5 *Change of phase* pp.196–202; §5.6.2 *Measuring specific latent heat* (within pp.203–217).
- **Concept / why interactive:** temperature stays constant during a phase change while energy keeps flowing in.
- **Simulate / show:** heat ice at −20 °C through melting, warming, boiling and steaming; a heating curve of temperature against time or heat with plateaus; Q = mcΔT segments and Q = mL plateaus; a side-by-side particle view of solid, liquid and gas; calorimetry set-ups for latent heat (ice into warm water, steam into water).
- **Controls:** mass, heater power, substance, starting temperature, pressure (qualitative effect on boiling point).
- **Method:** piecewise energy accounting; time = Q/P; particle motion mapped from temperature using the PS engine.
- **Expected outcome:** plateau lengths proportional to L; segment slopes inversely proportional to mc.
- **Validation:** exact energy accounting; plateau temperatures.
- **Assessment hooks:** heat needed to turn ice into steam; read a curve.
- **Links:** CH-16, PH-13.

### PH-16 Coulomb's Law Lab
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** PHYS Unit 6 §6.1 *Coulomb's law* pp.218–224: Act 6.1 (p.220), Act 6.2 (p.222: rubbing a balloon or comb and bringing it near hair or paper), Act 6.3 (p.222: a charged light metal ball hung between two oppositely charged plates). Check the book's value of the constant k (9 × 10⁹ or 8.99 × 10⁹ N·m²/C²).
- **Concept / why interactive:** the inverse-square law and the superposition of forces are easiest to grasp by changing distances and charges.
- **Simulate / show:** two or more point charges with adjustable values and positions; force vectors on each charge; a graph of F against r; superposition for three collinear charges; a charging-by-friction demo with a balloon and a polarised neutral paper; the pith-ball pendulum with angle from tan θ = F/mg.
- **Controls:** charges (µC), separation, mass.
- **Method:** vector sum of Coulomb forces; clamp the minimum distance.
- **Expected outcome:** doubling the distance quarters the force; attraction or repulsion shown by arrow direction.
- **Validation:** analytic values; symmetry tests for superposition.
- **Assessment hooks:** compute a force; find the charge needed for a given angle.
- **Links:** PH-17.

### PH-17 Electric Field and Potential Mapper
**Priority:** P1 · **Effort:** L · **Archetype:** FC
- **Book refs:** PHYS Unit 6 §6.2 *Electric fields* pp.225–231 (Act 6.4, p.227: group discussion); §6.3 *Electric potential* pp.232–239 (Act 6.5, p.235: a water-height analogy for potential difference).
- **Concept / why interactive:** field lines and equipotentials are drawn once in a book; here the student places charges and sees them form.
- **Simulate / show:** place positive and negative charges freely; show field lines, a grid of field vectors and equipotential contours; drag a test charge to see the force; voltage between two points; a uniform field between parallel plates with E = ΔV/d; a toggle for the water-height analogy.
- **Controls:** charge list (value, position), display options, probe point.
- **Method:** superposition E = Σ kq r̂/r² and V = Σ kq/r; field lines by integrating the field direction (RK4) from seed points; contours by marching squares.
- **Expected outcome:** lines begin on positive and end on negative charges; equipotentials cross field lines at right angles.
- **Validation:** E · (equipotential tangent) ≈ 0; symmetric configurations; flux sanity checks.
- **Assessment hooks:** sketch field lines; compute V at a point.
- **Links:** PH-16, CH-01.

### PH-18 DC Circuit Builder
**Priority:** P0 · **Effort:** L · **Archetype:** FC
- **Book refs:** PHYS Unit 6 §6.4 *Electric current, resistance and Ohm's law* pp.240–269: Act 6.7 (p.244: drift speed), Act 6.8 (p.246: potential difference across a resistor), Act 6.9 (p.248), **Act 6.10 (p.250: "perform virtual experiment on DC circuits" using an external simulation link)**, Act 6.11 (p.262: applications of the Wheatstone bridge), Act 6.12 (p.262: a Wheatstone-bridge experiment). Series, parallel and Kirchhoff material lies in pp.240–269 (verify the §6.5 heading).
- **Concept / why interactive:** the book itself directs students to a simulation here, which shows how central it is.
- **Simulate / show:** a drag-and-drop workbench with battery, resistors, bulbs, switches, ammeters, voltmeters, wires, a rheostat and a galvanometer. Current arrows animate; bulbs change brightness; meters show readings. Presets: series, parallel, mixed (Act 6.10 tasks), and a Wheatstone bridge with a null galvanometer at balance. Measure mode adds meter error and a V–I table and graph (slope = R). Warnings for short circuits and floating nodes. Optional internal resistance.
- **Controls:** component values, EMF, wiring, switch.
- **Method:** modified nodal analysis (a linear system solved at each edit); iterative solution only for nonlinear elements; DC steady state only.
- **Expected outcome:** Kirchhoff checks displayed (node currents sum to zero; loop voltages sum to the EMF).
- **Validation:** analytic series/parallel results; KCL/KVL residual below 1e-9; balanced Wheatstone bridge gives zero galvanometer current.
- **Assessment hooks:** Act 6.10 tasks; equivalent resistance; find an unknown resistor with the bridge.
- **Links:** M-15 (the same linear solver), PH-19.

### PH-19 Capacitor Lab
**Priority:** P2 · **Effort:** M · **Archetype:** FC
- **Book refs:** PHYS Unit 6 §6.6 *Capacitors and capacitance* pp.270–279: Act 6.15 (p.273), Act 6.16 (p.274: inserting a dielectric into an isolated capacitor), Act 6.22 (p.275: build a capacitor), Act 6.18 (p.279: applications). Confirm whether charging and discharging with a time constant is covered.
- **Concept / why interactive:** the effect of a dielectric depends on whether the battery stays connected.
- **Simulate / show:** a parallel-plate capacitor with adjustable area, separation and dielectric constant; battery connected or disconnected; C = εA/d, Q = CV and energy ½CV²; series and parallel combinations; a charging curve if the book covers it.
- **Controls:** A, d, κ, V, connected or isolated.
- **Method:** formulas; optional ODE for the RC curve.
- **Expected outcome:** disconnected plus dielectric lowers V (Act 6.16); connected plus dielectric raises Q.
- **Validation:** formulas and energy bookkeeping.
- **Assessment hooks:** equivalent capacitance; predict what changes.
- **Links:** PH-18.

### PH-20 Household Circuit Components (resistor colour code, lamp efficiency)
**Priority:** P3 · **Effort:** S · **Archetype:** FC
- **Book refs:** PHYS Unit 6 §6.7 *Electric circuits in our surroundings* pp.280–286: Act 6.19 (p.281), Act 6.20 (p.282: decode a resistor colour code), Act 6.21 (p.282: visit a repair shop); lamp efficiency Acts 6.13–6.14 (pp.263–265: lumens and watts of incandescent and other lamps).
- **Simulate / show:** a resistor reader and writer (colour bands ↔ value ± tolerance); a lamp comparison of lumens per watt and running cost with a user-set electricity tariff; why homes use parallel wiring; a fuse overload demo.
- **Controls:** bands, wattage, hours, tariff.
- **Method:** lookup tables and arithmetic.
- **Validation:** table tests. **Assessment hooks:** Act 6.20. **Links:** PH-18.
- **Concept / expected outcome:** correct decoding and cost comparison; low simulation value, so build last.

### PH-21 Nucleus Builder and Binding Energy
**Priority:** P2 · **Effort:** M · **Archetype:** PS (static view) / CE chart
- **Book refs:** PHYS Unit 7 §7.1 *The nucleus* pp.288–298 (Act 7.1, p.291: collect pictures of nuclear particles; Act 7.2, p.297: select isotopes); §7.1.1 historical origins; binding energy and mass defect belong with §7.4.
- **Concept / why interactive:** the notation ᴬ_Z X, isotopes and stability become clear when the student adds protons and neutrons.
- **Simulate / show:** build a nuclide by adding protons and neutrons with live A, Z, N and symbol; isotopes of one element; a chart of neutron number against proton number with the stability band; unstable nuclides flagged; a binding-energy-per-nucleon curve shared with PH-23.
- **Controls:** Z, N sliders, element picker.
- **Method:** isotope lookup table (stable versus radioactive); an optional semi-empirical mass formula for the curve.
- **Expected outcome:** nuclides far from the band are flagged as unstable.
- **Validation:** table lookups; formula versus reference binding energies within a few percent.
- **Assessment hooks:** count protons and neutrons; identify isotopes.
- **Links:** CH-02, PH-23.

### PH-22 Radioactive Decay and Half-Life Lab
**Priority:** P1 · **Effort:** M · **Archetype:** PS
- **Book refs:** PHYS Unit 7 §7.2 *Radioactivity* pp.299–311 (Act 7.3, p.302: discharge and radioactivity; Act 7.4, p.306: safety discussion; Act 7.5, p.307: detectors; **Act 7.6, p.309: half-life experiments using free online applets**); §7.3 *Use of nuclear radiation* pp.312–315 (Act 7.8, p.313).
- **Concept / why interactive:** decay is random; the smooth exponential appears only for large numbers. A real source cannot be used in a school.
- **Simulate / show:** a grid of N₀ nuclei (about 400–10 000) decaying at random each time step with probability p = 1 − 2^(−Δt/T); counts and activity against the exact exponential; many repeated runs showing fluctuations; decay chains (optional); alpha, beta and gamma sources with paper, aluminium and lead absorbers of adjustable thickness and a Geiger counter; scenarios from §7.3 (medical tracers, carbon dating).
- **Controls:** N₀, half-life, time step, repeated trials, absorber material and thickness, source type.
- **Method:** Monte-Carlo with a seeded generator; N(t) = N₀·2^(−t/T) overlay; absorber model I = I₀e^(−μx) with qualitative coefficients clearly marked as illustrative.
- **Expected outcome:** small N looks noisy, large N smooth; on average half remain at t = T.
- **Validation:** the mean of many runs lies within 3σ of the formula; same seed reproduces a run.
- **Assessment hooks:** read half-life from a plot; compute the remaining mass after n half-lives.
- **Links:** M-13, CH-17.

### PH-23 Nuclear Reactions and Mass–Energy
**Priority:** P1 · **Effort:** M · **Archetype:** PS
- **Book refs:** PHYS Unit 7 §7.4 *Nuclear reaction and energy production* pp.316–322 (**Act 7.9, p.318: simulate nuclear reactions using marbles**; Act 7.10, p.320: research topics; p.322: observe nuclear-collision applets and a virtual-laboratory simulation).
- **Concept / why interactive:** chain reactions and the control of a reactor cannot be shown in a lab.
- **Simulate / show:** (1) a marble-collision analogue: projectiles striking a target cluster, counting captures; (2) a fission chain reaction on a 2D lattice with fuel, moderator and control rods, showing the neutron population and multiplication factor k (below 1, equal to 1, above 1); (3) a nuclear-equation checker (A and Z conserved) with Δm → E using 931.5 MeV per atomic mass unit for fission and fusion examples; (4) the binding-energy-per-nucleon curve with reactions marked.
- **Controls:** enrichment, control-rod insertion, moderator, initial neutrons, reaction choice.
- **Method:** stochastic neutron transport with probabilities per cell; k from average offspring; symbol parser for equations.
- **Expected outcome:** k < 1 dies out, k > 1 grows exponentially, rods hold power steady.
- **Validation:** A and Z conservation; Δm → E against reference values; k from simulation versus expectation.
- **Assessment hooks:** complete nuclear equations; compute energy released.
- **Links:** PH-21, PH-22, PH-11.

### PH-24 Radiation Safety (time, distance, shielding)
**Priority:** P2 · **Effort:** S · **Archetype:** PS / CE
- **Book refs:** PHYS Unit 7 §7.5 *Safety rules against hazards of nuclear radiation* pp.323–332.
- **Concept / why interactive:** halving the distance quadruples the dose; the safety rules become quantitative.
- **Simulate / show:** dose rate against distance (inverse square), exposure time and shielding thickness; a worker scenario with a dose-accumulation chart; protective equipment choices; the ALARA idea (as low as reasonably achievable).
- **Controls:** source strength, distance, time, shielding.
- **Method:** a simplified dose model D ∝ A·t·e^(−μx)/d², labelled as a teaching model.
- **Expected outcome:** the dose falls as expected with each of the three measures.
- **Validation:** formula checks.
- **Assessment hooks:** choose the safest working arrangement.
- **Links:** PH-22.

---

## 7. Chemistry catalogue (Grade 11)

*Section start pages from the Chemistry table of contents (printed pages): Unit 1 — 1.2 p.3 · 1.3 p.6 (1.3.1 p.6, 1.3.2 p.9, 1.3.3 p.11) · 1.4 p.12 · 1.5 p.15 (1.5.2 p.18, 1.5.3 p.23, 1.5.4 p.25, 1.5.5 p.32, 1.5.6 p.33) · 1.6 p.34 (1.6.2 p.36, 1.6.3 p.39) · 1.7 p.41 · 1.8 p.47 (1.8.3 p.49). Unit 2 — 2.2 p.69 · 2.3 p.83 (2.3.1 p.100, 2.3.2 p.107) · 2.4 p.111 · 2.5 p.114 (2.5.2 p.131) · 2.6 p.135. Unit 3 — 3.2 p.147 · 3.3 p.150 (3.3.2 p.153) · 3.4 p.173 · 3.5 p.180. Unit 4 — 4.2 p.193 · 4.3 p.207. Unit 5 — 5.2 p.222 (5.2.4 p.228, 5.2.5 p.239, 5.2.6 p.245, 5.2.7 p.253). Unit 6 — 6.2 p.265 · 6.3 p.287 · 6.4 p.292 · 6.5 p.313 · 6.6 p.319. Numbered experiments are laboratory procedures that need reagents, heat or electricity; they are the strongest virtual-lab cases in the book. Experiment 4.2 was not found by the extraction; verify the numbering in Unit 4.*

### CH-01 Cathode-Ray Tube and Rutherford Scattering
**Priority:** P1 · **Effort:** M · **Archetype:** PS (with CE plots)
- **Book refs:** CHEM Unit 1 §1.3 *Early experiments to characterize the atom* pp.6–12: §1.3.1 discovery of the electron pp.6–9 (cathode ray, KW), §1.3.2 radioactivity and the discovery of the nucleus pp.9–11 (Rutherford, KW pp.6, 10–12), §1.3.3 discovery of the neutron p.11.
- **Concept / why interactive:** these historic experiments are explained in words; the student should reproduce the evidence.
- **Simulate / show:** (1) a cathode-ray tube with adjustable electric plates and a magnetic field; the beam deflects; balancing E and B gives the speed v = E/B; a Thomson-style e/m estimate with measurement noise. (2) A gold-foil experiment firing alpha particles at a thin foil: most pass straight, a few scatter at large angles, very rare ones bounce back; a scattering-angle histogram; a toggle to the "plum-pudding" model that predicts only small deflections.
- **Controls:** plate voltage, magnetic field, accelerating voltage; foil thickness, atomic number, alpha energy, number of particles.
- **Method:** classical trajectories F = q(E + v × B) integrated with RK4; for scattering use random impact parameters and the Rutherford relation b = (kqQ/2E)·cot(θ/2); compare with the 1/sin⁴(θ/2) distribution.
- **Expected outcome:** deflection direction flips with the field sign; only a tiny fraction scatters above 90°.
- **Validation:** recovered e/m within the noise bounds; histogram versus the analytic distribution.
- **Assessment hooks:** explain what each observation shows; compute e/m.
- **Links:** PH-17, PH-23.

### CH-02 Isotopes and Average Atomic Mass
**Priority:** P2 · **Effort:** S · **Archetype:** CE
- **Book refs:** CHEM Unit 1 §1.4 *Make-up of the nucleus* pp.12–15: §1.4.1 subatomic particles p.12, §1.4.2 atomic mass and isotopes p.13.
- **Simulate / show:** a mass-spectrum-style bar chart with draggable abundance bars; live weighted average atomic mass; match an element to its abundance data; isotope notation.
- **Controls:** isotope masses and abundances. **Method:** weighted mean; abundances sum to 100%.
- **Concept / expected outcome:** the average moves with the abundances and is not a whole number.
- **Validation:** sums and known elements (for example chlorine). **Assessment hooks:** compute an average atomic mass.
- **Links:** PH-21.

### CH-03 Electromagnetic Radiation and the Photoelectric Effect
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** CHEM Unit 1 §1.5.1 *Electromagnetic radiation* pp.15–17 and §1.5.2 *The quantum theory and photon* pp.18–22 (photoelectric effect KW pp.19, 22–23).
- **Concept / why interactive:** the threshold frequency behaviour contradicts classical expectations and is best discovered by experiment.
- **Simulate / show:** the electromagnetic spectrum from radio to gamma with λ, ν and E = hν; a wave view with c = λν. A photoelectric cell: choose a metal (work function Φ), vary the light frequency and intensity, and see electrons ejected, their maximum kinetic energy KEmax = hν − Φ and the stopping voltage.
- **Controls:** wavelength or frequency, intensity, metal, retarding voltage.
- **Method:** formulas; emission rate proportional to intensity only above the threshold.
- **Expected outcome:** below the threshold frequency no electrons appear at any intensity; raising intensity changes the current, not the energy.
- **Validation:** energy equation and threshold tests.
- **Assessment hooks:** compute KEmax; find the threshold wavelength.
- **Links:** CH-04, M-22.

### CH-04 Atomic Spectra and the Bohr Hydrogen Model
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** CHEM Unit 1 §1.5.3 *Atomic spectra* pp.23–25; §1.5.4 *The Bohr model of the hydrogen atom* pp.25–32 (Rydberg KW p.28); §1.5.5 *Limitations of the Bohr model* pp.32–33; §1.5.6 *Wave–particle duality* p.33.
- **Simulate / show:** a Bohr atom with energy levels Eₙ = −13.6/n² eV and radii rₙ = n²a₀; clickable transitions that emit or absorb a photon (ΔE = hν); the resulting lines drawn on a wavelength axis with colours for the visible Balmer series; the Lyman and Paschen series; the Rydberg formula 1/λ = R(1/n₁² − 1/n₂²).
- **Controls:** initial and final n, series filter, spectrum zoom.
- **Method:** formulas; wavelength-to-colour mapping.
- **Concept / expected outcome:** discrete lines (for example about 656, 486, 434 and 410 nm for Balmer) instead of a continuous spectrum.
- **Validation:** wavelengths against reference values within 0.1 nm.
- **Assessment hooks:** compute the wavelength for n = 3 → 2.
- **Links:** CH-03, CH-05.

### CH-05 Quantum Numbers and Orbital Shapes
**Priority:** P2 · **Effort:** L · **Archetype:** MV
- **Book refs:** CHEM Unit 1 §1.6 *The quantum mechanical model of the atom* pp.34–41: Heisenberg's principle p.35, quantum numbers p.36, shapes of atomic orbitals p.39.
- **Simulate / show:** choose (n, l, mₗ, mₛ) with a validity check; 3D probability-density clouds for s, p and d orbitals with rotation; a radial distribution plot; counts of orbitals per subshell and shell; a qualitative uncertainty demo.
- **Controls:** the four quantum numbers, camera, cloud density.
- **Method:** hydrogen-like wavefunctions in real form sampled by rejection sampling; radial functions for n ≤ 3.
- **Concept / expected outcome:** p orbitals are dumbbells along axes; radial nodes number n − l − 1.
- **Validation:** numerical normalisation; node counts. **Assessment hooks:** which sets of quantum numbers are allowed.
- **Links:** CH-06, CH-12.

### CH-06 Electron Configuration Builder
**Priority:** P1 · **Effort:** S–M · **Archetype:** CE (diagram view)
- **Book refs:** CHEM Unit 1 §1.7 *Electronic configurations and orbital diagrams* pp.41–47; §1.7.1 ground-state configurations p.42; Aufbau, Hund and Pauli rules pp.41–42 (KW).
- **Simulate / show:** choose element Z; fill orbital boxes one electron at a time (click or auto); rule violations are flagged with the rule's name; exceptions (for example Cr and Cu) highlighted; noble-gas shorthand; valence electrons; ions by adding or removing electrons.
- **Controls:** Z, step mode, rule enforcement on or off, ion charge.
- **Method:** Madelung filling order plus an exceptions table (confirm the Z range the book covers).
- **Concept / expected outcome:** a wrong placement triggers a specific rule message.
- **Validation:** all supported Z against a reference table.
- **Assessment hooks:** write a configuration; count unpaired electrons.
- **Links:** CH-05, CH-07, CH-13.

### CH-07 Periodic Table and Periodic Trends Explorer
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** CHEM Unit 1 §1.8 *Electronic configurations and the periodic table* pp.47–58: §1.8.1 modern periodic table p.47, §1.8.2 classification p.48, §1.8.3 periodic properties pp.49–58 (atomic radius KW 47, 50–51; ionisation energy 52–54; electron affinity 55–56; electronegativity 49, 56), §1.8.4 advantages of classification p.58.
- **Simulate / show:** an interactive periodic table with a property heat-map (radius, first ionisation energy, electron affinity, electronegativity, metallic character); an element card (configuration, group, period, block); line charts of a property along a period or down a group; compare two elements; atom versus ion radius if the book covers it.
- **Controls:** property selector, group or period filter, element picker.
- **Method:** a data file of element properties (cross-check the values against the book's tables and cite an openly licensed source).
- **Expected outcome:** the trend lines agree with the book's statements (radius decreases across a period).
- **Validation:** spot checks against textbook tables; trend monotonicity tests with known exceptions flagged.
- **Assessment hooks:** rank elements by a property; predict the trend.
- **Links:** CH-06.

### CH-08 Ionic Bonding and Properties Lab
**Priority:** P1 · **Effort:** M · **Archetype:** WB (with GC)
- **Book refs:** CHEM Unit 2 §2.2 *Ionic bonds* pp.69–83: §2.2.1 Lewis electron-dot symbols p.71, §2.2.2 formation of ionic bonds p.72, §2.2.3 exceptions to the octet rule p.76, §2.2.4 properties p.79; **Exp 2.1** (p.79) solubility of ionic compounds, **Exp 2.2** (p.80) thermal behaviour, **Exp 2.3** (pp.80–82) electrical conductivity, **Exp 2.4** (p.82).
- **Concept / why interactive:** the properties of ionic compounds follow from their structure; the book's experiments need chemicals and a power source.
- **Simulate / show:** (1) electron-transfer animation (for example Na + Cl → Na⁺ + Cl⁻) with Lewis dots and a formula builder by charge balance; (2) a virtual bench: test solubility in water and a non-polar solvent, heat a sample (melting), test conductivity of the solid, the melt and the aqueous solution with a bulb or ammeter, and record a results table; (3) a shear demo where shifting a lattice layer brings like charges together (brittleness).
- **Controls:** elements or ions, compound, physical state, temperature, solvent.
- **Method:** a rule-based property database (about 12 compounds including covalent contrasts such as sugar) driving scripted observations; a simple lattice displacement model for the shear demo.
- **Expected outcome:** conductivity only when molten or dissolved; the solid does not conduct.
- **Validation:** property database against the book's expected results for Exp 2.1–2.4.
- **Assessment hooks:** predict observations; classify an unknown compound.
- **Links:** CH-10, CH-11, CH-14.

### CH-09 Lewis Structures and Molecular Geometry (VSEPR)
**Priority:** P1 · **Effort:** L · **Archetype:** MV
- **Book refs:** CHEM Unit 2 §2.3 *Covalent bonds and molecular geometry* pp.83–111; §2.3.1 molecular geometry p.100; VSEPR and bond angles pp.100–106 (KW); Lewis structures pp.83–94 (KW); polarity and electronegativity differences pp.94, 99, 104 (KW).
- **Concept / why interactive:** shapes are three-dimensional; two-dimensional drawings mislead.
- **Simulate / show:** choose a central atom, ligands and lone pairs to build a Lewis structure with formal-charge and octet checks (including exceptions covered in the book); the 3D VSEPR shape (linear, trigonal planar, bent, tetrahedral, trigonal pyramidal, trigonal bipyramidal, seesaw, T-shaped, octahedral, square pyramidal, square planar — limit to the book's scope) with bond angles; bond dipoles and the net dipole to decide polarity; rotate and zoom.
- **Controls:** central atom, bonding and lone pairs, ligand atoms, ball-and-stick or space-filling.
- **Method:** electron-domain geometry table; 3D coordinates from templates; dipole vector sum from electronegativity differences.
- **Expected outcome:** water bent with an angle near 104.5° (check the book's value); carbon dioxide linear and non-polar.
- **Validation:** table-driven tests; formal charges sum to the overall charge.
- **Assessment hooks:** predict shape and polarity.
- **Links:** CH-12, CH-10.

### CH-10 Intermolecular Forces and Covalent Compound Properties
**Priority:** P2 · **Effort:** M · **Archetype:** WB (with PS view)
- **Book refs:** CHEM Unit 2 §2.3.2 *Intermolecular forces in covalent compounds* pp.107–111 (hydrogen bonding KW pp.108–110); **Exp 2.5** (p.96) melting point of a covalent compound; **Exp 2.6** (p.97) effect of electricity and solvents on covalent compounds.
- **Simulate / show:** molecules interacting in 2D with dipole–dipole, dispersion and hydrogen-bond strengths (qualitative); a boiling-point comparison chart (H₂O versus H₂S, alkanes by chain length); virtual versions of Exp 2.5–2.6 (heat a sample and read the melting point; test conductivity and solubility in polar and non-polar solvents, "like dissolves like").
- **Controls:** molecule, temperature, solvent polarity.
- **Method:** property tables for the charts; a simple Lennard-Jones plus dipole model for visuals only (not research-grade).
- **Expected outcome:** hydrogen-bonded compounds have unusually high boiling points.
- **Validation:** table values; qualitative equilibrium distances.
- **Assessment hooks:** rank boiling points.
- **Links:** CH-08, CH-16, PH-12.

### CH-11 Metallic Bonding (electron-sea model)
**Priority:** P3 · **Effort:** S · **Archetype:** PS
- **Book refs:** CHEM Unit 2 §2.4 *Metallic bonding* pp.111–114: electron-sea model p.112, properties of metals p.112.
- **Simulate / show:** a lattice of cations in a sea of mobile electrons; applying a voltage makes electrons drift (conduction); heating increases vibration; shearing slides layers without repulsion (malleability) compared with a brittle ionic crystal.
- **Controls:** voltage, temperature, shear force. **Method:** simple particle animation.
- **Concept / expected outcome:** metals deform without breaking and conduct. **Validation:** visual checks only.
- **Assessment hooks:** match properties to the model. **Links:** CH-08.

### CH-12 Hybridization (Valence Bond Theory) Visualizer
**Priority:** P1 · **Effort:** L · **Archetype:** MV
- **Book refs:** CHEM Unit 2 §2.5.1 *Valence bond (VB) theory* pp.115–131 (hybridization KW pp.114, 119–130; sp³ KW pp.119, 122–127; bond angles pp.119, 122–125, 127, 130).
- **Concept / why interactive:** mixing orbitals is an abstract idea that is clear in an animation.
- **Simulate / show:** s and p orbitals mixing into sp, sp² and sp³ (and sp³d, sp³d² if the book covers them) with the resulting lobes and bond angles; example molecules (CH₄, C₂H₄, C₂H₂, NH₃, H₂O); sigma (end-on) and pi (side-on) overlap; counting σ and π bonds in a structure.
- **Controls:** molecule or hybrid type; a mixing slider (0 to 1); orbital visibility.
- **Method:** precomputed real-valued hybrid lobe meshes with orientation matrices.
- **Expected outcome:** angles of 109.5° (sp³), 120° (sp²) and 180° (sp).
- **Validation:** angles computed from the lobes against ideal values.
- **Assessment hooks:** identify the hybridization of an atom; count σ and π bonds.
- **Links:** CH-09, CH-05.

### CH-13 Molecular Orbital Diagram Builder
**Priority:** P2 · **Effort:** M · **Archetype:** CE (diagram view)
- **Book refs:** CHEM Unit 2 §2.5.2 *Molecular orbital theory (MOT)* pp.131–135 (KW pp.131–134; filling by Aufbau, Pauli and Hund).
- **Simulate / show:** homonuclear diatomics (H₂ to F₂): atomic orbital levels combining into σ, σ*, π and π* with electrons filled in; bond order = (bonding − antibonding)/2; magnetism (paramagnetic O₂); ions (O₂⁻, N₂⁺) by changing the electron count.
- **Controls:** molecule, electron count ±.
- **Method:** a static energy-ordering table with the correct order switch for N₂ versus O₂.
- **Concept / expected outcome:** bond order and magnetism shown for each species.
- **Validation:** bond orders against the book. **Assessment hooks:** predict stability.
- **Links:** CH-06.

### CH-14 Crystal Structures and Unit Cells
**Priority:** P2 · **Effort:** L · **Archetype:** MV
- **Book refs:** CHEM Unit 2 §2.6 *Types of crystal* pp.135–144 (unit cell KW p.136); Unit 3 §3.5 *The solid state* pp.180–192. Confirm which cubic lattices the book treats.
- **Simulate / show:** 3D unit cells (simple cubic, body-centred, face-centred), NaCl, diamond, graphite layers and ice; atoms per cell, coordination number and packing efficiency; rotate, slice and build a supercell; compare properties by crystal type (ionic, covalent network, molecular, metallic).
- **Controls:** structure, supercell size, atom radius scale.
- **Method:** lattice generation with a basis; fractional-atom counting by position.
- **Expected outcome:** face-centred cubic gives 4 atoms per cell and 74% packing.
- **Validation:** formulas for counts and packing.
- **Assessment hooks:** classify a solid from its properties.
- **Links:** CH-08, CH-11, M-08.

### CH-15 Gas Laws Particle Simulator
**Priority:** P0 · **Effort:** L · **Archetype:** PS
- **Book refs:** CHEM Unit 3 §3.2 *Kinetic theory and properties of matter* pp.147–150; §3.3 *The gaseous state* pp.150–172 with §3.3.1 kinetic molecular theory pp.152–153 and §3.3.2 *The gas laws* pp.153–172 (Boyle KW pp.153–159; Charles pp.159–161; Gay-Lussac pp.163–164; Avogadro pp.165–166; ideal gas pp.166–168; Graham's law pp.169–172); **Exp 3.2** (p.161) the effect of temperature on the volume of a gas; **Exp 3.3** (p.170) diffusion of gases. Verify where Dalton's law of partial pressures is treated.
- **Concept / why interactive:** the gas laws are macroscopic facts that follow from moving particles.
- **Simulate / show:** particles in a box with a movable piston, heater or cooler and a pump; live pressure, volume, temperature and amount; graphs for Boyle (P–V), Charles (V–T), Gay-Lussac (P–T), Avogadro (V–n) and the ideal gas equation PV = nRT with dashed theoretical overlays; a speed-distribution histogram that shifts with temperature; a gas mixture with partial pressures; a diffusion race between two gases of different molar mass (Graham: rate ratio √(M₂/M₁)) reproducing Exp 3.3.
- **Controls:** n, T, V (piston), gas type, "hold constant" locks (isothermal, isobaric, isochoric).
- **Method:** event-driven or fixed-step 2D hard-sphere dynamics (100–500 particles) with elastic wall collisions; pressure from momentum transfer averaged over a window; temperature from mean kinetic energy; an analytic mode without noise for large systems.
- **Expected outcome:** the product PV stays constant at constant T within statistical noise; the Exp 3.2 data extrapolate to about −273 °C.
- **Validation:** simulated P within 5% of nRT/V for N ≥ 200; speed distribution versus Maxwell–Boltzmann; Graham ratio within 5%.
- **Assessment hooks:** Exp 3.2 data regression; gas-law problems.
- **Links:** CH-16, CH-17, CH-18, PH-15.

### CH-16 Liquids: Vapor Pressure, Boiling and Energy Changes
**Priority:** P1 · **Effort:** M · **Archetype:** PS
- **Book refs:** CHEM Unit 3 §3.4 *The liquid state* pp.173–180 with §3.4.1 energy changes in liquids p.174 (vapor pressure KW pp.173, 175–179; boiling pp.173, 177–178); **Exp 3.4** (p.179) observing the vapor pressure of a liquid; a phase-change demonstration appears in the same unit (verify the page).
- **Simulate / show:** a closed container with liquid and vapor particles where evaporation and condensation rates equalise (dynamic equilibrium); vapor pressure against temperature for several liquids; boiling when vapor pressure equals external pressure (pressure slider for altitude or vacuum); a comparison of liquids by intermolecular force; a link to the heating curve in PH-15.
- **Controls:** temperature, external pressure, liquid, container volume.
- **Method:** a particle or rate model with evaporation rate ∝ exp(−ΔH/RT); vapor-pressure data for water, ethanol and ether (use a documented dataset).
- **Expected outcome:** higher T gives higher vapor pressure; water boils at 100 °C at 1 atm and lower under reduced pressure.
- **Validation:** equilibrium counts balance; curves against data within tolerance.
- **Assessment hooks:** boiling point at reduced pressure; rank volatility.
- **Links:** PH-15, CH-10, CH-15.

### CH-17 Reaction Rate Lab and Collision Theory
**Priority:** P1 · **Effort:** L · **Archetype:** PS (with WB)
- **Book refs:** CHEM Unit 4 *Chemical kinetics* pp.193–221: §4.2 *The rate of a reaction* pp.193–206 (concentration–time graphs, average and instantaneous rate KW pp.202–203; **Exp 4.1**, p.204, measuring the rate of a reaction); §4.3 *Factors affecting the rate* pp.207–221 (**Exp 4.3**, p.211, surface area; **Exp 4.4**, p.212, concentration; **Exp 4.5**, p.213, temperature with sodium thiosulfate and HCl; **Exp 4.6**, p.215, catalyst with hydrogen peroxide decomposition); collision theory and activation energy pp.194, 207, 217–219 (KW) with energy-profile diagrams.
- **Concept / why interactive:** rate measurements need timing, gas collection and repeated runs; collision theory is a particle-level idea.
- **Simulate / show:** (A) a virtual bench for each factor: set up the reaction, run it, record a table, plot concentration or gas volume against time, and draw a tangent for the instantaneous rate; (B) a particle view where only collisions with enough energy (≥ Eₐ) and suitable orientation react, with sliders for temperature (kinetic energy distribution), concentration, surface area (particle size) and catalyst (lower Eₐ); (C) an energy-profile diagram with Eₐ, ΔH and the catalysed path.
- **Controls:** concentration, temperature, particle count, Eₐ, catalyst on or off, surface area.
- **Method:** stochastic collision model with reaction probability exp(−Eₐ/RT); an ODE check with d[A]/dt = −k[A]ⁿ; seeded for reproducibility.
- **Expected outcome:** doubling the concentration roughly doubles the collision count; a temperature rise increases the fraction above Eₐ (check the book's rule of thumb).
- **Validation:** simulated rate constants versus the Arrhenius expression; run-to-run reproducibility.
- **Assessment hooks:** determine order or trend from data; explain each factor.
- **Links:** CH-15, CH-18, M-13.

### CH-18 Chemical Equilibrium Simulator and Le Chatelier's Principle
**Priority:** P1 · **Effort:** L · **Archetype:** PS
- **Book refs:** CHEM Unit 5 *Chemical equilibrium* pp.222–263: §5.2.1 reversible and irreversible reactions p.224; §5.2.2 attainment and characteristics p.225; §5.2.3 conditions p.226; §5.2.4 equilibrium expression and constant p.228; §5.2.5 applications of the constant p.239 (reaction quotient KW pp.222, 224, 253, 259–260); §5.2.6 Le Chatelier's principle pp.245–252 (**Exp 5.1**, p.248, change of concentration; **Exp 5.2**, p.252, change of temperature — verify the reagents); §5.2.7 equilibrium and industry p.253 (Haber KW pp.254–260; contact process pp.253, 257–260).
- **Concept / why interactive:** equilibrium is dynamic; stresses and shifts are easier to predict after watching them.
- **Simulate / show:** A + B ⇌ C + D with animated particles and a concentration–time plot that levels off as forward and reverse rates meet; a Q-versus-K indicator (Q < K shifts forward); stress buttons (add or remove a species, change T for an endothermic or exothermic reaction, change volume for gases with Δn ≠ 0, add a catalyst) with the shift arrow and the new equilibrium; virtual versions of Exp 5.1–5.2; a Haber and contact-process conditions explorer showing the yield versus rate trade-off.
- **Controls:** initial amounts, K (or ΔH and T), stress actions, volume.
- **Method:** mass-action ODEs integrated numerically; equilibrium by solving the K expression; simplified van 't Hoff dependence for temperature; particle animation driven by the ODE state.
- **Expected outcome:** after each stress the concentrations move in the direction Le Chatelier predicts; K changes only with temperature; a catalyst changes speed, not position.
- **Validation:** Q = K within 1e-6 at equilibrium; analytic solutions for simple cases.
- **Assessment hooks:** predict the shift; compute K from data.
- **Links:** CH-15, CH-17, CH-19.

### CH-19 Equilibrium Constant Solver (ICE tables) and Industrial Equilibria
**Priority:** P2 · **Effort:** M · **Archetype:** SY
- **Book refs:** CHEM Unit 5 §5.2.4 pp.228–238 (equilibrium expression; partial-pressure forms KW pp.230–243); §5.2.5 *Applications of the equilibrium constant* pp.239–244; §5.2.7 pp.253–262.
- **Simulate / show:** enter a balanced equation, initial concentrations and K to get an ICE table solved step by step (quadratic solution, with an optional "x is small" approximation and its validity check); Q-versus-K direction; Kp ↔ Kc conversion; charts of yield against T and P for ammonia and sulfur trioxide.
- **Controls:** coefficients, initial values, K, T, P.
- **Method:** polynomial root solving (Newton or bisection).
- **Concept / expected outcome:** a worked table that matches the book's examples.
- **Validation:** residual |Q − K| below 1e-8.
- **Assessment hooks:** compute equilibrium concentrations.
- **Links:** CH-18, M-05.

### CH-20 Organic Molecule Builder and IUPAC Naming Trainer
**Priority:** P2 · **Effort:** L · **Archetype:** MV (with SY)
- **Book refs:** CHEM Unit 6 pp.264–330: §6.2 alcohols and ethers (classification p.267, nomenclature p.269, ethers p.283); §6.3 aldehydes and ketones (nomenclature p.288); §6.4 carboxylic acids (nomenclature p.292); §6.5 esters (nomenclature p.313); §6.6 fats and oils (structure p.320).
- **Simulate / show:** a skeletal structure editor with a 3D ball-and-stick view; automatic functional-group detection and name generation for supported families (chains up to about 8 carbons, simple branching, one functional group); naming quizzes in both directions; an isomer enumerator for C₃–C₅ alcohols and ethers; primary, secondary and tertiary highlighting; boiling-point and solubility trends against chain length.
- **Controls:** editor tools, preset library, quiz mode.
- **Method:** a graph-based structure with canonicalisation for naming; a cheminformatics library if its licence and size allow, otherwise a limited custom namer.
- **Concept / expected outcome:** correct names for the book's examples.
- **Validation:** a test set of about 100 textbook structure–name pairs.
- **Assessment hooks:** nomenclature exercises.
- **Links:** CH-21, CH-09, CH-10.

### CH-21 Organic Reactions and Preparations Virtual Lab
**Priority:** P2 · **Effort:** M · **Archetype:** WB
- **Book refs:** CHEM Unit 6: **Exp 6.2** (p.280) reactions of alcohols with active metals; **Exp 6.3** (p.309) a laboratory preparation in the carboxylic-acid section (verify the procedure); §6.2.4 preparation of alcohols pp.272–277; §6.2.5 chemical properties pp.277–282; §6.4.3–6.4.4 pp.303–310; §6.5.5 preparation of esters p.318; §6.6.4 hardening of oils p.322.
- **Simulate / show:** a bench with apparatus (test tubes, flask, condenser, burner, delivery tube, gas jar) and reagents; step-by-step protocols with scripted observations (bubbles, colour or odour notes); safety checks (flammable alcohol near a flame triggers a warning); distillation of fermented ethanol; esterification under reflux; hydrogenation of oils (hardening) and soap-making if in scope.
- **Controls:** reagent choice, amounts, heat source, time.
- **Method:** a scripted reaction database (rules, observations, hazards) executed by the WB engine with measurement noise.
- **Expected outcome:** wrong apparatus choices give realistic failure feedback; correct setups reproduce the book's results.
- **Validation:** the reaction database reviewed against the textbook; protocol checklists.
- **Assessment hooks:** procedure ordering; observation recording; conclusions.
- **Links:** CH-20, CH-08.

---

## 8. Cross-subject links and shared components

Building these once serves many entries. This is the practical content of the platform's "unified" claim.

- **Vector engine:** M-17, M-18, M-24, PH-01, PH-02, PH-06, PH-08 (and PH-09 through the dot product).
- **Function and graph engine** (sampling, asymptotes, tracing, area and slope tools): M-01–M-04, M-20–M-23, M-25, the graph panels of PH-03, PH-09, PH-10, and the charts of CH-03, CH-04, CH-07, CH-13, CH-19.
- **Random and Monte-Carlo engine** (seeded, reproducible): M-13, PH-22, PH-23, CH-01, CH-15, CH-17.
- **Particle engine:** CH-15, CH-16, CH-17, CH-18, PH-15, PH-22, PH-23, CH-11.
- **Linear solver (exact and numeric):** M-14, M-15, PH-08, PH-18.
- **3D viewer:** M-08, the 3D mode of M-15, PH-02, CH-05, CH-09, CH-12, CH-14, CH-20.
- **Thermal and energy accounting:** PH-12–PH-15, CH-16.
- **Virtual wet-lab bench** (apparatus, reagents, scripted observations, measurement noise): CH-08, CH-10, CH-17, CH-18, CH-21; the calorimeter of PH-13 can reuse it.
- **Measurement and data tools** (instrument error, repeated trials, data table, graph, regression, error bars, export): every **Measure mode**.

**Topic bridges between subjects** (use the same objects in both places so that students see the connection): vectors (M-17 ↔ PH-01/PH-02); trigonometric graphs and harmonic motion (M-22, M-25 ↔ PH-09, PH-10); probability and random experiments (M-13 ↔ PH-22 radioactive decay); linear systems (M-15 ↔ PH-08 equilibrium and PH-18 circuits); function graphs (M-01 ↔ PH-03 kinematics graphs); gas, liquid and phase-change particle views (CH-15, CH-16 ↔ PH-15); atomic and nuclear structure (CH-01, CH-02 ↔ PH-21, PH-23); fields and charge (CH-01 ↔ PH-16, PH-17); 3D shapes (M-08 ↔ CH-14).

## 9. Priority summary and suggested build tiers

**Counts (72 entries):** P0 = 6 · P1 = 42 · P2 = 21 · P3 = 3. By subject: Mathematics 27 (3 P0, 17 P1, 6 P2, 1 P3); Physics 24 (2 P0, 14 P1, 7 P2, 1 P3); Chemistry 21 (1 P0, 11 P1, 8 P2, 1 P3).

**Tier 0 — one reference simulation per archetype** (build first to prove each engine): CE → M-01 · GC → M-17 · DR → M-13 · LS → M-15 · SY → M-09 · MS → PH-03 · FC → PH-18 · TH → PH-13 · PS → CH-15 · MV → CH-09 · WB → CH-08.

**Tier 1 — core set:** all remaining P1 entries. Forty-two P1 entries are too many for a first release, so choose among them with these rules: (1) at least five per subject; (2) every archetype represented; (3) prefer entries where the real experiment is impossible or unsafe in a school (nuclear, circuits, calorimetry, gas laws, kinetics, equilibrium); (4) prefer entries that several others reuse.

**Candidate first release (about 23 simulations, for the team to adjust):**
- Mathematics: M-01, M-04, M-07, M-13, M-15, M-17, M-19, M-22.
- Physics: PH-03, PH-07, PH-09, PH-11, PH-13, PH-17, PH-18, PH-22.
- Chemistry: CH-04, CH-07, CH-08, CH-09, CH-15, CH-17, CH-18.

**Tier 2** — all P2 entries. **Tier 3** — P3 entries (M-27, PH-20, CH-11); build only if capacity remains.

**Coverage metric (for the project report):** coverage = implemented entries ÷ listed entries, reported per unit and per subject. State the target coverage and justify the excluded entries.

## 10. Unit-by-unit coverage map

**Mathematics.** U1: M-01, M-02, M-03 · U2: M-04, M-05 · U3: M-06, M-07, M-08 · U4: M-09 · U5: M-10, M-11, M-12, M-13 · U6: M-14, M-15 · U7: M-16 · U8: M-17, M-18, M-19 · U9: M-20–M-25 · U10: M-26 · U11: M-27.
*Not simulated (low value):* §1.1 revision of relations (partly in M-02); §5.1 types of data (Act 5.1, classification of data); §6.1 definitions of matrix types; §7.1 and §7.4 pure algebraic simplification of complex numbers (only the plane picture is covered, in M-16); most of Unit 11.

**Physics.** U1: none · U2: PH-01, PH-02 · U3: PH-03, PH-04, PH-05 · U4: PH-06–PH-11 · U5: PH-12–PH-15 · U6: PH-16–PH-20 · U7: PH-21–PH-24.
*Not simulated:* §3.2 (equations of motion are covered inside PH-03); the concept sections §5.1 and §7.3 beyond PH-22; mostly descriptive parts of §6.7. **No projectile motion was found in this book** despite the unit title "motion in one and two dimensions"; check Grade 12 before deciding whether a projectile entry is needed.

**Chemistry.** U1: CH-01–CH-07 · U2: CH-08–CH-14 · U3: CH-15, CH-16 (solids are in CH-14) · U4: CH-17 · U5: CH-18, CH-19 · U6: CH-20, CH-21.
*Not simulated:* §1.2 history of atomic theory (text); §1.8.4 advantages of classification; the introductions (§2.1, 3.1, 4.1, 5.1, 6.1); the physical properties and uses sections of Unit 6 beyond the charts in CH-20.

## 11. Validation and test strategy per archetype

- **General rule:** each entry needs at least five test vectors taken from the book's worked examples (record the inputs and the printed answers), plus the numerical checks listed in the entry.
- **CE (curves):** compare sampled values with closed-form values; property classifiers against a symbolic truth table; edge cases at poles and jumps.
- **GC (geometry):** geometric invariants (distance preserved under rotation, perpendicular foot at a right angle); drag-stability tests.
- **DR (data and randomness):** fixed-seed reproducibility; statistical tests within 3σ; exact enumeration for small sample spaces.
- **LS (matrices and systems):** exact fraction arithmetic; residual checks; rank-based classification versus a reference library.
- **SY (symbolic):** random-point equivalence between original and transformed expressions; exhaustive truth-table checks.
- **MS (mechanics):** analytic solutions for each scenario; conservation of momentum and energy where they apply; time-step convergence (halving dt changes results by less than a stated tolerance).
- **FC (fields and circuits):** KCL and KVL residuals below 1e-9; analytic series/parallel values; symmetry checks for fields.
- **TH (thermal):** energy conservation; analytic steady states; numerical stability limits.
- **PS (particles and stochastic):** statistical agreement with theory (for example within 5%), ensemble means over many seeds, reproducibility.
- **MV (3D structures):** geometric reference data (bond angles, atom counts, packing fractions).
- **WB (wet-lab bench):** the reaction and property database reviewed against the book's expected observations; protocol checklists.
- **Performance and quality gates (platform level):** frame time under 16 ms on a low-end Android phone (assume 2–3 GB RAM), a bounded download size per simulation pack, offline start, keyboard operation, and all text in translation files.

## 12. Known gaps, assumptions and verification checklist

**Scope.** Grade 11 only. Grade 12 Mathematics, Physics and Chemistry books are to be added using this same format. Biology is out of scope.

**Extraction limits.** Mathematics is scanned and Physics has a damaged text layer, so both came through OCR; figures, worked examples and exercises were not reviewed one by one. Page numbers marked (KW) can be off by a few pages. Some headings were not recovered by OCR.

**Items to verify first**
- *Mathematics:* where the absolute-value-function section starts; the Unit 3 title and the start page of §3.2; whether the book uses the population or sample formula for variance and standard deviation; the class-boundary convention in §5.1; whether 3D vectors are in scope in Unit 8; which 3 × 3 determinant methods are taught; whether de Moivre's theorem or complex roots appear; whether reflection in y = mx + c is in §8.5; the tax tables in §11.4 (they may be out of date).
- *Physics:* which of the activities numbered 4.17–4.20 belong to §4.5 and which to §4.6; the missing §6.5 heading; the book's value of g and of Coulomb's constant; whether the vector (cross) product is taught; whether RC charging with a time constant is covered; whether thermal expansion includes anomalous water and bimetallic strips.
- *Chemistry:* the numbering of Experiment 4.2; the reagents used in Experiments 5.1, 5.2 and 6.3; where Dalton's law of partial pressures is treated; which cubic lattices and which VSEPR shapes are in scope; whether the book names the Rydberg formula and the spectral series.

**Intellectual property and licensing**
- Do not embed textbook text, figures or question wording in the product. Use the books as a reference for scope and notation only, and confirm permissions with the publisher or ministry before reusing any book content.
- Do not copy code or assets from existing simulation libraries (including PhET). Build original simulations and visuals.
- Use only openly licensed data (element properties, vapor pressures, isotope tables) and record each source and licence.

**Educational accuracy and safety.** Every simulation should be reviewed by a subject teacher for correctness and for fidelity to the book's notation. Where a model is simplified (for example the radiation dose model in PH-24 or the force-field visuals in CH-10), label it as a teaching model. Virtual labs do not replace safety training for real laboratories.

**Procedure for the coding agent**
1. Open the book PDF and, for each entry, confirm that the referenced section, activity or experiment exists and covers the stated scope.
2. Extract the book's worked examples for that entry as test vectors (inputs and printed answers).
3. Record any mismatch (page, scope, notation, constants) in the changelog and update the entry.
4. Propose merges or splits where two entries share an engine and a user flow.
5. Produce a coverage report per unit after each release.

## 13. Suggested machine-readable catalogue entry

Each entry in this document should be mirrored by a data file so that the platform, the dashboards and the coverage report share one source of truth. A possible shape:

```json
{
  "id": "PH-03",
  "title": "One-Dimensional Kinematics Lab",
  "subject": "physics",
  "grade": 11,
  "tracks": ["natural"],
  "priority": "P0",
  "effort": "M",
  "archetype": "MS",
  "bookRefs": [
    {"book": "PHYS", "unit": 3, "section": "3.3", "printedPages": [60, 69], "evidence": ["TOC", "Act 3.4"]}
  ],
  "controls": [
    {"name": "u", "label": "Initial velocity", "unit": "m/s", "min": -20, "max": 20, "default": 0},
    {"name": "a", "label": "Acceleration", "unit": "m/s^2", "min": -10, "max": 10, "default": 2}
  ],
  "modes": ["explore", "guided", "measure", "check"],
  "validation": ["analytic-vs-numeric", "graph-slope-area"],
  "assessmentHooks": ["slope-reading", "area-reading", "graph-matching"],
  "links": ["M-01", "PH-04"],
  "status": "planned"
}
```

## 14. Changelog

- **v0.1 (December 2026):** first catalogue from the Grade 11 Mathematics, Physics and Chemistry student textbooks; 72 entries; all references pending verification against the printed books.
