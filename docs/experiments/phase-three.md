# Phase 3 · Platform experience

## Find an investigation

The [library](../design/phase-three/library.png) keeps subject, grade, activity, alphabetical ordering and compact display controls. Use the star on a card or inside a workspace to add a favorite. The Favorites view lists starred labs. Recently visited shows the last lab used first, without duplicate entries when switching modes. Use the shared search and filters to narrow either view.

The [original 12 learning paths](../design/phase-three/paths.png) plus [three paths for ACT-61–75](frontier.md) and [three for ACT-76–90](workshop.md) organize all 90 labs into sequences of five. Choose a question and open a step to enter Experiment. Use the next lab link to move forward or return to the path to review completed steps. Each step uses the existing completion rules of its guided experiment. Opening a lab alone does not earn credit. These are suggested teaching sequences, and students may start at any step.

## Investigate

Activate the [question mark](../design/phase-three/help.png) beside a parameter to learn what changes and what to watch. Press Escape, tap elsewhere or activate the same button to close the explanation. Controls remain editable. The [field descriptions](../../src/framework/parameterHelp.ts) use activity and parameter identifiers. The [coverage test](../../src/app/platform.test.ts) checks every registered field and the path membership of every lab.

[Ball Trajectory](../design/phase-three/arc.png) uses a shared scale in metres, a light grid, compact tick labels and a moving trail. The orange ball marks the current position. The dashed curve is the predicted path. Height graph switches to time on the horizontal axis. The preset angle is rounded for display. The model and guided checks still use the original values.

## Record and review

1. Add an optional trial note before selecting Record observation. The note is copied to that trial and the entry box clears.
2. Record a second setup. In [Compare trials](../design/phase-three/compare.png), choose a pair and select Differences only to isolate changes. Numeric changes use the second displayed value minus the first. Labels and unavailable values have no numeric difference.
3. Write a conclusion explaining the results. The selected comparison is shown in the report controls. A fresh comparison defaults to the latest two trials.
4. Select Download report. The [standalone HTML document](../design/phase-three/example-report.html) contains the lab objective, prompts, conclusion, selected comparison, all recorded observations, model limits and source. See the [mobile layout](../design/phase-three/report.png). Open the file offline or use the browser print dialog to print or save a PDF. The file contains displayed data and notes, so avoid entering personal information on a shared device.

## Session boundaries

- Settings, visits, trial notes, conclusions, observations and learning progress stay in the current tab's memory. Reset keeps the observations. Clear table removes observations and the conclusion for that lab. Refresh or End session clears the session.
- Starring a lab writes only its catalogue ID to the browser's local favorites list. Anyone using the same browser profile can see those IDs. Remove the last star to remove the storage entry. If storage is unavailable, favorites stay in memory and a notice appears.
- Reports are generated locally on explicit request. The browser saves the file outside the app. Clearing a session cannot delete downloads.

The [platform checks](../../e2e/platform.spec.ts) cover keyboard and small-screen help, favorite retention, recent visits, navigation, comparisons, notes and report downloads. Browser checks complement the [existing flight tests](../testing/ball-trajectory.md). Classroom evaluation remains deferred.
