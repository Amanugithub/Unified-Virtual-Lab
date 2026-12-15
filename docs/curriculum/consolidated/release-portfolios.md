# Alternative release portfolios

DEC-014 selects the balanced 14 as the working target. The original TASK-004 estimates below compare implementation effort assuming one bounded activity per group, shared observation tables and 20 person-days for review and delivery. Candidate IDs indicate possible coverage. Individual features remain subject to verification.

## Conservative — 10 simulations

Protects verification and polish while retaining core examples from every book. Shared tools cost 27 person-days. Incremental simulations cost 31. Including the 20-day reserve gives **78 person-days**. Required capabilities: base, canvas, clock, instruments, particles, plot, record, stats, vector.

| Group | Original IDs | Grade and subject | Validation risk |
|---|---|---|---|
| SIM-M-17 Vectors in the plane | M-17, PH-01 | grade-11-mathematics, grade-11-physics | Keep coordinate conventions and physical units visible. Verify whether 3D is in scope before extending. |
| SIM-M-01 Function families and rational graphs | M-01, M-04 | grade-11-mathematics | Distinguish a removable hole from a pole. Restrict initial families to verified textbook cases. |
| SIM-M12-06 Secants, tangents and rates | M12-06, M12-07, M12-08, M12-11 | grade-12-mathematics | Test corners and vertical normals. Keep formal differentiability separate from numerical appearance. |
| SIM-M-10 Distribution and spread | M-10, M-11, M12-18, M12-19, M12-20 | grade-11-mathematics, grade-12-mathematics | Keep grouped approximations distinct from raw values. Verify denominators, skewness conventions and empty classes. |
| SIM-PH12-04 Projectile trajectory and measurement | PH12-04, PH12-05 | grade-12-physics | Keep ideal predictions and instrument readings separate. Ramp calibration is a distinct activity. |
| SIM-CH-15 Gas laws and compressibility | CH-15, PH12-11 | grade-11-chemistry, grade-12-physics | Separate gas relations from qualitative liquid comparisons. Animation speed is illustrative. |
| SIM-CH-04 Hydrogen levels and spectra | CH-04, PH12-02 | grade-11-chemistry, grade-12-physics | Retain emission and absorption tasks. Confirm the scope of quantitative energies in physics. |
| SIM-CH12-02 pH and indicator transitions | CH12-02, CH12-06 | grade-12-chemistry | Confirm temperature-specific constants and indicator colours. Colour alone cannot convey the reading. |
| SIM-PH-03 Motion graphs and free fall | PH-03, PH-04 | grade-11-physics | Keep free-fall sign conventions explicit. Test reversal of motion and time zero. |
| SIM-PH-13 Calorimetry | PH-13 | grade-11-physics | Verify calorimeter heat capacity and the isolated-system assumption. |

Dependency order: establish controls, units and observation tables first. Build a plot-based math case, motion graph and pH scale as parallel reference activities. Validate vector arithmetic before trajectory measurement, and instruments before calorimetry. Defer optimization, buoyancy, stochastic trials and reaction dynamics. Add linear programming and buoyancy once geometry and readings are stable.

## Balanced — 14 simulations

Adds optimization, repeated trials, apparent weight and chemical response with only two additional shared primitives. This breadth gives each subject a distinct guided investigation. Shared tools cost 31 person-days. Incremental simulations cost 45. Including the 20-day reserve gives **96 person-days**. Required capabilities: base, canvas, clock, instruments, particles, plot, record, rng, solver, stats, vector.

| Group | Original IDs | Grade and subject | Validation risk |
|---|---|---|---|
| SIM-M-17 Vectors in the plane | M-17, PH-01 | grade-11-mathematics, grade-11-physics | Keep coordinate conventions and physical units visible. Verify whether 3D is in scope before extending. |
| SIM-M-01 Function families and rational graphs | M-01, M-04 | grade-11-mathematics | Distinguish a removable hole from a pole. Restrict initial families to verified textbook cases. |
| SIM-M12-06 Secants, tangents and rates | M12-06, M12-07, M12-08, M12-11 | grade-12-mathematics | Test corners and vertical normals. Keep formal differentiability separate from numerical appearance. |
| SIM-M-10 Distribution and spread | M-10, M-11, M12-18, M12-19, M12-20 | grade-11-mathematics, grade-12-mathematics | Keep grouped approximations distinct from raw values. Verify denominators, skewness conventions and empty classes. |
| SIM-PH12-04 Projectile trajectory and measurement | PH12-04, PH12-05 | grade-12-physics | Keep ideal predictions and instrument readings separate. Ramp calibration is a distinct activity. |
| SIM-CH-15 Gas laws and compressibility | CH-15, PH12-11 | grade-11-chemistry, grade-12-physics | Separate gas relations from qualitative liquid comparisons. Animation speed is illustrative. |
| SIM-CH-04 Hydrogen levels and spectra | CH-04, PH12-02 | grade-11-chemistry, grade-12-physics | Retain emission and absorption tasks. Confirm the scope of quantitative energies in physics. |
| SIM-CH12-02 pH and indicator transitions | CH12-02, CH12-06 | grade-12-chemistry | Confirm temperature-specific constants and indicator colours. Colour alone cannot convey the reading. |
| SIM-PH-03 Motion graphs and free fall | PH-03, PH-04 | grade-11-physics | Keep free-fall sign conventions explicit. Test reversal of motion and time zero. |
| SIM-PH-13 Calorimetry | PH-13 | grade-11-physics | Verify calorimeter heat capacity and the isolated-system assumption. |
| SIM-M-26 Graphical linear programming | M-26 (unsupported locally), M12-22, M12-23 | grade-12-mathematics | Separate inequality graphing from optimization. Test infeasible, unbounded and multiple optima. |
| SIM-PH12-17 Buoyancy and apparent weight | PH12-17, PH12-18 | grade-12-physics | Preserve free floating versus suspended measurements and distinguish mass from apparent weight. |
| SIM-M-13 Probability experiments | M-13 | grade-11-mathematics | Confirm independence and replacement assumptions for each activity. |
| SIM-CH-18 Equilibrium response | CH-18 | grade-11-chemistry | Choose a vetted reversible system. Distinguish rate effects from equilibrium shifts. |

Dependency order: establish controls, units and observation tables first. Build a plot-based math case, motion graph and pH scale as parallel reference activities. Validate vector arithmetic before trajectory measurement, and instruments before calorimetry. Validate constraints before optimization and seeded trials before probability. Defer gate editing, industrial process data, full speciation, transient circuits, arbitrary symbolic input and 3D. Promote area and accumulation or Boolean logic once review bandwidth and actual team availability are known.

## Ambitious — 20 simulations

Extends working tools across electronics, electrochemistry, statistics and calculus. Requires sustained parallel subject review. Shared tools cost 34 person-days. Incremental simulations cost 66. Including the 20-day reserve gives **120 person-days**. Required capabilities: base, canvas, clock, instruments, logic, particles, plot, record, rng, solver, stats, vector.

| Group | Original IDs | Grade and subject | Validation risk |
|---|---|---|---|
| SIM-M-17 Vectors in the plane | M-17, PH-01 | grade-11-mathematics, grade-11-physics | Keep coordinate conventions and physical units visible. Verify whether 3D is in scope before extending. |
| SIM-M-01 Function families and rational graphs | M-01, M-04 | grade-11-mathematics | Distinguish a removable hole from a pole. Restrict initial families to verified textbook cases. |
| SIM-M12-06 Secants, tangents and rates | M12-06, M12-07, M12-08, M12-11 | grade-12-mathematics | Test corners and vertical normals. Keep formal differentiability separate from numerical appearance. |
| SIM-M-10 Distribution and spread | M-10, M-11, M12-18, M12-19, M12-20 | grade-11-mathematics, grade-12-mathematics | Keep grouped approximations distinct from raw values. Verify denominators, skewness conventions and empty classes. |
| SIM-PH12-04 Projectile trajectory and measurement | PH12-04, PH12-05 | grade-12-physics | Keep ideal predictions and instrument readings separate. Ramp calibration is a distinct activity. |
| SIM-CH-15 Gas laws and compressibility | CH-15, PH12-11 | grade-11-chemistry, grade-12-physics | Separate gas relations from qualitative liquid comparisons. Animation speed is illustrative. |
| SIM-CH-04 Hydrogen levels and spectra | CH-04, PH12-02 | grade-11-chemistry, grade-12-physics | Retain emission and absorption tasks. Confirm the scope of quantitative energies in physics. |
| SIM-CH12-02 pH and indicator transitions | CH12-02, CH12-06 | grade-12-chemistry | Confirm temperature-specific constants and indicator colours. Colour alone cannot convey the reading. |
| SIM-PH-03 Motion graphs and free fall | PH-03, PH-04 | grade-11-physics | Keep free-fall sign conventions explicit. Test reversal of motion and time zero. |
| SIM-PH-13 Calorimetry | PH-13 | grade-11-physics | Verify calorimeter heat capacity and the isolated-system assumption. |
| SIM-M-26 Graphical linear programming | M-26 (unsupported locally), M12-22, M12-23 | grade-12-mathematics | Separate inequality graphing from optimization. Test infeasible, unbounded and multiple optima. |
| SIM-PH12-17 Buoyancy and apparent weight | PH12-17, PH12-18 | grade-12-physics | Preserve free floating versus suspended measurements and distinguish mass from apparent weight. |
| SIM-M-13 Probability experiments | M-13 | grade-11-mathematics | Confirm independence and replacement assumptions for each activity. |
| SIM-CH-18 Equilibrium response | CH-18 | grade-11-chemistry | Choose a vetted reversible system. Distinguish rate effects from equilibrium shifts. |
| SIM-M-09 Boolean expressions and gate networks | M-09 (unsupported locally), PH12-34, PH12-35 | grade-12-physics | Keep propositional equivalence and signal tracing distinct. Verify source diagrams before use. |
| SIM-M12-15 Area and accumulation | M12-15, M12-16 | grade-12-mathematics | Check crossed bounds, sign changes and curve intersections. |
| SIM-PH-22 Radioactive decay and half-life | PH-22 | grade-11-physics | Keep a stochastic realization distinct from its expected value. |
| SIM-PH12-12 Pressure columns and manometers | PH12-12, PH12-15, PH12-16 | grade-12-physics | Preserve reference levels and tabulated density conventions. Jets require a separate flow assumption. |
| SIM-CH12-11 Current, time and deposited mass | CH12-11, CH12-12 | grade-12-chemistry | Check valence and current efficiency. Distinguish plating from copper refining and induction. |
| SIM-M12-01 Sequences and partial sums | M12-01, M12-02, M12-03, M12-04, M12-05 | grade-12-mathematics | Keep finite totals distinct from limiting sums. Restrict convergence claims to proven cases. |

Dependency order: establish controls, units and observation tables first. Build a plot-based math case, motion graph and pH scale as parallel reference activities. Validate vector arithmetic before trajectory measurement, and instruments before calorimetry. Validate constraints before optimization and seeded trials before probability. Validate Boolean evaluation before circuit editing, and electrolysis charge balance before plating readings. Defer general circuit simulation, detailed chemical protocols and a free-form 3D laboratory. Later consider electrochemical potentials after image tables and model values are verified.

The conservative and ambitious options remain reference scenarios. Any additional simulation beyond the 14 is optional.
