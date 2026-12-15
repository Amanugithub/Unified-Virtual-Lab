# Simulation Topic Catalogue — Grade 12 Mathematics, Physics and Chemistry

*Virtual Lab Platform capstone project (ASTU). Combined working catalogue v0.1, December 2026. Companion to `Simulation_Topic_Catalogue_Grade11.md`. It merges the Grade 12 Mathematics, Grade 12 Physics and Grade 12 Chemistry catalogues into one document with a single index, a single priority view and one list of items to verify.*

---

## 1. Purpose and how to use this document

This catalogue lists the topics in the Ethiopian **Grade 12** Mathematics, Physics and Chemistry student textbooks that benefit from an interactive demonstration, a simulation or a virtual-lab experiment. For each topic it says what to simulate, which controls the student gets, how to compute it, what the result should look like, how to test it, and where it appears in the book. It is a **starting point, not a final specification**: every book reference must be verified against the printed textbook before implementation, and **if this catalogue and the book disagree, the book wins**.

- **Same conventions as Grade 11.** Priorities P0–P3, effort S/M/L, the same engine families (archetypes), the same entry template and the same platform-wide requirements (Explore, Guided, Measure and Check modes; offline; deterministic with seeds; accessible; translatable). Read sections 1–4 of the Grade 11 catalogue first.
- **Where the entries come from.** The 30 Mathematics entries were written from the Grade 12 Mathematics textbook (scanned; OCR). The 35 Physics and 34 Chemistry entries were written from the Grade 12 Physics and Chemistry textbooks in separate sessions that did not have the Grade 11 catalogue; they followed the entry template and the Grade 11 IDs as given in the brief. In this merge every Grade 11 ID referenced anywhere was checked and resolves to the intended entry.
- **What the merge changed.** It unified the structure and the index, recomputed all counts, resolved overlaps with Grade 11 and between subjects (section 8), demoted one priority (PH12-34, P0 to P1), and added short *Merge note* lines to eight entries (PH12-02, PH12-11, PH12-23, PH12-34, PH12-35, CH12-11, CH12-19, CH12-22). All other entry text is as written by the source session.
- **Verification status.** The merge did not re-read the physics and chemistry textbooks. Each entry inherits the status of its source: Physics was read in full from the text layer; Chemistry Unit 1 was read in full but Units 2–5 only partly (section 12.1); Mathematics came through OCR. Treat any worked-example value quoted as a test vector as unconfirmed until a teacher checks it.
- **Intellectual property.** Do not embed book text, figures or question wording in the product. Build all simulations and visuals from scratch. Several books point students to external simulations (for example PhET); these appear under Book refs only and must not be copied. Use only openly licensed data, and record each source and licence.

## 2. Source books and citation conventions

| Code | Book | Pages and format | Page convention in this document |
|---|---|---|---|
| MATH12 | *Mathematics, Student Textbook, Grade 12* (Ministry of Education, 2023) | 426 PDF pages, scanned, OCR | **PDF page numbers** (printed numbers given only for some table-of-contents starts); printed ≈ PDF − 10 early, − 11 late |
| PHYS12 | *Physics, Student Textbook, Grade 12* (Ministry of Education, Aug 2023) | 186 PDF pages, text layer | **Printed page numbers**; PDF = printed + 6 |
| CHEM12 | *Chemistry, Student Textbook, Grade 12* (Ministry of Education, Aug 2023) | 298 PDF pages (last three blank), text layer | **Printed page numbers**; PDF = printed + 8 |

**Units.**
- **MATH12:** 1 Sequences and Series · 2 Introduction to Calculus · 3 Statistics · 4 Introduction to Linear Programming · 5 Mathematical Applications in Business.
- **PHYS12:** 1 Application of physics in other fields · 2 Two-dimensional motion · 3 Fluid mechanics · 4 Electromagnetism · 5 Basics of electronics.
- **CHEM12:** 1 Acid-Base Equilibria · 2 Electrochemistry · 3 Industrial Chemistry · 4 Polymers · 5 Introduction to Environmental Chemistry.
None of the three books labels any unit as specific to the natural or social science track; confirm this against the curriculum framework.

**Evidence tags used in Book refs.** (TOC) table of contents · (head) a heading seen in the body · (Act n.m) numbered Activity · (Exp n.m) numbered Experiment (Chemistry has 13; Physics has none, only Activities) · (Eg n.m) or (Ex n.m) worked example · (Exr n.m) exercise box · (Disc. n.m), (Brainstorming n.m), (EoU n) discussion, brainstorming and end-of-unit items (Physics) · (Fig n.m), (Tbl n.m) figure and table · (img) item printed as an image and read from the page raster · (KW) located by keyword search and approximate (±2 pages; verify).

## 3. Definitions and Grade 12 additions

- **Priority:** P0 = reference simulation that proves a *new* engine component; P1 = core (high teaching value, strong curriculum weight, or hard, unsafe or costly in a real school lab); P2 = valuable; P3 = optional.
- **Effort:** S one view and few controls; M several linked views or a non-trivial solver; L 3D, heavy solver or large rule base.
- **Archetypes:** the same eleven as Grade 11 — CE, GC, DR, LS, SY, MS, FC, TH, PS, MV, WB — plus one front-end label, **DL (extends SY)**, used for the gate-network views of PH12-34 and PH12-35 (see section 8).
- **New engine components that Grade 12 adds** (as identified by the source catalogues):
  - *Mathematics:* a calculus toolkit inside CE (reference M12-07); a sampling engine (M12-21); a finance engine (M12-26 to M12-28, M12-30); a small simplex solver (M12-24).
  - *Physics:* a transient, nonlinear circuit solver that extends the Grade 11 DC solver (reference PH12-30); a central-force orbit integrator (PH12-09, reused by PH12-08 and PH12-10); the gate-network front end (PH12-34, PH12-35).
  - *Chemistry:* an aqueous speciation solver (reference CH12-07); an electrochemical cell engine (reference CH12-14); a Faraday module (CH12-10 to CH12-13); a formula parser with an element and charge matrix (CH12-08, CH12-34); a chain-growth stochastic kernel (CH12-28, CH12-29).

## 4. Entry index (99 entries)

One row per entry. **Unit** is the book unit of the entry's subject.

| ID | Title | Unit | Priority | Effort | Archetype |
|---|---|---|---|---|---|
| M12-01 | Sequence Pattern Explorer | 1 | P2 | S–M | CE |
| M12-02 | Arithmetic and Geometric Sequence Lab | 1 | P1 | M | CE |
| M12-03 | Sigma Notation and Partial Sums Visualizer | 1 | P1 | M | SY (with CE) |
| M12-04 | Infinite Series Convergence Lab | 1 | P1 | M | CE |
| M12-05 | Real-Life Sequences Lab | 1 | P2 | S–M | CE |
| M12-06 | Average and Instantaneous Rate of Change | 2 | P1 | M | CE |
| M12-07 | Secant-to-Tangent Gradient Lab (calculus toolkit reference) | 2 | P0 | M | CE (new calculus toolkit) |
| M12-08 | Differentiability Explorer | 2 | P2 | M | CE |
| M12-09 | Differentiation Rules Workshop | 2 | P2 | M | SY (with CE) |
| M12-10 | Maximum and Minimum Explorer | 2 | P1 | M | CE |
| M12-11 | Tangent and Normal Line Lab | 2 | P1 | S–M | GC (with CE) |
| M12-12 | Applied Rates of Change: Motion and Quantities | 2 | P2 | M | CE (with MS) |
| M12-13 | Cost, Revenue and Profit Optimizer | 2 | P1 | M | CE |
| M12-14 | Running-Cost Optimization (average cost per mile) | 2 | P2 | S–M | CE |
| M12-15 | Riemann Sum and Area Lab | 2 | P1 | M | CE (calculus toolkit) |
| M12-16 | Definite Integral and Area Between Curves | 2 | P1 | M–L | CE (calculus toolkit) |
| M12-17 | Applications of Integration | 2 | P2 | M | CE (calculus toolkit) |
| M12-18 | Dispersion Measures Explorer | 3 | P1 | M | DR |
| M12-19 | Relative Dispersion Comparator | 3 | P2 | S–M | DR |
| M12-20 | Frequency Curve and Skewness Lab | 3 | P1 | M | DR (with CE) |
| M12-21 | Sampling Techniques Simulator | 3 | P1 | M–L | DR |
| M12-22 | Linear Inequality Grapher | 4 | P1 | S–M | GC |
| M12-23 | Linear Programming Corner-Point Lab with Sensitivity | 4 | P1 | M | GC (with LS) |
| M12-24 | LP Applications Workshop and Spreadsheet-Solver Model | 4 | P2 | M–L | SY (with LS and GC) |
| M12-25 | Ratio, Rate, Proportion and Percentage Lab | 5 | P3 | S | CE |
| M12-26 | Interest Growth Lab (simple and compound) | 5 | P2 | S–M | CE |
| M12-27 | Annuity and Iqub Simulator | 5 | P1 | M | CE (with DR) |
| M12-28 | Loan Amortization Schedule Visualizer | 5 | P1 | M | CE |
| M12-29 | Saving, Investing and Borrowing Planner | 5 | P3 | S–M | CE |
| M12-30 | Tax Calculator | 5 | P2 | S–M | SY (table-driven) |
| PH12-01 | Echo ranging: radar and ultrasound | 1 | P3 | S | CE |
| PH12-02 | Bohr hydrogen atom: emission and absorption | 1 | P3 | S | GC |
| PH12-03 | Stability and tipping: centre of mass over the base | 1 | P3 | S | MS |
| PH12-04 | Projectile motion lab: horizontal and inclined launch | 2 | P1 | M | MS |
| PH12-05 | Projectile virtual lab: launcher and ramp-track (measure mode) | 2 | P2 | M | MS |
| PH12-06 | Rotational kinematics and the linear–angular analogy | 2 | P1 | M | MS |
| PH12-07 | Torque, moment of inertia and rotational dynamics | 2 | P1 | M | MS |
| PH12-08 | Kepler's laws lab | 2 | P1 | M | MS |
| PH12-09 | Newtonian orbit sandbox: gravity as the centripetal force | 2 | P1 | M | MS |
| PH12-10 | Universal gravitation and surface gravity | 2 | P1 | S | MS |
| PH12-11 | Fluids at the particle level: compressibility, gas pressure and the ideal-gas law | 3 | P2 | M | PS |
| PH12-12 | Pressure, units, and absolute versus gauge pressure | 3 | P2 | S | CE |
| PH12-13 | Density, relative density and layering | 3 | P2 | S | WB |
| PH12-14 | Pascal's principle and the hydraulic press | 3 | P1 | M | MS |
| PH12-15 | Hydrostatic pressure: depth, density, container shape and water jets | 3 | P1 | M | MS |
| PH12-16 | Barometer, manometer and atmospheric pressure | 3 | P1 | M | WB |
| PH12-17 | Buoyancy sandbox: floating, sinking and Archimedes' principle | 3 | P1 | M | MS |
| PH12-18 | Archimedes weighing lab: apparent weight and density | 3 | P2 | M | WB |
| PH12-19 | Pipe flow: flow rate, continuity and streamlines | 3 | P1 | M | PS |
| PH12-20 | Pressure vessels and safety valves | 3 | P2 | S | TH |
| PH12-21 | Magnetic field lines of magnets and the Earth | 4 | P1 | M | FC |
| PH12-22 | Magnetic field of a straight wire and an electromagnet | 4 | P1 | M | FC |
| PH12-23 | Magnetic flux and Faraday's law | 4 | P1 | M | FC |
| PH12-24 | Magnet and coil experiment: induction and Lenz's law | 4 | P1 | M | FC |
| PH12-25 | Transformer | 4 | P1 | M | FC |
| PH12-26 | DC motor and AC generator | 4 | P2 | M | FC |
| PH12-27 | Electric bell and reed relay | 4 | P3 | S | FC |
| PH12-28 | Semiconductors: lattice, doping and carriers | 5 | P2 | M | PS |
| PH12-29 | P–N junction and diode characteristics (curve-tracer lab) | 5 | P1 | M | FC |
| PH12-30 | Rectifiers and smoothing: half-wave, bridge, capacitor | 5 | P0 | M | FC |
| PH12-31 | Diode applications: LED, photodiode, protection | 5 | P3 | S | FC |
| PH12-32 | Bipolar transistor: structure, bias and carrier flow | 5 | P2 | M | PS |
| PH12-33 | Common-emitter transistor lab: current gain, characteristics, amplifier and switch | 5 | P1 | M | FC |
| PH12-34 | Logic gate explorer: signals, gates and truth tables | 5 | P1 | M | DL (extends SY) |
| PH12-35 | Logic circuit lab: combining gates and identifying equivalents | 5 | P1 | M | DL (extends SY) |
| CH12-01 | Acid–base concepts: Arrhenius, Brønsted–Lowry, Lewis | 1 | P2 | S | SY |
| CH12-02 | Water autoionisation, Kw, pH and pOH | 1 | P1 | S | CE |
| CH12-03 | Weak acids and bases: Ka, Kb, percent ionisation | 1 | P1 | M | CE |
| CH12-04 | Common-ion effect and buffer lab | 1 | P1 | M | WB |
| CH12-05 | Salt hydrolysis predictor | 1 | P2 | S | SY |
| CH12-06 | Indicator colour transition explorer | 1 | P2 | S | CE |
| CH12-07 | Acid–base titration virtual lab (Exp 1.1) | 1 | P0 | L | WB |
| CH12-08 | Redox balancing step engine | 2 | P1 | M | SY |
| CH12-09 | Conductivity test virtual lab (Exp 2.1) | 2 | P2 | M | WB |
| CH12-10 | Electrolysis and preferential discharge lab (Exp 2.2) | 2 | P1 | L | WB |
| CH12-11 | Faraday's laws of electrolysis | 2 | P1 | M | WB |
| CH12-12 | Electroplating and copper refining lab (Exp 2.3) | 2 | P2 | M | WB |
| CH12-13 | Industrial electrolysis cells: aluminium and chlor-alkali | 2 | P2 | M | GC |
| CH12-14 | Galvanic cell builder and Daniell cell lab (Exp 2.4) | 2 | P0 | L | WB |
| CH12-15 | Standard electrode potentials and spontaneity predictor | 2 | P1 | M | CE |
| CH12-16 | Nernst equation, concentration cells and pH electrode | 2 | P1 | M | CE |
| CH12-17 | Batteries and hydrogen–oxygen fuel cell | 2 | P2 | M | FC |
| CH12-18 | Iron corrosion and protection | 2 | P1 | M | PS |
| CH12-19 | Haber–Bosch ammonia loop | 3 | P1 | M | CE |
| CH12-20 | Ammonia preparation and fountain lab (Exp 3.1, 3.2) | 3 | P1 | M | WB |
| CH12-21 | Nitric acid: Ostwald process and lab (Exp 3.3, 3.4) | 3 | P1 | M | WB |
| CH12-22 | Contact process for sulphuric acid | 3 | P2 | S | CE |
| CH12-23 | Solvay process for sodium carbonate | 3 | P2 | S | CE |
| CH12-24 | Soap and detergent lab (Exp 3.6, 3.7) | 3 | P2 | M | WB |
| CH12-25 | Ethanol by fermentation and distillation (Exp 3.5) | 3 | P2 | M | WB |
| CH12-26 | Materials manufacturing line stepper (glass, ceramics, cement) | 3 | P3 | S | GC |
| CH12-27 | Nutrient cycles and fertiliser fate in soil | 5 (also 3.3.3) | P2 | M | PS |
| CH12-28 | Addition (chain-growth) polymerisation | 4 | P1 | M | PS |
| CH12-29 | Nylon and condensation polymerisation lab (Exp 4.1) | 4 | P1 | M | WB |
| CH12-30 | Polymer structure, classification and properties viewer | 4 | P2 | M | MV |
| CH12-31 | Greenhouse effect and climate chemistry | 5 | P2 | M | TH |
| CH12-32 | Water quality: dissolved oxygen, BOD, eutrophication | 5 | P2 | M | CE |
| CH12-33 | Atmospheric chemistry: acid rain, NOx and CFC ozone loss | 5 | P2 | M | PS |
| CH12-34 | Atom economy calculator | 5 | P2 | S | SY |

**Counts by subject and priority**

| Subject | P0 | P1 | P2 | P3 | Total |
|---|---|---|---|---|---|
| Mathematics (M12) | 1 | 16 | 11 | 2 | 30 |
| Physics (PH12) | 1 | 20 | 9 | 5 | 35 |
| Chemistry (CH12) | 2 | 14 | 17 | 1 | 34 |
| **All Grade 12** | 4 | 50 | 37 | 8 | 99 |

---

## 5. Mathematics catalogue (Grade 12)

*Source: MATH12. Pages are PDF page numbers. Several Activity numbers were missed by OCR, so the activity lists are incomplete.*

**— Unit 1 — Sequences and Series —**

### M12-01 Sequence Pattern Explorer
**Priority:** P2 · **Effort:** S–M · **Archetype:** CE
- **Book refs:** MATH12 Unit 1 §1.1 *Sequence* (TOC; unit opener p.11, content pp.12–18): Act 1.1 (p.12: planting trees in a pattern); Fibonacci KW pp.15–18; recursion KW p.18.
- **Concept / why interactive:** a sequence is a function on the natural numbers; the explicit rule and the recursive rule should be seen to give the same terms.
- **Simulate / show:** a pattern builder (dots, matchsticks or trees arranged in stages) with the term count against the stage number; an explicit-rule editor and a recursive-rule editor with initial terms; terms plotted as points (n, aₙ); Fibonacci terms with the ratio aₙ₊₁/aₙ settling near the golden ratio.
- **Controls:** rule type, initial terms, n range, pattern preset.
- **Method:** safe expression parser; iterative recursion; ratio plot.
- **Expected outcome:** the shape of the plot (linear, quadratic, exponential) follows from the rule; equivalent explicit and recursive rules produce identical terms.
- **Validation:** explicit versus recursive equivalence on known sequences.
- **Assessment hooks:** "find the 10th term"; "write a rule for this pattern".
- **Links:** M12-02.

### M12-02 Arithmetic and Geometric Sequence Lab
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH12 §1.2 *Arithmetic and geometric sequences* (TOC), pp.19–30: §1.2.1 Arithmetic sequences p.19 (head; Act 1.3, p.20: common difference d and the nth term); §1.2.2 Geometric sequences p.25 (head; common ratio KW pp.25–28).
- **Concept / why interactive:** linear versus exponential growth is the central idea; sliders make the difference between d and r obvious.
- **Simulate / show:** sliders for a₁ with d (arithmetic) or r (geometric); the term plot and table; the nth-term formulas aₙ = a₁ + (n − 1)d and aₙ = a₁rⁿ⁻¹; a side-by-side comparison of an AP and a GP on the same axes; a **classifier** where the student enters three to five terms and the tool detects arithmetic, geometric or neither and reports d or r; insertion of arithmetic or geometric means if the book covers them.
- **Controls:** a₁ ∈ [−20, 20], d ∈ [−10, 10], r ∈ [−3, 3], n up to 30, toggle line or points.
- **Method:** direct formulas; classification by constant differences or ratios with a tolerance.
- **Expected outcome:** AP points lie on a straight line; GP points follow an exponential curve; a negative r alternates in sign.
- **Validation:** closed form versus iteration; classifier tests on generated sequences.
- **Assessment hooks:** Act 1.3; "given two terms, find d and a₂₀".
- **Links:** M12-03, M12-05, M-01.

### M12-03 Sigma Notation and Partial Sums Visualizer
**Priority:** P1 · **Effort:** M · **Archetype:** SY (with CE)
- **Book refs:** MATH12 §1.3 *The sigma notation and partial sums* (TOC), pp.31–44: §1.3.1 Sigma notation p.34 (head; KW pp.31–36); §1.3.2 Sum of arithmetic sequences p.36 (head); sum of geometric sequences p.41 (head); partial sums KW pp.31, 39, 47.
- **Concept / why interactive:** sigma notation is compact but opaque; expanding it and seeing why the sum formulas work builds understanding.
- **Simulate / show:** a sigma builder (lower and upper limits, expression in k) that expands the terms and computes the sum step by step; the arithmetic sum as pairing of first and last terms (Gauss pairing animation) and as the area of a trapezoid or staircase; the geometric sum as stacked bars with Sₙ = a(1 − rⁿ)/(1 − r); a plot of the partial-sum sequence Sₙ against n; linearity of sigma (Σ(a + b) = Σa + Σb).
- **Controls:** limits, expression presets, a₁, d, r, n.
- **Method:** exact rational arithmetic; the expression parsed once and evaluated per term.
- **Expected outcome:** each pair in the pairing animation sums to a₁ + aₙ; the formula result equals the brute-force sum.
- **Validation:** formula versus brute-force sum on random parameters with exact fractions.
- **Assessment hooks:** evaluate a given Σ; "find n so that Sₙ equals a given value".
- **Links:** M12-02, M12-04.

### M12-04 Infinite Series Convergence Lab
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH12 §1.4 *Infinite series* (TOC), pp.45–53: Act 1.8 (p.45: for each listed sequence decide whether it converges); convergent and divergent series KW pp.45–50; sum to infinity KW pp.45–51; §1.4.2 *Recurring decimals* pp.52–54 (head p.52).
- **Concept / why interactive:** "adding infinitely many terms can give a finite number" is hard to believe until the partial sums are seen settling.
- **Simulate / show:** terms and partial sums S₁, S₂, … for a geometric series, with the limit line a/(1 − r) when |r| < 1; an **ε-band tool**: choose a tolerance and see the smallest N after which every partial sum stays inside the band; divergent and oscillating cases (|r| ≥ 1); recurring decimals as geometric series (0.333… = 0.3 + 0.03 + …) with the exact fraction computed and checked; a Zeno-style picture of halving distances.
- **Controls:** a, r ∈ [−1.5, 1.5], N, ε, a repeating-digit pattern.
- **Method:** iterative partial sums; limit by formula; exact rationals for the decimal conversion.
- **Expected outcome:** partial sums approach the limit; the recurring decimal converts to the same fraction as the book's method (repeating digits over as many nines).
- **Validation:** limit formula versus the numeric S_N at large N; round-trip conversion fraction ↔ decimal.
- **Assessment hooks:** Act 1.8; "convert 0.56 (repeating) to a fraction".
- **Links:** M12-03.

### M12-05 Real-Life Sequences Lab
**Priority:** P2 · **Effort:** S–M · **Archetype:** CE
- **Book refs:** MATH12 §1.5 *Applications of sequence and series in daily life* (TOC), pp.54–60: Act 1.9 (p.54: a salary of 5200 ETB per month rising by 320 ETB each month; a carpenter building 192 window frames, making two more each day than the day before).
- **Simulate / show:** scenario cards (salary growth, daily production, savings, depreciation, a bouncing ball, population); the student chooses an arithmetic or geometric model and sets the parameters; the nth value and the total after k periods are shown with cumulative charts; a linear versus exponential comparison; the bouncing ball total distance as an infinite series.
- **Controls:** scenario, start value, increment or ratio, period count.
- **Method:** formulas for aₙ and Sₙ; infinite series for the ball.
- **Concept / expected outcome:** modelling choices become visible; answers match the book's.
- **Validation:** Act 1.9 tasks as test vectors.
- **Assessment hooks:** "on which day does the carpenter finish?"; "total earnings in the first year".
- **Links:** M12-02, M12-26.

**— Unit 2 — Introduction to Calculus —**

### M12-06 Average and Instantaneous Rate of Change
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH12 Unit 2 §2.1.1 *Understanding rates of change* (TOC), pp.73–82: Act 2.1 (p.73: a square of side 4 cm); average and instantaneous rate KW pp.76–82; velocity and acceleration KW pp.77–78, 81 (a worked example ends "the instantaneous rate of change is −12", p.80).
- **Concept / why interactive:** the instantaneous rate is the limit of average rates over shrinking intervals.
- **Simulate / show:** scenario tabs (growing square or circle, a moving object, a filling container, cooling temperature); for a chosen function and time t, the average rate over [t, t + h] with an h slider that can shrink toward zero from either side; a table of average rates for decreasing h; the graph with the secant line and its slope.
- **Controls:** scenario, function parameters, t, h (1 down to 0.0001), forward or backward interval.
- **Method:** difference quotient; symbolic limit for polynomials through expansion.
- **Expected outcome:** the table converges to a number (such as −12 in the book's example).
- **Validation:** numeric limit versus symbolic derivative.
- **Assessment hooks:** Act 2.1; "find the rate at t = 2".
- **Links:** M12-07, M12-12.

### M12-07 Secant-to-Tangent Gradient Lab (calculus toolkit reference)
**Priority:** P0 · **Effort:** M · **Archetype:** CE (new calculus toolkit)
- **Book refs:** MATH12 §2.1.2 *Gradient of curves and rates of change* (TOC) pp.83–84 (Act 2.3, p.83: what a secant line and a tangent line are); §2.1.3 *Gradient at a point on a curve* pp.85–89 (Act 2.4, p.85: for f(x) = x², compute and simplify the difference quotient); secant KW pp.72, 78, 83–87; tangent KW pp.83–90; §2.1.4 *Definition of derivative* p.90 (Act 2.5, p.90).
- **Concept / why interactive:** the derivative is defined by a limit of secant slopes; watching the secant rotate into the tangent is the key image.
- **Simulate / show:** a curve with a fixed point P and a second point Q at distance h; the secant line and its slope (f(x + h) − f(x))/h; an **h → 0 animation** where Q slides to P and the secant becomes the tangent; an algebra panel that simplifies the difference quotient step by step for polynomial presets (x², x³) and shows the limit; a **derivative trace**: as P moves along the curve the point (x, slope) is plotted, building the graph of f′ live (for x² it becomes the line 2x).
- **Controls:** function (preset or typed), x₀, h, animate, trace on or off.
- **Method:** numeric difference quotient and central difference for the trace; exact symbolic expansion for polynomial presets with rational arithmetic.
- **Expected outcome:** secant slopes converge to the tangent slope; the traced curve matches f′.
- **Validation:** |numeric slope − exact derivative| below tolerance; convergence along a sequence of h values.
- **Assessment hooks:** Act 2.4 (compute and simplify); "find the slope at x₀".
- **Links:** M12-06, M12-08, M12-09, M12-11.

### M12-08 Differentiability Explorer
**Priority:** P2 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH12 §2.1.4 pp.90–94 (Act 2.6, p.92: find the values of x for which f′(x₀) exists; the text notes that some functions are not differentiable at all numbers of their domains).
- **Concept / why interactive:** the left and right slopes must agree for the derivative to exist.
- **Simulate / show:** a gallery of functions (|x| with a corner, x^(1/3) with a vertical tangent, a piecewise function with a jump, a smooth function); left and right difference quotients plotted as h → 0 from each side; a verdict ("differentiable", "corner", "vertical tangent", "discontinuous"); the statement that differentiable implies continuous but not the reverse.
- **Controls:** function, x₀, one-sided h.
- **Method:** numeric one-sided limits with tolerances; classification rules.
- **Expected outcome:** left and right slopes agree only where the function is differentiable.
- **Validation:** classification on the known gallery.
- **Assessment hooks:** "is f differentiable at 0?".
- **Links:** M12-07.

### M12-09 Differentiation Rules Workshop
**Priority:** P2 · **Effort:** M · **Archetype:** SY (with CE)
- **Book refs:** MATH12 §2.1.4: power functions (Act 2.7, p.95); sum and difference (Act 2.8, p.98); constant multiple (Act 2.9, p.100); product rule (Act 2.10, p.102; pp.103–104); quotient rule KW p.105; chain rule KW pp.105–107; second derivative notation KW pp.100, 105, 120.
- **Concept / why interactive:** the student should see *which rule* applies at each step and check the result against a numeric slope.
- **Simulate / show:** type or choose a function; the tool names the rule used at each step, shows f and f′ graphs together, and checks the symbolic derivative against a numeric difference quotient at a draggable x. A product-rule picture: a rectangle with sides f and g whose area change is f′g + fg′.
- **Controls:** function entry (restricted grammar), step reveal, x probe.
- **Method:** a small symbolic engine for polynomials, powers, radicals and rational functions; a rule tracer; numeric verification.
- **Expected outcome:** a step list such as "product rule applied to (x + 6)(x² + 4)" that matches the book's worked example on p.103.
- **Validation:** random expressions: symbolic versus numeric derivative within 1e-6.
- **Assessment hooks:** the student enters the next step; "differentiate using the product rule".
- **Links:** M12-07, M-05.

### M12-10 Maximum and Minimum Explorer
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH12 §2.1.5 *Maximum and minimum points* (TOC) pp.108–117: Act 2.12 (p.108: real zeros of functions); Act 2.13 (p.112: read a given graph); increasing and decreasing KW pp.108–111; critical and stationary points KW pp.108, 112–117; concavity and inflection KW p.114.
- **Concept / why interactive:** the sign of the slope explains where a function rises, falls and turns.
- **Simulate / show:** a draggable point on y = f(x) with its tangent line and slope readout; a sign chart for f′; intervals of increase and decrease shaded; critical points marked and classified as local maximum, minimum or neither by the first-derivative test (and the second-derivative test if the book teaches it); global extrema on a closed interval; concavity shading if covered.
- **Controls:** function (cubic or quartic presets with coefficient sliders), interval endpoints, x probe.
- **Method:** derivative of polynomials; roots of f′ analytically (degree ≤ 3) or numerically; sign-change tests.
- **Expected outcome:** horizontal tangents at the critical points; the sign chart agrees with the shading.
- **Validation:** critical points satisfy f′ = 0 within 1e-9; classification agrees with the second derivative.
- **Assessment hooks:** Act 2.13; "find the local maximum and minimum of f".
- **Links:** M12-11, M12-13, M12-14.

### M12-11 Tangent and Normal Line Lab
**Priority:** P1 · **Effort:** S–M · **Archetype:** GC (with CE)
- **Book refs:** MATH12 §2.1.6 *Equation of tangents and normal lines to curves* (TOC) pp.118–121 (Act 2.14, p.118: the equation of a line through two points); tangent and normal KW pp.118–122.
- **Simulate / show:** a point P draggable on the curve; the tangent y − f(a) = f′(a)(x − a) and the normal with slope −1/f′(a) drawn with their equations; a right-angle marker; axis intercepts; the angle of the tangent; special cases (horizontal tangent with vertical normal).
- **Controls:** function, a, show normal.
- **Method:** derivative; handle f′ = 0 and undefined slopes.
- **Concept / expected outcome:** the tangent touches the curve; the normal is perpendicular to it.
- **Validation:** the dot product of the two direction vectors is zero within 1e-9.
- **Assessment hooks:** "write the equations of the tangent and normal at x = 2".
- **Links:** M12-07, M-06.

### M12-12 Applied Rates of Change: Motion and Quantities
**Priority:** P2 · **Effort:** M · **Archetype:** CE (with MS)
- **Book refs:** MATH12 §2.2.1 *Applications of derivatives in finding rate of change* (TOC) pp.123–125; velocity and acceleration KW pp.125–126, 133–136.
- **Simulate / show:** a particle on a line with position s(t); velocity s′ and acceleration s″ graphs synchronised with the animation; scenarios such as an expanding circle or sphere, an inflating balloon and a filling tank; the sign of the velocity shows direction; times at rest and turning points marked.
- **Controls:** s(t) coefficients, time, scenario parameters.
- **Method:** polynomial derivatives with numeric checks.
- **Concept / expected outcome:** velocity is zero at turning points; the rate of change of a circle's area equals its circumference.
- **Validation:** analytic derivatives.
- **Assessment hooks:** "find the velocity at t = 3"; "when is the particle at rest?".
- **Links:** PH-03, M12-06.

### M12-13 Cost, Revenue and Profit Optimizer
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH12 §2.2.2 *Applications of derivatives in business and economics* (TOC) pp.126–130 (cost, revenue, profit and marginal functions; optimization KW pp.128–129).
- **Concept / why interactive:** profit peaks where marginal revenue equals marginal cost; sliders reveal why.
- **Simulate / show:** choose cost C(x) and price or demand p(x); plot C, R = x·p(x) and P = R − C and the marginal curves C′ and R′; a quantity slider with tangent lines; break-even points and the profit-maximising quantity (R′ = C′, confirmed by the second derivative); "marginal means the cost of one more unit".
- **Controls:** fixed cost, variable cost, demand intercept and slope, quantity.
- **Method:** polynomial functions; roots of derivatives; break-even by root finding on P(x) = 0.
- **Expected outcome:** the profit curve has its peak exactly where the marginal curves cross.
- **Validation:** P′(x*) = 0 within 1e-9; a grid search confirms the maximum; use the book's worked examples (pp.127–130) as test vectors.
- **Assessment hooks:** maximise profit for given functions.
- **Links:** M12-10, M12-14, M12-17.

### M12-14 Running-Cost Optimization (average cost per mile)
**Priority:** P2 · **Effort:** S–M · **Archetype:** CE
- **Book refs:** MATH12 §2.2.3 *Application of derivative in road taxation* (TOC) pp.131–133: the worked example on p.131 (annual road tax and insurance, petrol, servicing every 3000 miles, depreciation proportional to the square of the mileage; find the mileage that minimises the average cost per mile); Act 2.17 (p.133).
- **Simulate / show:** the total annual cost C(x) built from its components as a stacked area against annual mileage x; the average cost per mile C(x)/x as a U-shaped curve with its minimum; sliders for each cost parameter; the optimal mileage from d/dx(C/x) = 0 compared with the graph.
- **Controls:** tax, insurance, fuel price and consumption, service interval and cost, depreciation coefficient.
- **Method:** symbolic derivative of the average cost; plotting.
- **Expected outcome:** a U-shaped average-cost curve whose minimum matches the textbook's printed answer.
- **Validation:** the derivative root equals the numeric minimum.
- **Assessment hooks:** reproduce the book's problem; "what happens if petrol becomes more expensive?".
- **Links:** M12-10, M12-13.
- **Note:** the book's example mixes pence, miles and gallons with birr; flag this and convert to birr and kilometres if the simulation is adapted.

### M12-15 Riemann Sum and Area Lab
**Priority:** P1 · **Effort:** M · **Archetype:** CE (calculus toolkit)
- **Book refs:** MATH12 §2.3.1 *Areas of regions* (TOC) pp.134–144 (Act 2.18, p.137: find the pattern across Examples 1–3); rectangle partitions KW pp.132–144; trapezoid KW p.144.
- **Concept / why interactive:** the area under a curve is the limit of rectangle sums as the rectangles get thinner.
- **Simulate / show:** a function on [a, b] with n subintervals (1 to 200); left, right, midpoint, upper and lower rectangles drawn; the sum compared with the exact area and the error shown; a refinement slider; a trapezoid option; an error-against-n plot; simple shapes (triangle, trapezoid) as sanity checks.
- **Controls:** function, [a, b], n, rule.
- **Method:** direct summation; exact area through an antiderivative for polynomials; error log plot.
- **Expected outcome:** the sums converge to the area; for a monotone function, lower ≤ exact ≤ upper.
- **Validation:** exact area versus the numeric limit; ordering properties.
- **Assessment hooks:** "compute L₄ and R₄ and estimate the area".
- **Links:** M12-16.

### M12-16 Definite Integral and Area Between Curves
**Priority:** P1 · **Effort:** M–L · **Archetype:** CE (calculus toolkit)
- **Book refs:** MATH12 §2.3.2–2.3.4 (TOC), pp.143–157: definite integrals KW pp.143–148; Act 2.20 (p.145) with Definition 2.14 (anti-differentiation as the reverse of differentiation); §2.3.3 *Area and definite integrals* p.148; §2.3.4 *More on area* p.153 (Act 2.21, p.153: the area of a region bounded by f and an interval [a, b]); Exercise 2.28 (p.158: areas enclosed by graphs and the x-axis).
- **Concept / why interactive:** the definite integral is signed area, and the accumulation function A(x) = ∫ₐˣ f has slope f(x).
- **Simulate / show:** a function (and optionally a second function g) with the region shaded; the antiderivative F and the **accumulation function** A(x) plotted with a draggable x, so the student sees that the slope of A equals f(x); **net signed area** versus **total area** (parts below the axis count as negative in the first, positive in the second); area between two curves ∫|f − g| with the intersection points found automatically.
- **Controls:** functions, limits a and b, show accumulation function.
- **Method:** exact polynomial antiderivatives; root finding for sign changes and intersections; numeric integration as a cross-check.
- **Expected outcome:** net area equals F(b) − F(a); total area splits at the roots.
- **Validation:** exact versus numeric within 1e-9; exercises from Exercise 2.28 as test vectors.
- **Assessment hooks:** "find the area enclosed by f(x) = x² − 4 and the x-axis"; net versus total area.
- **Links:** M12-15, M12-17.

### M12-17 Applications of Integration
**Priority:** P2 · **Effort:** M · **Archetype:** CE (calculus toolkit)
- **Book refs:** MATH12 §2.3.5 *Application of integration* (TOC) pp.158–160 (Act 2.22, p.158: other applications of integration; example p.158: the marginal profit from selling x seats on a flight from Addis Ababa to New York, given by P′(x) = √x − 6 in hundreds of dollars, and the total profit when 60 seats are sold); further applications KW pp.159–160, 165–166.
- **Simulate / show:** marginal to total: accumulate a marginal cost, revenue or profit function over [0, x] with the area shaded and the constant fixed by an initial condition; velocity to displacement and acceleration to velocity; a tank with inflow and outflow rates showing the total volume.
- **Controls:** rate function, interval, initial condition.
- **Method:** antiderivatives with a numeric cross-check.
- **Concept / expected outcome:** the area under a rate curve equals the total change.
- **Validation:** analytic integrals; the airline example as a test vector.
- **Assessment hooks:** the airline example; "find the displacement from a velocity function".
- **Links:** M12-16, PH-03, M12-13.

**— Unit 3 — Statistics —**

### M12-18 Dispersion Measures Explorer
**Priority:** P1 · **Effort:** M · **Archetype:** DR
- **Book refs:** MATH12 Unit 3 §3.1 *Measures of absolute dispersions* (TOC; printed p.161) pp.172–203: Act 3.1 (p.171: why study dispersion); §3.1.1 *Range and inter-quartile range* p.172 (Act 3.3, p.175: average daily temperatures of ten days in two places); §3.1.2 *Mean deviation and quartile deviation* p.178 (Act 3.4, p.178: scores of fifteen students; Act 3.5, p.192: daily sales of a shop); §3.1.3 *Variance and standard deviation* p.196 (Act 3.6, p.196: daily temperatures for one week; Act 3.7, p.201: supermarket daily sales).
- **Concept / why interactive:** two datasets can have the same mean and very different spread; each measure responds differently to outliers.
- **Simulate / show:** a dot plot with draggable values and live range, quartiles, inter-quartile range, mean deviation (about the mean, and about the median if the book uses it), quartile deviation, variance and standard deviation for raw and grouped data; deviation lines from the mean; squared deviations shown as areas for variance; **two datasets side by side** with equal means (Act 3.3); the effect of an outlier on each measure; the effect of adding a constant or scaling.
- **Controls:** data points, class intervals for grouped data, a population or sample toggle (match the book's definition).
- **Method:** standard formulas; grouped formulas using mid-values (confirm which the book uses).
- **Expected outcome:** one outlier changes the range and the standard deviation far more than the inter-quartile range.
- **Validation:** a reference statistics implementation; the book's worked examples as test vectors.
- **Assessment hooks:** Acts 3.3–3.7.
- **Links:** M-11, M12-19.

### M12-19 Relative Dispersion Comparator
**Priority:** P2 · **Effort:** S–M · **Archetype:** DR
- **Book refs:** MATH12 §3.2 *Interpretation of relative dispersions* (TOC; printed p.194) pp.204–215: §3.2.1 *Coefficient of range* p.204 (Act 3.9, p.204: two sets of data); §3.2.2 *Coefficient of quartile deviation* p.207; coefficient of variation KW pp.211–214 (Act 3.11, p.211: kilograms of sugar sold).
- **Concept / why interactive:** absolute measures cannot compare datasets with different units or sizes; relative measures can.
- **Simulate / show:** two datasets with different scales; the coefficient of range, coefficient of quartile deviation and coefficient of variation computed for each, with the more variable one highlighted; a slider that rescales one dataset (for example kilograms to grams) so the student sees the standard deviation change while the coefficient of variation does not.
- **Controls:** datasets, scale factor.
- **Method:** (L − S)/(L + S), (Q₃ − Q₁)/(Q₃ + Q₁), SD/mean × 100 (confirm the book's definitions).
- **Expected outcome:** the coefficient of variation is unchanged by rescaling.
- **Validation:** scale-invariance property tests.
- **Assessment hooks:** Act 3.9 and Act 3.11.
- **Links:** M12-18.

### M12-20 Frequency Curve and Skewness Lab
**Priority:** P1 · **Effort:** M · **Archetype:** DR (with CE)
- **Book refs:** MATH12 §3.3 *Use of frequency curves* (TOC) pp.216–221: §3.3.1 *Mean, median and mode on the frequency curve* p.216 (Act 3.13, p.216); §3.3.2 *Measurements of skewness* p.219 (Act 3.14, p.219); bell-shaped curve KW pp.216–218.
- **Concept / why interactive:** the order of mean, median and mode tells the direction of skew.
- **Simulate / show:** a frequency curve whose shape the student adjusts (symmetric, positively skewed, negatively skewed) with a skewness slider; vertical lines for mean, median and mode; a histogram of generated data over the curve; the skewness coefficient (the book's formula, for example Pearson's or a quartile-based one — verify) updating live.
- **Controls:** skewness, spread, sample size, show or hide the lines.
- **Method:** sample from skewed distributions (for example skew-normal or gamma families); compute the statistics.
- **Expected outcome:** positive skew gives mean > median > mode; negative skew reverses the order.
- **Validation:** ordering property across many seeds; coefficient formulas against a reference.
- **Assessment hooks:** Acts 3.13–3.14; "identify the skew from this curve".
- **Links:** M12-18, M-10, M-11.

### M12-21 Sampling Techniques Simulator
**Priority:** P1 · **Effort:** M–L · **Archetype:** DR
- **Book refs:** MATH12 §3.4 *Sampling techniques* (TOC) pp.222–236: Act 3.15 (p.222: collecting data for a study); random (probability) and non-random sampling p.227; **simple random sampling** by the lottery method and by a table of random numbers (the book includes the table at the end, KW p.425); systematic sampling KW pp.230–231; stratified sampling KW p.232; cluster sampling KW pp.231–233; non-random methods KW p.232; sampling error KW p.233; the worked example on p.227 (a teacher choosing 48 grade 12 students, 6 from each of 8 sections of 45).
- **Concept / why interactive:** the properties of sampling methods (bias, variability) only show up when the sampling is repeated many times.
- **Simulate / show:** a population map of dots (students in sections, households in villages) with attributes such as height or income group; apply each method with a chosen sample size and see which dots are selected; **repeat 1,000 times** to build the sampling distribution of the sample mean; a bias demonstration with convenience sampling (choose the nearest dots); proportional allocation for stratified samples; a virtual lottery box and random-number table.
- **Controls:** population structure, method, sample size, repetitions, seed.
- **Method:** seeded sampling algorithms; bias and standard error from the repetitions.
- **Expected outcome:** probability methods centre on the population mean; convenience sampling is biased; stratified sampling reduces variation when the strata differ.
- **Validation:** the mean of the repeated estimates lies within 3σ of the truth for unbiased methods; sample sizes and allocation counts are exact.
- **Assessment hooks:** the p.227 example; "which sampling method fits this situation?".
- **Links:** M-13, M12-18.

**— Unit 4 — Introduction to Linear Programming —**

### M12-22 Linear Inequality Grapher
**Priority:** P1 · **Effort:** S–M · **Archetype:** GC
- **Book refs:** MATH12 Unit 4 §4.1 *Graphical solutions of system of linear inequalities* (TOC), pp.249–275: §4.1.1 Inequalities p.249; §4.1.2 Word problems of linear inequality p.253; §4.1.3 Linear inequalities in two variables and their graphs p.256 (Act 4.2, p.256: three points and the line y = x); §4.1.4 Systems of linear inequalities in two variables p.261; §4.1.5 Further on the system of inequalities p.264 (a test-point table checking which points satisfy both inequalities).
- **Simulate / show:** one-variable inequalities on a number line; two-variable boundary lines (solid or dashed) with half-plane shading and a **test-point tool** (drag a point and see which inequalities it satisfies, as in the table on p.264); systems of up to six inequalities with the solution region; checking a given ordered pair; word problems turned into inequalities.
- **Controls:** coefficients, inequality sign, strictness, test point.
- **Method:** half-plane intersection by polygon clipping; satisfaction tests.
- **Expected outcome:** points inside the region satisfy every inequality; dragging reveals the boundary.
- **Validation:** random points: region membership versus direct evaluation.
- **Assessment hooks:** Act 4.2; the exercises on p.264.
- **Links:** M-26 (shared engine), M12-23.

### M12-23 Linear Programming Corner-Point Lab with Sensitivity
**Priority:** P1 · **Effort:** M · **Archetype:** GC (with LS)
- **Book refs:** MATH12 §4.2 *Maximum and minimum values* (TOC) pp.276–283: §4.2.1 *Steps to solve a linear programming problem* p.276; feasible region and vertex KW pp.276–283; Act 4.4 (p.270: a student with 100 m of wire who wants to enclose a plot of land).
- **Concept / why interactive:** the optimum sits at a vertex; moving a constraint shows how the answer responds.
- **Simulate / show:** extends M-26: the sliding objective line and vertex table, plus **sensitivity** — change a constraint's right-hand side and watch the feasible region and the optimal vertex move; detection of infeasible, unbounded and multiple-optima cases (objective parallel to an edge); integer points overlay; a "steps" panel following the book's procedure (define variables, write constraints and objective, graph, find vertices, evaluate).
- **Controls:** constraints, objective, right-hand-side sliders, integer toggle.
- **Method:** polygon clipping; vertex enumeration; evaluation; sensitivity by recomputation.
- **Expected outcome:** the optimum is at a vertex; alternate optima appear along an edge when the objective is parallel to it.
- **Validation:** brute-force grid search; a reference simplex on random problems.
- **Assessment hooks:** the book's linear programming problems; the wire-and-land optimisation (Act 4.4).
- **Links:** M-26, M12-22, M12-24.

### M12-24 LP Applications Workshop and Spreadsheet-Solver Model
**Priority:** P2 · **Effort:** M–L · **Archetype:** SY (with LS and GC)
- **Book refs:** MATH12 §4.3 *Applications* (TOC) pp.284–313: §4.3.1 *Real life problems* p.284 (production and mixture problems, KW pp.285–299); §4.3.2 *Solving linear programming problems using* (a spreadsheet) p.300 (Act 4.6, p.300: discuss the main features of Microsoft Excel; Solver KW pp.300–307).
- **Simulate / show:** a word-problem template that becomes a constraint table (decision variables, resources, coefficients); the graphical solution for two variables; then a **spreadsheet-style model** with decision cells, an objective cell and constraint cells, solved by a simplex routine and compared with the graphical answer; a report of binding constraints (and shadow prices if the book covers them).
- **Controls:** problem template fields, solver options.
- **Method:** a two-phase or big-M simplex for small problems (up to about five variables); spreadsheet formulas as a small expression graph.
- **Expected outcome:** the graphical and "solver" answers agree.
- **Validation:** results against a reference LP library on random problems.
- **Assessment hooks:** the spreadsheet exercises in §4.3.2.
- **Links:** M12-23.
- **Note:** the book uses Excel; build an original, simplified spreadsheet model, not a reproduction of Excel.

**— Unit 5 — Mathematical Applications in Business —**

### M12-25 Ratio, Rate, Proportion and Percentage Lab
**Priority:** P3 · **Effort:** S · **Archetype:** CE
- **Book refs:** MATH12 Unit 5 §5.1 *Basic mathematical concepts in business* (TOC; printed p.305) pp.315–334: ratio p.315 (Act 5.2, p.317: the ratio of bank branches to population was 1 : 83195 in 2010; Act 5.3, p.318: cement, sand and gravel in the ratio 1 : 3 : 2); rates p.321; proportion p.323; percentage p.328 (Act 5.6, p.332: why retailers offer discounts).
- **Simulate / show:** a mixture-ratio bar (change the ratio and the total to get each part); unit rates and unit conversion; direct and inverse proportion graphs; percentage increase, decrease, discount and mark-up with before-and-after bars.
- **Controls:** ratio parts, totals, percentages. **Method:** arithmetic.
- **Concept / expected outcome:** the parts of a ratio always sum to the total.
- **Validation:** arithmetic tests. **Assessment hooks:** Acts 5.2–5.6.
- **Links:** M12-26.

### M12-26 Interest Growth Lab (simple and compound)
**Priority:** P2 · **Effort:** S–M · **Archetype:** CE
- **Book refs:** MATH12 §5.2.1 *Simple interest* p.335 and §5.2.2 *Compound interest* pp.340–353 (TOC; printed §5.2 starts p.324): Act 5.7 (p.342: calculate simple interest and the balance in a spreadsheet); Act 5.9 (p.350: collect interest rates from three commercial banks); present and future value KW pp.335–339, 347–352.
- **Simulate / show:** simple versus compound growth curves; compounding frequency (yearly to daily); the effective annual rate; time to double; future and present value with discounting; a bank-rate comparison table filled by the student; a spreadsheet-like table view.
- **Controls:** principal, rate, time, compounding frequency.
- **Method:** closed-form formulas; table generation.
- **Concept / expected outcome:** the compound curve bends upward; more frequent compounding gives a small but visible gain.
- **Validation:** closed form versus iterative accumulation.
- **Assessment hooks:** Act 5.7; "which bank offer is better?".
- **Links:** M-27, M12-27.

### M12-27 Annuity and Iqub Simulator
**Priority:** P1 · **Effort:** M · **Archetype:** CE (with DR)
- **Book refs:** MATH12 §5.2.3 *Annuity* (TOC) pp.354–370: Act 5.10 (p.355: how is an Iqub managed in our community, and is it an annuity?); present and future values of ordinary annuities and annuities due KW pp.355–370.
- **Concept / why interactive:** an annuity is a stream of payments; an Iqub (a rotating savings group) is a familiar example whose fairness depends on the time value of money.
- **Simulate / show:** (1) an annuity timeline: each payment is drawn with its growth, ordinary versus due, with the future and present value formulas; (2) an **Iqub simulator**: n members each pay a fixed amount every round and one member receives the whole pot, in random or fixed order; each member's net position over time is plotted; with an interest rate the tool values early versus late recipients; a comparison with saving the same payments in a bank.
- **Controls:** payment, rate, number of periods, number of members, draw order, interest rate.
- **Method:** formulas and discounted cash flow; seeded random draw.
- **Expected outcome:** early recipients gain when money has a time value; at 0% interest everyone ends equal.
- **Validation:** the formulas against iterative accumulation; at 0% the net positions sum to zero.
- **Assessment hooks:** annuity problems; "who benefits from drawing first, and by how much?".
- **Links:** M12-26, M12-28.

### M12-28 Loan Amortization Schedule Visualizer
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** MATH12 §5.2.4 *Amortization* (TOC) pp.371–386 (spreadsheet use KW pp.371, 373, 376; annuity link p.371).
- **Concept / why interactive:** early payments are mostly interest; the structure of a loan is clearer in a chart than in a table.
- **Simulate / show:** loan amount, rate and term give the payment; a schedule table; stacked bars of interest and principal for each period; the balance curve; the effect of extra payments and shorter terms; total interest paid; a comparison of two loan offers.
- **Controls:** principal, rate, term, payment frequency, extra payment.
- **Method:** the standard payment formula; an iterative schedule; the book's rounding convention.
- **Expected outcome:** interest dominates early payments and principal dominates late ones.
- **Validation:** the final balance is zero within rounding; formula versus schedule.
- **Assessment hooks:** schedule questions; "which offer costs less in total?".
- **Links:** M12-27, M12-29.

### M12-29 Saving, Investing and Borrowing Planner
**Priority:** P3 · **Effort:** S–M · **Archetype:** CE
- **Book refs:** MATH12 §5.3 *Saving, investing and borrowing money* (TOC) pp.387–400: investment p.387 (Act 5.20, p.387: a bond issued for the Grand Ethiopian Renaissance Dam; Act 5.22, p.395: check the features of a bond on an image of the bond); §5.3.3 *Borrowing money* p.397 (Act 5.23, p.397: group discussion). The heading for §5.3.1 (saving) was not recovered; verify.
- **Simulate / show:** a bond cash-flow timeline (coupon, face value, maturity) with price against yield; a savings-goal calculator; borrowing comparison (flat versus reducing-balance rate, effective cost); a simple qualitative risk and return illustration.
- **Controls:** face value, coupon, maturity, price, loan terms.
- **Method:** discounted cash flow; formulas.
- **Concept / expected outcome:** the bond price falls as the yield rises.
- **Validation:** discounted cash flow versus the formula.
- **Assessment hooks:** Acts 5.20–5.23.
- **Links:** M12-27.

### M12-30 Tax Calculator
**Priority:** P2 · **Effort:** S–M · **Archetype:** SY (table-driven)
- **Book refs:** MATH12 §5.4 *Taxation* (TOC) pp.401–426: duties of the government p.401 (Act 5.24, p.401); direct taxes, including employment income tax and allowable deductions (Act 5.25, p.410: the difference between two kinds of allowable deductions); §5.4.2 *Indirect taxes* p.416; tax tables KW pp.402–425.
- **Simulate / show:** salary, deductions, taxable income and the tax computed bracket by bracket as stacked bands; indirect tax (such as value-added or turnover tax) added to prices; gross versus tax versus net; marginal versus average rate; a tax-table data file that can be edited.
- **Controls:** income, deductions, bracket table, tax rate.
- **Method:** progressive tax formula driven by a table.
- **Expected outcome:** net income rises monotonically with gross income; the marginal rate is shown at the current bracket.
- **Validation:** the book's examples as test vectors; boundary values at bracket edges.
- **Assessment hooks:** Act 5.25-style tasks.
- **Links:** M-27, M12-26.
- **Note:** use the tables printed in the book for exercises; show a visible notice that current law may differ, and keep the table editable.

---

## 6. Physics catalogue (Grade 12)

*Source: PHYS12. Pages are printed page numbers (PDF = printed + 6). Entry length runs longer than in the other catalogues because entries carry numeric test vectors.*

**— Unit 1 — Application of physics in other fields —**

### PH12-01 Echo ranging: radar and ultrasound
**Priority:** P3 · **Effort:** S · **Archetype:** CE
- **Book refs:** Unit 1, §1.4 Radar technology, pp. 17–18, R = ct/2 on p. 17 (head); §1.3 ultrasound, pp. 15–16 (head); Disc. 1.7 p. 18; End-of-unit Q5, Q9 p. 22–23 (qualitative).
- **Concept / why interactive:** Distance from the delay of a reflected pulse; pulse-echo is also how ultrasound images are built. A timeline makes the factor 2 (out and back) visible.
- **Simulate / show:** A transmitter, a movable target and a scope trace with transmitted pulse and echo. Ultrasound mode: layered tissue with echo strength drawn as anechoic (black), hypoechoic (dark grey), hyperechoic (light grey).
- **Controls:** Target range R (1–300 km, radar mode); delay t read from the scope; layer depths and reflectivity (ultrasound mode, qualitative only).
- **Method:** Radar R = ct/2 (p. 17). The book names c but prints no value in Unit 1 (verify; use 3.00×10^8 m/s and label it). Pulse drawn as a travelling window on a 1D axis; fixed time step per frame.
- **Expected outcome:** Echo delay grows linearly with R; doubling R doubles t.
- **Validation:** R from the displayed t must return the set R within 1%. Ultrasound mode has no equations in the book, so it is illustrative only; speed of sound in tissue is not given (verify before adding numbers).
- **Assessment hooks:** Read t from the scope, compute R. Explain why the distance is 2R. Name the physics concept in radar (Disc. 1.8).
- **Links:** PH-03 (uniform motion). Optional link to a waves topic in the Grade 11 maths/physics catalogue (verify).

### PH12-02 Bohr hydrogen atom: emission and absorption
**Priority:** P3 · **Effort:** S · **Archetype:** GC
- **Book refs:** Unit 1, §1.1 Physics of atoms and astronomy, p. 7 and Fig. 1.5 p. 8 (head). The book points students to https://phet.colorado.edu/en/simulations/hydrogen-atom (p. 7). Original simulation required; do not copy.
- **Concept / why interactive:** Photon emitted when an electron drops to a lower orbit, absorbed when it rises; the colour (energy) depends on the two orbits, which is how stars' composition is read.
- **Simulate / show:** Bohr orbits as circles; the student fires photons or picks a transition; emitted photon shown with a colour and a spectrum strip.
- **Controls:** Initial and final orbit n (1–6); photon energy slider (absorption mode).
- **Method:** The book gives no level formula. Optional E_n = −13.6 eV/n² is outside the book (verify against the Grade 12 chemistry/physics curriculum before use); otherwise only energy ordering is shown.
- **Expected outcome:** Larger orbit drop gives a more energetic photon; only matching photons are absorbed.
- **Validation:** Energy emitted equals the difference of the two level energies (if levels are used); absorption only when photon energy equals a level gap.
- **Assessment hooks:** Predict emitted versus absorbed for a given jump; Brainstorming 1.6 (what emission and absorption tell us).
- **Links:** Possible overlap with the Chemistry catalogue's atomic structure entries (verify); PH-21 (nucleus).
- **Merge note:** Duplicates the Bohr-model content of Grade 11 entry CH-04 (Atomic Spectra and the Bohr Hydrogen Model). Build it once as CH-04 and expose a physics-facing preset that follows the Grade 12 physics book (orbit picture and photon colour, no level formula). Do not build a second engine for this entry.

### PH12-03 Stability and tipping: centre of mass over the base
**Priority:** P3 · **Effort:** S · **Archetype:** MS
- **Book refs:** Unit 1, §1.1 Physics and biology, p. 3 and Fig. 1.1 (head); Disc. 1.2 p. 4.
- **Concept / why interactive:** A body is stable if its centre of mass lies over the base of support; otherwise the weight's torque tips it. Fig. 1.1 (standing person, person carrying a load) is hard to explore statically.
- **Simulate / show:** A 2D standing figure or block with a draggable load; centre-of-mass marker, base-of-support span and a torque arrow about the tipping edge.
- **Controls:** Base width (0.1–0.6 m), height of centre of mass (0.3–1.2 m), side push force (0–200 N), added load mass and lean angle.
- **Method:** Rigid-body torque about the tipping edge, τ = r F sinθ (eq. 2.19 p. 50); tips when the line of weight leaves the base. Uses g = 9.8 m/s².
- **Expected outcome:** A wider base or lower centre of mass tolerates more tilt; carrying a load forces a lean to keep the combined centre over the feet.
- **Validation:** Critical tilt angle θc = arctan(half-base / height) for a uniform block; compare with the simulated tipping point (tolerance 1°).
- **Assessment hooks:** Disc. 1.2 (one foot versus two, lying versus standing, why a loaded person bends).
- **Links:** PH-08, PH12-07.

**— Unit 2 — Two-dimensional motion —**

### PH12-04 Projectile motion lab: horizontal and inclined launch
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 2, §2.1, pp. 25–38: horizontal projection pp. 26–29 (head), (Act 2.1) p. 27, Eg 2.1–2.2 pp. 27–29; inclined projection pp. 29–37, range eq. p. 32, height eq. p. 33, (Act 2.3) p. 34, Eg 2.3–2.4 pp. 34–36; Disc. 2.1–2.5 pp. 25, 26, 30, 33–34, 37–38; Exr 2.1 p. 38; EoU 1–5 pp. 65–67.
- **Concept / why interactive:** Horizontal and vertical motions are independent; the trajectory is a parabola; complementary angles give equal range; 45° maximises range only on level ground without drag.
- **Simulate / show:** Launcher with speed and angle, stroboscopic trace, velocity components at any instant, a dropped ball released together with a horizontally thrown ball (Act 2.1 / Disc. 2.4 Q3), range and height readouts, optional wall or target at distance d (Eg 2.4, EoU 5 fire hose).
- **Controls:** v0 0–60 m/s; angle −90° to 90°; launch height 0–300 m; g selector (9.8 default, 10 as in worked examples, Moon 1.6 from Disc. 2.5 Q3); target distance; trace and vector toggles.
- **Method:** Closed form: x = v0 cosθ t, y = h0 + v0 sinθ t − ½ g t². Level-ground T = 2v0 sinθ / g, R = v0² sin2θ / g, H = v0² sin²θ / 2g. Landing at another height: solve the quadratic (book notes the level-ground formula fails there, p. 31). Animation step 1/60 s.
- **Expected outcome:** Both balls land together; R(θ) symmetric about 45°; H/R = tanθ/4 (p. 34).
- **Validation:** Eg 2.2: t = 7.74 s, x = 774 m. Eg 2.3 (40 m/s, 37°, g = 10): H = 28.8 m, R = 153.8 m (book rounds sin37° to 0.6, so tolerance 1%). Eg 2.4: t = 1.6 s, y = 19.2 m, vx = 15, vy = 4, v = 15.5 m/s (tolerance 1%). Eg 2.1 prints t = 0.06 s and v0 = 500 m/s; exact is 0.063 s and 474 m/s (verify).
- **Assessment hooks:** Disc. 2.3 (37° versus 53° same v0), Disc. 2.4 Q1 (R = 3H gives θ ≈ 53°, computed), Exr 2.1 Q3–Q5, EoU 2–4.
- **Links:** Extends PH-03, PH-04, PH-06; M-17; PH12-05, PH12-15 (water jets).

### PH12-05 Projectile virtual lab: launcher and ramp-track (measure mode)
**Priority:** P2 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 2, §2.1: (Act 2.1) tennis balls off a table p. 27; (Act 2.2) rubber-band tube launcher p. 29; (Act 2.3) angle variation p. 34; (Act 2.4) V-track and cup p. 36–37 (energy conservation, mgh = ½mv²). No numbered "Experiment" exists in this book.
- **Concept / why interactive:** Predict-then-test: students compute a landing point and place a cup; the activities need materials and a table, and errors in measuring heights and distances dominate.
- **Simulate / show:** Table-edge scene with ruler overlay, protractor, V-track of adjustable height, cup draggable on the floor, landing marker and hit/miss feedback.
- **Controls:** Track release height 0.05–1.0 m; launch-section angle 0–60°; table height 0.5–1.5 m; cup position; ruler reading error ±1 mm.
- **Method:** Protocol (Act 2.4): (1) measure heights of release and exit; (2) v = √(2 g Δh) from mgh = ½mv²; (3) t = 2v sinθ/g; (4) predict x = v² sin2θ/g; (5) place cup, run, repeat with a new height. Data table: Δh, θ, v, t, x predicted, x measured. Graph x versus v². Act 2.2: constant stretch gives constant v0; v0 = Δx/t with t from table height (eq. 2.1 and t = √(2Δy/g)). Idealisation without friction or rolling inertia (book ignores both; verify).
- **Expected outcome:** Measured landing within a few percent of prediction; x ∝ v².
- **Validation:** Energy conservation of the track stage within 0.1% in the solver; analytic range equals simulated range.
- **Assessment hooks:** Act 2.1 (a) and (b) questions, Act 2.4 prediction accuracy score, error discussion.
- **Links:** PH12-04, PH-10 (energy conservation), PH-03.

### PH12-06 Rotational kinematics and the linear–angular analogy
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 2, §2.2, pp. 39–50: angular displacement, ω, α pp. 39–40 (head); right-hand rule Fig. 2.10 p. 41; eqs. 2.10–2.13 pp. 41–42; Table 2.1 p. 45; s = rθ, v = ωr, a = rα eqs. 2.14–2.18 pp. 46–47; Eg 2.5–2.13 pp. 42–49; Disc. 2.6–2.7 pp. 41, 49; Exr 2.2 pp. 49–50; EoU 6–10 pp. 67–68.
- **Concept / why interactive:** Every point of a rigid wheel shares θ, ω, α but not v or a; direction of ω, α by the right-hand rule is hard to picture on paper.
- **Simulate / show:** Spinning disc or wheel with two markers at different radii, tangential velocity and acceleration arrows, ω and α vector symbols (out of / into page), live graphs of θ, ω, α versus t, with a side-by-side linear-motion panel (Table 2.1).
- **Controls:** ω0 −100 to 100 rad/s; α −20 to 20 rad/s²; radius 0.05–1 m; unit toggle rad / rev / deg / rpm.
- **Method:** ω = ω0 + αt; Δθ = ω0 t + ½αt²; ω² = ω0² + 2αΔθ; s = rθ, v = ωr, a_t = rα. Exact formulas (no integration error). 1 rev = 2π rad.
- **Expected outcome:** Outer point moves faster; ω is the same everywhere; reversing α when ω is positive slows the wheel.
- **Validation:** Eg 2.6: Δθ = 1425 rad = 226.8 rev, ω = 60 rad/s at 20 s. Eg 2.7: ω = 61.68 rad/s. Eg 2.9: α = 2 rad/s². Eg 2.13: α = 5 rad/s², a = 2 and 1 m/s². Eg 2.10 prints Δt = 3000 s for 5 min (should be 300 s; its answers are consistent with 300 s). Eg 2.11 prints 6.34 rev; exact is 6.37 (verify).
- **Assessment hooks:** Exr 2.2 Q5–Q6, EoU 6–10, unit-conversion item (Exr 2.2 Q2).
- **Links:** Extends PH-05; PH12-07; M-17.

### PH12-07 Torque, moment of inertia and rotational dynamics
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 2, §2.3, pp. 50–54: torque eq. 2.19 p. 50, Eg 2.14 p. 51; I = Σmr² eq. 2.20 p. 52, Eg 2.15 p. 52; τ = Iα eq. 2.21 p. 52, Eg 2.16–2.17 pp. 52–53; Exr 2.3 p. 54.
- **Concept / why interactive:** Torque depends on force, lever arm and angle; mass far from the axis resists angular acceleration more. Both are invisible in a static diagram.
- **Simulate / show:** Pivoted rigid body with draggable point masses on a rod; applied forces with adjustable angle and position; net torque readout and sign; flywheel with constant motor torque and speed limit (Eg 2.17).
- **Controls:** Up to 4 masses 0.1–10 kg at 0–5 m; forces 0–500 N at 0–10 m, angle 0–180°; motor torque 0–200 N·m; ω limit 0–200 rad/s.
- **Method:** τ = rF sinθ, counter-clockwise positive; I = Σ m_i r_i²; α = τ_net / I; semi-implicit Euler or exact constant-α step 1 ms.
- **Expected outcome:** Moving a mass outward raises I and lowers α for the same torque; force along the lever arm gives zero torque.
- **Validation:** Eg 2.14: τ = −25.98, +32, +107.5, net ≈ 113.5 N·m. Eg 2.16: I = 1.5 kg·m². Eg 2.17: α = 1000 rad/s², t = 0.15 s. Eg 2.15 prints I = 164 kg·m², but Fig. 2.17 (4 kg at 3, 2 kg at 2, 3 kg at 4, labelled cm) gives 4·9 + 2·4 + 3·16 = 92 kg·m² with metres; do not use 164 as a test vector (verify).
- **Assessment hooks:** Exr 2.3 Q1–Q3 (Q2 needs I about a corner of an equilateral triangle, 2mL²).
- **Links:** Extends PH-06, PH-08; PH12-06, PH12-03.

### PH12-08 Kepler's laws lab
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 2, §2.4, pp. 54–58: first law and ellipse Fig. 2.20 p. 55; second law Fig. 2.21 p. 56; third law eq. 2.22 p. 57, Table 2.2 p. 57; Eg 2.18–2.19 pp. 57–58; Disc. 2.8–2.10 pp. 55–56; Exr 2.4 p. 58; EoU 11–12 p. 68. Link to https://phet.colorado.edu/sims/html/gravity-and-orbits/latest/gravity-and-orbits_en.html (p. 58). Original simulation required.
- **Concept / why interactive:** Orbits are ellipses with the Sun at a focus, speed varies (fast at perihelion), and T²/R³ is the same for all planets. All three are best seen by animating one orbit and comparing several.
- **Simulate / show:** Ellipse with two foci and a string-and-pin construction (r1 + r2 constant); swept-area wedges for equal time steps; planet table with live T²/R³; log-log plot of T versus R.
- **Controls:** Semi-major axis 0.4–40 AU or in metres; eccentricity 0–0.9; time-step multiplier; planet preset (Mercury, Earth, Mars, Saturn, Pluto).
- **Method:** Orbit parametrised by Kepler's equation M = E − e sinE solved by Newton iteration; area swept by the radius vector integrated numerically; K = T²/R³.
- **Expected outcome:** Equal areas for equal times; T ∝ R^1.5; K ≈ 2.97×10⁻¹⁹ s²/m³ for the Sun.
- **Validation:** Table 2.2 values 2.977 and 2.975 (×10⁻¹⁹ s²/m³) reproduced to 0.1%. Eg 2.19: Saturn at 9 AU gives 27 years. Eg 2.18 prints Pluto's period as 9.0×10¹⁴ days; exact is about 9.0×10⁴ days (exponent looks like a misprint, verify). Mercury 88 days (p. 56).
- **Assessment hooks:** Exr 2.4 Q1–Q3, EoU 11 (Hyperion), Disc. 2.9 (where is orbital speed greatest).
- **Links:** PH12-09, PH12-10, PH-05.

### PH12-09 Newtonian orbit sandbox: gravity as the centripetal force
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 2, §2.5, pp. 59–63: centripetal force eqs. 2.26–2.30 pp. 61–62 (head), K = 4π²/(G Ms) ≈ 2.97×10⁻¹⁹ p. 62; Exr 2.4 Q2 p. 58; Exr 2.5 Q5 p. 63; EoU 11–12 p. 68. Same external link as PH12-08 (p. 58).
- **Concept / why interactive:** An orbit is a body continually falling toward a centre; the launch speed decides circle, ellipse or leaving. Newton's law reproduces Kepler's third law.
- **Simulate / show:** Central body with a launch point and velocity arrow; orbit trace, force and velocity vectors, conserved-quantity gauges (energy, angular momentum, area per second).
- **Controls:** Central mass 10²²–2×10³⁰ kg; launch radius and speed; direction; preset Earth–satellite, Earth–Moon, Sun–planet.
- **Method:** a = −G M r̂ / r²; velocity-Verlet (symplectic) with adaptive step so that the orbit closes after one period to better than 0.1%. G = 6.67×10⁻¹¹ N·m²/kg² (p. 59; examples use 6.673×10⁻¹¹), M_Sun ≈ 1.989×10³⁰ kg (p. 61), M_Earth = 5.97×10²⁴ kg, R_Earth = 6.38×10⁶ m (p. 60). Circular speed v² = G M / r (eq. 2.28).
- **Expected outcome:** v = √(GM/r) gives a circle; smaller v gives an ellipse with that point at apogee; larger v stretches the ellipse. The book never names escape speed (verify before showing unbound orbits).
- **Validation:** Energy drift under 10⁻⁶ per orbit; Mercury (r = 5.8×10¹⁰ m, M = 1.99×10³⁰) T ≈ 88 days; Exr 2.5 Q5 gives M_Sun from T = 3.156×10⁷ s and r = 1.496×10¹¹ m (≈ 1.99×10³⁰ kg, computed); satellite at 1500 km altitude, T ≈ 1.9 h (computed from Exr 2.4 Q2 data).
- **Assessment hooks:** Brainstorming 2.2 (Sun switched off, planets move in a straight line), Disc. 2.11.
- **Links:** Extends PH-05, PH-06; PH12-08, PH12-10.

### PH12-10 Universal gravitation and surface gravity
**Priority:** P1 · **Effort:** S · **Archetype:** MS
- **Book refs:** Unit 2, §2.5, pp. 59–63: eq. 2.23 p. 59, G p. 59, Fig. 2.22 p. 59; Eg 2.20–2.21 p. 60; g = G M / r² eqs. 2.24–2.25 p. 61; Disc. 2.11–2.12 pp. 59, 61; Exr 2.5 pp. 62–63; EoU 13 p. 68. Link https://phet.colorado.edu/sims/html/gravity-force-lab/latest/gravity-force-lab_en.html (p. 63). Original simulation required.
- **Concept / why interactive:** Inverse-square dependence and equal-and-opposite pair forces are easier to believe after dragging two masses. Surface g follows from M and R.
- **Simulate / show:** Two draggable masses with force arrows (equal length, opposite direction) and numeric readout; a planet builder showing surface g and a person's weight.
- **Controls:** m1, m2 0.1 kg–10²⁴ kg; separation 0.1 m–10⁹ m (log sliders); planet mass 0.01–10 M_E, radius 0.1–10 R_E.
- **Method:** F = G m1 m2 / r²; g = G M / R²; weight = m g. G = 6.67×10⁻¹¹ (p. 59). Direct evaluation; log display.
- **Expected outcome:** Double r gives F/4; double both masses gives 4F; g on a planet of 4M and 2R equals g_E.
- **Validation:** Eg 2.20: 6.67×10⁻⁸ N. Eg 2.21: 584 N from the law versus 588 N from mg (book shows both; 0.7% apart). EoU 13: two 2.00 kg masses 0.30 m apart, 2.96×10⁻⁹ N (computed). Exr 2.5 Q6: g_planet = g_E.
- **Assessment hooks:** Exr 2.5 Q1–Q4, Q6; Disc. 2.12 (8× volume at the same mass gives 2× radius, weight ×1/4; one-third mass gives weight ×1/3 (both computed)).
- **Links:** Extends PH-06; analogy to PH-16 (Coulomb's law); PH12-08, PH12-09.

**— Unit 3 — Fluid mechanics —**

### PH12-11 Fluids at the particle level: compressibility, gas pressure and the ideal-gas law
**Priority:** P2 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 3, §3.1, pp. 69–82: solid, liquid, gas models Fig. 3.1 pp. 70–71 (head); link https://phet.colorado.edu/sims/html/states-of-matter-basics/latest/states-of-matter-basics_en.html (p. 71); (Act 3.1) syringes p. 71–72; gas pressure from collisions Figs. 3.6–3.7 pp. 75–76; ideal-gas eqs. 3.6 pp. 80–81, link https://phet.colorado.edu/sims/html/gas-properties/latest/gas-properties_en.html (p. 81); Eg 3.7 pp. 81–82; (Act 3.7) hot-water bottle p. 91; Brainstorming 3.2, 3.4. Original simulation required.
- **Concept / why interactive:** Pressure is the average of countless wall collisions; gases compress, liquids hardly do, solids not at all.
- **Simulate / show:** Particles in a box with a movable piston; wall-hit counter, pressure gauge, thermometer; a water-versus-air syringe pair for (Act 3.1); sealed bottle that cools (Act 3.7).
- **Controls:** N particles 20–500; temperature 100–600 K; volume 0.5–2 L; phase preset (solid, liquid, gas); heat/cool.
- **Method:** Elastic hard-disc collisions with wall impulse accounting, P = ΣΔp/(A Δt); target relation P V = nRT with R = 8.314 J/(mol·K) (p. 81); P = ρ R_specific T. Fixed step 1 ms. Syringe liquid modelled with a very stiff spring (qualitative).
- **Expected outcome:** Halving V roughly doubles P (constant T); P ∝ T (constant V); the closed bottle at lower T shows lower inside pressure and the bottle collapses.
- **Validation:** Eg 3.7: ρ = 1.17 kg/m³, SG = 0.00117, m ≈ 140 kg for 120 m³ at 100 kPa, 25 °C, R/M = 0.287 kPa·m³/(kg·K). Measured P·V/T constant within 3%.
- **Assessment hooks:** Brainstorming 3.4 (balloon resistance), (Act 3.1) Q, EoU 1.
- **Links:** PH-12 to PH-15; possible Chemistry gas-law entries (verify).
- **Merge note:** Grade 11 entry CH-15 (Gas Laws Particle Simulator) already provides the particle-in-a-box gas engine with piston, pressure, temperature and PV = nRT overlays. Reuse it and add only what is new here: the solid, liquid and gas presets, the syringe pair (Act 3.1) and the sealed-bottle scenario (Act 3.7).

### PH12-12 Pressure, units, and absolute versus gauge pressure
**Priority:** P2 · **Effort:** S · **Archetype:** CE
- **Book refs:** Unit 3, §3.1, pp. 72–78: P = F/A eqs. 3.1–3.3 p. 73 (1 atm = 760 mmHg = 760 torr = 101.3 kPa = 14.7 psi), Eg 3.1–3.3 pp. 73–75, (Act 3.2) pencil p. 73; absolute and gauge pressure eq. 3.4 and Fig. 3.7 pp. 76–77, Eg 3.4–3.5 pp. 77–78; Exr 3.1–3.2 pp. 74, 77; EoU 11 p. 114, EoU 17 p. 115.
- **Concept / why interactive:** Same force, different area, very different pressure; five unit systems; gauges read relative to the atmosphere.
- **Simulate / show:** A foot or snowshoe on snow, a nail tip on wood, with pressure bars versus a failure threshold; converter panel; tyre gauge dial showing gauge and absolute side by side.
- **Controls:** Force 1–10⁴ N; area 10⁻⁷–1 m²; atmospheric pressure 60–105 kPa; gauge reading 0–400 kPa; unit selector.
- **Method:** P = F/A; conversions by ratio to 101.3 kPa (the book's own factor, eq. 3.3 and Eg 3.2); P_abs = P_atm + P_gauge. g = 9.8 m/s².
- **Expected outcome:** Halving the contact area doubles pressure; the tyre gauge reads zero in open air while absolute pressure is atmospheric.
- **Validation:** Eg 3.1: 539 N on 0.03 m² gives about 18 kPa (printed as 1.8×10¹ kPa). Eg 3.2: 0.18 atm, 135 mmHg, 2.61 psi. Eg 3.3: 2.36×10³ N. Eg 3.4: 46.3 psi. Eg 3.5: 96.6 kPa.
- **Assessment hooks:** Exr 3.1 (both shoes), Exr 3.2, EoU 11, EoU 17 (snowshoe area).
- **Links:** PH12-14, PH12-16.

### PH12-13 Density, relative density and layering
**Priority:** P2 · **Effort:** S · **Archetype:** WB
- **Book refs:** Unit 3, §3.1, pp. 78–81: density eq. 3.5 p. 78, Eg 3.6 pp. 78–79; Table 3.1 p. 79; layering Fig. 3.9 p. 79; link https://phet.colorado.edu/sims/html/density/latest/density_en.html (p. 80); relative density, Table 3.2 pp. 80–81; Disc. 3.2 p. 78; EoU 2, 7, 9, 10 pp. 113–114.
- **Concept / why interactive:** Density identifies materials and decides layering and floating; measuring an irregular solid or a liquid needs a balance and a measuring cylinder.
- **Simulate / show:** Virtual bench: electronic balance, graduated cylinder, overflow can, immiscible liquids that stack by density, mass–volume graph builder.
- **Controls:** Material from Tables 3.1–3.2; mass 1–2000 g; volume 1–500 cm³; balance resolution 0.1 g; cylinder reading error ±0.5 mL.
- **Method:** ρ = m/V; SG = ρ/ρ_water with ρ_water = 1000 kg/m³ at 4 °C. Measure-mode protocol: (1) weigh object; (2) record cylinder level before and after immersion; (3) compute V by difference; (4) ρ = m/V; (5) plot m against V for several samples and read slope; for liquids, weigh known volumes (EoU 7).
- **Expected outcome:** Slope of the m–V line equals ρ; liquids stack with the densest at the bottom (Disc. 3.2).
- **Validation:** Eg 3.6 prints 1500 kg/m³ (exact 1481); EoU 9: 2.0 kg, r = 5.0 cm gives about 3.8×10³ kg/m³ (computed). Table 3.1: gold 19.3×10³, mercury 13.6×10³ kg/m³. Note Table 3.1 lists iron 7.86×10³ and carbon steel 7.84×10³.
- **Assessment hooks:** EoU 2, 7 (design a method), EoU 10 (read slope), Disc. 3.2.
- **Links:** PH12-17, PH12-18; Chemistry density/volumetric entries (verify).

### PH12-14 Pascal's principle and the hydraulic press
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 3, §3.2, pp. 82–87: Pascal's principle p. 83 and (Act 3.3) p. 83; (Act 3.4) connected syringes pp. 83–84; hydraulic press eqs. 3.7–3.8 p. 85, Eg 3.8 p. 86; work equality p. 87; Exr 3.4 p. 86; EoU 19 p. 115.
- **Concept / why interactive:** Pressure applied to a confined fluid appears everywhere; a small force on a small piston balances a large force on a large piston, but the small piston travels farther (energy is not gained).
- **Simulate / show:** Two pistons with a car or load on the large one, pressure colouring inside the fluid, force and displacement labels, work meters on each side.
- **Controls:** Piston areas 10⁻⁴–1 m²; load mass 1–5000 kg; applied force 0–2000 N; stroke length 0–1 m.
- **Method:** P = F1/A1 = F2/A2; F2 = F1 (A2/A1); equal volumes displaced A1 d1 = A2 d2, so F1 d1 = F2 d2. Quasi-static steady state; g = 9.8 m/s².
- **Expected outcome:** Force ratio equals the area ratio; stroke ratio is its inverse; work in equals work out.
- **Validation:** Eg 3.8: F1 = 176 N (printed 180 N). EoU 19: 60 kg on a 0.0020 m² piston lifts 6000 kg on 0.20 m² (computed). Work in/out within 0.1%.
- **Assessment hooks:** Exr 3.4 (distance to push for a 0.10 m lift: 10 m, computed), (Act 3.4) balance question.
- **Links:** Extends PH-09; PH12-12, PH12-15.

### PH12-15 Hydrostatic pressure: depth, density, container shape and water jets
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 3, §3.2, pp. 87–90: (Act 3.5) three bottles, different heights pp. 87–88; P = P0 + ρgh eq. 3.9 p. 88; (Act 3.6) different widths, same height p. 89; Eg 3.9 p. 90; EoU 16 p. 115; Fig. 3.15 p. 88.
- **Concept / why interactive:** Pressure depends only on depth and density, not container shape; deeper holes shoot water farther. The real activity needs holes and bottles and gives only rough observations.
- **Simulate / show:** Containers of different shapes and widths with pressure probes at chosen depths, pressure bars, and side holes releasing jets whose arcs are drawn and measured on a floor ruler.
- **Controls:** Liquid density 700–13600 kg/m³; fill height 0.05–2 m; hole height; container shape; open/closed lid (Act 3.8 link to PH12-16).
- **Method:** P = P0 + ρgh, with P0 = 101.3 kPa (p. 88). Jet speed v = √(2 g h) and projectile fall use Unit 2 equations. The book gives no jet-speed law, so this part is a flagged extension (verify it is acceptable at this level); the water level drops with time (Act 3.5 Q3) by A_c dh/dt = −a v.
- **Expected outcome:** Jet from the deepest hole lands farthest; equal-depth holes in bottles of different width give equal initial range; range shrinks as the bottle drains.
- **Validation:** Eg 3.9: P_abs = 353.65 kPa, F = 4.44×10⁴ N on a 0.40 m disc at 25 m in sea water (1.03×10³ kg/m³). EoU 16: gauge pressure scales linearly, 28 kPa at 2.5 m gives 100.8 kPa at 9 m (computed). For a hole at height y above the floor, range = 2√(h·y) (computed).
- **Assessment hooks:** (Act 3.5) and (Act 3.6) questions, EoU 3 (why pressure differs with height).
- **Links:** PH12-04, PH12-16, PH12-12; PH-17 (potential, analogy).

### PH12-16 Barometer, manometer and atmospheric pressure
**Priority:** P1 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 3, §3.2, pp. 90–96: sealed bottle at altitude Fig. 3.16 and Disc. 3.3 p. 90; (Act 3.7) p. 91; altitude data p. 92 (101.325, 89.88, 79.50, 54.05, 26.5, 5.53 kPa at 0, 1000, 2000, 5000, 10 000, 20 000 m); (Act 3.8) p. 92; barometer eq. 3.10 p. 93, standard atmosphere p. 94, Eg 3.10 p. 94; manometer Fig. 3.18 and eqs. pp. 94–95, Eg 3.11 p. 96; Exr 3.5 p. 94, Exr 3.6 p. 96; EoU 4, 12, 15 pp. 113–115.
- **Concept / why interactive:** Mercury barometers and manometers are hazardous or costly; the column height is independent of tube width, and which arm is higher decides the sign of the correction.
- **Simulate / show:** A Torricelli tube in a dish (mercury, water, oil) and a U-tube manometer (closed-end, open-end with P_atm above or below the gas), with a ruler and the pressure formula; an altitude slider that changes P_atm.
- **Controls:** Liquid density (13 595 mercury at 0 °C, 13 570 at 10 °C, specific gravity 0.85, 1.40); h 0–1 m (water up to 11 m); altitude 0–20 000 m; g 9.805–9.807 m/s²; ruler error ±1 mm.
- **Method:** P_atm = ρ g h; closed-end P_gas = ρ g h; open-end P_gas = P_atm ∓ ρ g h by arm level (p. 95); altitude by linear interpolation of the p. 92 table. Measure-mode: read h, compute P, convert to mmHg/Pa/atm; repeat for two tube widths.
- **Expected outcome:** Height is independent of tube diameter; 760 mmHg at standard conditions corresponds to a water column of about 10.3 m.
- **Validation:** 13 595 × 9.807 × 0.760 = 101.3 kPa; 1 torr = 133.3 Pa. Eg 3.10: 98.5 kPa (printed with ρ = 13 570 although 13 595 is stated, verify). Eg 3.11: 100.6 kPa, gauge 4.6 kPa. EoU 12: water manometer for 300 mmHg needs h ≈ 4.1 m (computed). EoU 15: 87.9 kPa and 74.2 kPa (computed).
- **Assessment hooks:** Exr 3.5, Exr 3.6, Disc. 3.3 and 3.4 (nosebleed, FIFA altitude ban), (Act 3.7) closed versus open bottle.
- **Links:** PH12-11, PH12-12, PH12-15; PH-13 (calorimetry bench style).

### PH12-17 Buoyancy sandbox: floating, sinking and Archimedes' principle
**Priority:** P1 · **Effort:** M · **Archetype:** MS
- **Book refs:** Unit 3, §3.3, pp. 96–103: buoyant force and link https://phet.colorado.edu/en/simulations/balloons-and-buoyancy (p. 97); eqs. 3.11–3.14 pp. 97–99; (Act 3.9) eggs in fresh and salt water pp. 97–98; Eg 3.12–3.13 pp. 99, 101–102; Brainstorming 3.5–3.6; Exr 3.7, 3.9 pp. 102–103; EoU 6, 8, 13, 18, 22 pp. 113–116. Original simulation required.
- **Concept / why interactive:** The buoyant force equals the weight of displaced fluid; float, hover or sink depends only on the density ratio; a ship floats because its hull displaces a lot of water.
- **Simulate / show:** Tank with an object of chosen material and shape, fluid chosen, free-body diagram (weight, buoyant force), submerged fraction, and a salt slider for the eggs.
- **Controls:** Object density 100–20 000 kg/m³, volume 1 cm³–10 m³; fluid density 1.29–13 600 kg/m³ (air, oil, fresh, sea 1030, mercury); hull-shaping slider (displaced volume for a fixed mass); salt concentration.
- **Method:** F_B = ρ_fluid g V_disp; net = F_B − mg; floating fraction V_disp/V_obj = ρ_obj/ρ_fluid; vertical Newton integration with simple damping (step 5 ms). g = 9.8 m/s².
- **Expected outcome:** ρ_obj < ρ_fluid floats; equal hovers anywhere; greater sinks.
- **Validation:** Eg 3.12: 89% below water (917/1030). Eg 3.13: steel submerged F_B = 1.3×10⁷ N versus weight 9.8×10⁷ N; boat of 1.00×10⁵ m³ displaced: 9.8×10⁸ N. Exr 3.9: block 75% submerged has ρ = 750 kg/m³ (computed). EoU 13: ice floats 91.7% submerged (computed). EoU 18: lung capacity about 1.6 L (computed).
- **Assessment hooks:** (Act 3.9) which egg floats, EoU 6 (melting icebergs), EoU 8, EoU 22 (scale reading in air and water).
- **Links:** PH12-13, PH12-18, PH12-11; PH-06.

### PH12-18 Archimedes weighing lab: apparent weight and density
**Priority:** P2 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 3, §3.3, pp. 100–103: (Act 3.10) pendulum bob, spring balance, overflow can pp. 100–101; Eg 3.14 (Greek coin) p. 102; Exr 3.8 (crown) p. 103; EoU 14 p. 114.
- **Concept / why interactive:** Weighing in air and in water reveals the buoyant force and the density of the object; a spring balance and overflow can are fiddly and error-prone.
- **Simulate / show:** Spring balance with a hanging bob, beaker filled to overflow, catch beaker on a second balance, readings with noise.
- **Controls:** Object (bob, coin, crown, rock) with hidden density; fluid; spring balance range 0–5 N, resolution 0.05 N (verify, not given); balance resolution 0.001 g.
- **Method:** Measure-mode (Act 3.10): (1) weight in air W; (2) weight in water W'; (3) F_B = W − W'; (4) mass and weight of overflow; (5) compare; (6) ρ = ρ_water W / (W − W'). Data table with columns W, W', F_B, overflow weight. Graph F_B against displaced volume.
- **Expected outcome:** F_B equals the overflow weight within reading error.
- **Validation:** Eg 3.14: 8.630 g in air, 7.800 g in water gives 10.4 g/cm³. Exr 3.8: 25.0 N and 22.6 N gives about 1.04×10⁴ kg/m³, not gold (19.3×10³) (computed). EoU 14: 540 g and 342 g gives 2.7 g/cm³ (computed).
- **Assessment hooks:** Act 3.10 (a) and (b); Exr 3.8; uncertainty discussion.
- **Links:** PH12-13, PH12-17.

### PH12-19 Pipe flow: flow rate, continuity and streamlines
**Priority:** P1 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 3, §3.4, pp. 103–107: laminar and turbulent flow, streamlines Figs. 3.22–3.23 pp. 103–104; Q = V/t eq. 3.15 p. 104, Eg 3.15 pp. 104–105; A1 v1 = A2 v2 eq. 3.16 and link https://phet.colorado.edu/en/simulations/fluid-pressure-and-flow (p. 105); Eg 3.16 pp. 105–106; Bernoulli's principle (qualitative) p. 106, Figs. 3.26–3.27; Disc. 3.5–3.6; EoU 21, 23 pp. 115–116. Original simulation required.
- **Concept / why interactive:** Narrow sections force faster flow; Q is the same everywhere; the speed-pressure link (paper, snoring) is qualitative in the book.
- **Simulate / show:** Horizontal pipe of variable cross-section with tracer particles, speed arrows, area and speed labels; blood-vessel and garden-nozzle presets.
- **Controls:** Radii 0.1 mm–5 cm; Q 0.01–5 L/s; laminar or turbulent toggle (turbulent = random lateral jitter only, no critical speed is given in the book, verify).
- **Method:** v = Q/A, A = πr²; tracers advected at the local mean speed (explicit step 10 ms). Optional, flagged beyond-book: Bernoulli P + ½ρv² constant for EoU 21(b), which the text does not state.
- **Expected outcome:** v scales as 1/r²; tracers bunch up and speed up in constrictions.
- **Validation:** Eg 3.16: 1.96 m/s in the hose, 25.5 m/s in the nozzle. Eg 3.15: 2.0×10⁵ m³ over 75 years at 5.00 L/min. EoU 21(a): 4.4 m/s at the constriction (computed). EoU 23: 0.27 m/s in the aorta, about 5×10⁹ capillaries (computed).
- **Assessment hooks:** Disc. 3.5, 3.6, EoU 21, 23.
- **Links:** PH12-17; PH-03.

### PH12-20 Pressure vessels and safety valves
**Priority:** P2 · **Effort:** S · **Archetype:** TH
- **Book refs:** Unit 3, §3.5, pp. 107–111: high-pressure systems, safety accessories (safety valves, bursting discs, pressure switches) pp. 107–109 (head); hazards and causes p. 109–110; LPG cylinder and pressure-washer safety pp. 110–111; Brainstorming 3.8; Disc. 3.7 p. 110.
- **Concept / why interactive:** Overpressure failures are unsafe to demonstrate; the sim shows how temperature drives pressure in a closed vessel and how relief devices prevent rupture.
- **Simulate / show:** Sealed vessel on a heat source with a pressure gauge, thermometer, safety valve (opens at set pressure) and bursting disc, with a failure mode when none are fitted.
- **Controls:** Heat input 0–5 kW; gas amount; vessel volume 2–50 L; valve set point 1–20 atm; disc rating; maintenance state (stuck valve) toggle.
- **Method:** Rigid vessel P = nRT/V (R = 8.314 J/(mol·K), p. 81); valve vents gas mass while P exceeds the set point; first-order heating dT/dt = Q̇/C. No failure-strength equation is given in the book (illustrative threshold only).
- **Expected outcome:** Pressure rises roughly linearly with T until the valve opens and holds near the set point.
- **Validation:** Closed-vessel P/T constant within 1%; valve holds P ≤ set point + 5%.
- **Assessment hooks:** Disc. 3.7 (causes of risk, basic measures); sequencing of safety steps for LPG and pressure washers.
- **Links:** PH12-11, PH-12 (heat), PH-24 (safety style).

**— Unit 4 — Electromagnetism —**

### PH12-21 Magnetic field lines of magnets and the Earth
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 4, §4.1 pp. 118–119 (head), §4.2 pp. 120–121 and Figs. 4.4–4.6 (head); Brainstorming 4.1–4.2; Exr 4.1–4.2 pp. 120, 122; Earth's field Fig. 4.3 p. 119; Table 4.1 p. 125.
- **Concept / why interactive:** Iron filings only hint at the field. Dragging a compass shows direction; cutting a magnet in half never isolates a pole; lines are closed loops that never cross.
- **Simulate / show:** One or two bar magnets with draggable positions, filings or streamlines, a compass needle that follows the local field, field-strength colour map, a "cut the magnet" button, Earth as a dipole.
- **Controls:** Magnet strength 0.1–2 (relative); orientation 0–360°; separation 0.05–1 m; N–S or N–N pair.
- **Method:** The book gives no dipole formula; use a 2D dipole field model for drawing (extension, verify) and trace lines by RK4 from seeds; compass angle = field direction. Earth's field about 5.0×10⁻⁵ T (Eg 4.1 p. 124; Table 4.1 prints 0.5×10⁻⁴ T).
- **Expected outcome:** Lines leave N and enter S outside, run S to N inside, are closer where stronger and never intersect; N–N shows repulsion and a neutral point.
- **Validation:** Numerical divergence of B near zero away from poles; line-crossing test finds none; the compass aligns within 1° of the field vector.
- **Assessment hooks:** Exr 4.1 Q1, Q2; Exr 4.2 Q4; Brainstorming 4.2 (do lines start and end?).
- **Links:** Analogy PH-17 (electric field); PH12-22, PH12-24.

### PH12-22 Magnetic field of a straight wire and an electromagnet
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 4, §4.3 pp. 122–125: Ampère's law and B = μ0 I / 2πr eq. 4.1 p. 123 (head), right-hand rule Fig. 4.9 p. 123; (Act 4.1) nail electromagnet with compass, 15 turns, paper clips p. 124; Eg 4.1 pp. 124–125; Table 4.1 p. 125; Exr 4.3 p. 125; EoU 1, 10 pp. 140–141.
- **Concept / why interactive:** B falls as 1/r, reverses with current, and a coil on an iron core concentrates it; real compasses and batteries give small, unreliable effects.
- **Simulate / show:** Wire carrying current out of or into the page with circular field lines, a draggable compass array and a probe with B(r) graph; an electromagnet mode with turns, current and iron core.
- **Controls:** I 0–100 A (wire); r 0.5 mm–1 m; direction ±; turns 1–100 and battery voltage (electromagnet); core on/off.
- **Method:** B = μ0 I / (2πr), μ0 = 4π×10⁻⁷ T·m/A. The book prints μ0 = 4π×10⁷ on p. 123 (misprint, the exponent is negative; confirmed from the page image and Eg 4.1). Compass deflection from vector sum of wire field and Earth's 5.0×10⁻⁵ T (extension, standard vector addition). Electromagnet strength is qualitative only: no solenoid equation is in the book; count of paper clips shown as ∝ N·I (illustrative, verify). Measure-mode for (Act 4.1): record clips lifted for N = 0, 15, 30 and with/without nail.
- **Expected outcome:** Doubling r halves B; reversing I reverses the circulation.
- **Validation:** Eg 4.1: I = 25 A gives 1.0×10⁻⁴ T at 5.0 cm. Exr 4.3 Q1: 0.8 T at 0.5 cm becomes 0.4 T at 1 cm. EoU 1: r = 2.5 mm for 8×10⁻⁴ T at 10 A; EoU 10: 4.0×10⁻⁵ T (computed). Table 4.1 magnitudes.
- **Assessment hooks:** Exr 4.3 Q2, Q3 (B is not proportional to r), (Act 4.1) questions.
- **Links:** PH12-21, PH12-23; M-17 (vectors).

### PH12-23 Magnetic flux and Faraday's law
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 4, §4.4–4.5, pp. 126–130: flux Φ = BA cosθ eq. 4.2 and Fig. 4.11 p. 128, Eg 4.2 p. 128; Faraday's and Lenz's laws eqs. 4.3–4.4 p. 129, Eg 4.3 p. 130; link https://phet.colorado.edu/en/simulations/faradays-law (p. 130); Exr 4.4–4.5 pp. 128, 130–131; EoU 2, 4, 6, 7, 8 pp. 140–141. Original simulation required.
- **Concept / why interactive:** emf comes from the rate of change of flux, whether by changing B, A or the angle. A rotating or shrinking loop makes this concrete.
- **Simulate / show:** A loop in a uniform field with adjustable tilt, area, B(t) ramp or rotation; live Φ(t) and ε(t) graphs, induced-current arrow and a galvanometer.
- **Controls:** B 0–2 T; loop side or radius 1–30 cm; N 1–1000; angle 0–90°; ramp time 0.01–10 s; coil resistance 0.01–10 Ω; rotation rate 0–50 rad/s.
- **Method:** Φ = BA cosθ (θ between B and the normal); ε = −N ΔΦ/Δt (average) and −N dΦ/dt (instantaneous, numerically differentiated); I = ε/R. Lenz sign from the sign of ΔΦ.
- **Expected outcome:** Faster change gives larger ε; a steady flux gives zero; rotation gives a sinusoidal ε.
- **Validation:** Eg 4.2: 0.39 mWb. Eg 4.3: Φ = 7.1×10⁻⁴ Wb, ε = 1.01 mV, I = 2.0 mA (printed 2.01 mA; exact 2.02). Exr 4.5 Q5: 4 V and 50 A (computed). EoU 4: 0.5 s; EoU 6: 0.15 T; EoU 7: 6.0×10⁻⁵ Wb (computed). EoU 2 and EoU 8 are ambiguous (plane-versus-normal angle; "reversed" flux), verify before using as test vectors.
- **Assessment hooks:** Exr 4.4 Q3, Exr 4.5 Q1–Q4, EoU 2, 8.
- **Links:** PH12-24, PH12-26.
- **Merge note:** Faraday's law of electromagnetic induction (this entry) is not the same as Faraday's laws of electrolysis (CH12-11 in Chemistry). Keep the names distinct in the user interface.

### PH12-24 Magnet and coil experiment: induction and Lenz's law
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 4, §4.4–4.5, pp. 126–130: (Act 4.2) coil, bar magnet and galvanometer, seven actions pp. 126–127 and Fig. 4.10; Lenz's law and Fig. 4.12 pp. 129–130; link https://phet.colorado.edu/en/simulations/faradays-law (p. 130); Exr 4.5 Q1, Q3, Q4 pp. 130–131.
- **Concept / why interactive:** Only a changing flux deflects the galvanometer; the induced current opposes the change (so the coil pushes back on an approaching pole). Lenz's law is hard to see statically.
- **Simulate / show:** Draggable bar magnet and coil with field lines, galvanometer needle, induced field arrow and force on the magnet, plus a speed readout.
- **Controls:** Magnet strength; turns N 1–500; magnet speed 0–2 m/s; polarity flip; coil moving instead of magnet; bulb or galvanometer load.
- **Method:** Measure-mode (Act 4.2): perform the seven actions (approach, hold, withdraw, oscillate, move the coil instead, increase speed) and fill a table of needle deflection sign and size. Model: on-axis dipole flux through the coil (extension, the book gives no field law for magnets, verify), ε = −N dΦ/dt by finite difference; I = ε/R; deflection ∝ I. Galvanometer reading error ±0.5 division.
- **Expected outcome:** No deflection when stationary; opposite signs for approach and withdrawal; larger deflection with higher speed or more turns; same effect for a moving coil.
- **Validation:** ∫ε dt = −N ΔΦ regardless of speed (charge-flux relation, within 2%); sign opposes change in all cases; ε = 0 when v = 0.
- **Assessment hooks:** Act 4.2 Q1–Q7 including the concluding statement; Exr 4.5 Q3 (Lenz's law and energy conservation).
- **Links:** PH12-21, PH12-23, PH12-25, PH-20 (household electricity).

### PH12-25 Transformer
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 4, §4.6, pp. 131–134: construction Fig. 4.14 p. 132; turns ratio Np/Ns = Vp/Vs eq. 4.5 p. 132; efficiency up to 98% p. 132; Eg 4.4 pp. 132–133; chargers and rectifier p. 133 (head); Exr 4.6 p. 134; EoU 3, 5, 9 pp. 140–141.
- **Concept / why interactive:** A transformer works only with changing current; the voltage ratio follows the turns ratio and the current ratio is the inverse. A DC source gives nothing.
- **Simulate / show:** Iron-core ring with primary and secondary windings, AC or DC source, oscilloscope traces of Vp, Vs, load meter and flux animation in the core.
- **Controls:** Np 10–10 000; Ns 10–50 000; Vp 1–400 V rms; frequency 0–100 Hz (0 = DC); load resistance; efficiency 80–100%.
- **Method:** Ideal transformer Vs = Vp Ns/Np; Is = Ip Np/Ns for 100% efficiency; η = P_out/P_in × 100%; core flux Φ(t) from ∫Vp dt / Np (extension, shows why DC gives constant flux and zero Vs). Sinusoidal source sampled at 1 ms.
- **Expected outcome:** Step-up raises voltage and lowers current; DC output is zero after the switch-on transient.
- **Validation:** Eg 4.4: 500 and 5000 turns, 220 V gives 2200 V. Exr 4.6 Q1: Is = 4.8 A (computed); Q2: 5.5 : 1. EoU 3: Ns ≈ 41 700, Is ≈ 12 mA (computed). EoU 5: 443.7 V; EoU 9: 150 W, 5 A gives 30 V, step-up ratio 3 (computed).
- **Assessment hooks:** Exr 4.6 Q3 (why not DC), EoU 3, 5, 9; Brainstorming 4.6.
- **Links:** PH12-24, PH12-30 (charger rectifier chain), PH-20.

### PH12-26 DC motor and AC generator
**Priority:** P2 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 4, §4.7, pp. 136–137: DC electric motor (loop, commutator, brushes) Fig. 4.20 pp. 136–137; AC generator p. 137; safety of electromagnets pp. 137–138.
- **Concept / why interactive:** The commutator reverses the current every half turn so torque keeps one sense; a generator is the same loop driven mechanically and producing alternating emf.
- **Simulate / show:** Rotating rectangular loop between magnet poles; switch between brushes-with-commutator, slip rings and battery or crank; current arrows, torque or emf versus angle graph.
- **Controls:** Field B 0.01–1 T; loop area 1–200 cm²; turns 1–500; rotation rate 0–100 rad/s (generator); battery 1–12 V; commutator on/off.
- **Method:** Generator: Φ = BA cos(ωt), ε = N B A ω sin ωt (from eqs. 4.2 and 4.4, rotation from §2.2). Motor torque is described only qualitatively in the book; use τ = N I A B sinθ as a flagged extension (verify).
- **Expected outcome:** Generator emf is sinusoidal with peak N B A ω; without a commutator the motor oscillates or stalls.
- **Validation:** Peak emf equals N B A ω to 0.1%; frequency equals ω/2π; energy balance between mechanical input and electrical output for a resistive load.
- **Assessment hooks:** Label parts of Fig. 4.20; EoU 2 (rotating coil emf).
- **Links:** PH12-23, PH12-06, PH12-30 (generator output to rectifier).

### PH12-27 Electric bell and reed relay
**Priority:** P3 · **Effort:** S · **Archetype:** FC
- **Book refs:** Unit 4, §4.7, pp. 135–136: magnetic relay (reed) Fig. 4.18 p. 135; electric bell Fig. 4.19 pp. 135–136.
- **Concept / why interactive:** Both devices are feedback loops between a coil and a contact; the make-and-break cycle is easier to follow in motion.
- **Simulate / show:** Cutaway animation with current path highlighted, armature or blade positions and a timeline of contact state.
- **Controls:** Supply voltage 1.5–12 V; spring stiffness; gap width; relay coil current.
- **Method:** Two-state machine: coil energised when contact closed; armature moves toward the coil when force exceeds the spring force; contact opens, coil de-energises, spring returns. Thresholds are illustrative (no equations in the book).
- **Expected outcome:** Bell rings continuously while the switch is held; relay closes only above a pull-in current.
- **Validation:** Cycle repeats with a stable period; relay contact state matches the pull-in threshold.
- **Assessment hooks:** Order the steps of one bell cycle; explain why the relay isolates a low-power circuit from a high-power one (only if the book supports it, verify).
- **Links:** PH12-22, PH12-34 (relay as switch).

**— Unit 5 — Basics of electronics —**

### PH12-28 Semiconductors: lattice, doping and carriers
**Priority:** P2 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 5, §5.1, pp. 143–146: conductor, insulator, semiconductor p. 143 (head); silicon lattice and covalent bonds Fig. 5.1–5.2 pp. 143–144; intrinsic and extrinsic p. 144; N-type and P-type, donors and acceptors Fig. 5.3 pp. 145–146; Disc. 5.1 p. 145; Review 5.1 p. 146; EoU 1–2 p. 175.
- **Concept / why interactive:** Heat frees electrons and leaves holes; doping supplies extra electrons or holes; majority and minority carriers differ. The picture of a hole moving is hard to describe in words.
- **Simulate / show:** 2D lattice of silicon atoms and bonds, free electrons and holes as moving markers, dopant atoms (group V and group III), voltage bias arrow.
- **Controls:** Temperature 0–600 K (0 K = insulator); dopant type none, arsenic, phosphorus, boron, gallium, indium, aluminium (Disc. 5.1 Q3); dopant fraction 0–1%; applied voltage.
- **Method:** Random-walk carriers with drift under field; thermal pair generation rate rises with T (shape illustrative; the book gives no formula, verify); one carrier per dopant.
- **Expected outcome:** At 0 K there is no current; heating raises conductivity; N-type has more electrons, P-type more holes.
- **Validation:** Carrier counts equal dopant counts plus thermal pairs; charge neutrality at all times.
- **Assessment hooks:** Disc. 5.1 Q1–Q3; Review 5.1 Q1–Q6.
- **Links:** PH12-29, PH-16 (charge).

### PH12-29 P–N junction and diode characteristics (curve-tracer lab)
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 5, §5.2, pp. 147–150: depletion region and barrier potential (0.7 V silicon, 0.3 V germanium) pp. 147–148, Figs. 5.4–5.5; forward and reverse bias Figs. 5.6–5.7 pp. 148–149; I–V curve Fig. 5.8 pp. 149–150, cut-in voltage, leakage and breakdown p. 150; external video link https://www.youtube.com/watch?v=IvZv910pM7Am (p. 150; URL ends in an extra "m", verify); Disc. 5.2 p. 149; Review 5.2 p. 150.
- **Concept / why interactive:** Bias changes the depletion width; a series resistor is needed above the cut-in voltage; the real test is a plotted I–V curve.
- **Simulate / show:** Carrier-level junction view next to a curve-tracer, with variable supply, series resistor, voltmeter and ammeter.
- **Controls:** Material (Si, Ge); supply −60 to +5 V; series resistor 10 Ω–10 kΩ; reverse breakdown voltage (preset); meter errors.
- **Method:** Piecewise model: I ≈ 0 below V_cut-in, then V_d fixed and I = (V_s − V_d)/R; small reverse leakage; breakdown above V_BR. An optional smooth Shockley curve is outside the book (verify). Measure-mode: set V_s, read V_d and I (mA meter ±0.01 mA), table, plot I–V forward and reverse.
- **Expected outcome:** Si knee at about 0.7 V, Ge at about 0.3 V; leakage tiny; current explodes at breakdown.
- **Validation:** Solved loop satisfies KVL within 1 mV; knee within 0.05 V of the book values.
- **Assessment hooks:** Review 5.2 Q2–Q6; Disc. 5.2; describe the depletion layer under each bias.
- **Links:** PH12-30 (engine), PH12-28, PH-18.

### PH12-30 Rectifiers and smoothing: half-wave, bridge, capacitor
**Priority:** P0 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 5, §5.3, pp. 150–153: half-wave p. 151 Fig. 5.9; full-wave bridge p. 152 Figs. 5.10–5.11; capacitor smoothing pp. 152–153 Fig. 5.12; Disc. 5.3 p. 154; Review 5.3 p. 154; Project 2 p. 172 (build a half-wave circuit); charger chain with transformer p. 133 (head).
- **Concept / why interactive:** Seeing the diode conduct only on certain half-cycles, and the capacitor charge to peak and discharge, is far clearer on a scope trace than in a diagram. Proves a new engine part: a time-stepped nonlinear (diode) circuit solver with an AC source, reusable by PH12-29, 31, 33.
- **Simulate / show:** Circuit canvas (source, 1 or 4 diodes, load, capacitor) with input and output traces, conducting-diode highlights, per-diode current meters.
- **Controls:** Vpeak 1–30 V; frequency 10–100 Hz; load 10 Ω–10 kΩ; capacitor 0–10 000 µF; diode drop 0.7 V (Si) or 0.3 V (Ge).
- **Method:** Piecewise-linear diode with event detection at switching; backward-Euler on the capacitor (dt ≤ T/2000); capacitor discharges as V = V0 e^(−t/RC). Ideal-diode mode for the power fraction.
- **Expected outcome:** Half-wave passes one half-cycle; bridge passes both; capacitor reduces ripple (smaller R·C gives more).
- **Validation:** Output peak = Vpeak − drop (one diode) or − 2 drops (bridge); per-diode DC current is half the load DC current (Review 5.3 Q3); ideal half-wave output power is 40.5% of input (4/π², computed; the book asks in Disc. 5.3 but gives no value, verify teacher key).
- **Assessment hooks:** Review 5.3 Q1–Q4, Disc. 5.3, Project 2.
- **Links:** Extends PH-18, PH-19; PH12-25, PH12-29, PH12-31, PH12-33.

### PH12-31 Diode applications: LED, photodiode, protection
**Priority:** P3 · **Effort:** S · **Archetype:** FC
- **Book refs:** Unit 5, §5.3, pp. 153–154: LED Fig. 5.13, photodiode Fig. 5.14 p. 153; diode-resistor logic and over-voltage protection p. 154; series resistor p. 150.
- **Concept / why interactive:** An LED needs a series resistor; a photodiode turns light into current; a protection diode clips excess voltage.
- **Simulate / show:** LED with brightness glow, photodiode with a light source slider and photocurrent meter, a clamp circuit with a surge pulse.
- **Controls:** Supply 0–12 V; resistor 50 Ω–10 kΩ; LED colour; light level 0–100%; surge amplitude.
- **Method:** LED forward drop by colour is illustrative (no values in the book, verify); I = (V − V_f)/R; photocurrent ∝ light (qualitative, book states photons create pairs); clamp limits output to V_d.
- **Expected outcome:** Brightness tracks current; photocurrent tracks light; clamp holds the node near V_d.
- **Validation:** KVL in the LED loop within 1%; clamp output ≤ V_d + 0.05 V.
- **Assessment hooks:** Why a resistor in series; explain the energy conversion in LED and photodiode.
- **Links:** PH12-29, PH12-30, PH12-34.

### PH12-32 Bipolar transistor: structure, bias and carrier flow
**Priority:** P2 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 5, §5.4, pp. 154–158: NPN and PNP structure, emitter, base, collector doping Figs. 5.15–5.16 p. 155; bias and carrier flow Figs. 5.17–5.19 pp. 156–158; I_E = I_B + I_C eq. 5.1 p. 157; Disc. 5.4 p. 157; Review 5.4 p. 160.
- **Concept / why interactive:** Only a few carriers recombine in the thin, lightly doped base; most reach the collector. The proportions are best seen in motion.
- **Simulate / show:** Cross-section with emitter, base, collector, carrier dots crossing the junctions, three current meters and polarity of batteries; NPN/PNP toggle.
- **Controls:** V_BE 0–1 V; V_CB reverse 0–20 V; base thickness; doping of regions (relative); type NPN or PNP.
- **Method:** Probabilistic carrier model: fraction recombining in the base set by thickness and base doping, remainder collected; I_E = I_B + I_C always enforced. Numbers illustrative (no equations beyond 5.1).
- **Expected outcome:** I_B small, I_C large, I_E their sum; wrong bias stops conduction.
- **Validation:** I_E − I_B − I_C = 0 exactly; recombination fraction falls as base thickness falls.
- **Assessment hooks:** Review 5.4 Q2–Q4, End-of-unit Q5, Q7–Q9.
- **Links:** PH12-28, PH12-33.

### PH12-33 Common-emitter transistor lab: current gain, characteristics, amplifier and switch
**Priority:** P1 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 5, §5.4, pp. 158–160: three configurations (common-emitter, -collector, -base) Fig. 5.20 p. 158; β = I_C/I_B and Eg 5.1 p. 159; output characteristics Fig. 5.21 p. 159 (a 10 µA change in I_B gives about 2 mA in I_C); applications amplifier and switch pp. 159–160; Disc. 5.5 p. 159; Review 5.4 Q5 p. 160; EoU 10–12 p. 176.
- **Concept / why interactive:** A small base current controls a much larger collector current; the family of I_C–V_CE curves and the switching behaviour are tedious and part-sensitive to build.
- **Simulate / show:** CE circuit with µA and mA meters, I_C versus V_CE graph for several I_B, a small AC signal at the base with input and output traces, and a lamp switched by the transistor.
- **Controls:** β 20–400 (preset 100–250); I_B 0–100 µA; V_CE 0–15 V; V_CC 3–15 V; load R_C 100 Ω–10 kΩ; input signal amplitude and frequency; meter resolution.
- **Method:** Active region I_C = β I_B, I_E = I_B + I_C; family of curves flat-topped with a knee at low V_CE (illustrative). Amplifier: V_CE = V_CC − I_C R_C by KVL, with clipping at 0 and V_CC. Measure-mode: set I_B, sweep V_CE, record I_C, plot the family, compute β = ΔI_C/ΔI_B. Time-stepped with the solver proven by PH12-30.
- **Expected outcome:** I_C ≈ β I_B over the flat region; output is inverted relative to input in CE (the book asks about phase in EoU 11 but states no answer, verify); a large enough I_B drives the lamp on, zero turns it off.
- **Validation:** Eg 5.1: 250 × 20 µA = 5 mA. Review 5.4 Q5: β = 100, I_C = 10 mA gives I_B = 0.1 mA and I_E = 10.1 mA (computed). Fig. 5.21 gives β ≈ 200. EoU 12: common-base ratio I_C/I_E = 4.0/4.2 = 0.95 (not defined in the book, verify).
- **Assessment hooks:** Disc. 5.5 Q1–Q3, Review 5.4, EoU 10–12.
- **Links:** PH12-32, PH12-30 (engine), PH12-34, PH-18.

### PH12-34 Logic gate explorer: signals, gates and truth tables
**Priority:** P1 · **Effort:** M · **Archetype:** DL (extends SY)
- **Book refs:** Unit 5, §5.6, pp. 163–170: analog versus digital signals Fig. 5.24 p. 163; positive and negative logic Tables 5.1–5.2 p. 164; Boolean expressions eqs. 5.2–5.8 pp. 164–169; OR (Fig. 5.25), AND (Fig. 5.26), NOT (Fig. 5.27), NOR (Figs. 5.28–5.29), NAND (Fig. 5.30) pp. 165–169; application examples (corridor lights, aircraft toilets, soil sensor) pp. 166–168; diode-resistor AND/OR p. 154; Brainstorming 5.5; EoU 13–15, 18–20 p. 176.
- **Concept / why interactive:** Each gate can be seen as a switch-and-lamp circuit and as a truth table; positive versus negative logic flips the table. NEW archetype: none of the existing ones evaluates Boolean networks.
- **Simulate / show:** Analog sine with 0 V / 5 V threshold bands turned into bits; for each gate: two toggles, switch-lamp circuit, symbol, truth table and Boolean expression; application scenario presets.
- **Controls:** Gate (OR, AND, NOT, NOR, NAND); inputs A, B; logic convention (positive or negative); signal amplitude 0–5 V and threshold.
- **Method:** Pure Boolean evaluation, y = A + B, A·B, Ā, complement of OR, complement of AND; switch-lamp circuit drawn from the same state. Valid voltages: 0 V is 0, near supply is 1; the book does not give threshold values (verify). Logic table generated by enumerating all input rows.
- **Expected outcome:** All rows match the book's truth tables; negative logic swaps 0 and 1; NAND and NOR output the complement.
- **Validation:** Generated tables match the standard definitions; 1 + 1 = 1 for OR (p. 166); NAND and NOR equal the complements of AND and OR in all rows. This proves the new Boolean-network evaluator reused by PH12-35.
- **Assessment hooks:** Complete the table (Exr 5.1–5.3), EoU 13, 19, 20, pick the gate for each sensor scenario.
- **Links:** PH12-35, PH12-31; maths logic entries in the Grade 11 catalogue (verify; demote to P1 if the same engine exists).
- **Merge note:** Demoted from P0 to P1, as the source catalogue itself proposed if an equivalent engine exists. Grade 11 entry M-09 (Logic Lab, archetype SY) already evaluates Boolean formulas and truth tables. Treat DL as a gate-network front end (symbols, wiring, switch-and-lamp view, logic convention) on top of the M-09 Boolean evaluator, not as a separate engine family.

### PH12-35 Logic circuit lab: combining gates and identifying equivalents
**Priority:** P1 · **Effort:** M · **Archetype:** DL (extends SY)
- **Book refs:** Unit 5, §5.6, pp. 165–170: NAND and NOR called universal p. 165 (head); Exr 5.1–5.3 and Figs. 5.31–5.33 p. 170; EoU 16–17 and Figs. 5.34–5.35 p. 176; summary p. 174.
- **Concept / why interactive:** Building a circuit gate by gate and seeing its full truth table shows which single gate it equals and that NAND (or NOR) alone can build the rest.
- **Simulate / show:** Drag-and-drop netlist with inputs, gates and an output lamp; live signal colours; auto-generated truth table; "name this circuit" challenge.
- **Controls:** Up to 4 inputs and 10 gates; wires; challenge presets from the exercises; hide-the-gate mode.
- **Method:** Topological evaluation of a combinational netlist; table by exhaustive enumeration (≤ 2⁴ rows); equivalence check by comparing tables to the five gates; reject cycles. The figures in Exr 5.1–5.3 and EoU 16–17 are images, so their exact circuits must be transcribed from the book pages (verify; not reconstructed here).
- **Expected outcome:** Two NANDs or NORs wired together reproduce NOT, AND and OR.
- **Validation:** Table of any build equals the Boolean expression of its netlist; NAND-only versions of NOT, AND, OR match.
- **Assessment hooks:** Exr 5.1–5.3, EoU 16, 17, 20; build NOT from NAND.
- **Links:** PH12-34.
- **Merge note:** Reuses the Boolean evaluator of M-09 and PH12-34; see the note on PH12-34.

---

## 7. Chemistry catalogue (Grade 12)

*Source: CHEM12. Pages are printed page numbers (PDF = printed + 8). Entries tied to a numbered Experiment include a protocol outline (apparatus, reagents, steps, expected observations, hazards, measurements).*

**— Unit 1 — Acid-Base Equilibria —**

### CH12-01 Acid–base concepts: Arrhenius, Brønsted–Lowry, Lewis
**Priority:** P2 · **Effort:** S · **Archetype:** SY
- **Book refs:** Unit 1 §1.1.1–1.1.3, pp. 3–14 (head); Act 1.1, 1.2, 1.3; Ex 1.1 (p. 7), Ex 1.2 (p. 13); Exr 1.1–1.4; Tbl 1.1 p. 7; Chart 1.1 p. 9 (img); autoionisation and amphiprotic species pp. 10–11 (head).
- **Concept / why interactive:** The same reaction is classified differently under three definitions; students need to see *what moves* (a proton or an electron pair) and why conjugate strengths decide direction.
- **Simulate / show:** A reaction canvas with species cards. The student picks reactants; proton transfer or lone-pair donation is drawn as an arrow; acid, base, conjugate acid and conjugate base are labelled. A "lens" switch (Arrhenius / Brønsted–Lowry / Lewis) greys out the species the lens cannot classify.
- **Controls:** reactant 1 and 2 from a species list (about 30 taken from the book's tables, examples and exercises); medium (aqueous / non-aqueous); lens.
- **Method:** Species table (formula, charge, H count, lone pairs, vacant orbital flag, ordinal rank from Chart 1.1). Brønsted–Lowry: move one H⁺ between donor and acceptor. Direction: stronger acid + stronger base → weaker pair. Lewis: donor if lone pair, acceptor if vacant orbital or cation.
- **Expected outcome:** HCl + H₂O: HCl is the acid. NH₃ + H₂O: water acts as the acid. BF₃ + NH₃ is Lewis-only. H₂PO₄⁻ and H₂O show amphiprotic behaviour.
- **Validation:** All five rows of Tbl 1.1 and the two parts of Ex 1.1 must give the printed pairs; Ex 1.2 parts a–c (BH₃/(CH₃)₂S, CaO/CO₂, BeCl₂/Cl⁻) must give the printed acid/base assignments. Exr 1.4 has no printed key (verify).
- **Assessment hooks:** Label conjugate pairs by drag-and-drop; "which lens fails?"; write the amphiprotic equations of Exr 1.3 Q2.
- **Links:** extends CH-09 (Lewis structures and lone pairs); CH12-02, CH12-03, CH12-05.

### CH12-02 Water autoionisation, Kw, pH and pOH
**Priority:** P1 · **Effort:** S · **Archetype:** CE
- **Book refs:** Unit 1 §1.2.1, pp. 15–22 (head); Act 1.4 (liquid-ammonia analogue), Act 1.5 (litmus/pH table); Ex 1.3 (p. 17), Ex 1.4 (p. 21); Exr 1.5, 1.6; Fig 1.1 pH meter p. 19; Kw values p. 15 (25 °C and 37 °C).
- **Concept / why interactive:** Logarithmic scales and the fixed product [H₃O⁺][OH⁻] are hard to grasp statically; the temperature dependence of Kw is only stated as two numbers.
- **Simulate / show:** A log-scale slider for [H₃O⁺] with live [OH⁻], pH, pOH, an acidic/neutral/basic band and a particle view of H₃O⁺ and OH⁻ counts. A table of everyday substances (Act 1.5) can be dragged onto the scale.
- **Controls:** [H₃O⁺] 10⁻¹⁵–10 M (log slider) or pH 0–14; temperature 25 °C or 37 °C (other values by interpolation, flagged as extension); solvent water / liquid ammonia (Act 1.4, shows Kc for 2NH₃ ⇌ NH₄⁺ + NH₂⁻ as a naming exercise only).
- **Method:** Kw = [H₃O⁺][OH⁻]; pH = −log₁₀[H₃O⁺]; pH + pOH = pKw (14.00 at 25 °C). Kw(T) beyond the book's two values would use a van 't Hoff fit with ΔH° from NIST (public domain, verify).
- **Expected outcome:** Pure water at 25 °C gives 1.0×10⁻⁷ M each; one pH unit equals a tenfold change.
- **Validation:** Ex 1.3: [H₃O⁺] = 3.0×10⁻⁴ → [OH⁻] = 3.3×10⁻¹¹ M. Ex 1.4: 5.0×10⁻³ M → pH 2.3, pOH 11.7; pH 7.40 → 4.0×10⁻⁸ M and 2.5×10⁻⁷ M. Tolerance 2 significant figures.
- **Assessment hooks:** Fill-in conversions (Exr 1.5, 1.6); order substances by acidity; explain why water is a weak electrolyte (Exr 1.5 Q4).
- **Links:** extends CH-18 (equilibrium constants); CH12-03, CH12-06, CH12-16 (pH from cell potential).

### CH12-03 Weak acids and bases: Ka, Kb, percent ionisation
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** Unit 1 §1.2.2, pp. 22–31 (head); Act 1.6; Tbl 1.2 (Ka, p. 25) and Tbl 1.3 (Kb, p. 30); Ex 1.5 (pp. 25–27, includes butyric acid and HF), acetic acid example p. 28, Ex 1.6 p. 30; Exr 1.7, 1.8; "5% rule" p. 27.
- **Concept / why interactive:** Students must see why a weak acid barely ionises, how Ka and concentration set pH, and when the approximation 0.50 − x ≈ 0.50 fails.
- **Simulate / show:** Particle box of HA, H₃O⁺ and A⁻ plus a bar chart (initial / change / equilibrium, ICE style), pH read-out, percent ionisation, and an "approximation check" badge comparing approximate and exact (quadratic) x.
- **Controls:** acid or base chosen from Tbl 1.2 / 1.3 or custom Ka/Kb (10⁻¹²–1); initial concentration 10⁻⁴–2 M; dilution slider.
- **Method:** Solve x²/(C − x) = K exactly (quadratic); approximate x = √(K·C); % ionisation = x/C×100; flag when % > 5. Kb route computes [OH⁻] first, then pOH and pH.
- **Expected outcome:** Percent ionisation rises on dilution; stronger Ka gives lower pH at equal C.
- **Validation:** Butyric acid 0.250 M, pH 2.72 → Ka = 1.5×10⁻⁵. HF 0.50 M → x ≈ 0.018 M, pH 1.74, 3.6 %. Acetic acid 0.100 M → x ≈ 1.34×10⁻³ M, 1.342 % (approximate). NH₃ 0.20 M → [OH⁻] = 1.897×10⁻³ M.
- **Assessment hooks:** Predict then check pH; decide whether the approximation is valid (Exr 1.7 Q3, Exr 1.8 Q1).
- **Links:** extends CH-19 (ICE tables); CH12-02, CH12-04, CH12-07.

### CH12-04 Common-ion effect and buffer lab
**Priority:** P1 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 1 §1.3, pp. 31–38 (head); Act 1.7 (Haber/Le Chatelier prompt); Ex 1.7 (pp. 33–34), Ex 1.8 (pp. 37–38); Exr 1.9, 1.10; Tbl 1.4 p. 35; Henderson–Hasselbalch p. 36–37; objective "demonstrate the buffer action of CH₃COOH/CH₃COONa" p. 31 (no numbered experiment).
- **Concept / why interactive:** A buffer's resistance to added acid or base, and its limit (capacity), is best shown by dosing a virtual solution and watching pH and species counts.
- **Simulate / show:** A beaker with a pH probe; side-by-side buffered versus unbuffered solution; burette-style dosing of HCl or NaOH; live bars of [HA] and [A⁻]; pH-versus-dose curve for both beakers.
- **Controls:** weak acid/conjugate base pair (CH₃COOH/CH₃COO⁻, NH₄⁺/NH₃, from the book's Ka/Kb tables); concentrations 0.001–1 M; volume 10–1000 mL; added strong acid/base 0–0.1 mol.
- **Method:** Exact solve of mass balance + charge balance + Ka (shared speciation solver with CH12-07), with Henderson–Hasselbalch shown as the approximation. Common-ion mode adds HCl or NaA to a weak acid.
- **Expected outcome:** The buffer changes by tenths of a pH unit while the unbuffered solution jumps several units; the effect collapses when one component is nearly used up.
- **Validation:** Ex 1.7: 0.10 M CH₃COOH + 0.10 M HCl → [CH₃COO⁻] = 1.8×10⁻⁵ M. Ex 1.8: NH₃/NH₄⁺ 0.035/0.050 M → pH ≈ 9.1 (book 9.095, uses pKa 9.23; exact pKa 9.25 gives 9.11; accept ±0.02). Second part: pH 9.43. Tbl 1.4 values need verification (see §7).
- **Assessment hooks:** Design a buffer of target pH; predict pH after 1.0 mL of 0.10 M HCl added to 100 mL (Exr 1.10).
- **Links:** extends CH-18 (Le Chatelier); CH12-03, CH12-07.

### CH12-05 Salt hydrolysis predictor
**Priority:** P2 · **Effort:** S · **Archetype:** SY
- **Book refs:** Unit 1 §1.4.1–1.4.4, pp. 39–41 (head); Act 1.8 (Na₂CO₃), Act 1.9 (NH₄F, NH₄CNS, CH₃COONH₄ with Ka/Kb table).
- **Concept / why interactive:** Predicting acidic, basic or neutral solutions needs the parent acid and base strengths; a rule engine with live pH makes the logic explicit.
- **Simulate / show:** Choose a cation and anion; the app shows parent acid and base, which ion hydrolyses (arrows with water), the Ka-versus-Kb comparison and a pH bar.
- **Controls:** cation list (Na⁺, K⁺, NH₄⁺, Al³⁺ …), anion list (Cl⁻, NO₃⁻, CH₃COO⁻, F⁻, CO₃²⁻ …), salt concentration 0.001–1 M.
- **Method:** Classify ion as spectator, weak acid or weak base from parent strength; Kh = Kw/Ka (or Kb); solve hydrolysis equilibrium with the CH12-03 solver; for salts of two weak parents compare Ka and Kb.
- **Expected outcome:** NaCl neutral; CH₃COONa basic; NH₄Cl acidic; NH₄CHO₂ slightly acidic.
- **Validation:** NH₄CHO₂: Ka(NH₄⁺) 5.6×10⁻¹⁰ > Kb(formate) 5.9×10⁻¹¹ → acidic (p. 41). Act 1.9 table: NH₄F acidic, CH₃COONH₄ neutral; the CNS⁻ Kb value looks doubtful (verify before using as a test vector).
- **Assessment hooks:** Sort salts into acidic/basic/neutral; justify with Ka and Kb.
- **Links:** CH12-01, CH12-03, CH12-07.

### CH12-06 Indicator colour transition explorer
**Priority:** P2 · **Effort:** S · **Archetype:** CE
- **Book refs:** Unit 1 §1.5.1, pp. 42–43 (head); Tbl 1.5 p. 43 (six indicators, acid/base colours, pH ranges); Ex 1.10 (first, p. 43); Act 1.5 p. 20 (litmus).
- **Concept / why interactive:** An indicator is itself a weak acid HIn; colour follows the ratio [In⁻]/[HIn], so the visible transition spans about two pH units.
- **Simulate / show:** A test tube whose colour blends smoothly with pH; a bar of the HIn/In⁻ fraction; a strip showing all indicators at the chosen pH.
- **Controls:** pH 0–14; indicator from Tbl 1.5; drops of indicator.
- **Method:** Fraction of base form = 1/(1 + 10^(pKIn − pH)), with pKIn taken as the mid-point of the printed range; colour by linear RGB mixing of the two printed colours.
- **Expected outcome:** Phenolphthalein is colourless below 8.2 and pink above 10.0; methyl orange changes between 3.2 and 4.4.
- **Validation:** Colours at the end of each printed range must match Tbl 1.5; Ex 1.10 buffer pH 4.44 lies inside the bromocresol green range (3.8–5.4) only, just outside methyl orange (3.2–4.4) and methyl red (4.8–6.0); the book does not name the indicator (verify).
- **Assessment hooks:** Choose an indicator for a given pH; "name that pH" from a colour.
- **Links:** CH12-02, CH12-07.

### CH12-07 Acid–base titration virtual lab (Exp 1.1)
**Priority:** P0 · **Effort:** L · **Archetype:** WB
- **Book refs:** Unit 1 §1.5.2–1.5.3, pp. 44–48 (head); Act 1.10; Ex 1.10 (second, p. 45); **Exp 1.1** pp. 47–48 (Exp 1.1); Fig 1.2 p. 46, Fig 1.3 p. 48; titration curve defined p. 46 (head) but no curve is printed (see §7).
- **Concept / why interactive:** Titration needs careful technique and a pH curve that the book names but never draws. This is the **new engine component**: an aqueous speciation solver (mass balance, charge balance, Kw) driving a burette, indicator and pH curve.
- **Simulate / show:** Bench with pipette, burette, Erlenmeyer flask, swirl, indicator drops; live pH curve and derivative; equivalence point versus end point marker; normality/molarity calculator.
- **Controls:** analyte (strong/weak acid or base from Tbl 1.2/1.3, 0.01–1 N, volume 5–50 mL); titrant (0.1 N NaOH default); indicator (Tbl 1.5); burette increment 0.05–1 mL or "drop"; technique faults (air bubble, over-shoot, no swirl).
- **Method:** Solve [H⁺] each step from charge balance Σ(cations) = Σ(anions) with Ka/Kb and Kw (Brent or Newton on log[H⁺]); N₁V₁ = N₂V₂ at equivalence. Phenolphthalein end point when computed pH crosses about 8.2–10.0.
- **Protocol (Exp 1.1):** *Apparatus:* 10 mL pipette, burette, 150 mL Erlenmeyer flask, beaker, funnel, clamp, stand. *Reagents:* 0.1 N NaOH, HCl of unknown normality, phenolphthalein. *Steps:* rinse burette with NaOH, fill, remove air bubble, read meniscus to 0.1 mL; pipette 10 mL HCl and 2–3 drops indicator; add NaOH while swirling until faint pink persists; read volume. *Observed:* colourless → pink; first fading pink, then persistent. *Hazards:* never pipette by mouth; corrosive NaOH/HCl; eye protection. *Record:* initial and final burette reading, volume added, N of HCl = 0.1 × V / 10.
- **Data tables:** Ka, Kb (Tbl 1.2, 1.3 printed), indicator ranges (Tbl 1.5 printed); Kw printed.
- **Expected outcome:** Sharp pH jump near equivalence for strong–strong; buffer region and higher equivalence pH for weak acid–strong base.
- **Validation:** Ex 1.10 (second): 2.7 N × 25.0 mL H₂SO₄ vs 2.0 N NaOH → 33.8 mL. Strong–strong equivalence at pH 7.00; 0.1 M CH₃COOH vs 0.1 M NaOH equivalence pH ≈ 8.7 (computed; the book prints no curve).
- **Assessment hooks:** Find unknown concentration; pick the right indicator; explain end point vs equivalence point (Exp 1.1 Q4).
- **Links:** CH12-03, CH12-04, CH12-06; extends CH-18/CH-19.

**— Unit 2 — Electrochemistry —**

### CH12-08 Redox balancing step engine
**Priority:** P1 · **Effort:** M · **Archetype:** SY
- **Book refs:** Unit 2 §2.1.1–2.1.3, pp. 57–65 (head); Act 2.1; Ex 2.1 (pp. 60–61, oxidation-number method), Ex 2.2 (pp. 62–64, half-reaction method, acidic and basic); Exr 2.1, 2.2; Unit 2 review Part II (KW, p. 133).
- **Concept / why interactive:** Balancing is a procedure with checkable intermediate states (atoms, then O, then H, then charge, then electrons); students lose marks by skipping steps.
- **Simulate / show:** Guided stepper for both methods. The student enters an unbalanced equation; the app assigns oxidation numbers, splits half-reactions, adds H₂O, H⁺, OH⁻ and e⁻ one step at a time, with a running atom/charge ledger and a red/green check per step. A "hint" shows only the next step.
- **Controls:** equation input (formula parser) or choose from the book's set; method (oxidation number / half-reaction); medium (acidic / basic).
- **Method:** Parser to species and charges; oxidation numbers by rule set (O −2, H +1, group rules, charge sum); half-reaction algorithm per the book's order (other atoms, O with H₂O, H with H⁺, charge with e⁻, LCM of electrons, add; for basic medium add OH⁻ then cancel H₂O); final verification by integer linear algebra (nullspace of the element/charge matrix).
- **Expected outcome:** Every balanced result conserves atoms and charge.
- **Validation:** PbS + O₂ → PbO + SO₂ (3/2 O₂ per PbS, or doubled); 3Cu + 8HNO₃ → 3Cu(NO₃)₂ + 2NO + 4H₂O; 6Fe²⁺ + 14H⁺ + Cr₂O₇²⁻ → 6Fe³⁺ + 2Cr³⁺ + 7H₂O; 6I⁻ + 2MnO₄⁻ + 4H₂O → 3I₂ + 2MnO₂ + 8OH⁻ (all from Ex 2.1 / 2.2).
- **Assessment hooks:** Identify oxidised/reduced species and agents (Act 2.1 Q2, Q3); balance Exr 2.1–2.2 sets with auto-marking.
- **Links:** CH12-14, CH12-15, CH12-10; Grade 11 CH-06 (electron configuration, for electron bookkeeping).

### CH12-09 Conductivity test virtual lab (Exp 2.1)
**Priority:** P2 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 2 §2.2 intro, pp. 66–69 (head); Act 2.2; Exr 2.3; **Exp 2.1** pp. 68–69 (Exp 2.1); Fig 2.1 p. 67, Fig 2.2 p. 68.
- **Concept / why interactive:** Metallic conduction (delocalised electrons, no chemical change, falls with temperature) versus electrolytic conduction (ion migration, chemical change, rises with temperature) is invisible in the real beaker.
- **Simulate / show:** Bulb-and-battery tester with probes in solids and solutions, plus a zoom view: electrons drifting in a metal lattice; ions migrating in solution; brightness as a conductivity read-out; temperature slider.
- **Controls:** material (Cu, Fe, Mg, distilled water, 1 M NaCl, 1 M H₂SO₄, 1 M CH₃COOH, 1 M sugar), temperature 10–80 °C, surface condition (polished / oxidised).
- **Method:** Conductivity from ion count and mobility (qualitative model: strong electrolyte ≫ weak ≫ non-electrolyte); metals decrease with T, electrolytes increase; bulb brightness mapped from a normalised value. Weak-electrolyte ion count from CH12-03.
- **Protocol (Exp 2.1):** *Apparatus:* copper wire, bulb, DC supply or dry cells, tape, beakers. *Reagents:* distilled water, 1 M NaCl, 1 M H₂SO₄, 1 M CH₃COOH, 1 M sugar, Mg ribbon, iron nail. *Steps:* polish metals and test in the circuit; rinse beaker, test distilled water; test each solution; label anode and cathode. *Observed:* metals light the bulb; strong electrolytes bright; acetic acid dim; sugar and pure water none. *Hazards:* corrosive acid; keep electrical parts dry. *Record:* bulb state per material; classification as conductor, strong/weak/non-electrolyte.
- **Data tables:** none required; qualitative strengths only (book prints none).
- **Expected outcome:** Brightness order NaCl ≈ H₂SO₄ > CH₃COOH > sugar ≈ water.
- **Validation:** Classification must match the experiment's four categories; solid NaCl non-conducting, molten CaCl₂ conducting (Exr 2.3).
- **Assessment hooks:** Classify unknowns; explain why Mg and Fe must be polished.
- **Links:** extends CH-08 (ionic properties lab) and CH-11 (metallic bonding); PH-18 (circuit builder); CH12-10.

### CH12-10 Electrolysis and preferential discharge lab (Exp 2.2)
**Priority:** P1 · **Effort:** L · **Archetype:** WB
- **Book refs:** Unit 2 §2.2.1–2.2.3, pp. 69–80 (head); Act 2.3–2.6; Exr 2.4, 2.5; **Exp 2.2** p. 77 (Exp 2.2); Tbl 2.1 p. 71, Tbl 2.2 p. 72 (img), Fig 2.3 p. 70, Fig 2.4 p. 76, Fig 2.5 p. 77.
- **Concept / why interactive:** Which ion is discharged depends on series position, concentration and electrode material; the real cell produces gases and chemical hazards (chlorine).
- **Simulate / show:** An electrolytic cell with selectable electrolyte and electrodes; ions drift to electrodes; bubbles or deposit appear; products and half-equations are written by a rule engine; solution pH and ion concentrations change over time.
- **Controls:** electrolyte (molten NaCl, KCl; dilute and concentrated NaCl; dilute H₂SO₄; dilute NaOH; CuSO₄), electrodes (graphite/Pt inert; Cu; Ni), concentration, voltage 1–12 V.
- **Method:** Rule engine: rank cations and anions by Tbl 2.2; adjust for concentration (concentrated Cl⁻ gives Cl₂, dilute gives O₂); active anode dissolves; water competes (−0.83 V for H₂O reduction per p. 75). Gas volumes via CH12-11.
- **Protocol (Exp 2.2):** *Apparatus:* beakers, measuring cylinder, graphite electrodes, batteries, wires. *Reagents:* water, NaCl (0.1 M solution). *Steps:* prepare 0.1 M NaCl, pour into beaker, immerse graphite electrodes, connect as Fig 2.5. *Observed:* bubbles at both electrodes. *Hazards:* chlorine at the anode in concentrated brine; ventilate; low voltage only. *Record:* gas seen at each electrode, equations, cathode/anode labels.
- **Data tables:** electrochemical (discharge) series (Tbl 2.1/2.2 printed as lists, no numbers); E° (Tbl 2.3 printed).
- **Expected outcome:** Brine: H₂ at cathode, Cl₂ at anode, OH⁻ builds. Dilute H₂SO₄/NaOH/dilute NaCl: H₂ and O₂ (water split). CuSO₄/inert: Cu and O₂, solution turns acidic. CuSO₄/Cu: anode dissolves.
- **Validation:** Half-reactions on pp. 75–79 reproduced exactly; Exr 2.5 Q3 (CuSO₄ concentration falls with inert electrodes). Exp 2.2 uses 0.1 M NaCl, which the book's own rule calls dilute (O₂ expected) while the Experiment asks only "name the gases" (verify, §7).
- **Assessment hooks:** Predict products before running; compare molten vs aqueous NaCl.
- **Links:** CH12-11, CH12-12, CH12-13, CH12-15; PH-18.

### CH12-11 Faraday's laws of electrolysis
**Priority:** P1 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 2 §2.3.1–2.3.2, pp. 80–85 (head); Ex 2.3 (p. 82), Ex 2.4 (pp. 82–83), Ex 2.5 (p. 85); Exr 2.6, 2.7; Fig 2.6 (cells in series) p. 84; Unit 2 review Part II Q4–Q5 (KW, p. 134).
- **Concept / why interactive:** Charge → moles of electrons → mass or gas volume, and the series-cell ratio of masses to equivalent masses, are easy to mis-compute.
- **Simulate / show:** One to three cells in series (H₂SO₄, CuSO₄, AgNO₃, molten CaCl₂ …) with a current source and timer; live Q, mol e⁻, deposited masses and gas volumes; mass-versus-charge graph; equivalent-mass ratio check.
- **Controls:** current 0.01–10 A; time 1 s–10 h; electrolytes; gas conditions 25 °C, 1 atm (editable).
- **Method:** Q = I·t; n(e⁻) = Q/F; m = M·I·t/(n·F); equivalent mass E = M/n; second law m₁/E₁ = m₂/E₂; gas volume from ideal gas. F = 96,500 C/mol (book); CODATA 96,485 as an option.
- **Expected outcome:** Masses scale linearly with charge; in series, the same charge deposits Cu and Ag in the ratio 31.75 : 108.
- **Validation:** Ex 2.4: 0.452 A, 1.5 h → 0.507 g Ca, 0.898 g Cl₂. Ex 2.5: 0.108 g Ag ↔ 0.032 g Cu. Ex 2.3: 2, 2, 3 mol of charge → 1 mol Cl₂, 1 mol Mg, 1 mol Al. Review Q4: 404 mg Cu in 5.00 h → I ≈ 0.068 A (computed). Tolerance 0.5 %.
- **Assessment hooks:** Solve-for-unknown mode (find current, time or mass); Exr 2.6 gas-volume tasks.
- **Links:** CH12-10, CH12-12; extends CH-15 (gas laws, for volumes).
- **Merge note:** Faraday's laws of electrolysis (this entry) are not the same as Faraday's law of electromagnetic induction (PH12-23 in Physics). Keep the names distinct in the user interface.

### CH12-12 Electroplating and copper refining lab (Exp 2.3)
**Priority:** P2 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 2 §2.4, pp. 86–91 (head); Act 2.7–2.9; **Exp 2.3** pp. 90–91 (Exp 2.3); Fig 2.7 p. 89 (copper refining), Fig 2.8 p. 90.
- **Concept / why interactive:** Plating thickness and anode loss depend on current and time; electrorefining separates anode mud from dissolved impurities.
- **Simulate / show:** Plating bath with an iron key (cathode) and Cu plate (anode); animated Cu²⁺ migration, plate growth and anode shrinkage; a refining mode with impure copper anode, anode mud and soluble impurities.
- **Controls:** current 0.05–2 A; time 1–60 min; electrode separation; electrolyte CuSO₄ with optional H₂SO₄; impurity content of the anode (refining mode).
- **Method:** Faraday's first law for mass transfer (CH12-11); uniform-deposition model with an optional current-density distribution; anode loss equals cathode gain (p. 79).
- **Protocol (Exp 2.3):** *Apparatus:* beaker, sandpaper, copper wire/plate, DC supply or dry cells, iron key. *Reagents:* distilled water, CuSO₄, dilute H₂SO₄. *Steps:* dissolve CuSO₄ in 250 mL water with drops of H₂SO₄; clean the Cu plate (anode, positive) and iron key (cathode, negative); place at a small separation; run about 15 min; remove. *Observed:* copper-coloured coating on the key; anode thins; blue colour persists. *Hazards:* dilute acid; electrical connections. *Record:* current, time, mass change of key and plate.
- **Data tables:** atomic/equivalent masses; none else (book prints none).
- **Expected outcome:** Mass gained at the cathode equals mass lost at the anode.
- **Validation:** Mass balance within 1 %; compare with Faraday formula at the chosen I and t.
- **Assessment hooks:** Why polish the metals; where do free Cu²⁺ ions come from; what happens at the anode (Exp 2.3 questions 1–5).
- **Links:** CH12-10, CH12-11, CH12-13.

### CH12-13 Industrial electrolysis cells: aluminium and chlor-alkali
**Priority:** P2 · **Effort:** M · **Archetype:** GC
- **Book refs:** Unit 2 §2.4 pp. 87–88 (Al from molten Al₂O₃) and p. 91 (brine); Unit 3 §3.3.7, pp. 172–174 (Castner–Kellner cell, described in text; no figure found, verify); Act 2.7, Act 3.11. The book lists the Nelson diaphragm cell and Loewig's process by name (p. 172) but describes only the mercury cell (verify).
- **Concept / why interactive:** Industrial cells are large, hot or mercury-based and cannot be shown in a school; cross-section views make electrode roles and product streams clear.
- **Simulate / show:** Labelled 2D cross-sections: aluminium cell (graphite anode and cathode, molten oxide, metal drains); mercury cell (Ti anode, Hg cathode, denuder); a diaphragm/membrane variant clearly marked "not described in the book". Animated ions and product streams; products and by-products tally.
- **Controls:** current 1–200 kA (scaled), time, feed concentration (brine); toggle cell type.
- **Method:** Faraday-based production rates (CH12-11); stoichiometry of 4Al³⁺ + 12e⁻ → 4Al and 6O²⁻ → 3O₂ + 12e⁻; NaOH from amalgam + water. No electrochemical engineering model is claimed.
- **Expected outcome:** Aluminium 1 mol per 3 mol e⁻; Cl₂, H₂/NaOH output in fixed ratio 1 : 1 : 2.
- **Validation:** Overall equations p. 88 and p. 91 reproduced; Faraday yields match CH12-11 test vectors.
- **Assessment hooks:** Label the cell; why molten rather than aqueous Al₂O₃; mercury safety question (p. 173).
- **Links:** CH12-10, CH12-11, CH12-12; Unit 3 NaOH (§3.3.7).

### CH12-14 Galvanic cell builder and Daniell cell lab (Exp 2.4)
**Priority:** P0 · **Effort:** L · **Archetype:** WB
- **Book refs:** Unit 2 §2.5, pp. 92–110 (head); Act 2.10; Ex 2.6 (cell notation, p. 96), Ex 2.7 (p. 106); **Exp 2.4** pp. 107–108 (Exp 2.4); Fig 2.9 p. 94, Fig 2.13 p. 108; Exr 2.9; Tbl 2.4 p. 118; Fig 2.15 p. 119.
- **Concept / why interactive:** The new engine component is an **electrochemical cell model**: half-cells, salt bridge, external load, cell notation parser and electron/ion flow. Real Daniell-cell set-up depends on U-tube and salt-bridge technique.
- **Simulate / show:** Two beakers, electrodes, wire with voltmeter or bulb, U-tube salt bridge (KCl, KNO₃, NH₄NO₃); ion and electron animation; cell notation shown live; cell diagram ↔ equation converter.
- **Controls:** metal electrodes (Zn, Cu, Mg, Ag, Cr, Cd, Sn …), solution concentration 0.001–2 M, salt-bridge on/off and type, load resistance, time.
- **Method:** Each half-cell has E° (Tbl 2.3) and Nernst correction (CH12-16); E_cell = E_cathode − E_anode; current from E/(R_load + R_int); ion transfer through the bridge keeps charge neutral; without bridge, voltage collapses. Parser for the notation "anode | ion || ion | cathode".
- **Protocol (Exp 2.4):** *Apparatus:* voltmeter, Cu and Zn strips, two 100 mL beakers, U-tube, sandpaper/file, cotton. *Reagents:* 1 M ZnSO₄, 1 M CuSO₄, saturated KCl. *Steps:* fill U-tube with KCl and plug ends with cotton, avoiding bubbles; clean strips; build Zn and Cu half-cells; connect with bridge; read voltage. *Observed:* voltmeter deflection ≈ 1.1 V; Cu²⁺ blue fades over time, Cu plates out. *Hazards:* heavy-metal salts; wash hands. *Record:* voltage, polarity, cathode/anode, colour change.
- **Data tables:** E° list (Tbl 2.3, printed as an image on p. 103) — must be transcribed as data (verify each value).
- **Expected outcome:** Zn is the anode (−), Cu the cathode (+); E_cell ≈ 1.10 V; no bridge, no current.
- **Validation:** Zn|Zn²⁺(1 M)||Cu²⁺(1 M)|Cu = 1.10 V; Mg/Ag cell = 3.17 V (Ex 2.7); Ex 2.6 notation Cr|Cr³⁺(0.20 M)||Ag⁺(0.020 M)|Ag.
- **Assessment hooks:** Sketch and label cell for a given reaction (Exr 2.9 Q3); notation to equation; predict direction of electron flow.
- **Links:** CH12-15, CH12-16, CH12-17; PH-18 (circuit builder), PH-17 (electric field).

### CH12-15 Standard electrode potentials and spontaneity predictor
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** Unit 2 §2.5, pp. 97–113 (head); Tbl 2.3 p. 103 (img); SHE Fig 2.10–2.12 pp. 98–101; Ex 2.7–2.10 (pp. 106, 112–114); Exr 2.9; Act 2.11; review Q7–Q11 (KW, pp. 131–133).
- **Concept / why interactive:** Potentials are relative; the SHE reference, diagonal rule and links to ΔG° and K are abstract.
- **Simulate / show:** An interactive reduction-potential ladder (Tbl 2.3 order); pick any two half-reactions to see anode, cathode, E°cell, spontaneity, ΔG° and K; a "measure against SHE" bench with Pt/H₂ electrode.
- **Controls:** half-reaction A and B from the table; n (auto); temperature fixed 25 °C.
- **Method:** E°cell = E°cathode − E°anode; ΔG° = −nFE°; ln K = nE°/0.0257 V; spontaneous if E°cell > 0; intensive-property rule (do not multiply E°).
- **Expected outcome:** Stronger oxidising agents sit higher; F₂ highest (+2.87 V), Li⁺ lowest (−3.05 V).
- **Validation:** Ex 2.7: 3.17 V. Ex 2.8: Sn + 2Cu²⁺ → E° = 0.29 V, K ≈ 6×10⁹ (computed, check against p. 112). Ex 2.9: ΔG° = 2.53×10⁶ J/mol. Ex 2.10: 1.10 V. Zn/SHE 0.76 V and Cu/SHE 0.34 V (p. 100–101).
- **Assessment hooks:** Rank oxidising agents; "can Sn reduce Zn²⁺?" (Exr 2.9 Q1); compute ΔG°.
- **Links:** CH12-14, CH12-16, CH12-10 (preferential discharge); extends CH-19 (K).

### CH12-16 Nernst equation, concentration cells and pH electrode
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** Unit 2 §2.5, pp. 110–118 (head); Ex 2.8–2.11; Exr 2.10, 2.11; concentration cell Fig 2.14 p. 116; pH from cell potential pp. 117–118.
- **Concept / why interactive:** E_cell falls as the reaction proceeds and reaches zero at equilibrium; students rarely see this dynamic.
- **Simulate / show:** Cell with live concentrations; E_cell versus time as reactants are consumed; Q versus K plot; concentration cell with two Cu²⁺ solutions; a hydrogen-electrode pH meter (E vs pH line).
- **Controls:** ion concentrations 10⁻⁶–2 M; gas pressure 0.01–5 atm; n; run/pause.
- **Method:** E = E° − (0.0592/n) log₁₀ Q at 25 °C (also RT/nF form); time stepping with a small current to deplete reactants; pH electrode E = 0.76 − 0.0592 pH for the Zn–H₂ cell.
- **Expected outcome:** E_cell decreases monotonically to 0 at Q = K; concentration cell dies when the two concentrations equalise.
- **Validation:** Ex 2.11: Zn²⁺ 1.0×10⁻⁵ M, Cu²⁺ 0.100 M → ≈ 1.22 V (computed, verify against p. 114). Cu concentration cell 0.10 M / 1.0 M → 0.0296 V (p. 116). Exr 2.10 Q1–Q3 have no printed answers (verify).
- **Assessment hooks:** Predict E before dilution; measure pH from E; explain "dead battery" (review Q14).
- **Links:** CH12-02, CH12-14, CH12-15, CH12-17.

### CH12-17 Batteries and hydrogen–oxygen fuel cell
**Priority:** P2 · **Effort:** M · **Archetype:** FC
- **Book refs:** Unit 2 §2.5, pp. 119–122 (head); Act 2.12; Exr 2.12; Fig 2.16 p. 121; Unit 2 summary (primary, secondary, fuel cells) p. 129.
- **Concept / why interactive:** Discharge/charge cycles, primary vs secondary cells, and the open fuel-fed system of a fuel cell are hard to see.
- **Simulate / show:** Cut-away of dry cell, alkaline cell, lead-acid cell, and an H₂–O₂ fuel cell (acidic and alkaline electrolyte); discharge/charge curve; animated electrode reactions.
- **Controls:** cell type, load, state of charge, charge/discharge toggle, hydrogen and oxygen feed rate.
- **Method:** Simple equivalent circuit (E₀ − I·R) with Nernst-based open-circuit voltage falling with state of charge; fuel cell open-circuit ≈ 1.23 V from ΔG° (review Q9: −474 kJ per 2 mol H₂).
- **Expected outcome:** Primary cells cannot be recharged; secondary cells restore reactants; fuel cells keep running while fuel flows.
- **Validation:** Fuel-cell E° ≈ 1.23 V from ΔG° = −474 kJ with n = 4 (review Q9 gives the answer options; verify key).
- **Assessment hooks:** Classify batteries (Act 2.12); explain lead-acid electrolyte freezing question.
- **Links:** CH12-14, CH12-16; PH-18.

### CH12-18 Iron corrosion and protection
**Priority:** P1 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 2 §2.5, pp. 122–127 (head); Exr 2.13; Act 2.13; Fig 2.17 p. 123, Fig 2.18 p. 126, Fig 2.19 p. 127.
- **Concept / why interactive:** Rusting takes days or weeks; anodic and cathodic regions on one surface, the role of O₂, moisture, H⁺, salt and a second metal are easy to demonstrate virtually.
- **Simulate / show:** A magnified iron surface with pit (anode), oxygen-rich region (cathode), electrons through the metal, Fe²⁺ diffusion and rust formation; fast-forward clock; mass-loss counter.
- **Controls:** water on/off, O₂ level, pH 3–9, salt concentration, contact metal (none, Cu, Zn, Sn), coating (zinc, tin, paint), temperature.
- **Method:** Stochastic site model with oxidation probability proportional to local anodic activity; rate multipliers for pH, ionic strength and galvanic coupling from the E° ordering (Tbl 2.3); qualitative, not calibrated.
- **Expected outcome:** No rust in dry air or air-free water; faster at low pH and with salt; faster with Cu contact; slower with Zn (cathodic protection).
- **Validation:** The six qualitative rules listed on p. 123 must all hold; galvanised and Zn-contact cases protect iron.
- **Assessment hooks:** Explain why aluminium does not "rust" (Exr 2.13 Q3); choose protection for pipe, ship hull, tin can.
- **Links:** CH12-14, CH12-15; CH-21 (organic reactions lab, for general redox ideas).

**— Unit 3 — Industrial Chemistry —**

### CH12-19 Haber–Bosch ammonia loop
**Priority:** P1 · **Effort:** M · **Archetype:** CE
- **Book refs:** Unit 3 §3.3.1, pp. 143–145 (head); Act 3.4; Exr 3.3; Fig 3.1 p. 143, Fig 3.2 p. 145; Act 1.7 (Unit 1, p. 32, Haber and Le Chatelier prompt).
- **Concept / why interactive:** Yield is limited per pass; condensing out NH₃ and recycling N₂/H₂ is what makes the process work. **Extends CH-19** (industrial equilibria) and CH-18: the new part is the reactor–condenser–recycle loop and the economic trade-off of T, P and catalyst, not the equilibrium itself.
- **Simulate / show:** Flow diagram (H₂/N₂ feed, compressor, reactor with iron catalyst, condenser, recycle, purge); a live yield-versus-T/P map; stream compositions; per-pass versus overall conversion.
- **Controls:** temperature 300–500 °C (book range), pressure 15–25 MPa (book range), catalyst on/off, recycle on/off, purge fraction, H₂:N₂ ratio.
- **Method:** Kp(T) from NIST thermochemical data (ΔH° ≈ −92 kJ per 2 mol NH₃; public domain, verify); non-ideality ignored or simple fugacity correction; loop solved by fixed-point iteration on recycle; catalyst changes rate only (links CH-17).
- **Expected outcome:** Lower T and higher P raise equilibrium yield; catalyst speeds approach; recycle raises overall conversion towards the book's quoted 97 %.
- **Validation:** Le Chatelier directions for Act 1.7 parts a–g; with recycle on, overall conversion approaches 97 % (p. 145, verify as a qualitative target, the book gives no per-pass figure).
- **Assessment hooks:** Choose conditions and justify; explain why high T is still used (Exr 3.3 Q3).
- **Links:** extends CH-18, CH-19, CH-17; CH12-20, CH12-21.
- **Merge note:** Grade 11 entry CH-19 already charts yield against temperature and pressure for the Haber process. Build the Grade 12 loop (recycle, separation, conditions) on that chart rather than duplicating it.

### CH12-20 Ammonia preparation and fountain lab (Exp 3.1, 3.2)
**Priority:** P1 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 3 §3.3.1, pp. 146–151 (head); **Exp 3.1** pp. 146–148 (Exp 3.1; Fig 3.3–3.5); **Exp 3.2** pp. 149–151 (Exp 3.2; Fig 3.6a, 3.6b); Exr 3.3 Q4.
- **Concept / why interactive:** Ammonia is toxic and pungent; gas collection upwards-downwards logic, solubility and the "fountain" (pressure drop) are hard to run safely and repeatedly.
- **Simulate / show:** Heated tube with NH₄Cl + Ca(OH)₂ (optional CaO drying), delivery tube, inverted collection tube, litmus/universal indicator paper, HCl fume test, beaker for solubility; fountain apparatus with syringe, jet and phenolphthalein.
- **Controls:** drying agent on/off, heating level, collection orientation (up/down), flask size, syringe volume, indicator.
- **Method:** Gas generation from stoichiometry and heating rate; diffusion into collection tube with density 0.769 kg/m³ vs air; dissolution as a pressure drop in a closed flask (Henry-type fast dissolution), jet flow from Bernoulli with head loss.
- **Protocol (Exp 3.1):** *Apparatus:* goggles, stand, dry boiling tube with stopper and delivery tube, beakers, Bunsen burner, spatula, test tubes. *Reagents:* NH₄Cl, Ca(OH)₂, CaO, concentrated HCl, litmus and universal paper. *Steps:* mix solids, test with moist paper; heat gently in boiling tube; bring HCl tube near delivery; collect gas with tube upside down; test full tube with universal paper; invert into water. *Observed:* red litmus turns blue; white fumes with HCl; water rises in the tube. *Hazards:* toxic pungent gas; fume cupboard or ventilation. *Record:* paper colours, fume observation, water level.
- **Protocol (Exp 3.2):** *Apparatus:* 2 L round flask, 2-hole stopper with jet and syringe, beaker, stand, tongs, heat-proof mat. *Reagents:* concentrated ammonia solution or NH₄Cl/NaOH, water, phenolphthalein. *Steps:* generate and fill dry flask, invert over coloured water, squirt a few mL from syringe. *Observed:* fountain forms and turns pink. *Hazards:* heavy flask, ammonia gas. *Record:* fountain height, duration, colour change.
- **Data tables:** NH₃ solubility; density; Kb (Tbl 1.3 printed). Solubility values not printed (source: NIST/PubChem, verify).
- **Expected outcome:** Alkaline gas, very soluble; low pressure draws water up in a fountain.
- **Validation:** Equation 2NH₄Cl + Ca(OH)₂ → CaCl₂ + 2H₂O + 2NH₃ (p. 144); phenolphthalein turns pink.
- **Assessment hooks:** Observation questions A–D of Exp 3.1 and A–C of Exp 3.2.
- **Links:** CH12-03, CH12-19; CH-15 (gas laws).

### CH12-21 Nitric acid: Ostwald process and lab (Exp 3.3, 3.4)
**Priority:** P1 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 3 §3.3.2, pp. 152–157 (head); Act 3.5; Ostwald steps p. 154 (Fig 3.7); **Exp 3.3** p. 155 (Exp 3.3; Fig 3.8); **Exp 3.4** pp. 156–157 (Exp 3.4; Fig 3.9); Exr 3.4.
- **Concept / why interactive:** Concentrated nitric acid, 200 °C acid distillation and NO₂ gas are unsafe and costly for schools; the three-step Ostwald route and Cu/HNO₃ chemistry are best shown virtually.
- **Simulate / show:** (a) Ostwald flow: NH₃ burner over Pt, NO oxidation, absorption tower with NO recycle; (b) lab bench for KNO₃ + H₂SO₄ distillation with ice-cooled receiver; (c) flask with Cu turnings and concentrated HNO₃, brown gas, blue solution.
- **Controls:** temperature (stop at 200 °C), reagent amounts, receiver cooling, copper mass, acid concentration, time.
- **Method:** Stoichiometry of 4NH₃ + 5O₂ → 4NO + 6H₂O (850 °C, 5 atm, Pt), 2NO + O₂ → 2NO₂, 3NO₂ + H₂O → 2HNO₃ + NO; NO₂ production rate from Cu consumption with a decaying rate (≈ 80 s slowdown mentioned in Exp 3.4).
- **Protocol (Exp 3.3):** *Apparatus:* thick-walled round flask, delivery tube, retort, tripod, Bunsen burner, ice-cold water. *Reagents:* 50 g KNO₃, 25 mL concentrated H₂SO₄. *Steps:* mix, heat to about 200 °C without exceeding, collect condensate cooled in cold water. *Observed:* brown liquid condensing. *Hazards:* corrosive oxidising acid; goggles, gloves. *Record:* temperature, colour, volume.
- **Protocol (Exp 3.4):** *Apparatus:* round flask, clamp stand, delivery tube, test tube, glass wool, trough. *Reagents:* 5 g Cu turnings, 40 mL concentrated HNO₃. *Steps:* set up, add Cu, plug neck loosely, watch about 80 s as reaction slows. *Observed:* blue-green solution, brown NO₂ gas. *Hazards:* toxic NO₂; fume cupboard. *Record:* colours, gas colour, equation.
- **Data tables:** none printed; densities (1.51 g/cm³) in text only.
- **Expected outcome:** Brown condensate; Cu dissolves; NO₂ evolves.
- **Validation:** Ostwald equations p. 154; Cu + concentrated HNO₃ equation by CH12-08 (Ex 2.1 uses dilute NO product; the book's Exp 3.4 observation implies NO₂, verify).
- **Assessment hooks:** Observation questions A–C (Exp 3.4); list Ostwald steps in order.
- **Links:** CH12-08, CH12-19, CH12-20.

### CH12-22 Contact process for sulphuric acid
**Priority:** P2 · **Effort:** S · **Archetype:** CE
- **Book refs:** Unit 3 §3.3.4, pp. 162–164 (head); Act 3.7, 3.8; Fig 3.10 p. 164; Exr 3.6 (including Q4, Al with concentrated H₂SO₄).
- **Concept / why interactive:** 2SO₂ + O₂ ⇌ 2SO₃ at 400 °C with V₂O₅ is a compromise between rate and yield; oleum absorption avoids a violent SO₃/water reaction.
- **Simulate / show:** Four-step flowsheet (burn S, convert, absorb in 98 % H₂SO₄ to oleum, dilute) with conversion versus temperature and catalyst view.
- **Controls:** temperature 300–600 °C, pressure 1–10 atm, catalyst on/off, number of catalyst beds (extension).
- **Method:** Kp(T) from NIST data (public domain, verify); rate from Arrhenius with catalyst lowering Ea; conversion from equilibrium and kinetics (links CH-17).
- **Expected outcome:** Equilibrium yield falls with T but rate rises; about 400 °C is a compromise.
- **Validation:** Equations p. 163; qualitative Le Chatelier directions.
- **Assessment hooks:** Why not absorb SO₃ directly in water; production-volume discussion (Act 3.7).
- **Links:** extends CH-19 (industrial equilibria) and CH-17; CH12-19, CH12-08.
- **Merge note:** Grade 11 entry CH-19 already charts yield against temperature and pressure for the contact process. Reuse that chart and add only the Grade 12 process steps.

### CH12-23 Solvay process for sodium carbonate
**Priority:** P2 · **Effort:** S · **Archetype:** CE
- **Book refs:** Unit 3 §3.3.6, pp. 170–172 (head); Act 3.10; Exr 3.8; partial and overall reactions p. 171.
- **Concept / why interactive:** Five linked partial reactions recycle NH₃ and CO₂; the net reaction hides this.
- **Simulate / show:** Tower flow diagram (limestone kiln, brine/NH₃/CO₂ tower, filter, calciner, ammonia recovery); click a unit to see its reaction; mass-balance meter for NH₃ and CO₂ recycle; by-product CaCl₂.
- **Controls:** NaCl feed 0–1000 kg/h, limestone feed, recycle efficiency 0–100 %.
- **Method:** Stoichiometric mass balance of the five partial reactions; overall CaCO₃ + 2NaCl → Na₂CO₃ + CaCl₂.
- **Expected outcome:** NH₃ is not consumed at 100 % recycle; CaCl₂ is the main by-product.
- **Validation:** Mass in = mass out: 100.09 + 116.88 = 105.99 + 110.98 g/mol. Atom economy of Na₂CO₃ ≈ 49 % (computed; links CH12-34).
- **Assessment hooks:** Four raw materials (Exr 3.8 Q1); why a plant sits near water (Act 3.10 Q2).
- **Links:** CH12-34, CH12-19.

### CH12-24 Soap and detergent lab (Exp 3.6, 3.7)
**Priority:** P2 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 3 §3.4.9, pp. 198–203 (head); Act 3.23; Ex 3.1 (saponification, p. 199); Fig 3.19 p. 200; **Exp 3.6** p. 201 (Exp 3.6); **Exp 3.7** p. 202 (Exp 3.7).
- **Concept / why interactive:** Saponification, salting out and hard-water behaviour (soap scum with Mg²⁺/Ca²⁺ versus detergent) are molecular events; the real experiment uses hot concentrated NaOH.
- **Simulate / show:** Beaker with fat, ethanol and NaOH heating to a paste; salting-out step; molecular view of triglyceride → glycerol + soap; micelles around grease; hard-water test beakers showing scum versus lather.
- **Controls:** fat or oil type, NaOH concentration, temperature, heating time, NaCl addition, water hardness (Mg²⁺ drops), soap vs detergent.
- **Method:** Reaction stoichiometry with conversion kinetics (first order in fat, qualitative); salting out as solubility drop with ionic strength; hard-water scum as Ksp-like precipitation threshold (qualitative, no Ksp printed).
- **Protocol (Exp 3.6):** *Apparatus:* measuring cylinder, beaker, glass rod, burner, filter paper, funnel, flask. *Reagents:* 3 mL vegetable oil or 3 g fat, 3 mL ethanol, 3 mL 5 M NaOH, saturated NaCl, ice water. *Steps:* mix and heat about 15 min to a paste, cool, add 15 mL saturated NaCl, filter, wash with ice water. *Observed:* paste forms; solid soap separates. *Hazards:* corrosive 5 M NaOH; flammable ethanol near flame. *Record:* appearance, mass of soap.
- **Protocol (Exp 3.7):** *Apparatus:* four 150 mL beakers. *Reagents:* 3 g soap, 3 g detergent, 5 drops 3 % MgCl₂, 100 mL water. *Steps:* dissolve each, stir, compare lather. *Observed:* detergent lathers in hard water; soap forms scum. *Hazards:* low. *Record:* lather level, scum.
- **Data tables:** formula masses only; no Ksp printed.
- **Expected outcome:** Soap salted out as solid; detergent lathers in hard water, soap does not.
- **Validation:** Ex 3.1 mass balance (tristearin + 3NaOH → glycerol + 3 C₁₇H₃₅COONa, ≈ 1011.5 g in = out, computed). Exp 3.7 refers to soap "from Experiment 3.3", but soap is Exp 3.6 (verify).
- **Assessment hooks:** Why ethanol; why NaCl (Exp 3.6 A, B); why detergent works in hard water (Exr 3.12 Q10).
- **Links:** CH-20/CH-21 (organic builder and reactions); CH12-25.

### CH12-25 Ethanol by fermentation and distillation (Exp 3.5)
**Priority:** P2 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 3 §3.4.8, pp. 191–197 (head); Act 3.22; **Exp 3.5** pp. 193–194 (Exp 3.5; Fig 3.15, 3.16); ethene hydration p. 192; beer, wine, liquor, araki pp. 195–197 (Fig 3.17, 3.18).
- **Concept / why interactive:** Fermentation needs three days, CO₂ must be shown evolving through limewater, and distillation is hot and flammable; a time-lapse model compresses this.
- **Simulate / show:** Flask with sugar, yeast and nutrient connected to limewater; time-lapse with CO₂ bubbles and milky limewater; then a distillation bench with thermometer and condenser; flame test of distillate.
- **Controls:** sugar 5–50 g in 50 mL, yeast mass, temperature 10–40 °C, time 0–5 days, ethanol tolerance (default 15 %), distillation heating.
- **Method:** Logistic yeast growth with substrate-limited rate; C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂ stoichiometry; inhibition near tolerance; simple Raoult-type vapour enrichment for distillation (links CH-16).
- **Protocol (Exp 3.5):** *Apparatus:* conical flask, glass rod, distillation flask, condenser, thermometer, watch glass, burner, stopper and delivery tube. *Reagents:* 15 g sugar, 1 g yeast, small amount of ammonium phosphate or sulphate, calcium hydroxide solution. *Steps:* dissolve sugar in 50 mL water, add yeast and nutrient, seal with delivery tube to limewater, wait three days; filter; distil 20 mL; test distillate smell and flame. *Observed:* limewater turns milky; yeasty/alcohol smell; distillate burns. *Hazards:* flammable ethanol; hot glass. *Record:* limewater timing, smell, ethanol collected.
- **Data tables:** sugar and ethanol properties not printed; vapour-liquid data from NIST WebBook (public domain, verify).
- **Expected outcome:** CO₂ evolves; ethanol accumulates to a plateau.
- **Validation:** 15 g sucrose gives at most about 8 g ethanol (computed from the book's equations). Tolerance quoted as 12–15 % (p. 192) and 15–17 % (p. 196) (verify). Book formula for sucrose has a typo (verify).
- **Assessment hooks:** Observation questions A–E; why yeast and ammonium salt.
- **Links:** CH-16 (liquids and vapour pressure), CH-20, CH12-24.

### CH12-26 Materials manufacturing line stepper (glass, ceramics, cement)
**Priority:** P3 · **Effort:** S · **Archetype:** GC
- **Book refs:** Unit 3 §3.4.1–3.4.3, pp. 175–182 (head); Act 3.13–3.16 (KW); cement composition table (second "Tbl 3.2", p. 182); Project 3.4 p. 182.
- **Concept / why interactive:** Process steps with temperatures (glass melt, ceramic densification 1000–1700 °C with shrinkage up to 20 %, cement kiln 1450 °C) are easier to remember as an interactive line.
- **Simulate / show:** Stepper with kiln temperature, raw-material mix and product properties; cement-clinker composition bars; setting timeline (24 h and about two weeks).
- **Controls:** raw-material proportions, kiln temperature, gypsum 0–5 %.
- **Method:** Table lookup and rule-based outputs; no physical model claimed. Reactions: Na₂CO₃ + SiO₂ → Na₂SiO₃ + CO₂, CaCO₃ + SiO₂ → CaSiO₃ + CO₂.
- **Expected outcome:** Soda-lime, borosilicate and quartz glass differ by ingredients; gypsum slows setting.
- **Validation:** Composition percentages match the printed table; reactions balance.
- **Assessment hooks:** Match product to raw materials; effect of removing gypsum.
- **Links:** CH12-08.

**— Unit 5 — Environmental Chemistry (natural cycles; the source catalogue placed this entry here, and it also covers §3.3.3 fertilisers) —**

### CH12-27 Nutrient cycles and fertiliser fate in soil
**Priority:** P2 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 5 §5.1.2, pp. 247–253 (head; Act 5.3; Fig 5.7 p. 253); Unit 3 §3.3.3, pp. 158–162 (Act 3.6; Exr 3.5); nitrification and urea hydrolysis pp. 159–160.
- **Concept / why interactive:** Atoms circulate between reservoirs; fertiliser nitrogen moves through NH₄⁺, NO₂⁻, NO₃⁻ with temperature and rainfall effects.
- **Simulate / show:** Reservoir-and-flux diagrams (hydrologic, oxygen, nitrogen, phosphorus, sulfur, carbon); a soil-column view tracking urea, NH₄⁺, NO₃⁻ with loss pathways (volatilisation, leaching).
- **Controls:** fertiliser type (anhydrous NH₃, urea, UAN, DAP), application depth, soil temperature (nitrification speeds above about 50 °F per book), rainfall, incorporation.
- **Method:** Box model ODEs with first-order transfers (rate constants as editable assumptions); conservation checks on total N.
- **Expected outcome:** Surface urea loses NH₃ without incorporation; nitrate leaches with heavy rain.
- **Validation:** Mass conservation per cycle; DAP composition ≈ 21 % N and 23.5 % P (computed from (NH₄)₂HPO₄, Exr 3.5 Q5).
- **Assessment hooks:** Why add stabilisers (Act 3.6 Q2); balance the carbon cycle with fossil fuel burning.
- **Links:** CH12-32, CH12-31, CH12-19.

**— Unit 4 — Polymers —**

### CH12-28 Addition (chain-growth) polymerisation
**Priority:** P1 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 4 §4.2, pp. 215–220 (head); Act 4.2; Ex 4.3 (PVC, pp. 217–218), Ex 4.4 (free-radical steps, p. 219); Exr 4.1; review Q3 (KW, p. 237); initiation, propagation, termination p. 218.
- **Concept / why interactive:** Chain growth, termination modes and the link between monomer count n and molar mass are invisible and statistical.
- **Simulate / show:** A box of monomers and initiator radicals; chains grow one monomer at a time, terminate by combination or chain transfer; live chain-length histogram, M_n, M_w and polydispersity; structural formula of the repeat unit.
- **Controls:** monomer (ethene, propene, vinyl chloride, styrene, tetrafluoroethene, methyl methacrylate), number of monomers 1000–100,000 (scaled), initiator fraction 0.1–5 %, kp/kt ratio, termination mode, temperature (qualitative).
- **Method:** Gillespie stochastic simulation with initiation (k_d), propagation (k_p[M][R•]) and termination (k_t[R•]²); molar mass = n × M(monomer) with IUPAC CIAAW atomic weights; double bond converted to single bond in the repeat unit.
- **Expected outcome:** More initiator gives shorter chains; high-molar-mass polymer forms early (book p. 218); mass is conserved.
- **Validation:** Ex 4.3: M = 1.33×10⁵ g/mol, M(vinyl chloride) 62.5 g/mol → n ≈ 2128 (the book first states 63.5, then uses 62.5; verify). Review Q3: [CH₂CH₂]ₙ with n = 4600 → 1.288×10⁵ g/mol.
- **Assessment hooks:** Draw the monomer from a polymer (Ex 4.3A); compute n; order initiation, propagation, termination.
- **Links:** extends CH-17 (reaction rate) and CH-21; CH12-29, CH12-30.

### CH12-29 Nylon and condensation polymerisation lab (Exp 4.1)
**Priority:** P1 · **Effort:** M · **Archetype:** WB
- **Book refs:** Unit 4 §4.2, pp. 220–223 (head); nylon 66 and PET (Dacron) pp. 220–221; **Exp 4.1** pp. 222–223 (Exp 4.1); Exr 4.2.
- **Concept / why interactive:** The "nylon rope trick" forms at the liquid–liquid interface; the reagents (adipoyl chloride, cyclohexane) are hazardous and costly for school use.
- **Simulate / show:** Two beakers; solution B poured down the side onto solution A; a film forms at the interface; a thread is pulled with forceps; stretch, heat and nitric-acid tests on the product; condensate (HCl or water) shown. A second mode shows PET step growth (terephthalic acid + ethylene glycol, heat, 2n−1 water).
- **Controls:** concentrations (0.5 M diamine), volumes, stirring on/off (the book says do not stir), pull speed, diacid vs diacid chloride, temperature.
- **Method:** Step-growth kinetics with Carothers equation X_n = 1/(1 − p) for conversion p; interfacial film growth limited by diffusion; stoichiometric imbalance limits chain length; NaOH neutralises HCl by-product.
- **Protocol (Exp 4.1):** *Apparatus:* 250 mL beakers, dropping funnel, glass rod, forceps or copper hook. *Reagents:* 0.5 M hexamethylenediamine in 0.5 M NaOH (6 g in 100 mL), 5 g adipoyl chloride in 100 mL cyclohexane, 0.5 M HNO₃. *Steps:* 5 mL of each solution; add B down the side of slanted beaker A without stirring; draw the thread; wash, dry; stretch, heat, add one drop of acid. *Observed:* film at interface, continuous thread; strong, melts on heating, attacked by acid. *Hazards:* gloves; corrosive acid chloride and amine; flammable cyclohexane. *Record:* thread length, strength, melting, acid reaction.
- **Data tables:** monomer and repeat-unit formulae only (book prints none beyond the equations).
- **Expected outcome:** A continuous nylon 66 thread that can be wound up; no thread if stirred or if adipic acid replaces adipoyl chloride (Exp 4.1 Q B).
- **Validation:** PET equation gives (2n − 1) H₂O; Carothers: p = 0.99 → X_n = 100. Exr 4.2 monomer identification. The Experiment names the amine "2,6-diaminohexane"; the nylon 66 monomer is 1,6-diaminohexane (verify, §7).
- **Assessment hooks:** Observation questions A–F; determine monomers of a given polymer (Exr 4.2 Q1).
- **Links:** CH12-28, CH12-30; CH-20, CH-21.

### CH12-30 Polymer structure, classification and properties viewer
**Priority:** P2 · **Effort:** M · **Archetype:** MV
- **Book refs:** Unit 4 §4.1, pp. 214–215 (head); §4.3, pp. 224–232 (head); Act 4.1, 4.3–4.7; Fig 4.1–4.10; Exr 4.3; review Part II.
- **Concept / why interactive:** Linear, branched and cross-linked architectures, copolymer arrangement, and thermoplastic versus thermoset response depend on 3D structure and cannot be seen in a flat figure.
- **Simulate / show:** 3D chains and networks; repeat-unit highlight; random vs regular copolymers; a virtual flame/heat test (Act 4.7); natural polymers (glucose, sucrose, starch, cellulose, DNA) and the synthetic set (polyethylene, polypropylene, PVC, PMMA, PTFE).
- **Controls:** polymer picker, degree of branching, cross-link density, copolymer ratio and arrangement, temperature 20–400 °C.
- **Method:** Coarse-grained bead-spring chains (Langevin dynamics); cross-links as permanent bonds; thermoplastic flows above a softening threshold, thermoset stays rigid then chars irreversibly (qualitative).
- **Expected outcome:** Thermoplastics soften and can be remoulded; thermosets do not; more cross-linking gives a stiffer, more heat-resistant solid.
- **Validation:** Repeat units match Fig 4.3, 4.5, 4.7, 4.9, 4.10; classification of Exr 4.3 Q5 (wool, insulin, cellulose, glycogen, DNA natural; Dacron, Teflon, PVC, Bakelite synthetic).
- **Assessment hooks:** Sort materials by criteria (Act 4.1); explain recyclability (Exr 4.3 Q7).
- **Links:** extends CH-20 (organic builder) and CH-10 (intermolecular forces); CH12-28, CH12-29; CH-14 (crystal structures).

**— Unit 5 — Environmental Chemistry (continued) —**

### CH12-31 Greenhouse effect and climate chemistry
**Priority:** P2 · **Effort:** M · **Archetype:** TH
- **Book refs:** Unit 5 §5.3, pp. 265–269 (head); Act 5.11, 5.12; Tbl 5.2 pp. 268–269 (sources, lifetime, % contribution); Exr 5.3; excess CO₂ p. 259 (head); combustion equation p. 266.
- **Concept / why interactive:** Gases differ in absorption, lifetime and share of warming; a model lets students test emission scenarios.
- **Simulate / show:** Sunlight in, infrared out, an atmospheric layer absorbing IR by gas; temperature versus time; per-gas contribution bars and decay curves; combustion of CₓHᵧ producing CO₂ and H₂O.
- **Controls:** concentration or emission of CO₂, CH₄, N₂O, ozone, halogenated gases; time 0–200 years; lifetime per gas.
- **Method:** Zero-dimensional energy balance with a simple logarithmic forcing for CO₂ (a standard extension, not in the book) and exponential decay by lifetime; IR absorption shown with band data from NIST WebBook (public domain, verify). NOAA GML CO₂ record (public domain) as an optional comparison.
- **Expected outcome:** Warming rises with cumulative CO₂ and persists because of its long lifetime; methane acts faster but decays sooner.
- **Validation:** Tbl 5.2 shares 52.92, 14.88, 10.78, 10.72, 10.70 % sum to 100 % (book text says "up to 95 %", verify). Lifetimes: CO₂ about 200 years (80 % of it), CH₄ about 12, N₂O up to 114 years.
- **Assessment hooks:** Rank gases; balance the general combustion equation (Exr 5.3 Q1).
- **Links:** extends CH-03/CH-04 (EM radiation, spectra); PH-13 (calorimetry); CH12-27, CH12-33.

### CH12-32 Water quality: dissolved oxygen, BOD, eutrophication
**Priority:** P2 · **Effort:** M · **Archetype:** CE
- **Book refs:** Unit 5 §5.1.3, p. 254 (DO and BOD definitions); §5.2.2, pp. 260–262 (Act 5.8; eutrophication p. 261); Exr 5.2; Project 5.1 p. 264.
- **Concept / why interactive:** Nutrient input → algal bloom → decomposition → oxygen collapse takes weeks and cannot be done safely in class.
- **Simulate / show:** Lake or river box with nitrate/phosphate, algae, fish indicator and DO gauge; time slider; a sealed-bottle BOD test showing DO at day 0 and day 5.
- **Controls:** nutrient load, organic load, temperature 5–35 °C, flow rate, time 0–30 days; treatment option (Project 5.1).
- **Method:** Monod algal growth, first-order BOD decay and reaeration (Streeter–Phelps style, a standard extension); BOD₅ = DO₀ − DO₅. DO saturation vs temperature from USGS (public domain, verify).
- **Expected outcome:** More nutrients cause a bloom, then DO falls below 4 mg/L.
- **Validation:** DO thresholds as printed (4–8 mg/L good, below 4 mg/L polluted, p. 254); oxygen budget conserved.
- **Assessment hooks:** Explain eutrophication in order; plan a school wastewater treatment (Project 5.1).
- **Links:** CH12-27, CH12-33.

### CH12-33 Atmospheric chemistry: acid rain, NOx and CFC ozone loss
**Priority:** P2 · **Effort:** M · **Archetype:** PS
- **Book refs:** Unit 5 §5.1.1, p. 244; §5.2.1, pp. 256–259 (head; photochemical smog p. 257); Act 5.6, 5.7; Exr 5.2 Q5; reactions: NO + O₂ → NO₂, SO₂/SO₃/NO₂ with rain, CF₂Cl₂ + UV → CF₂Cl + Cl, Cl + O₃ → ClO + O₂, NO-catalysed 2O₃ → 3O₂.
- **Concept / why interactive:** Catalytic cycles and acid-rain formation are invisible; sliders let students see cause and effect.
- **Simulate / show:** Layered atmosphere with molecules as particles; emission sources (power station, vehicles, CFC leak); UV photons; ozone count; rain collector with pH read-out.
- **Controls:** SO₂ and NOx emission, CFC release, UV intensity, rainfall.
- **Method:** Stochastic reaction network with illustrative rate constants (assumption, flagged); rain pH by the CH12-03/07 solver after adding H₂SO₄, HNO₃ and H₂CO₃.
- **Expected outcome:** Rain pH falls with SO₂ and NO₂; one chlorine atom destroys many ozone molecules because it is regenerated (the book prints only the first two steps; completing the chain is outside the book, verify).
- **Validation:** Printed equations are atom-balanced; acid-rain pH below 7 and the catalyst count unchanged.
- **Assessment hooks:** Write the acid-rain reactions (Exr 5.2 Q5); explain catalysis.
- **Links:** CH12-02, CH12-03, CH12-31; CH-03 (UV photon energy).

### CH12-34 Atom economy calculator
**Priority:** P2 · **Effort:** S · **Archetype:** SY
- **Book refs:** Unit 5 §5.4.1–5.4.2, pp. 271–279 (head); 12 principles pp. 272–276; Fig 5.8 p. 273, Fig 5.9 p. 275 (BHC route, three steps); Act 5.14, 5.15; worked example p. 279 (Fe₂O₃ + 3CO); Exr 5.4.
- **Concept / why interactive:** Atom economy compares routes by how many reactant atoms end up in the desired product; it needs a balanced equation first.
- **Simulate / show:** Enter or choose a reaction; mark the desired product; stacked bars of useful versus waste mass; compare two routes side by side; pick the principle each improvement relates to.
- **Controls:** reaction/equation, desired product, route A/B.
- **Method:** % atom economy = M(desired product)/ΣM(reactants) × 100 using IUPAC CIAAW atomic weights; balance check by element matrix (shared with CH12-08).
- **Expected outcome:** Addition and catalytic routes score high; stoichiometric reagents give waste.
- **Validation:** Fe₂O₃ + 3CO → 2Fe + 3CO₂: 112/244 = 45.9 % (book uses integer masses); Solvay Na₂CO₃ ≈ 48.9 % (CH12-23).
- **Assessment hooks:** Compute and compare (Act 5.15); match principles to examples.
- **Links:** CH12-08, CH12-23.

---

## 8. Cross-catalogue links, overlaps and merge decisions

**8.1 Merge decisions applied**
1. **PH12-34 demoted from P0 to P1.** The Physics session proposed a new archetype for logic networks and said to demote it if an equivalent engine existed. Grade 11 M-09 (Logic Lab, archetype SY) already evaluates Boolean formulas and truth tables, so the gate-network views (PH12-34, PH12-35) are treated as a front end on that evaluator (label **DL (extends SY)**).
2. **PH12-30 stays P0.** Grade 11 PH-18 solves DC steady state only; rectifiers, diodes and smoothing capacitors need a time-stepped nonlinear solver, which is a genuinely new component.
3. **PH12-02 (Bohr hydrogen atom) duplicates Grade 11 CH-04.** Build it once as CH-04 and expose a physics-facing preset; do not build a second engine.
4. **PH12-11 reuses Grade 11 CH-15** (gas particle simulator) and adds only the phase presets, syringe pair and sealed-bottle scenarios.
5. **CH12-19 and CH12-22 reuse Grade 11 CH-19** (yield charts for the Haber and contact processes) and add only the Grade 12 process steps.
6. **Name clash.** *Faraday's laws of electrolysis* (CH12-11) and *Faraday's law of electromagnetic induction* (PH12-23) are different topics; keep the names distinct in the user interface.
7. **Projectile motion is now covered** (PH12-04, PH12-05). The Grade 11 catalogue had flagged its absence from the Grade 11 physics book. Consider linking it with the parabola in M-07 and with M12-12 (applied rates of change).
8. **The virtual wet-lab bench (WB) is shared across subjects.** Physics entries PH12-13, PH12-16 and PH12-18 (density, barometer and manometer, Archimedes weighing) use the same bench engine as the chemistry experiments.

**8.2 Shared components (build once)**
- **Calculus toolkit** (M12-07, 09, 10, 11, 15, 16, 17): also supports the rates of change in PH12-06 and the rate-of-change view of Faraday's law in PH12-23.
- **Circuit solvers:** the Grade 11 DC solver (PH-18) is extended by PH12-30, PH12-29 and PH12-33; the electrochemical cells (CH12-14, CH12-17) and the electrolysis labs (CH12-10 to CH12-12) can use it for their external loads and currents.
- **Boolean evaluator:** M-09, PH12-34, PH12-35.
- **Particle engine:** CH-15, PH12-11, PH12-20, CH12-18 to CH12-19, CH12-28 and the chain-growth kernel; the random engine shared with M-13, M12-21 and PH-22.
- **Speciation solver** (CH12-02 to CH12-07, CH12-33), **E° and Nernst module** (CH12-10, 14 to 18), **Faraday module** (CH12-10 to CH12-13), **formula parser** (CH12-08, CH12-34).
- **Orbit integrator** (PH12-09 with PH12-08, PH12-10).
- **Finance engine** (M12-26 to M12-30), **sampling engine** (M12-21 with M-13).
- **Measurement and data tools** (instrument error, repeated trials, data table, graph, regression): every Measure mode, in all three subjects.

**8.3 Topic bridges** (use the same objects in both places)
- Vectors: M-17 with PH12-04, PH12-06, PH12-22.
- Derivative as a rate of change (M12-06, M12-07) with Faraday's law (PH12-23) and kinematics (PH-03, PH12-04).
- Growth and decay: geometric sequences and compound interest (M12-02, M12-26) with radioactive decay (PH-22) and reaction rates (CH-17).
- Random experiments and sampling (M-13, M12-21) with nuclear and polymer chain processes (PH-22, CH12-28).
- Gas, pressure and density (CH-15, PH12-11, PH12-12 to PH12-20).
- Atomic structure (CH-04 with PH12-02, PH-21).

## 9. Priority summary and suggested build tiers

**Grade 12 counts (99 entries):** P0 = 4 · P1 = 50 · P2 = 37 · P3 = 8. See the table in section 4 for the split by subject.

**Platform totals (Grade 11 + Grade 12 = 171 entries):** P0 = 10 (6 + 4) · P1 = 92 (42 + 50) · P2 = 58 (21 + 37) · P3 = 11 (3 + 8).

**Tier 0 (reference simulations for new Grade 12 components):** M12-07 (calculus toolkit) · PH12-30 (transient nonlinear circuits) · CH12-07 (aqueous speciation solver) · CH12-14 (electrochemical cell engine). PH12-34 is the first user of the gate-network front end and is built after M-09.

**Why P1 needs triage.** Fifty P1 entries in Grade 12 plus 42 in Grade 11 cannot all be in a first release. The first-release candidates below come from the source sessions (about 36 for Grade 12, on top of about 23 for Grade 11). Apply the Grade 11 selection rules: at least five per subject, every engine family represented, prefer topics that are unsafe or impossible in a school, and prefer entries that many others reuse. Expect to cut the combined list substantially.

**First-release candidates — Mathematics (10):** M12-04, M12-07, M12-10, M12-15, M12-16, M12-18, M12-21, M12-23, M12-27, M12-28.

**First-release candidates — Physics (13):**

1. PH12-30 Rectifiers and smoothing (P0): proves the nonlinear time-stepped circuit engine reused by PH12-29, 31, 33.
2. PH12-34 Logic gate explorer (now P1, see section 8): the gate-network front end on the M-09 Boolean evaluator, reused by PH12-35.
3. PH12-04 Projectile motion lab: highest curriculum weight in Unit 2 and reuses the Grade 11 mechanics sandbox.
4. PH12-07 Torque and rotational dynamics (with PH12-06 as the next step).
5. PH12-09 Newtonian orbit sandbox: first central-force integrator (PH12-08 and PH12-10 then reuse it).
6. PH12-16 Barometer and manometer: replaces mercury and tall water columns that schools cannot run.
7. PH12-17 Buoyancy sandbox: strongest Unit 3 topic (Archimedes, floating, ships).
8. PH12-19 Pipe flow and continuity.
9. PH12-23 Magnetic flux and Faraday's law.
10. PH12-24 Magnet and coil experiment (Lenz's law), the book's own Activity 4.2.
11. PH12-25 Transformer.
12. PH12-33 Common-emitter transistor lab.
13. PH12-14 Pascal's principle and hydraulic press (costly and unsafe to build in school).

Second release: remaining P1 entries (PH12-06, 08, 10, 15, 21, 22, 29, 35). Third: P2. P3 are optional.

**First-release candidates — Chemistry (13):**

1. CH12-07 Acid–base titration lab (P0, proves the solver) with CH12-02, CH12-03, CH12-04 built on the same solver.
2. CH12-14 Galvanic cell builder (P0, proves the electrochemistry engine) with CH12-15 and CH12-16.
3. CH12-10 Electrolysis and preferential discharge, CH12-11 Faraday's laws (reuse the electrochemistry engine).
4. CH12-08 Redox balancing step engine (stand-alone, high exam value).
5. CH12-19 Haber–Bosch loop and CH12-20 Ammonia lab (hazardous in a real school lab).
6. CH12-28 Addition polymerisation (opens Unit 4).

Everything else follows once these components exist; CH12-26 (P3) is optional.

**Coverage metric (for the project report):** coverage = implemented entries ÷ listed entries, reported per unit and per subject, for each of Grade 11 and Grade 12; state the target and justify every exclusion.

## 10. Unit-by-unit coverage maps

### 10.1 Mathematics (MATH12)

- **Unit 1:** M12-01–M12-05. *Not simulated:* the formal definition of sequences and the proofs of the sum formulas (covered visually in M12-03).
- **Unit 2:** M12-06–M12-17. *Not simulated:* algebra drills in the rules sections beyond M12-09.
- **Unit 3:** M12-18–M12-21. *Not simulated:* data collection logistics (questionnaires and interviews) in §3.4.
- **Unit 4:** M12-22–M12-24.
- **Unit 5:** M12-25–M12-30.

### 10.2 Physics (PHYS12)

| Unit / section (TOC) | Simulated in | Not simulated, and why |
|---|---|---|
| 1.1 Physics and other sciences, pp. 2–8 | PH12-02 (Bohr transitions), PH12-03 (stability) | Chemistry, geology and biology overview text, sound and vocal cords (Act 1.1), report task (Act 1.2): descriptive, no quantities. Inverse-square brightness and light-year (p. 7, Exr 1.1): a single proportionality, a calculator is enough and no value of c is printed. |
| 1.2 Physics and engineering, pp. 9–12 | none | Descriptive; Act 1.3 is a poster task. |
| 1.3 Medical physics, pp. 12–16 | PH12-01 (ultrasound echo) | MRI, X-ray and CT, stethoscope and radiation therapy are described qualitatively with no equations or numbers; extra physics would go beyond the book. Radiation protection is already in PH-24. |
| 1.4 Defense technology, pp. 17–20 | PH12-01 (radar); ballistic missile arc as a scenario in PH12-04 (p. 18) | Infrared night vision: descriptive; Act 1.4 is a site-visit report. |
| 1.5 Communication, pp. 20–21 | none | Descriptive. |
| 2.1 Projectile motion, pp. 25–38 | PH12-04, PH12-05 | Nothing left out. Level-ground formulas only are printed; other landing heights are handled in PH12-04. |
| 2.2 Rotational motion, pp. 39–50 | PH12-06 | None. |
| 2.3 Rotational dynamics, pp. 50–54 | PH12-07, PH12-03 | None (rolling and energy are not in the book). |
| 2.4 Kepler's laws, pp. 54–58 | PH12-08, PH12-09 | Historical text (Ptolemy to Brahe). |
| 2.5 Universal gravitation, pp. 59–63 | PH12-10, PH12-09 | None. |
| 3.1 Fluid statics, pp. 69–82 | PH12-11, PH12-12, PH12-13 | None. |
| 3.2 Pressure in fluids at rest, pp. 82–96 | PH12-14, PH12-15, PH12-16 (Act 3.7 also in PH12-11) | None. |
| 3.3 Archimedes' principle, pp. 96–103 | PH12-17, PH12-18 | None. |
| 3.4 Fluid flow, pp. 103–107 | PH12-19 | Bernoulli's principle is qualitative only (no equation), shown as a flagged optional extension. |
| 3.5 Safety and high pressure, pp. 107–111 | PH12-20 | Lists of cylinder and pressure-washer safety rules and pascalization (p. 108): checklist content, used only as assessment hooks. |
| 4.1–4.2 Magnets and field lines, pp. 118–122 | PH12-21 | None. |
| 4.3 Current and magnetism, pp. 122–125 | PH12-22 | Ampère's law applications (solenoid, toroid, cylindrical conductor, p. 135) are named but have no equations. |
| 4.4–4.5 Induction and Faraday's law, pp. 126–131 | PH12-23, PH12-24 | None. |
| 4.6 Transformers, pp. 131–134 | PH12-25 | None. |
| 4.7 Applications and safety, pp. 134–138 | PH12-26, PH12-27 | Graphics tablets, hard drives, CRT distortion and lifting magnets: descriptive. |
| 5.1 Semiconductors, pp. 143–146 | PH12-28 | None. |
| 5.2 Diodes, pp. 147–150 | PH12-29 | None. |
| 5.3 Rectification, pp. 150–154 | PH12-30, PH12-31 | None. |
| 5.4 Transistors, pp. 154–160 | PH12-32, PH12-33 | None. |
| 5.5 Integrated circuits, pp. 161–162 | none | Advantages and disadvantages only; no quantities. |
| 5.6 Logic gates, pp. 163–170 | PH12-34, PH12-35 | None. |
| 5.7 Application of electronics, pp. 170–172 | PH12-30 (Project 2, half-wave circuit) | Applications list and Project 1 (classify diodes from broken parts) are physical or descriptive tasks. |

### 10.3 Chemistry (CHEM12)

Counts: 5 units; 13 numbered Experiments, all mapped; 34 entries. "Merged" means the topic is covered inside the named entry rather than getting its own.

#### Unit 1 Acid-Base Equilibria
| Section | Entry / status |
|---|---|
| 1.1.1 Arrhenius, 1.1.2 Brønsted–Lowry, 1.1.3 Lewis | CH12-01 |
| 1.2.1 Ionisation of water, pH/pOH | CH12-02 |
| 1.2.2 Strength measures (Ka, Kb, percent ionisation) | CH12-03 |
| 1.3 Common ion and buffers | CH12-04 |
| 1.4 Salt hydrolysis | CH12-05 |
| 1.5.1 Indicators | CH12-06 |
| 1.5.2 Equivalents and normality | Merged into CH12-07 (N₁V₁ = N₂V₂ is one line of arithmetic; no separate simulation) |
| 1.5.3 Titrations, Exp 1.1 | CH12-07 |
| Polyprotic acids (unit outcome only) | Not simulated: no section or worked example in the book |
| Discussion-only Activities (1.1–1.3, 1.6, 1.10), summary, review | Not simulated: no model needed |

#### Unit 2 Electrochemistry
| Section | Entry / status |
|---|---|
| 2.1.1–2.1.2 Oxidation, reduction | Merged into CH12-08 (definitions only) |
| 2.1.3 Balancing redox | CH12-08 |
| 2.2 Conductivity, Exp 2.1 | CH12-09 |
| 2.2.1–2.2.3 Electrolysis, preferential discharge, Exp 2.2 | CH12-10 |
| 2.3 Faraday's laws | CH12-11 |
| 2.4 Industrial electrolysis, Exp 2.3 | CH12-12, CH12-13 |
| 2.5 Voltaic cells, SHE, E°, Daniell cell, Exp 2.4 | CH12-14, CH12-15 |
| Nernst, concentration cells, pH electrode | CH12-16 |
| Batteries, fuel cells | CH12-17 |
| Corrosion and protection | CH12-18 |
| Table 2.4 galvanic vs electrolytic comparison | Merged into CH12-14 (as a comparison toggle) |

#### Unit 3 Industrial Chemistry
| Section | Entry / status |
|---|---|
| 3.1 Introduction, 3.2 Natural resources and industry | Not simulated: definitions and classification, discussion-only (Act 3.1–3.3) |
| 3.3.1 Ammonia, Exp 3.1, 3.2 | CH12-19, CH12-20 |
| 3.3.2 Nitric acid, Exp 3.3, 3.4 | CH12-21 |
| 3.3.3 Nitrogen fertilisers | Merged into CH12-27 (soil fate); urea/UAN/DAP manufacture itself not simulated (equations only) |
| 3.3.4 Sulphuric acid | CH12-22 |
| 3.3.5 Pesticides and herbicides | Not simulated: descriptive tables and structures, no quantitative content |
| 3.3.6 Sodium carbonate | CH12-23 |
| 3.3.7 Sodium hydroxide | CH12-13 |
| 3.4.1–3.4.3 Glass, ceramics, cement | CH12-26 (P3) |
| 3.4.4 Sugar, 3.4.5 Paper and pulp, 3.4.6 Tannery, 3.4.7 Food preservation | Not simulated: descriptive process lists; the numbered-item scan found no Experiment or worked Example in these sections (Act 3.14–3.21 are discussion prompts) |
| 3.4.8 Ethanol, Exp 3.5 | CH12-25 |
| 3.4.9 Soap and detergent, Exp 3.6, 3.7 | CH12-24 |
| Dry cleaning, Projects 3.1–3.6 | Not simulated: reading and report tasks |

#### Unit 4 Polymers
| Section | Entry / status |
|---|---|
| 4.1 Monomer, polymer | Merged into CH12-28 and CH12-30 |
| 4.2 Addition polymerisation | CH12-28 |
| 4.2 Condensation polymerisation, Exp 4.1 | CH12-29 |
| 4.3 Classification, natural and synthetic polymers, thermoplastics and thermosets | CH12-30 |
| Product photographs and uses lists | Not simulated: static information |

#### Unit 5 Environmental Chemistry
| Section | Entry / status |
|---|---|
| 5.1.1 Components of the environment | Partly in CH12-33; otherwise not simulated (static description) |
| 5.1.2 Natural cycles | CH12-27 |
| 5.1.3 Concepts (DO, BOD, TLV) | CH12-32 (DO, BOD); TLV and other definitions not simulated |
| 5.2.1 Air pollution | CH12-33 |
| 5.2.2 Water pollution | CH12-32 |
| 5.2.3 Land pollution | Not simulated: descriptive lists, no quantitative content |
| 5.3 Global warming and greenhouse gases | CH12-31 |
| 5.4 Green chemistry, atom economy | CH12-34; the 12 principles are otherwise text and discussion (Act 5.13, 5.14) |

#### Experiment-to-entry map (13 of 13)
Exp 1.1 → CH12-07 · Exp 2.1 → CH12-09 · Exp 2.2 → CH12-10 · Exp 2.3 → CH12-12 · Exp 2.4 → CH12-14 · Exp 3.1, 3.2 → CH12-20 · Exp 3.3, 3.4 → CH12-21 · Exp 3.5 → CH12-25 · Exp 3.6, 3.7 → CH12-24 · Exp 4.1 → CH12-29. Unit 5 has no Experiments.

## 11. Validation and test strategy additions for Grade 12

Follow section 11 of the Grade 11 catalogue (per-archetype checks, at least five test vectors per entry from the book's worked examples, platform-level performance and quality gates). Additions for Grade 12:
- **Calculus:** numeric difference quotients and integrals against exact symbolic results; rule-traced derivatives against numeric slopes.
- **Statistics and sampling:** reproducibility from a seed; unbiased methods centre on the population value over many repetitions.
- **Finance:** closed-form formulas against iterative schedules; loan balances reach zero within rounding.
- **Circuits (transient, nonlinear):** analytic limits (for example capacitor charging) and energy bookkeeping; compare with the Grade 11 DC solver in steady state.
- **Orbits and rotation:** conservation of energy and angular momentum; Kepler period relations.
- **Fluids and fields:** analytic hydrostatic and continuity relations; field and induction results against closed forms.
- **Logic:** exhaustive truth tables.
- **Chemistry solvers:** charge and mass balance residuals; Q = K at equilibrium; Nernst and Faraday results against textbook examples.
- **Constants and printed errors:** adopt one platform setting for constants the books give inconsistently (for example g = 9.8 or 10 m/s²), documented in the interface. Both source catalogues list printing errors in worked examples; confirm each test vector with a teacher before using it as a marking key.

## 12. Gaps and items to verify

### 12.1 Cross-catalogue items
1. **Verification depth differs by book.** Physics: full text-layer read. Chemistry: Unit 1 read in full; Units 2–5 read page by page only for the first lines of each page, with numbered Activities, Examples, Experiments, tables and equations located by a full-text scan (see 12.4, item 2). Run a full second pass on Chemistry Units 2–5 before implementing those entries. Mathematics: OCR only, with some headings and Activity numbers missed.
2. **Page conventions differ between the three books** (section 2). Normalise only after verification against the printed books.
3. **Decisions to confirm:** the PH12-34 demotion; dropping PH12-02 in favour of CH-04; reuse of CH-15 and CH-19 as stated in section 8.
4. **Track structure:** none of the three books labels a unit as track-specific; confirm with the curriculum framework.
5. **Constants policy** across subjects (g, R, k, G, and so on).

### 12.2 Mathematics

- **Headings not recovered by OCR:** §1.1 subsection titles; §2.3.2; §3.1 and §3.2 subsection details beyond those listed; §5.3.1 *Saving*; §5.4.1 *Direct taxes*. Several Activity numbers were missed (see section 2).
- **Definitions to confirm in the book:** whether variance and standard deviation use n or n − 1; whether mean deviation is taken about the mean, the median or both; the formula(s) used for skewness; the definition of the coefficient of quartile deviation; the book's rounding convention for loan schedules.
- **Calculus scope to confirm:** the product rule (p.103), the quotient rule (p.105) and the chain rule (pp.105–107) appear in the text, but check whether derivatives of exponential, logarithmic or trigonometric functions are included, and whether the second-derivative test and concavity are taught (M12-10).
- **Unit-mixing in an example:** the road-cost example (p.131) mixes pence, miles and gallons with birr.
- **Track split:** the book's introduction lists the same five units for every student; confirm that no unit is restricted to one track.
- **Same IP and licensing rules as the Grade 11 catalogue:** no book text or figures in the product; original assets only; openly licensed data only.

### 12.3 Physics

1. **Grade 11 catalogue not supplied.** Style and the meaning of PH-xx and M-xx were taken from the request text. Check each "extends PH-xx" against the real Grade 11 entries.
2. **No numbered Experiments.** The book has Activities only; no (Exp n.m) tags exist. Measure-mode protocols were attached to Activities and Exercises (PH12-05, 13, 16, 18, 22, 24, 29, 33).
3. **Gravity value is not uniform.** g = 9.8 m/s² (p. 25 text and Unit 3 examples), g = 10 m/s² (Unit 2 examples), 9.805, 9.807 and 9.81 in Unit 3 barometer and manometer examples (pp. 94, 96). Decide one platform policy and let the user choose.
4. **Other constants differ.** G = 6.67×10⁻¹¹ (p. 59) versus 6.673×10⁻¹¹ (Eg 2.20–2.21); Sun mass 1.989×10³⁰ kg (p. 61) versus 1.99×10³⁰ (EoU 12); sin 37° and cos 53° rounded to 0.6 in Eg 2.3–2.4 (tolerance 1% in tests).
5. **Printing errors in worked examples.** p. 123: μ0 printed as 4π×10⁷ (should be 10⁻⁷, confirmed on the page image); Eg 2.15: I = 164 kg·m² but Fig. 2.17 gives 92 kg·m²; Eg 2.18: Pluto's period printed 9.0×10¹⁴ days (about 9.0×10⁴); Eg 2.19 says "distance in Earth years" (means period); Eg 2.10: 5 min written as 3000 s; Eg 2.11: 6.34 rev (6.37); Eg 2.1: rounds t to 0.06 s; Eg 3.10: states 13 595 but uses 13 570 kg/m³; Eg 3.13(a): 1.3×10⁷ N (exact 1.25×10⁷); Eg 3.6: 1500 kg/m³ (1481); Eg 3.8: 180 N (176); Eg 4.3: 2.01 mA (2.02); Eg 3.9 prints "1.03 K kg/m³"; Table 3.1 lists iron 7.86×10³ and carbon steel 7.84×10³; "Figure ??" placeholders on pp. 25, 29, 99 and elsewhere. Use exact values in test vectors and tolerances that cover the book's rounding.
6. **Ambiguous end-of-section problems.** Unit 4 EoU 2 (plane versus normal angle), EoU 8 ("flux is reversed"); Exr 4.4 Q2 (calls a circular loop square, field direction unstated); EoU 17 (area per shoe versus total).
7. **Needed by problems but not taught.** Bernoulli equation (EoU 21b, p. 115); jet speed from depth (Act 3.5, 3.6); numeric speed of light (Exr 1.1, radar); hydrogen energy levels; dipole formula for magnet fields; compass deflection against Earth's field; motor torque formula. Each is marked as a flagged extension in its entry. Confirm the curriculum allows them or restrict the simulation to qualitative behaviour.
8. **Missing quantities.** No critical speed for turbulence; no LED colour voltages; no diode equation; no logic voltage thresholds; no stated phase relation for the common-emitter amplifier (EoU 11); no definition of common-base gain (EoU 12); no value for half-wave efficiency (Disc. 5.3); no spring-balance resolution (Act 3.10); no speed of sound in tissue.
9. **Figures that must be transcribed from the page images.** Figs. 5.31–5.35 (logic circuits for Exr 5.1–5.3 and EoU 16–17), Fig. 3.31 (mass–volume graph, EoU 10), Fig. 5.21 (collector characteristics), Fig. 2.15 (forces in Eg 2.14), Fig. 3.19 (Exr 3.6).
10. **External links.** Ten pointers listed in section 2; not checked live (no network). The YouTube address on p. 150 ends in an extra "m", so verify it. None may be copied.
11. **Track-specific units.** The book does not say so; confirm with the curriculum whether any unit (for example Unit 1 or 5) is optional or track-specific.
12. **Two P0 entries.** PH12-30 (nonlinear time-stepped circuit solver) and PH12-34 (new DL archetype) were judged new engine components without seeing the Grade 11, Mathematics or Chemistry catalogues. Demote to P1 if equivalent engines already exist.
13. **Cross-subject overlap.** Gas laws, density and atomic structure may already be in the Chemistry catalogue; Boolean logic may be in the Mathematics catalogue.
14. **Entry length.** The request asked for about 150–250 words per entry; entries run about 190–380 words including labels (median about 270) because they carry test vectors; 8 entries exceed 300.

*Resolved in this merge: items 1 (Grade 11 catalogue not supplied; all Grade 11 IDs now checked), 12 (the PH12-34 demotion, PH12-30 kept as P0) and 13 (overlaps decided in section 8). All other items remain open.*

### 12.4 Chemistry

**Process and coverage**
1. `Simulation_Topic_Catalogue_Grade11.md` was not attached; the Grade 11 style could not be matched, only the given template was used.
2. Reading depth: Unit 1 was read in full. Units 2–5 were read page by page for the first lines of each page (about 14–45 lines depending on the unit), with all numbered Activities, Examples, Experiments, tables and key equations located by a full-text scan. Some page tails were not read, notably the final lines of Ex 2.8 (p. 112) and Ex 2.11 (p. 114), and the body text of sugar, tannery and paper (pp. 183–187). Values quoted for those are computed, not copied.
3. The book has no answer key; validation vectors come from worked Examples or from computation and must be checked by a teacher before use as marking keys.
4. The copyright page of the PDF calls the book a "Teacher Guide" while the content is the student textbook; confirm the edition. No unit is track-labelled; confirm no content is track-specific.
5. Chart 1.1 (p. 9), Table 2.2 (p. 72) and Table 2.3 (p. 103) are images; their contents must be transcribed, and each E° value checked individually.

**Missing from the book (needed by simulations)**
6. No titration curve is printed (p. 46 only defines it); polyprotic acids appear in the Unit 1 outcomes but have no section; Ksp and solubility equilibria do not appear.
7. No Kp, rate or thermodynamic data for Haber, Ostwald or Contact processes; no gas-solubility, vapour-pressure or DO-saturation data. External data from NIST, USGS or NOAA would need licence checks.
8. The Nelson diaphragm cell and Loewig's process are named (p. 172) but not described; no figure of the Castner–Kellner cell was found.

**Internal inconsistencies in the book to resolve before using as test vectors**
9. Unit 1 has no Example 1.9 and two Examples numbered 1.10 (pp. 43, 45); Unit 3 has two tables numbered 3.2 (pp. 169, 182).
10. Tbl 1.4 (p. 35): computed pH for 1.28×10⁻⁵ M HCl is 4.89 (book 4.8); buffered 4.74 (book 4.8); after HCl 4.65 (book 4.7).
11. Ex 1.8 uses pKa 9.23 for NH₄⁺; Ka 5.6×10⁻¹⁰ gives 9.25 (pH 9.11 vs 9.095).
12. Act 1.9 lists Kb 2.0×10⁻⁵ for CNS⁻, which looks wrong; p. 40 calls NH₄⁺ a "strong acid" although its Ka is 5.6×10⁻¹⁰.
13. Exp 2.2 uses 0.1 M NaCl, which the book's own rule (p. 76) treats as dilute (O₂ expected at the anode), while the Experiment text only asks to name the gases.
14. Exp 3.7 says the soap came from "Experiment 3.3"; the soap preparation is Exp 3.6. Exp 3.4 expects the brown gas NO₂, while Ex 2.1 balances Cu + HNO₃ to NO; check which concentration each assumes.
15. Sucrose is printed as C₁₂H₁₂O₁₁ (p. 191); fermentation tolerance is given as 12–15 % (p. 192) and 15–17 % (p. 196).
16. Ex 4.3: vinyl chloride molar mass given as 63.5 then 62.5 g/mol (p. 218); Exp 4.1 names the amine "2,6-diaminohexane" (nylon 66 uses 1,6-).
17. Tbl 5.2 shares sum to 100 % while the text says five gases give "up to 95 %" (p. 268).
18. Ex 2.9 uses "Au²⁺/Au" notation for the Au³⁺ half-cell (E° 1.5 V).

**Licences and data**
19. Every external dataset named (NIST Chemistry WebBook, CODATA, IUPAC CIAAW, USGS, NOAA GML, NASA, PubChem) must have its current licence verified before bundling into an offline package. The book's own printed values are the default.
20. Process constants (rate constants for CH12-18, CH12-33; Kp values for CH12-19, CH12-22) are illustrative or computed from open thermochemical data and must be labelled as such in the UI.
21. Safety-critical virtual labs (CH12-20, 21, 24, 25, 29) should display the hazard warnings listed in each protocol; the book's hazard statements are brief and were extended only where the reagent is named in the book.

*Resolved in this merge: item 1 (Grade 11 catalogue not supplied; all Grade 11 IDs now checked). Item 2 is carried into 12.1.*

## 13. Changelog

- **v0.1 (December 2026):** combined Grade 12 catalogue. 99 entries (Mathematics 30, Physics 35, Chemistry 34). Merge edits: PH12-34 priority P0 to P1 and archetype label DL (extends SY); archetype label of PH12-35 changed to DL (extends SY); Merge notes added to PH12-02, PH12-11, PH12-23, PH12-34, PH12-35, CH12-11, CH12-19, CH12-22; counts recomputed; coverage maps and gap lists merged; all cross-references checked.
- Source catalogues: Mathematics v0.1 (December 2026); Physics v0.1 (14 December 2026); Chemistry v1.0 (14 December 2026).
