# Textbook exploration review

I screened the [30 activities](../../src/simulations/catalogue.ts) against the [scientific review](../testing/scientific-review.md) and the [additional investigations](refinement.md). I prioritized activities where a student could see one answer but could not construct a second example, compare methods or reverse the calculation. I then checked the relevant lessons in the local Grade 11 books. Page numbers refer to printed pages. This is a targeted review of seven activities. The [Phase 1 review](phase-one.md) follows up on the remaining 23 entries.

The additions extend the [original requirements](../requirements/srs.md). A missing textbook exercise does not by itself imply that an earlier acceptance test failed. Existing guided observations remain available. Try the following in Explore.

## Probability Experiments · ACT-08

Grade 11 Mathematics §§8.5–8.7, pp. 440–463, especially Activity 8.11, asks learners to describe sample spaces and combine events. Choosing one winning set left the overlap invisible.

1. Start with **Die · at least 4**. Add one trial, then ten. Choose winning outcomes and edit B to include 2, 4 and 6.
2. Predict the union before choosing **A or B**. The two sets each contain three outcomes. Since 4 and 6 belong to both, there are four distinct matches. **A and B** gives two. Given B, two out of three also belong to A. The conditional probability is undefined when B is empty.
3. Replay the same ordered observations while changing the event. Compare the running proportion with the theoretical line. A different seed creates another sample. Repeating a batch with the same settings reproduces it.
4. Compare two blue draws from three blue and two red balls. Without replacement there are 6 favorable ordered pairs out of 20. With replacement there are 9 out of 25. Individual balls remain distinct. The replacement comparison and conditional readout extend the addition exercise.

The 11 presets use equally likely elementary outcomes. Trials are independent across experiments. Draws inside a without-replacement pair are dependent. A run holds up to 1,000 trials. [See the event editor and replay](../design/event-overlap.png).

## Matrix Studio · ACT-22

Grade 11 Mathematics §§3.2–3.7, pp. 137–192 and §§4.1–4.6, pp. 209–235 include rectangular products, row operations, equivalent systems, minors and inverses. The original two-dimensional map could only illustrate a subset.

- Open the **matrix workbench** and choose **Rectangular product**. Multiplying a 2 × 3 matrix by a 3 × 2 matrix gives two rows (4, 7) and (13, 16). Swap factors to see why the result now has three rows and three columns.
- Choose **Explore cofactors** and inspect the first row of the matrix from §4.2, Example 1, p. 212. The contributions are 5, 0 and −3. Switch to **Inverse** and verify the product with the original matrix. Try making two rows identical.
- For Exercise 3.13 and Activity 3.17, p. 174, try **Reduce to inverse**. Subtract three times row 1 from row 2. Scale row 2 by −0.5, then subtract twice row 2 from row 1. The left half is now the identity and the right half is the inverse. Undo a step and try a different route.
- **Three unknowns** gives (1, 2, 3). Compare Cramer's rule with row reduction. Change a row to create a dependent or inconsistent system. Use **Map current A** to send a compatible 2 × 2 matrix back to the geometric view.

Entries are limited to ±99 with two decimal places. Matrix dimensions are two or three rows and up to three columns, with a fourth column for augmented row work. The map accepts ±10. Manual row work supports 30 steps. Changing dimensions can truncate entries. Editing A or changing operations starts a new row sequence. Displayed reductions use rounded floating-point values. [See the cofactor view](../design/matrix-workbench.png).

## Five more gaps and checks

| Activity | Lesson and earlier limitation | Try this in the revised lab |
| --- | --- | --- |
| Planar Vectors · ACT-04 | Mathematics §5.3.1, Activity 5.7, pp. 274–275. Adding arrows did not explain scalar products. | Choose **Right angle**. Vectors (4, 2) and (−2, 4) have zero dot product and zero projection. Reverse one along the other to get a negative dot product. A zero vector has no direction. |
| Distribution & Spread · ACT-06 | Mathematics §7.3, Definition 7.8, p. 369 and §7.4 from p. 371. A histogram alone omitted the frequency polygon and competing measures of center. | Follow the class midpoints, then move an extreme value. Compare mean and median. Repeated values tied for the highest frequency all appear as modes. Distinct values give no mode. |
| Linear Systems · ACT-23 | Mathematics §3.6, p. 188. A crossing alone did not show equivalent equation steps. | Compare substitution, elimination and the augmented matrix. **Match slopes** leaves incompatible intercepts. **Match lines** gives infinitely many solutions. |
| Friction Track · ACT-24 | Physics §4.2, Table 4.1 near p. 116. A single force reading obscured the transition from rest to sliding. | Compare wood on wood at rest and sliding. For 5 kg on a horizontal surface, the normal force is 49 N. Static friction can reach 20.58 N. Sliding friction is 14.7 N. The presets use the table because Example 4.3 gives inconsistent kinetic coefficients. |
| Isotope Mixer · ACT-28 | Chemistry §1.4.2, Example 1.2 and Exercise 1.3, questions 3–4. A silver mixture alone omitted the reverse problem. | Select boron and **Target 10.811 u**. Calculate (11.009 − 10.811) / (11.009 − 10.013) to obtain about 19.88% boron-10. Compare with lithium and silver. The 100 dots round to whole percentages. The mean uses the entered percentage. |

## Finding an experiment

Switch between [gallery](../design/exploration-gallery.png) and [compact list](../design/exploration-compact.png). Organize by activity, subject or grade, or sort alphabetically. Search and filters work across both layouts. A shared investigation appears once. Each preview depicts its own activity and animates on hover, focus or touch-device entry into view. Reduced motion keeps the diagrams still.

The [browser tests](../../e2e/exploration.spec.ts) cover catalogue navigation, event recording, matrix editing, mobile layouts and selected textbook cases. Model checks include [probability](../../src/simulations/probability/exploration.test.ts) and [matrix calculations](../../src/simulations/investigations/matrices.test.ts). Student evaluation remains deferred.
