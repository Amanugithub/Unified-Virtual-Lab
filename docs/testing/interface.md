# TASK-019 · Interface and accessibility verification

Tested 17 December 2026 on Linux with Node 24.22.2. The production build used the TASK-019 working tree based on main `dad117d`. The [SRS](../requirements/srs.md) defines the evaluation profiles. This pass covers AC-05, AC-09 and AC-13 and parts of NFR-05 and NFR-06.

## Repeatable checks

Run `npm run check` then `npm run test:e2e`. The build, formatting, lint and type checks passed. All 43 unit and component cases and 96 browser cases passed. Playwright used Chromium 160.0.8195.19 and Firefox 162.0.

| Check | Expected and observed |
| --- | --- |
| [Keyboard workflows](../../e2e/keyboard.spec.ts) | After opening each Experiment URL, Tab and Shift+Tab reach the required controls with visible focus styling. Enter activates them. End seeks to the last sample. All 14 guides in each browser accepted the required evidence, returned focus to the instruction on step changes and focused the completion message. |
| [Trial comparison](../../e2e/compare.spec.ts) | At 360 × 800 with touch emulation and 683 × 384 with keyboard input, all 14 labs accepted two captures separated by a slider edit. Both browsers displayed the differences within the page width. Returning to All trials preserved the rows. |
| Selection and clearing | Identical trials gave an explicit match message. Selecting a third trial revealed changed readings. Clearing the table closed comparison and put focus on the observations heading. |
| [Reduced motion](../../e2e/motion.spec.ts) | Recording feedback and keyboard replay checks passed. The comparison tests also ran with reduced motion. |

## Additional local checks

- **Zoom.** In an isolated X11 display, set the browser content area to 1366 × 768. Use native browser zoom to reach 200% and confirm 683 × 384 CSS pixels and a device pixel ratio of 2. In Firefox 162 and Brave using Chromium 155.0.8059.80, open each Explore route, record, edit the first slider, record again and select Compare trials. All 28 cases fit horizontally. The separate 683-pixel Playwright test is a reflow regression check.
- **Accessibility scan.** A temporary axe-core 4.10.3 check in Chromium covered the catalogue, all 14 Experiment pages and the three reference comparisons. It found a keyboard-inaccessible scroll region in Probability Experiments. Both frequency tables now have labelled, focusable regions. A second scan reported no automated WCAG 2.0/2.1 A or AA violations. Some contrast checks remained indeterminate.
- **Contrast.** Sampled rendered text against the background with text hidden at 360 and 1366 CSS pixels. The lowest sampled contrast was 5.62 to 1 in the catalogue and 5.43 to 1 in reference comparisons, above 4.5 to 1. This sample excludes disabled controls, browser-native form text and unvisited states.
- **Assistive technology.** At 200% zoom, use the Linux AT-SPI interface in Firefox to locate controls by accessible name and move focus. Activate them with Enter or Space. Record two presets, compare and filter differences for Free Fall (4.9 and 19.6 m), Secants & Tangents (left and right) and pH & Indicators (25 and 37 °C neutral). All three exposed the named comparison table, selectors and checkbox. Chromium’s browser accessibility tree also exposed those names. Direct AT-SPI activation without first moving focus did not reliably apply a preset in Firefox. Brave did not expose the document through the isolated AT-SPI session.

## Remaining validation

A human screen-reader walkthrough should check spoken instructions, invalid input announcements, recorded values, the two trial headings and the focus returned after clearing. Repeat on representative school hardware and a physical touch device. The automated checks do not establish classroom usability.
