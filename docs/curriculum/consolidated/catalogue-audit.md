# Catalogue import audit

The team supplied two AI-assisted working catalogues dated December 2026. Grade 11 is v0.1. Grade 12 v0.1 combines three separately prepared subject analyses and includes subsequent merge edits. Its compilers report that physics and chemistry source sessions lacked the Grade 11 catalogue and the merge did not reread those books. Treat book references as leads and implementation fields as engineering proposals. The six registered PDFs remain authoritative.

| Original repository path | SHA-256 |
| --- | --- |
| references/catalogues/Simulation_Topic_Catalogue_Grade11.md | 8abec35810d954b4178107789a89db8a5699cbfc032357b027938cfc0a6fe514 |
| references/catalogues/Simulation_Topic_Catalogue_Grade12_Mathematics_Physics_Chemistry.md | 29a6d2f32d3d7241896ba5345351cd9e2b7b1f9e6afe1940c561ca46a57e3177 |

| Grade | Mathematics | Physics | Chemistry | Entries | P0 / P1 / P2 / P3 |
| --- | ---: | ---: | ---: | ---: | --- |
| 11 | 27 | 24 | 21 | 72 | 6 / 42 / 21 / 3 |
| 12 | 30 | 35 | 34 | 99 | 4 / 50 / 37 / 8 |

All index rows match entry headings and original priority, effort and archetype fields. The 171 unique IDs match the stated totals. Explicit candidate ID tokens throughout both originals resolve. The Links fields yield 89 directed cross-grade references. ID resolution checks identity only. Informal topic links, catalogue merge notes and collection-wide analysis remain in the originals. A teaching connection carries no automatic implementation dependency.

## How to read the inventory

Run `python3 scripts/import_catalogues.py --check` from the repository root to compare the committed-format inventory with the source files. Omitting the flag regenerates the inventory. Use a Draft 7 validator with [the inventory schema](../../../schemas/curriculum/candidate-inventory.schema.json). Each proposal field is a one-based line in the checksum-identified source file. Read its bold field label on that line, including inline labels. The Simulate / show line contains the proposed interactions and outputs. Combined Concept / expected outcome lines serve both fields. Nine entries have no separately labelled educational purpose and carry null. The full Book refs field preserves evidence, activities, page ranges and exceptions when simple token lists omit shorthand. No independent curriculum finding is inferred from a proposal.

## Textbook reconciliation and limits

| Book | Catalogue / manifest PDF pages | Convention and risk |
| --- | --- | --- |
| Grade 11 mathematics | 480 / 494 | Printed labels by default. Source OCR missed headings and activities. The local book has eight units. See [corrected assignments](verification-results.md) for reviewed candidates. |
| Grade 11 physics | 338 / 338 | Printed labels by default. Reported damaged text layer and OCR. Inspect equations and figures. |
| Grade 11 chemistry | about 343 / 342 | Printed labels by default. About 75 pages reportedly needed OCR. Verify experiments and KW hits. |
| Grade 12 mathematics | 426 / 426 | PDF positions by default with some explicit printed labels. Reported offset changes within book. |
| Grade 12 physics | 186 / 186 | Printed labels by default. Reported full text-layer review, variable constants, figure placeholders and suspect worked answers. |
| Grade 12 chemistry | 298 / 298 | Printed labels by default. Unit 1 reportedly read in full. Units 2–5 had partial page reads and full-text searches. Several tables are images. |

The inventory preserves all original references. The subsequent [chemistry review](../grade-12/chemistry/extraction-report.md) checked the Grade 12 chemistry offset against every numbered footer. Matching page counts do not establish matching editions. The manifest records first publication in 2023 and leaves named editions unknown. The Grade 12 chemistry catalogue also reports a “Teacher Guide” imprint inconsistency. Track claims are pending review. Grade 11 mathematics track values follow the catalogue’s unit mapping. Other books have unknown applicability. Keyword hits are approximate, often described as within two pages. The inventory covers proposed opportunities and cannot establish exhaustive curriculum coverage.
