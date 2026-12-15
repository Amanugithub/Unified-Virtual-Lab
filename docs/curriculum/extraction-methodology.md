# Extraction methodology

## Active workflow under DEC-013

Import catalogue headings and source fields with the [deterministic importer](../../scripts/import_catalogues.py). Check counts, identifiers, textbook mappings, index agreement and schema compliance. Preserve source files and review proposed merges and scores separately. For shortlisted cases follow the [verification plan](consolidated/verification-plan.md), checking the cited pages, equations, examples and activity scope against the registered file. Record printed labels independently of PDF positions. Track source errors and unverified extensions explicitly.

## Previous comprehensive inventory procedure

The full-book pilot was superseded before extraction began. The steps below remain guidance when capturing individual verified records.

1. Register the source and edition evidence in the manifest. Confirm SHA-256 before reusing prior extraction. A changed file requires a new source review.
2. Map units, sections and subsections against the body of the book and its contents page. Preserve hierarchy and source order.
3. Record concepts, laws, principles and learning outcomes against their sections.
4. Identify textbook activities, practical experiments and demonstrations. Paraphrase the task and link it to topics.
5. Capture mathematical relationships, equations, variables, units, assumptions and domains. Verify symbols, exponents and subscripts visually when text extraction is ambiguous.

Give each record a stable ID, textbook ID and one-based PDF page or range. Record the printed label independently, preserving Roman numerals or other labels as printed. Use null with a reason when unavailable. Mark each interpretation as inferred and explain its basis. Keep explicit source statements identifiable at field level in mixed records. Leave unknown values unresolved.

## Engineering and educational judgment in the original procedure

6. For each opportunity, cite inventory IDs, describe what a learner can vary and observe, and explain the educational value.
7. Compare opportunities across grades and subjects. Link overlapping topics and reusable models while retaining each original source record.
8. Prioritize candidates by learning value, curriculum coverage, feasibility, model reuse and verification effort. Record rationale and dependencies before proposing DEC-011.

## Review and coverage

Track reviewed page spans, skipped or unreadable material, open questions and reviewer in extraction-report.md. Have a second reader check sample records against the PDF, including both pagination systems. Validate JSON, unique IDs, references and page bounds. Describe coverage by inspected pages and claims. Limit conclusions to that reviewed material. Keep copyrighted originals and bulk extracted text local.
