# TASK-005 · Curriculum and scientific verification

The [balanced portfolio](release-portfolios.md#balanced--14-simulations) has a supported investigation for each of its 14 groups. Of 31 source candidates, 30 have local topic evidence and one (M-26) lacks a matching Grade 11 unit. Keep linear programming under Grade 12. The six alternatives have a separate review below. These findings inform DEC-011.

## Evidence conventions

Each pair is **printed page / one-based PDF position** in the [registered local files](../textbook-manifest.json). M, PH and CH identify mathematics, physics and chemistry. A 12 suffix means Grade 12, otherwise Grade 11. For example, PH-03 uses grade-11-physics. The [verification plan](verification-plan.md) preserves the original catalogue citations, including mismatches.

This AI-assisted review checked selected pages, page images and calculations. It establishes the stated topics and example cases. No human sign-off or application tests have occurred. An activity below is a suggested learning design unless explicitly identified as a book activity. The calculated checks use textbook inputs where identified and synthetic inputs otherwise. Use full precision internally. For comparisons to rounded displays allow half a unit of the final displayed digit. Separate constants, approximations and suspected print errors before setting any wider tolerance.

## Mathematics

### SIM-M-17 · Planar vectors

- **Evidence.** M-17 is in local Unit 5, §5.2, Activity 5.2 (254 / 266), coordinate subtraction (257 / 269), parallelogram addition (260 / 272) and Exercise 5.3 (263 / 275). PH-01 Unit 2 covers subtraction (24 / 30) and Example 2.4 with component resolution (29–30 / 35–36).
- **Investigation.** Drag two displacement arrows. Compare head-to-tail addition with a parallelogram and a coordinate sum. For angle θ measured counterclockwise from +x, resolve magnitude r into (r cos θ, r sin θ). Use consistent length units, report direction using atan2 and suppress it for a zero resultant.
- **Check.** The mathematics example gives (2,5) + (7,3) = (9,8). Physics gives 50 cm west and 40 cm south, so the length is √4100 ≈ 64.03 cm and the angle is arctan(40/50) ≈ 38.66° south of west. The printed denominator 30 on p. 30 contradicts both the input and the printed ratio 0.8. The local book also treats vector products (291 / 303). Keep those outside this planar addition activity.

### SIM-M-01 · Function families and rational graphs

- **Evidence.** M-01 Unit 1 §1.3 includes fractional powers (38 / 50), modulus Definition 1.6 and Example 4 (48–49 / 60–61), translation (53 / 65), signum (57 / 69) and floor Definition 1.8 and graph (59–60 / 71–72). M-04 §2.3 starts with Activity 2.7 (109 / 121). The asymptote discussion and Example 1 appear at 115 / 127.
- **Investigation.** Compare a transformed absolute-value graph, a step function and a rational graph. Move a probe, read a table and predict excluded inputs. Keep the original denominator’s zero set after cancellation. Break the curve at poles and jumps. Only show a hole when the simplified function has a finite limit.
- **Check.** At x = −1.2 the floor is −2. At x = 0 signum is 0. The graph of (x²−1)/(x−1) excludes (1,2), while 1/(x−2) has a pole at 2. The book’s common-zero shortcut on p. 115 needs a further check for residual denominator factors, as in x/x². Unchecked families and arbitrary expression parsing remain outside this evidence.

### SIM-M12-06 · Secants, tangents and rates

- **Evidence.** M12-06 §2.1.1 Activities 2.1–2.2 (63 / 73 and 69 / 79) compare changing quantities and shrinking intervals. M12-07 Activity 2.3 and Figure 2.7 (73 / 83 and 76 / 86) connect secants to tangent slope. M12-08 Activity 2.6 (82 / 92) explores existence of a derivative. M12-11 Activity 2.14 (108 / 118) addresses tangents and normals.
- **Investigation.** Approach a fixed point a from both sides with h ≠ 0. Display [f(a+h)−f(a)]/h in output units per input unit. Use an analytical derivative for supported presets. A tangent can cross a curve, as x³ does at zero, despite the restrictive wording on p. 73.
- **Check.** Activity 2.2’s square function at a = 1 gives 2+h, hence 2.1 and 2.001 for h = 0.1 and 0.001. At the origin, abs(x) gives opposing slopes −1 and +1. For x² at zero the normal is vertical. Avoid division by zero and floating-point cancellation near zero.

### SIM-M-10 · Distribution and spread

- **Evidence.** M-10 local §§7.2–7.3 cover cumulative counts, midpoints, intervals and histogram construction (364 / 376, 366–367 / 378–379, 371 / 383). M-11 §7.4 Table 7.12 gives a grouped mean (376 / 388). M12-18 §3.1.3 Activity 3.6 and Example 1 (186–188 / 196–198) use divisor n. M12-19 §3.2 Activity 3.8 (194 / 204) compares relative dispersion. M12-20 §3.3 Activities 3.13–14 (206 / 216 and 209 / 219) cover frequency curves and skewness.
- **Investigation.** Start with one raw dataset. Change one value and compare exact summaries to grouped estimates. Use disjoint lower-inclusive, upper-exclusive classes as in Table 7.4. Keep continuous class boundaries distinct from integer class limits. Display variance in squared units and standard deviation in original units.
- **Check.** Table 7.12 yields 9540/60 = 159 cm using class midpoints. The Grade 12 data 16, 12, 8, 18, 5, 9, 24, 20 give mean 14 and variance 302/8 = 37.75. Label this descriptive convention explicitly even though p. 187 uses the word sample. Relative range (max−min)/(max+min) requires a nonzero denominator. The book’s Pearson measure 3(mean−median)/σ is undefined at zero spread. Treat relative measures and skewness as follow-on activities.

### SIM-M-26 · Graphical linear programming

- **Evidence.** The local Grade 11 contents and introduction (PDF 5–9, no numbered body labels) enumerate eight units ending with probability. M-26’s Unit 10 and social-science attribution remain unsupported here. M12-22 §4.1 Activity 4.1 and word problems (239 / 249 and 243 / 253) introduce inequalities. M12-23 §4.2 covers corner points, boundedness, Example 1 and Exercise 4.7 (266–268 / 276–278 and 270 / 280).
- **Investigation.** Shade the intersection of closed half-planes and move a linear objective. Show which constraints bind. Start with continuous two-variable cases. Distinguish an empty region, an objective unbounded in the requested direction and an optimal edge. Sensitivity controls are a proposed extension.
- **Check.** Example 1 uses x+2y ≤ 4, x−y ≤ 1 and nonnegative variables. The four vertices (0,0), (1,0), (2,1), (0,2) give x+y = 0, 1, 3, 2. The maximum is 3. Combining x ≥ 2 with x ≤ 1 gives no feasible point. On the nonnegative quadrant x+y has a minimum and no finite maximum.

### SIM-M-13 · Probability experiments

- **Evidence.** M-13 maps to local §8.5 Activity 8.7 (440 / 452) and §8.7 Definition 8.10, Example 1 and Exercise 8.17 (453–454 / 465–466). The book distinguishes classical probability and experiment.
- **Investigation.** Compare running proportions to enumerated outcomes for fair independent dice throws or coin tosses. Log the seed and trial count. For zero trials the proportion is undefined. A fixed seed supports reproduction without guaranteeing a particular frequency.
- **Check.** A fair die gives P(X ≥ 4) = 3/6 and P(X = 7) = 0. Two independent throws yield 36 ordered pairs, with just (1,1) totaling 2. Do not apply the equally likely counting rule to weighted outcomes.

## Physics

### SIM-PH-03 · Motion graphs and free fall

- **Evidence.** PH-03 Unit 3 introduces acceleration in Activity 3.1 (49 / 55), the velocity graph (64 / 70) and signed area in Example 3.7 (66–68 / 72–74). PH-04 §3.4 gives vertical motion (71 / 77), timed drops in Activity 3.5 (74–75 / 80–81) and the different-mass prompt in Activity 3.6 (76 / 82).
- **Investigation.** Link position, velocity and acceleration to a common time probe. With upward positive and no drag, set a = −g, v = v₀+at and y = y₀+v₀t+at²/2. Use metres, seconds and g = 9.8 m/s² from p. 71. Stop at the first physical ground crossing. For a release from rest plot positive drop distance against t². Twice the slope estimates g.
- **Check.** The book’s signed areas 25+40+10−75 give zero displacement and 150 m total distance. A synthetic 19.6 m drop takes 2 s with final velocity −19.6 m/s, independent of mass. Terminal velocity requires a drag model. Keep ideal time separate from any instrument delay.

### SIM-PH12-04 · Ball trajectory and measurement

- **Evidence.** PH12-04 and PH12-05 §2.1 introduce independent components (25 / 31), the ball comparison in Activity 2.1 (27 / 33), inclined motion (31 / 37), angle comparison (34 / 40), Example 2.4 and the track activity (35–37 / 41–43).
- **Investigation.** Record a virtual ball’s horizontal and vertical positions over time using x = x₀+vₓt and y = y₀+vᵧ₀t−gt²/2. Use metres and seconds. Keep g positive and report the selected value. The track activity infers speed from height. Its translational energy approximation neglects rotation and losses. Use measured speed or label the idealization. Equal-height range shortcuts fail at unequal elevations.
- **Check.** In the ball example the book rounds the initial components to 15 and 20 m/s and uses g = 10 m/s². At 1.6 s the change in position is (24,19.2) m and vertical velocity is 4 m/s. Reproduce the component inputs explicitly. A separate run using exact trigonometry will differ. Use this ball example for assessment and avoid carrying rounded intermediate times from other examples into answer keys.

### SIM-PH-13 · Calorimetry

- **Evidence.** PH-13 §5.3 defines specific heat (183 / 189). Section 5.6 covers mixing and electrical methods (203–206 / 209–212). Examples 5.7 and 5.9 distinguish an ideal mixture from a vessel with heat capacity.
- **Investigation.** Infer an unknown specific heat from thermal balance. Use Σmᵢcᵢ(Tf−Tᵢ) + Cᵥ(Tf−Tᵥ) = 0 for an isolated mixture with no phase change. Use kg, J/(kg·K), vessel capacity J/K and temperature differences in K. Specify a negligible vessel explicitly. Reject nonpositive masses and a zero temperature difference in the inversion.
- **Check.** Example 5.7 gives 0.40 × 4186 × 2.4 = 4018.56 J gained by water. Dividing by 0.05 × (200−22.4) gives 452.54 J/(kg·K), matching 453 rounded. Equilibrium must lie between the initial temperatures. Equal initial temperatures reveal no unknown heat capacity.

### SIM-PH12-17 · Buoyancy and apparent weight

- **Evidence.** PH12-17 §3.3 includes Activity 3.9 and submerged volume (97–99 / 103–105). PH12-18 Activity 3.10 (100 / 106) compares a spring balance with displaced water. Example 3.14 (102 / 108) infers coin density.
- **Investigation.** Compare free floating with full immersion. With fluid density ρ in kg/m³, displaced volume V in m³ and g in m/s², Fᵦ = ρgV in newtons. A freely floating body displaces its own weight. For a suspended denser body at rest the tension is mg−Fᵦ. If a body would rise, a string from above goes slack. Ignore surface tension, air buoyancy and support volume.
- **Check.** The coin’s apparent mass loss is 8.630−7.800 = 0.830 g. At 1.000 g/cm³ it displaces 0.830 cm³, giving density 10.40 g/cm³. A body at half the fluid density floats half submerged. The plan’s Example 3.8 (86 / 92) concerns hydraulics, where 176.4 N rounds to 180 N at two significant figures. It is unrelated to the coin test. Instrument resolution remains a design choice.

## Chemistry and cross-subject applications

### SIM-CH-15 · Gas laws and compressibility

- **Evidence.** CH-15 §3.3 covers Boyle’s relation and Experiment 3.1 (155–157 / 165–167), temperature dependence (160 / 170) and Equation 3.17 (168 / 178). PH12-11 §3.1 contrasts particle spacing (70–71 / 76–77) and uses the gas equation (80–81 / 86–87).
- **Investigation.** Vary volume at fixed amount and temperature, then vary absolute temperature at fixed pressure. Use PV = nRT with absolute P in Pa, V in m³, n in mol, T in K and R = 8.314 J/(mol·K). Chemistry uses rounded R = 0.082 L·atm/(mol·K). Convert units consistently. Require positive state variables. Particle motion illustrates the model. Quantitative real-gas behavior and Dalton’s law remain outside the checked sections.
- **Check.** At 1 mol, 300 K and 0.024942 m³, P = 100000 Pa. Halving volume doubles pressure. Page 168 prints direct proportionality in its Boyle recap despite the inverse relation on p. 156. The same page substitutes 193 K for 20 °C in Example 3.6. With 293.15 K, 54 g xenon, 131.3 g/mol and 1 L, its rounded R gives 9.886 atm. Using 293 K explains the printed 9.88 atm.

### SIM-CH-04 · Hydrogen levels and spectra

- **Evidence.** CH-04 §§1.5.3–4 introduce discrete transitions (23–25 / 33–35), the hydrogen energy scale (28 / 38) and Example 1.7 (30 / 40). PH12-02 §1.1 and Figure 1.5 (7–8 / 13–14) supply a qualitative astronomy connection. Use chemistry as the source of the numerical model.
- **Investigation.** Pick distinct positive integer levels. For hydrogen use Eₙ = −2.18 × 10⁻¹⁸/n² J, ΔEatom = Ef−Ei, Eγ = abs(ΔEatom), λ = hc/Eγ. Keep photon energy positive and label the direction of energy transfer. Equal levels produce no spectral line. Orbit radii and line intensities are outside this calculation.
- **Check.** For 3 → 2 the atom loses 3.028 × 10⁻¹⁹ J. With the book’s h = 6.63 × 10⁻³⁴ J·s and c = 3.0 × 10⁸ m/s the wavelength is 656.92 nm. The book reports 656 nm after rounding the energy. Use a 1 nm comparison window for this printed case only. Reversing the transition preserves wavelength and reverses the atomic energy change.

### SIM-CH12-02 · pH and indicator transitions

- **Evidence.** CH12-02 §1.2.1 (15–22 / 23–30) and CH12-06 §1.5.1 (42–43 / 50–51) support Activity 1.5 and six indicator intervals. The [chemistry report](../grade-12/chemistry/extraction-report.md) records the table, assumptions, temperature choices and five reference cases.
- **Investigation and check.** Compare neutral water at the two tabulated temperatures. With dilute aqueous concentrations in mol/L, pH = −log₁₀[H₃O⁺] and neutral pH = −log₁₀(Kw)/2. Kw changes from 1.0 × 10⁻¹⁴ to 2.5 × 10⁻¹⁴, so neutrality shifts from 7.000 to 6.801. Use the table for qualitative transitions. Avoid exact pH claims from colour alone.

### SIM-CH-18 · Dynamic equilibrium

- **Evidence.** CH-18 Unit 5 covers equal forward and reverse rates in Activity 5.2 (226 / 236), colour changes in Activity 5.3 (227 / 237) and concentration shifts (247–248 / 257–258). Experiment 5.1 uses iron(III) and thiocyanate. Experiment 5.2 uses iodine and starch (252 / 262). Catalyst discussion follows (253 / 263).
- **Investigation.** Compare rates and concentrations before and after a perturbation. Use a clearly illustrative reversible A ⇌ B model at fixed temperature and volume. For concentrations in mol/L and rate constants in s⁻¹, dB/dt = kf A−kr B. With total C fixed between interventions, B(t) = B∞+(B₀−B∞)exp[−(kf+kr)t], where B∞ = C kf/(kf+kr). Reinitialize the total after an addition. These synthetic constants do not describe either textbook experiment.
- **Check.** With kf = 2, kr = 1 and C = 3, equilibrium has A = 1 and B = 2. Both rates equal 2 mol/(L·s). Add 1 mol/L of A at fixed volume. The initial net rate becomes +2 mol/(L·s) and the new B∞ is 8/3 mol/L. Doubling both constants halves the relaxation time while preserving that limit. Reject negative concentrations and require positive rate constants. Temperature-dependent predictions for the named systems need further data.

## Six alternatives

These are substitution or expansion options. The checks below scope one representative activity each.

| Group and candidates | Local evidence, printed / PDF | Proposed check and boundary |
| --- | --- | --- |
| SIM-M-09 · M-09, PH12-34, PH12-35 | Grade 11 mathematics contents (PDF 5–9) place determinants in Unit 4. The catalogue logic unit is unsupported. Grade 12 physics §5.6 (163–165 / 169–171) and Exercises 5.1–3 (170 / 176) support gates and networks. | Figure 5.31 gives (A OR B) AND B. In input order 00, 01, 10, 11 expect 0, 1, 0, 1. Use ideal Boolean inputs and acyclic circuits. Keep analog thresholds outside this case. |
| SIM-M12-15 · M12-15, M12-16 | Grade 12 mathematics §2.3 Activity 2.18 (127 / 137), Activity 2.20 (135 / 145), area theorem (139 / 149), Example 2 (144 / 154) and Exercise 2.28 (148 / 158). | For x² and −x² from 0 to 2, signed integrals are ±8/3 and both areas are 8/3 square units. Reversing bounds reverses the integral. Split at intersections for geometric area. Compare rectangle sums against exact values. |
| SIM-PH-22 · PH-22 | Grade 11 physics §7.2 (307–309 / 313–315), including Activity 7.6 and Figure 7.10. | For independent decays, expected survivors = N₀ × 2^(−t/T) for half-life T > 0 in the same units as t. With 800 initially, expect 100 after 3T. Page 308 uses a negative population derivative. Report positive activity as −dN/dt = λN in Bq for seconds. Individual seeded runs fluctuate. Use synthetic counts. |
| SIM-PH12-12 · PH12-12, PH12-15, PH12-16 | Grade 12 physics §§3.1–2 on gauge pressure (76 / 82), depth (88–89 / 94–95), barometers and manometers (94 / 100 and 96 / 102). | Example 3.11 gives 96000 + 850 × 9.81 × 0.55 = 100586.175 Pa absolute. Gauge pressure is 4586.175 Pa. Use a signed level difference for the open arm. Example 3.10 changes density from 13595 to 13570 kg/m³ with temperature. Retain its stated conditions. Exclude jet speed from hydrostatics. |
| SIM-CH12-11 · CH12-11, CH12-12 | Grade 12 chemistry §§2.3–4 (80–85 / 88–93 and 86–91 / 94–99), Example 2.5 and Experiment 2.3. | For ideal efficiency m = ItM/(zF), with A, s, g/mol, positive electron count z and F ≈ 96500 C/mol in the book. Equal charge gives 0.03175 g Cu for 0.108 g Ag using the textbook masses. Zero current gives zero deposit. Keep refining and coating activities distinct. |
| SIM-M12-01 · M12-01, M12-02, M12-03, M12-04, M12-05 | Grade 12 mathematics Unit 1 Activities 1.1 and 1.3 (2 / 12 and 9 / 19), partial sums (21 / 31), sigma notation (24 / 34), Activity 1.8 (35 / 45) and salary application (44 / 54). | For a₁ = 2 and d = 3, a₆ = 17 and S₆ = 6(2+17)/2 = 57. The salary example starts at 5200 birr with increments of 320, giving 8080 in month ten. For a nonzero first term, an infinite geometric sum a₁/(1−r) requires abs(r) < 1. Reject a convergence claim based on a finite plot alone. |

## Backlog implications

1. Keep the 14 working groups. Count graphical linear programming toward Grade 12 mathematics only. Keep M-26 as the original group identifier for traceability. Likewise, count the reserve logic group toward Grade 12 physics only. Leave track eligibility unresolved.
2. Treat the Grade 11 mathematics catalogue as a different organization of material. Local Unit 5 is vectors, Unit 7 statistics and Unit 8 probability. The difference extends beyond pagination. Use the updated anchors above for reviewed topics and recheck other Grade 11 mathematics proposals individually before promotion.
3. Use 9.8 m/s² for a general near-Earth example, 10 m/s² for the rounded ball example and the source-specific values for pressure cases. These are proposed activity settings. Keep the chosen constants with observations. Avoid silently switching a learner’s inputs between modes.
4. For the reference investigations, verify that a learner can record and reproduce a drop-time graph, compare two-sided secant slopes and explain neutral water at two temperatures. These checks link to FR-03 through FR-06 in the [SRS](../../requirements/srs.md). Test the application separately once implemented.
