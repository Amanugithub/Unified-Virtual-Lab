# Industrial chemistry · ACT-116–120

This path completes the expansion alongside [applied science](applied.md) and [materials and environmental science](environment.md). Use Explore to change a model, then Experiment to record the two guided trials. Each lab includes a challenge and Orbit practice. The [register](additions.md) maps five investigations to seven candidates. Textbook anchors come from the [candidate inventory](../curriculum/consolidated/candidate-inventory.json). Numerical examples and approximations are classroom choices. Independent subject review remains pending.

| Investigation | Student book anchor | Comparison |
| --- | --- | --- |
| Industrial Equilibrium | Chemistry 11 §§5.2.4–5.2.7 and Chemistry 12 §§3.3.1, 3.3.4 | Start with 2 mol nitrogen and 6 mol hydrogen in 2 L with equilibrium constant 1. The model gives 2.17153 mol ammonia. Expand to 4 L. Switch to the Contact equation and try Product rich to reverse the shift. |
| Industrial Electrolysis | Chemistry 12 §2.4 and §3.3.7, Activities 2.7 and 3.11 | Compare 6 and 12 mol of electrons at 90% current efficiency. Aluminium output rises from 48.6 to 97.2 g. Switch to the membrane diagram to compare half-reactions. |
| Ammonia Fountain | Chemistry 12 §3.3.1, Experiment 3.2, pp. 149–151 | At model time 6, the sealed reference chamber is 58.4087% full. Open the vent. Dissolution continues but pressure equals the outside pressure and the fountain stops. |
| Solvay Process | Chemistry 12 §3.3.6, Activity 3.10 | With 8 mol limestone, increasing salt from 12 to 24 mol takes soda ash from 636 to 848 g. Further salt no longer raises output. Compare fresh ammonia demand with and without recovery. |
| Materials Manufacturing | Chemistry 12 §§3.4.1–3.4.3, Activities 3.13–3.16 | With 100 kg initial feed, 25% recycled glass and 95% acceptance, 85.7725 kg passes inspection. Follow the drying stage in ceramics and compare the mass increase when gypsum enters cement finishing. |

## Model boundaries

- **Equilibrium.** Bisection finds the signed extent for which the concentration quotient equals the chosen constant. The search stays inside the bounds imposed by nonnegative amounts. The initial, change and equilibrium rows give concentrations in mol/L. The graph compares amounts. The model omits kinetics and plant recycle streams.
- **Electrolysis.** Productive charge determines product mass. Total charge determines electrical work. The aluminium model assumes a carbon anode with carbon dioxide as the sole anode product. The brine model uses a selective membrane. Both are schematic balances with excess feed.
- **Fountain.** An illustrative exponential response removes soluble gas. Water volume approaches the volume allowed by the remaining gas and liquid head. A vent maintains ambient pressure. Model time is dimensionless and indicator colour is qualitative. This activity focuses on the fountain demonstration and excludes ammonia preparation.
- **Solvay.** The limiting feed sets the steady-state reaction extent. Carbon dioxide from bicarbonate decomposition returns to carbonation. Makeup ammonia replaces losses. The diagram tracks the principal streams and omits impurities, energy use and separations.
- **Manufacturing.** The initial glass mix contains 70% silica, 20% calcium carbonate and 10% sodium carbonate by mass before recycled glass replaces part of it. Ceramic feed loses 20% water. Cement feed contains 75% calcium carbonate and receives gypsum relative to the clinker mass. The final balance includes rejected material. Carbon dioxide is limited to carbonate decomposition.

[Calculations](../../src/simulations/industrial/models.ts) · [Conservation checks](../../src/simulations/industrial/models.test.ts) · [Mobile scenarios](../../e2e/industrial.spec.ts)
