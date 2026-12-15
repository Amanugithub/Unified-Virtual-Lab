# Capability matrix

Estimates are initial person-days for a bounded version of each capability. Build once per portfolio. Model implementation is incremental and priced separately. Each group’s domain model is named in the second matrix. Assessment hooks are secondary and can initially use guided prompts. Instrument noise, regression and export are optional extensions.

| Key | Level | Capability | Initial days | Groups | Consumers |
|---|---|---|---|---|---|
| base | Platform | Registration, parameter state, reset, accessible controls and guided instructions | 6 | 124 | All groups |
| record | Platform | Capture observations in a labelled table and display activity prompts | 3 | 124 | All groups |
| clock | Platform | Play, pause, step and deterministic time | 2 | 17 | SIM-PH12-04, SIM-PH-03, SIM-CH-18, SIM-PH-22, SIM-PH12-08, SIM-PH-06, SIM-PH-09, SIM-PH12-23, SIM-PH-05, SIM-PH-11, SIM-CH-17, SIM-PH12-01, SIM-PH12-06, SIM-PH12-07, SIM-PH12-26, SIM-PH12-27, SIM-PH12-30 |
| plot | Reusable | Axes, curves, points, probes and units | 4 | 59 | SIM-M-01, SIM-M12-06, SIM-M-10, SIM-PH12-04, SIM-CH-15, SIM-CH-04, SIM-CH12-02, SIM-PH-03, SIM-PH-13, SIM-M-13, SIM-CH-18, SIM-M12-15, SIM-PH-22, SIM-CH12-11, SIM-M12-01, SIM-M-02, SIM-CH-19, SIM-PH-09, SIM-M12-26, SIM-M12-10, SIM-PH12-29, SIM-PH12-32, SIM-PH12-23, SIM-M-20, SIM-M-07, SIM-M-25, SIM-M-27, SIM-PH-11, SIM-PH-12, SIM-PH-14, SIM-PH-15, SIM-PH-19, SIM-PH-21, SIM-PH-24, SIM-CH-03, SIM-CH-07, SIM-CH-10, SIM-CH-16, SIM-M12-09, SIM-M12-12, SIM-M12-17, SIM-M12-21, SIM-M12-25, SIM-PH12-01, SIM-PH12-06, SIM-PH12-10, SIM-PH12-25, SIM-PH12-26, SIM-PH12-30, SIM-CH12-03, SIM-CH12-04, SIM-CH12-07, SIM-CH12-17, SIM-CH12-18, SIM-CH12-25, SIM-CH12-27, SIM-CH12-31, SIM-CH12-32, SIM-CH12-33 |
| canvas | Reusable | 2D geometry and draggable handles | 3 | 47 | SIM-M-17, SIM-M12-06, SIM-PH12-04, SIM-CH-04, SIM-M-26, SIM-PH12-17, SIM-M-09, SIM-PH12-12, SIM-PH12-08, SIM-PH-06, SIM-PH-16, SIM-PH12-23, SIM-M-20, SIM-M-06, SIM-M-07, SIM-M-15, SIM-M-16, SIM-M-18, SIM-M-19, SIM-M-24, SIM-M-25, SIM-PH-02, SIM-PH-05, SIM-PH-08, SIM-PH-11, SIM-PH-19, SIM-PH-20, SIM-PH-21, SIM-PH-23, SIM-CH-01, SIM-CH-13, SIM-M12-24, SIM-PH12-03, SIM-PH12-07, SIM-PH12-13, SIM-PH12-14, SIM-PH12-19, SIM-PH12-20, SIM-PH12-21, SIM-PH12-22, SIM-PH12-26, SIM-PH12-27, SIM-CH12-13, SIM-CH12-17, SIM-CH12-23, SIM-CH12-26, SIM-CH12-27 |
| vector | Reusable | 2D vector operations | 1 | 11 | SIM-M-17, SIM-PH12-04, SIM-PH-06, SIM-PH-16, SIM-M-18, SIM-PH-02, SIM-PH-05, SIM-PH-08, SIM-PH12-07, SIM-PH12-21, SIM-PH12-22 |
| stats | Reusable | Grouped summaries and frequencies | 2 | 5 | SIM-M-10, SIM-M-13, SIM-M-12, SIM-CH-02, SIM-M12-21 |
| particles | Reusable | Bounded schematic particle display | 3 | 11 | SIM-CH-15, SIM-CH-18, SIM-PH-15, SIM-CH-01, SIM-CH-08, SIM-CH-11, SIM-CH-17, SIM-PH12-19, SIM-PH12-28, SIM-CH12-28, SIM-CH12-29 |
| instruments | Reusable | Calibrated scale and reading widgets | 3 | 12 | SIM-PH12-04, SIM-PH-13, SIM-PH12-17, SIM-PH12-12, SIM-CH12-11, SIM-CH12-14, SIM-PH12-29, SIM-PH-18, SIM-PH12-13, SIM-PH12-14, SIM-CH12-07, SIM-CH12-09 |
| solver | Reusable | Bounded equation or constraint solving primitives | 3 | 12 | SIM-M-26, SIM-CH-19, SIM-CH12-14, SIM-M-14, SIM-M-15, SIM-PH-08, SIM-M12-24, SIM-CH12-03, SIM-CH12-04, SIM-CH12-05, SIM-CH12-07, SIM-CH12-08 |
| rng | Reusable | Seeded trial generation | 1 | 5 | SIM-M-13, SIM-PH-22, SIM-CH-17, SIM-M12-21, SIM-CH12-28 |
| logic | Reusable | Boolean evaluator and network traversal | 3 | 1 | SIM-M-09 |
| integrator | Reusable | Numerical integration and convergence checks | 5 | 1 | SIM-PH12-08 |
| circuit | Reusable | Electrical network representation and numerical solution | 6 | 4 | SIM-PH12-29, SIM-PH12-32, SIM-PH-18, SIM-PH12-30 |
| volume | Reusable | Interactive 3D scene and picking | 6 | 7 | SIM-M-08, SIM-CH-05, SIM-CH-09, SIM-CH-12, SIM-CH-14, SIM-CH-20, SIM-CH12-30 |
| rules | Reusable | Constrained symbolic or rule-based steps | 4 | 12 | SIM-M-05, SIM-CH-06, SIM-CH-09, SIM-CH-13, SIM-CH-20, SIM-M12-09, SIM-M12-30, SIM-CH12-01, SIM-CH12-05, SIM-CH12-08, SIM-CH12-10, SIM-CH12-34 |
| bench | Reusable | Sequenced apparatus and observations | 5 | 10 | SIM-CH-08, SIM-CH-10, SIM-CH-21, SIM-CH12-09, SIM-CH12-10, SIM-CH12-20, SIM-CH12-21, SIM-CH12-24, SIM-CH12-25, SIM-CH12-29 |

| Group | Domain-specific model | Required platform and reusable capabilities |
|---|---|---|
| SIM-M-17 | Vector components and sums | base, record, canvas, vector |
| SIM-M-01 | Parameterized real functions with domain masks | base, record, plot |
| SIM-M12-06 | Difference quotient of a selected function | base, record, plot, canvas |
| SIM-M-10 | Observations, grouped counts and summaries | base, record, plot, stats |
| SIM-PH12-04 | Ideal point trajectory in uniform gravity | base, record, plot, canvas, vector, clock, instruments |
| SIM-CH-15 | Ideal gas state with a schematic particle view | base, record, particles, plot |
| SIM-CH-04 | Hydrogen energy-level differences | base, record, plot, canvas |
| SIM-CH12-02 | Water ion product and indicator transition intervals | base, record, plot |
| SIM-PH-03 | Constant-acceleration position and velocity | base, record, plot, clock |
| SIM-PH-13 | Thermal energy balance | base, record, plot, instruments |
| SIM-M-26 | Half-plane intersection and vertex objective values | base, record, canvas, solver |
| SIM-PH12-17 | Displaced volume and hydrostatic buoyancy | base, record, canvas, instruments |
| SIM-M-13 | Seeded finite-outcome trials | base, record, rng, plot, stats |
| SIM-CH-18 | Qualitative reversible reaction and concentration histories | base, record, plot, particles, clock |
| SIM-M-09 | Boolean expression tree and acyclic gate network | base, record, logic, canvas |
| SIM-M12-15 | Rectangle sums and signed integrals | base, record, plot |
| SIM-PH-22 | Independent random decay events | base, record, rng, plot, clock |
| SIM-PH12-12 | Hydrostatic pressure difference | base, record, canvas, instruments |
| SIM-CH12-11 | Faraday charge balance | base, record, plot, instruments |
| SIM-M12-01 | Indexed terms and finite partial sums | base, record, plot |
| SIM-M-02 | Function evaluation and composition | base, record, plot |
| SIM-CH-19 | Stoichiometric extent and equilibrium expressions | base, record, solver, plot |
| SIM-CH12-14 | Electrode potentials and reaction quotient | base, record, solver, instruments |
| SIM-PH12-08 | Central-force orbital motion | base, record, integrator, canvas, clock |
| SIM-PH-06 | Net force along a plane | base, record, canvas, vector, clock |
| SIM-PH-09 | Work and mechanical-energy balance | base, record, plot, clock |
| SIM-PH-16 | Point charge superposition | base, record, canvas, vector |
| SIM-M12-26 | Period-by-period cash balance | base, record, plot |
| SIM-M12-10 | Stationary points of a bounded objective | base, record, plot |
| SIM-PH12-29 | Diode response and external load | base, record, circuit, plot, instruments |
| SIM-PH12-32 | Transistor operating point and gain | base, record, circuit, plot |
| SIM-PH12-23 | Time derivative of linked magnetic flux | base, record, plot, canvas, clock |
| SIM-M-20 | Unit-circle coordinates and trigonometric functions | base, record, plot, canvas |
| SIM-M-05 | Rational expression equivalence | base, record, rules |
| SIM-M-06 | Cartesian lines and perpendicular distances | base, record, canvas |
| SIM-M-07 | Conic loci and coordinate equations | base, record, canvas, plot |
| SIM-M-08 | Plane intersection with a double cone | base, record, volume |
| SIM-M-12 | Finite counting and binomial coefficients | base, record, stats |
| SIM-M-14 | Exact matrix arithmetic | base, record, solver |
| SIM-M-15 | Linear systems and row operations | base, record, solver, canvas |
| SIM-M-16 | Complex arithmetic in the plane | base, record, canvas |
| SIM-M-18 | Vector representations of lines and circles | base, record, vector, canvas |
| SIM-M-19 | Affine transformations of plane figures | base, record, canvas |
| SIM-M-24 | Trigonometric triangle relations | base, record, canvas |
| SIM-M-25 | Sinusoidal displacement and refraction angles | base, record, plot, canvas |
| SIM-M-27 | Interest, depreciation and business calculations | base, record, plot |
| SIM-PH-02 | Scalar and vector products | base, record, canvas, vector |
| SIM-PH-05 | Uniform circular kinematics | base, record, canvas, clock, vector |
| SIM-PH-08 | Planar force balance | base, record, canvas, vector, solver |
| SIM-PH-11 | Impulse and linear momentum balance | base, record, canvas, clock, plot |
| SIM-PH-12 | Thermal transfer mechanisms | base, record, plot |
| SIM-PH-14 | Linear thermal expansion | base, record, plot |
| SIM-PH-15 | Sensible and latent heat accounting | base, record, plot, particles |
| SIM-PH-18 | Steady-state DC network | base, record, circuit, instruments |
| SIM-PH-19 | Capacitance and stored energy | base, record, plot, canvas |
| SIM-PH-20 | Resistor-band decoding and lamp energy balance | base, record, canvas |
| SIM-PH-21 | Nuclear composition and mass defect | base, record, plot, canvas |
| SIM-PH-23 | Conservation of charge, nucleon count and energy | base, record, canvas |
| SIM-PH-24 | Illustrative attenuation and distance effects | base, record, plot |
| SIM-CH-01 | Charged-particle deflection and scattering | base, record, particles, canvas |
| SIM-CH-02 | Isotope abundance weighted mean | base, record, stats |
| SIM-CH-03 | Photon energy and threshold response | base, record, plot |
| SIM-CH-05 | Orbital probability surfaces | base, record, volume |
| SIM-CH-06 | Orbital occupancy rules | base, record, rules |
| SIM-CH-07 | Tabulated periodic properties | base, record, plot |
| SIM-CH-08 | Ionic structures and qualitative properties | base, record, bench, particles |
| SIM-CH-09 | Electron-domain geometry | base, record, rules, volume |
| SIM-CH-10 | Intermolecular attraction and property comparisons | base, record, bench, plot |
| SIM-CH-11 | Delocalized electrons in a metal | base, record, particles |
| SIM-CH-12 | Valence-bond hybrid orbital geometry | base, record, volume |
| SIM-CH-13 | Molecular orbital occupancy | base, record, rules, canvas |
| SIM-CH-14 | Cubic lattice occupancy | base, record, volume |
| SIM-CH-16 | Vapour-pressure curves and boiling condition | base, record, plot |
| SIM-CH-17 | Collision probability and reaction-rate trends | base, record, rng, particles, clock |
| SIM-CH-20 | Molecular graphs and systematic names | base, record, rules, volume |
| SIM-CH-21 | Scripted qualitative organic transformations | base, record, bench |
| SIM-M12-09 | Symbolic differentiation on bounded expressions | base, record, rules, plot |
| SIM-M12-12 | Derivatives of time-varying quantities | base, record, plot |
| SIM-M12-17 | Integral accumulation in applied contexts | base, record, plot |
| SIM-M12-21 | Sampling designs on a finite population | base, record, rng, stats, plot |
| SIM-M12-24 | Constrained multivariable optimization | base, record, solver, canvas |
| SIM-M12-25 | Proportional relationships and relative changes | base, record, plot |
| SIM-M12-30 | Piecewise tax schedule | base, record, rules |
| SIM-PH12-01 | Round-trip travel time | base, record, clock, plot |
| SIM-PH12-03 | Centre of mass and support polygon | base, record, canvas |
| SIM-PH12-06 | Angular displacement and velocity | base, record, clock, plot |
| SIM-PH12-07 | Rotational inertia and torque | base, record, canvas, vector, clock |
| SIM-PH12-10 | Inverse-square gravitation | base, record, plot |
| SIM-PH12-13 | Density from mass and volume | base, record, instruments, canvas |
| SIM-PH12-14 | Transmission of pressure in a hydraulic system | base, record, canvas, instruments |
| SIM-PH12-19 | Steady volume flow through a varying section | base, record, canvas, particles |
| SIM-PH12-20 | Qualitative pressure relief | base, record, canvas |
| SIM-PH12-21 | Schematic magnetic field superposition | base, record, canvas, vector |
| SIM-PH12-22 | Current-dependent magnetic field | base, record, canvas, vector |
| SIM-PH12-25 | Ideal transformer ratios | base, record, plot |
| SIM-PH12-26 | Electromechanical conversion | base, record, canvas, clock, plot |
| SIM-PH12-27 | Switching sequence in a relay | base, record, clock, canvas |
| SIM-PH12-28 | Semiconductor carrier populations | base, record, particles |
| SIM-PH12-30 | Time-dependent rectifier and capacitor response | base, record, circuit, clock, plot |
| SIM-CH12-01 | Acid-base classification by reaction context | base, record, rules |
| SIM-CH12-03 | Weak acid and base equilibrium | base, record, solver, plot |
| SIM-CH12-04 | Buffer mass and charge balance | base, record, solver, plot |
| SIM-CH12-05 | Salt hydrolysis equilibria | base, record, rules, solver |
| SIM-CH12-07 | Neutralization and aqueous speciation | base, record, solver, plot, instruments |
| SIM-CH12-08 | Mass and charge conservation | base, record, rules, solver |
| SIM-CH12-09 | Qualitative solution conductivity | base, record, bench, instruments |
| SIM-CH12-10 | Electrode product prediction | base, record, bench, rules |
| SIM-CH12-13 | Industrial electrolysis process diagrams | base, record, canvas |
| SIM-CH12-17 | Cell reaction and energy accounting | base, record, canvas, plot |
| SIM-CH12-18 | Qualitative corrosion and protection | base, record, plot |
| SIM-CH12-20 | Virtual gas-solubility observation | base, record, bench |
| SIM-CH12-21 | Industrial process sequence and observations | base, record, bench |
| SIM-CH12-23 | Industrial material-flow accounting | base, record, canvas |
| SIM-CH12-24 | Soap formation and property observations | base, record, bench |
| SIM-CH12-25 | Fermentation and separation as qualitative stages | base, record, bench, plot |
| SIM-CH12-26 | Manufacturing process stages | base, record, canvas |
| SIM-CH12-27 | Nutrient reservoirs and transfers | base, record, canvas, plot |
| SIM-CH12-28 | Stochastic chain growth | base, record, rng, particles |
| SIM-CH12-29 | Condensation polymer formation | base, record, bench, particles |
| SIM-CH12-30 | Polymer structures and qualitative properties | base, record, volume |
| SIM-CH12-31 | Qualitative atmospheric energy balance | base, record, plot |
| SIM-CH12-32 | Dissolved oxygen and biological oxygen demand | base, record, plot |
| SIM-CH12-33 | Atmospheric reaction pathways | base, record, plot |
| SIM-CH12-34 | Stoichiometric atom economy | base, record, rules |

A shared plot and recorder support investigations across all three subjects. Vector arithmetic and seeded randomness each cost about one day. Orbit integration has few users and requires convergence tests. Interactive 3D and circuit solving each cost six days before scene or device validation. A transient nonlinear circuit needs additional device and time-step work beyond a DC solver. Defer these until an approved investigation requires them.
