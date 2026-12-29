# Applied science and everyday decisions · ACT-111–115

This is phase 1 of the current expansion. [Materials and environmental science](environment.md) was implemented first. The five activities below share one learning path. Open Explore to manipulate a model, then Experiment to compare two observations. Each includes a prediction, a challenge and Orbit practice. Textbook anchors follow the [candidate inventory](../curriculum/consolidated/candidate-inventory.json). Numerical examples are teaching choices and independent subject review remains pending.

| Lab | Textbook anchor | Reproducible comparison |
| --- | --- | --- |
| Household Electricity | Physics 11 §6.7, Activities 6.13–6.14 and 6.20 | Four 10 W lamps for five hours a day consume 6 kWh over 30 days. At 60 W per lamp this rises to 36 kWh. On the separate resistor exercise, yellow, violet, red and gold indicate 4,700 Ω ±5%. |
| Nuclear Reactions | Physics 11 §7.4, Activity 7.9 | Capture combines one proton and one neutron. Breakup reverses the sign of Q. Both reactions conserve two nucleons and one unit of positive charge. |
| Radiation Protection | Physics 11 §7.5, pp. 323–332 | At distance 2 with one layer the virtual detector expects 32 counts per step. Doubling distance gives 8 per step. Holding the geometry fixed and doubling observation time doubles the total count. |
| Tax Calculator | Mathematics 12 §5.4, Activity 5.25 and §5.4.2 | With a 1,000 birr deduction and gross pay of 8,000 birr, the taxable slices are 2,000, 3,000 and 2,000. At the fictional rates of 0%, 10% and 20%, tax totals 700 birr. Add one birr at the next threshold to see how a marginal rate works. |
| Atom Economy | Chemistry 12 §§5.4.1–5.4.2, Activities 5.14–5.15 and p. 279 | For the carbon monoxide route, 244 g of stoichiometric reactants yield at most 112 g of iron. At 80% recovery, 89.6 g are collected. Compare the hydrogen route, then test a reaction with a single product. |

## Model boundaries

- The lamp comparison assumes equal nominal light output, fixed power and a fictional flat energy price. The resistor represents a separate four-band component.
- The reversible reaction uses a rounded mass difference of 0.002388 u and 931.5 MeV per atomic mass unit times the speed of light squared. The resulting Q is approximately 2.224 MeV per capture. See the [Texas A&M nuclear physics example](https://sibor.physics.tamu.edu/wp-content/uploads/sites/15/2021/04/lecture13-chapter12_new.pdf#page=26). The animation shows one event. Q alone does not determine the threshold photon energy.
- The detector illustrates [time, distance and shielding](https://www.epa.gov/radiation/protecting-yourself-radiation) using a point source, relative distances and ideal half-value layers. It models expected photon counts without scattering, background or dose conversion. It cannot assess real-world protection.
- All tax rates and thresholds are invented for arithmetic practice. The purchase is entered before indirect tax. The calculator omits actual legal rules.
- The four atom economy examples use rounded molar masses and balanced stoichiometry. The simplified model assumes full conversion and represents yield as recovery of the target. It separates uncollected product from other reaction products. The metric excludes energy consumption, solvents and upstream processes.

[Calculations](../../src/simulations/applied/models.ts) · [Model tests](../../src/simulations/applied/models.test.ts) · [Mobile comparisons](../../e2e/workshop.spec.ts)
