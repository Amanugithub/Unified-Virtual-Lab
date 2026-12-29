# Materials and environmental science · ACT-106–110

Phase 3 of this candidate batch was implemented first. The five Grade 12 chemistry labs form one path. Open Explore to manipulate a model or Experiment to record a pair of controlled trials. Each supports Orbit practice, prediction checks, a challenge, comparisons and downloadable reports. The [register](additions.md) maps the labs to the candidate inventory. Textbook anchors below come from that inventory. Numerical assumptions and challenges are original illustrations. Independent subject review remains pending.

| Lab and anchor | Reproducible comparison |
| --- | --- |
| Condensation Polymerization · §4.2, pp. 220–223, Experiment 4.1 | Connect all twelve molecules. Eleven links release eleven water molecules. Switch from nylon 6,6 to PET and compare repeat masses of 226 and 192 g/mol. |
| Polymer Engineering · §§4.1, 4.3, pp. 214–215, 224–232 | At pull 64, branching 40 and heating 40, the cross-link index change from 0 to 40 reduces strain from 25% to 10%. Release the jaw and observe recovery. |
| Nutrient Cycles · §§3.3.3, 5.1.2, Activities 3.6 and 5.3 | Start with 100 kg N/ha of ammonium, rainfall 30 and 50% cover. After 14 days, runoff and leaching together account for 26.2533 kg N/ha. Repeat with full cover. |
| Greenhouse Effect · §5.3, Activities 5.11–5.12 and Table 5.2 | At 1360 W/m², 30% reflection and 78% infrared absorption the surface reaches 288.011 K. Direct and atmospheric emission to space total 238 W/m². Switch to Mix gases and compare successive increments of optical depth. |
| Atmospheric Chemistry · §§5.1.1, 5.2.1, Activity 5.6 and Exercise 5.2 | Rain starts at pH 5.6. After six steps with the default oxide loads, pH is 4.98798. For each light-driven scenario set UV to zero. Smog stays at zero and the protective ozone layer stays at 100%. |

## Model limits

- Each polymer chain starts with one diacid. Alternating partners come from a finite feed of six molecules of each type. Each diacid condensation removes 18 g/mol of water. The remaining end groups explain the difference between a finite chain and six ideal repeat units.
- The reversible stretch model uses a dimensionless stiffness that increases with cross-linking and decreases with branching and heating. Its parameters are illustrative. It excludes permanent flow and fracture.
- A tagged nitrogen pulse moves through organic matter, ammonium, nitrate and plants. Daily fractions transfer mass to runoff, groundwater and air. Only nitrate is available for uptake or transport in water. There are no further external inputs. This is a mass balance over a simplified part of the nitrogen cycle.
- The one-layer radiation model balances the global mean solar input against outgoing infrared. The atmosphere emits equally up and down. The optional gas model multiplies transmissions using user-assigned optical depths. It has no calibration to atmospheric mixing ratios, spectral bands, feedbacks or weather. Animation moves between equilibria.
- Rain acidity assumes a fixed background and ideal strong-acid equivalents. Conversion follows an illustrative exponential curve. Smog and ozone indices show separate simplified responses to light and precursors. Their scales have no exposure or forecasting interpretation.

[Models](../../src/simulations/environment/models.ts) · [Conservation and boundary tests](../../src/simulations/environment/models.test.ts) · [Browser checks](../../e2e/environment.spec.ts)
