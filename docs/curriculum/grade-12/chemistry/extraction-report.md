# Grade 12 chemistry evidence and scientific checks

## Review boundary

The registered 298-page local PDF matched its manifest SHA-256. Full-page text extraction included the previously missed page endings. Front matter occupies PDF 1–8, including contents on 5–8. All 287 body footers were checked programmatically against their printed numbers. For this file, printed 1–287 map to PDF 9–295. The final three positions yielded no text. Use this offset only with the matching file hash.

Section titles are normalized from the contents and body. The index uses numbered heading starts. It excludes unnumbered prompts and individual review questions. Selected page images were inspected directly, including Chart 1.1, Tables 2.2 and 2.3, Example 2.8 and the PVC calculation. The review establishes book-wide placement and selected scientific checks. Full independent validation of every figure, dataset, exercise and proposed model remains open. Human review is pending.

| Unit | Printed / PDF | Activities | Experiments | Worked examples | Exercises |
| --- | --- | ---: | ---: | ---: | ---: |
| 1. Acid–base equilibria | 1–55 / 9–63 | 10 | 1 | 10 | 10 |
| 2. Electrochemistry | 56–134 / 64–142 | 13 | 4 | 11 | 13 |
| 3. Industrial chemistry | 135–212 / 143–220 | 23 | 7 | 1 | 12 |
| 4. Polymers | 213–239 / 221–247 | 7 | 1 | 4 | 3 |
| 5. Environmental chemistry | 240–287 / 248–295 | 15 | 0 | 0 | 4 |
| Total | 287 numbered pages | 68 | 13 | 26 | 42 |

## SIM-CH12-02 · pH and indicator transitions

**Source evidence.** Section 1.2.1 gives water ion products of 1.0 × 10⁻¹⁴ at 25 °C and 2.5 × 10⁻¹⁴ at 37 °C (printed 15 / PDF 23). Activity 1.5 uses litmus observations (20 / 28). Section 1.5.1 explains indicator equilibrium (42 / 50). Table 1.5 (43 / 51) provides the following transition ranges. Use the page as well as the label for the two examples numbered 1.10 at 43 / 51 and 45 / 53.

| Indicator | Low-pH colour | Transition pH | High-pH colour |
| --- | --- | --- | --- |
| Methyl violet | Yellow | 0.0–1.6 | Violet |
| Methyl orange | Red | 3.2–4.4 | Yellow |
| Bromcresol green | Yellow | 3.8–5.4 | Blue |
| Methyl red | Red | 4.8–6.0 | Yellow |
| Litmus | Red | 5.0–8.0 | Blue |
| Phenolphthalein | Colourless | 8.2–10.0 | Pink |

**Model interpretation.** Use the book’s dilute aqueous approximation with concentrations expressed numerically in mol/L. With h = [H₃O⁺] and w = Kw, compute [OH⁻] = w/h, pH = −log₁₀(h), pKw = −log₁₀(w) and pOH = pKw − pH. Classify neutrality by equal ion concentrations, giving pH = pKw/2. A fixed neutral pH of 7 fails at 37 °C. Use full precision for classification. Reject zero, negative and nonfinite concentrations. Restrict temperature selection to the two source values. The book supplies one set of indicator intervals. Applying these unchanged at 37 °C would be an approximation.

**Proposed investigation.** Predict whether neutral water must always have pH 7. Compare equal ion concentrations at both temperatures, record the resulting pH and pOH, then compare two indicators at the same pH at 25 °C. Report the transition interval in words alongside colour. Treat intermediate shades as schematic. An indicator alone cannot determine an exact pH.

| Reference or independent case | Recomputed expectation |
| --- | --- |
| Example 1.3, printed 17 / PDF 25, h = 3.0 × 10⁻⁴ at 25 °C | Hydroxide ≈ 3.33 × 10⁻¹¹ mol/L, acidic. |
| Example 1.4a, 21 / 29, h = 5.0 × 10⁻³ at 25 °C | pH ≈ 2.301, pOH ≈ 11.699. |
| Example 1.4b, 21 / 29, pH 7.40 | The printed hydroxide value 2.51 × 10⁻⁷ mol/L uses 25 °C. At 37 °C the same pH gives about 6.28 × 10⁻⁷ mol/L under this model. |
| Equal concentrations at 37 °C | Both ≈ 1.581 × 10⁻⁷ mol/L, neutral pH ≈ 6.801. |
| Example 1.10, 43 / 51, h = 3.6 × 10⁻⁵ | pH ≈ 4.444. The value lies within the bromcresol green interval and just above the methyl orange interval. |

For displayed reference values allow half a unit of the last displayed digit. Independently check that the ion product is invariant and that pH + pOH equals pKw. Include both endpoints of each indicator interval as boundary cases.

## Cross-unit discrepancies and reserve investigations

Each page pair gives printed / PDF positions. Page findings and scientific interpretation are separated so a future reviewer can reproduce each decision.

| Source | Observed issue | Scientific or engineering treatment |
| --- | --- | --- |
| 1, 9 / 17 and 40–41 / 48–49 | Chart 1.1 puts ammonium among weak acids. The prose calls the conjugate acid strong, then gives Ka = 5.6 × 10⁻¹⁰. | Treat ammonium as weak. Verify the thiocyanate constant independently before using Activity 1.9 for marking. |
| 1, 35 / 43 | Table 1.4 gives pH 4.8 for 1.28 × 10⁻⁵ M HCl. | The dilute strong-acid calculation gives 4.893, or 4.9 to one decimal. |
| 2, 72 / 80 and 103 / 111 | Discharge order and standard potentials are image tables. | Inspect the relevant rows before use. The zinc and copper reductions read −0.76 and +0.34 V, giving 1.10 V under standard conditions. |
| 2, 85 / 93 | Example 2.5 compares equal charge through two cells. | Using the printed equivalent masses, 0.108 × 31.75 / 108 = 0.03175 g copper, matching 0.032 g rounded. This is a useful reserve case for SIM-CH12-11 assuming ideal efficiency. |
| 2, 112 / 120 | Example 2.8’s page image shows Sn⁺ in the oxidation half-reaction while the overall reaction uses Sn²⁺. | Charge balance requires Sn²⁺ for loss of two electrons. Using 0.58/0.0257 directly gives K ≈ 6.33 × 10⁹. Rounding the exponent to 22.6 first explains the printed 6.532 × 10⁹. |
| 2, 113–114 / 121–122 | Example 2.9 changes the gold charge in its potential label. Example 2.11 calls the concentration ratio K. | Use Au³⁺ consistently with the net reaction and table. In Example 2.11 use reaction quotient Q = 10⁻⁴. At 25 °C, 1.10 − (0.0592/2) log₁₀ Q = 1.2184 V, agreeing with 1.22 V. |
| 3, 191 / 199 | The page image shows C₁₂H₁₂O₁₁ and places water in the next equation. | Element conservation requires C₁₂H₂₂O₁₁ + H₂O → 2 C₆H₁₂O₆ for hydrolysis into the two sugar isomers. The following glucose conversion balances without the extra water. |
| 3, 201–202 / 209–210 | Experiment 3.7 points to 3.3 for the soap sample. | The relevant preceding activity is Experiment 3.6. |
| 4, 217–218 / 225–226 | The page image states both 63.5 and 62.5 g/mol for the vinyl chloride repeat unit. | The book’s rounded atomic masses give 2 × 12 + 3 × 1 + 35.5 = 62.5 g/mol. Neglecting end groups gives 133000 / 62.5 = 2128 units. |
| 4, 222 / 230 | The printed name places an amino group at carbon 2, while the displayed condensed formula has terminal groups. | The terminal arrangement corresponds to hexane-1,6-diamine. The page image confirms the naming discrepancy. |
| 5, 268–269 / 276–277 | Table 5.2 gives five percentages totaling 100.00 while nearby prose says up to 95%. | Keep the figures as a source-comparison exercise. A quantitative climate model needs a dated dataset with defined scope and denominator. |
| 5, 272–274 / 280–282 | Atom economy uses a desired product’s share of theoretical product mass. | For a balanced reaction use stoichiometric masses. The worked comparison gives 206 / 514 × 100 ≈ 40.08%. Distinguish theoretical atom economy from measured yield. |

## Remaining evidence needs

The 34 candidate mappings establish topic placement. Industrial yield predictions, corrosion rates, quantitative oxygen saturation and current atmospheric data require separately sourced inputs. The catalogue’s proposed animations and assessment keys remain unverified beyond the checks above. Record any later scientific source, licence, model limits and independent reviewer alongside the activity that uses it.
