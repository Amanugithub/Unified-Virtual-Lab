# TASK-008E–G · Design and readiness review

The [first concepts](catalogue/index.html), [interactive studies](round-2/index.html) and [illustrated catalogue](round-3/index.html) are historical design references. Their sample topics and calculations are outside the release specification. The team lead requested a professional, rounded design with fewer illustrations and minimal glow. Use the running shell as the current design reference.

## Mukera Labs

Use the original curious eyes mark with the rounded Mukera wordmark and mint Labs badge (option B). On narrow phones, show the eyes and Mukera with the full name available to screen readers. The eyes follow the pointer and blink. Touch input does not move the eyes and reduced motion keeps them still. Orbit remains the learning companion.

The header’s sun or moon button changes the theme without resetting the current lab. On first visit, the startup screen and app follow the device setting. An explicit choice is stored as `mukera.theme` in this browser and shared across tabs on the same origin. With storage blocked, the button still works for the open page. The choice is independent of student accounts. Existing favorites, sessions and offline downloads keep their original identifiers.

Use the shared palette in `src/theme.css` for surfaces, controls, labels, plot axes and grids. Keep scientific reference colors such as the pH scale independent of the theme. Standalone HTML reports follow the viewer’s device theme and print on white paper.

## E · Catalogue and workspace

The [featured lab card](featured-labs.png) cycles through Free Fall, pH & Indicators, Planar Vectors, Planetary Orbits, Molecule Builder and Conic Sections, followed by [six more scenes](featured-labs-2.png) for Buoyancy, Hydrogen Spectra, Triangle Solver, Circular Motion, Crystal Structures and Matrix Studio. Six further scenes cover Ball Trajectory, Titration Bench, Complex Plane, Magnetic Fields, Soap & Detergents and Probability Experiments. Show the title and a question directly on the scene. Keep “Featured lab” as the accessible region name. The browser remembers the last featured lab ID locally and advances on the next load. Returning from a lab or clearing filters keeps the selection. Without storage, the initial selection is random. Previous and next controls switch labs on demand so the question stays still while students read. Reduced motion keeps the illustrations and hides replay. Follow with a searchable [gallery](exploration-gallery.png) and [compact list](exploration-compact.png). Support grouping by activity, subject and grade, plus alphabetical ordering. Hide the feature during filtering to prevent nonmatching results. Give shared investigations one row with paired subject and grade labels. Keep search and filters when returning. Each investigation has a subject symbol and its own animated diagram. Keep the diagram static when reduced motion is preferred.

Open an investigation by stable ID. Keep Explore and Experiment together in the workspace header. Reserve the largest area for one scene. Place settings or guided steps alongside it, with readings and observations below. On narrow screens stack the panels. Keep the current objective visible in Experiment. Avoid asking learners to sign in. Preserve a path back to the catalogue and a recovery action for invalid links.

## F · Visual system

Use a warm off-white canvas, white surfaces, deep green ink, evergreen actions and a restrained blue, violet or amber accent paired with each subject name. Use a local sans serif, mixed case headings and tabular numerals for measurements. Align content on a centered column. Use 4, 8, 12, 16, 24 and 32 px spacing, rounded containers, soft borders and pill-shaped primary controls. Keep illustrative work in the feature and scientific scenes. Reserve strong colour for meaning or interaction. Show focus, selected and empty states explicitly. Use native inputs, links, buttons and dialog semantics. Make transitions optional under reduced motion.

## G · Readiness decision

Proceed to TASK-009 per the project lead's instruction. The [architecture](../architecture/README.md) supports direct static hosting and three execution types. Use React, TypeScript, Vite, hash navigation and scoped CSS variables. For this small shell, plain CSS covers the component system. Defer Tailwind, plotting, 3D and extra state libraries until an integration needs them. Keep a typed catalogue separate from future model code. Test the metadata against the SRS and cover route recovery, keyboard use, filters and viewport changes.

The first workspace is a layout preview. Mark sample readings as examples and avoid inactive playback or capture controls. Show content summaries for unimplemented modules. TASK-010 owns validated computations, input limits, playback, capture, attempts and session controls. Check the timed, static and chemistry examples before standardizing renderer interfaces. Actual device timings, subject review and learner evaluation are outstanding. This review permits scaffolding and makes no claim of user sign-off on individual screens.

## TASK-009 · Implemented shell

[Desktop catalogue](shell/library.png) · [Mobile catalogue](shell/mobile.png) · [Explore](shell/explore.png) · [Experiment](shell/experiment.png)

The responsive navigation uses an in-memory filter state and hash links. The first module previews an initial state, two guided example heights and a reference table. The remaining 13 provide objectives.

## TASK-010 · Live reference labs

[Library](reference-labs/library.png) · [Mobile](reference-labs/mobile.png) · [Free Fall](reference-labs/explore.png) · [Guided experiment](reference-labs/experiment.png) · [Secants & Tangents](reference-labs/derivatives.png) · [pH & Indicators](reference-labs/indicators.png)

The three live modules share the settings panel, observation table and guided progression. Run `npm run build` followed by `CAPTURE_DESIGN=1 npm run test:e2e -- --project=chromium --grep "renders design review"` to regenerate the current screenshots. Font and icon attribution ships with the [runtime notices](../../public/THIRD-PARTY-NOTICES.txt).

## Interaction and motion

The [catalogue](refinement/home.jpg) uses a dark landscape feature, a learning path with an animated trajectory and a compact filter area. The three subjects have different preview backgrounds. The [parameter help card](refinement/orientation.jpg) opens from the selected icon and flips above it near the lower edge. The card and decorative movement respect reduced motion.

Both interactive 3D cameras project a grid on the horizontal XZ plane, with Y representing height. The corner compass follows the camera independently of zoom. The grid fades as it turns edge-on. Its spacing is illustrative, with no unit scale.

The shared playback control advances by elapsed frame time, with a 100 ms cap after a stalled frame. It pauses on document visibility changes and direct instrument edits. The [ramp](refinement/ramp.jpg) uses distance proportional to elapsed time squared. In the cone, volume increases linearly with elapsed time. The ramp, circular motion and spring run at half speed. The filling animation rescales duration to 2–12 seconds. Model time and recorded values stay in physical units. Free Fall trail dots are spaced by one thirtieth of the flight duration. Reaction particles reflect at boundaries to illustrate movement, while the rate equation determines concentrations.

[Browser checks](../../e2e/visuals.spec.ts) exercise rotation, zoom, manual playback interruption and help card placement.

The featured drop runs once and can be replayed. The catalogue uses a short stagger capped at 210 ms. Mode selection slides between Explore and Experiment. Guide progress advances through the instructions and fills on completion. Recording briefly confirms the observation number on the button. The persistent count remains available to screen readers.

Use CSS for presentation and leave the simulation clock, plots and numerical values synchronized. With reduced motion enabled, the landscape stays still, the preview replay button is hidden and feedback appears immediately. Learners can still play or step through Free Fall.

## TASK-019 · Comparing observations

[Desktop comparison](trials-1366.png) · [Phone comparison](trials-360.png)

After recording two observations, choose **Compare trials**. The latest pair opens first. Select any two different trial numbers and use **Differences only** to hide matching displayed values. Each trial retains its learning mode and attempt. The comparison reads the captured display values, so it keeps their units and precision. Return to **All trials** to inspect the complete table and guide stages.

## Navigation, paths and playback

A [phone audit](mobile-navigation.png) at 360 × 800 found three rows of collection links and a Free Fall play button 1,392 pixels down the page, below both graphs. The library now keeps the four collections together and puts My discoveries in the main navigation. The account overview has its own discoveries link. Orbit’s field guide groups instructions by task. The mascot suppresses native selection and tap colour while retaining keyboard focus and expression feedback.

Each of the 18 learning paths previews its first lab. Search matches titles, questions, lab names and topics. Visited paths includes any path with a lab in the current workspace. The guide distinguishes a visit from a completed experiment and marks the first unfinished step. Search and the visited filter survive a round trip through a guide.

Shared playback controls sit above the scene and stay within reach while scrolling through the plots. The controls stop at the end of the scene, before the readings. The sealed flask in Vapor Pressure & Boiling has its own controls beside its separate experiment. Graph tracing and outcome review remain local to the items they control.

Run `npx playwright test e2e/navigation.spec.ts e2e/platform.spec.ts e2e/personality.spec.ts` to check the mobile layout, touch, keyboard, playback and path navigation.

## Orbit in the lab

Orbit floats beside the favorite star. Select **Try a challenge** to open the goal without moving the workspace. Click outside or press Escape to close the card. Open **Hint** for a clue or **Explain** after solving it. In Experiment mode, open **Ask Orbit for a hint** to check the current setup against the remaining observations. The preview uses the guide’s evidence rules without saving a trial. Recording and completing the experiment remain student actions.

In **Compare trials**, Orbit calls out the first changed numeric reading in the selected pair, skipping parameter labels and run numbers. The question invites interpretation without assigning a cause. Prediction and quiz reactions follow the existing answer checks. Text carries the feedback even with motion disabled.

[Orbit’s expressions](orbit-expressions.png) use distinct eye shapes and brows so that reactions still read at the size of a hint. Orbit lifts gently and winks on hover or keyboard focus, looks determined at an open challenge and lights up when a clue is revealed. A first recording gets stars and later trials get a proud nod. A solved challenge keeps its celebration. A puzzled face marks matching trials or an empty search. These reactions use existing results and never change the model or grade an answer.

In **My discoveries** and the account progress banner, select Orbit to say hello. The illustration fills its own column beside the greeting, with the next step below on small screens. Each greeting lasts two seconds. The button works with touch and keyboard, announces the response and leaves progress unchanged. With reduced motion, the expressions change without movement.

## Parameter sliders

The labs use option B from the [interactive comparison](sliders.html). The precision ruler marks each decade on logarithmic scales and mirrors a native range input with a 44 px touch area. Numeric entry stays available for precise values. Logarithmic fields position the handle in log space and report the physical value to assistive technology. Playback and camera controls retain their own styling.

## Learning rewards

Open **My discoveries** in the simulation library or **My labs**. The collection shows one illustrated card per lab with a recorded observation or two current passing checks. The most recently visited workspaces come first. Search by title, topic, last trial note or conclusion. A card shows the last recorded trial and links back to the lab. A notebook snapshot can supply evidence when its live workspace is empty. Reopening a card leaves the workspace intact.

Orbit greets students by their display name and local time. The next activity prioritizes finishing a missing check, completing an unfinished investigation and then trying a new lab in the student’s grade. Guests see progress for the current session. Signing in opens the account's own workspace.

- The badge shelf shows twelve goals. Eight use collection evidence, distinct trials, guide completion, conclusions, subject coverage and learning paths. Four use the existing learning summary for passed checks, current mastery and the UTC practice streak.
- Physics, chemistry and mathematics use distinct emblems. A shared lab counts once in each relevant subject and once in the collection. Guests see collected labs. Signed-in students see verified mastery and earn one through four stars at one lab, five labs, ten labs and all labs in the subject.
- A record or guide milestone triggers a brief announcement without taking focus. Badges reflect current evidence. A reset, deleted notebook entry, expired streak or changed check result can affect the award. No separate badge history or new personal information is stored.
- Without the learning summary, the collection remains available from loaded workspaces and notebook entries. Account checks show as unavailable until a successful retry. Reduced motion keeps the text and illustrations while disabling decorative movement.

Run `npm run check`, `npx playwright test e2e/discoveries.spec.ts` and the local student browser test described in [the backend guide](../backend.md) to check progression, session boundaries, accessibility and synchronization.

## Voice and subject cues

Orbit encourages students to predict, change one setting and compare evidence. Messages describe what happened, what remains saved and the next useful action. Keep account and data-loss messages direct. A missed prediction should invite another look at the readings.

Subject cues appear when selecting a subject, entering a workspace, trying a preset and recording an observation. Shared labs display both curriculum labels. Their first listed subject sets the workspace motion.

| Subject | Visual cue |
| --- | --- |
| Physics | A ball bounces as the panel settles into place |
| Chemistry | Bubbles rise from a flask as the panel appears |
| Mathematics | A point appears along a traced curve |

Reduced motion suppresses decorative animation. Run `npx playwright test e2e/personality.spec.ts e2e/motion.spec.ts e2e/shell.spec.ts` to verify visual feedback, responsive layout and lab navigation.

## Hydraulic Press

[The car lift in Example 3.8](hydraulic-press.png) uses a separate progress meter to show ten centimetres of lift. Both pistons share one travel scale, so the output moves one hundredth as far as the input. The dial shows the fluid pressure in kPa and adjusts its range automatically. Drag either orange handle to pause playback and inspect the force and distance trade-off.
