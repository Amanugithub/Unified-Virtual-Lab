# D · Visualization and measurement

Start with semantic HTML controls and React-managed SVG. Consider individual D3 helpers if future plots require more complex scales. Use Canvas for high-count schematic particles when profiling justifies it. Keep an accessible reading and keyboard alternative for each essential visual. Use the same coordinate transforms for drawing, pointer input and measurement. Keep scene embellishments separate from quantitative marks.

## Interactive graphs and equations

The production application uses React-managed SVG. [Chart](../../src/framework/Chart.tsx) draws series and markers. [Plane](../../src/framework/Plane.tsx) provides equal coordinate scales. Both share [Plot](../../src/framework/Plot.tsx) with specialized diagrams. Supply an accessible name, legend entries, plot bounds relative to the drawing and a readout in the same units as the axes.

- Move the pointer to inspect, click or tap to pin and tap another position to move the probe. Keyboard users can focus a graph, use arrows, hold Shift for larger steps, jump with Home or End, pin with Enter or Space and clear with Escape. Clear probe also releases a pin.
- Discrete series snap to whole indices. Continuous lines report interpolated values with an approximation sign between vertices. At a repeated timestamp the last point represents the post-intervention state. Custom probes use the actual function, histogram bin or trajectory. Inspecting a graph leaves the simulation time, inputs, recorded rows and guide credit unchanged.
- [Formula and Notation](../../src/framework/Math.tsx) render local KaTeX with HTML and MathML, including chemical reactions through mhchem. Use authored TeX with trusted commands disabled and format computed numbers with texNumber before substitution. Keep plain values in observation records. Native controls use textual option names and accessible labels.
- The workspace loads the shared lab components and the selected investigation together. The catalogue can open without downloading the math renderer. The package supplies the fonts, with no remote font service.

## Library decision

The [isolated comparison](technology.md) exercised x = 0, 1, 2, 3, 4 for 1/(x−2), explicitly marking x = 2 as excluded. All three produced two segments in headless Chromium. The D3 probe counts path commands, JSXGraph counts SVG moves, and Plotly counts rendered line paths. None of these checks demonstrates automatic discontinuity detection or an accessible graph.

- [D3 line](https://d3js.org/d3-shape/line) with linear scales is the smallest measured import. Use it for scales and paths. The team owns axes, focus, probes and labels. Split a curve at declared exclusions **before sampling**, even if a sample grid misses a pole. Render open endpoints explicitly.
- [JSXGraph](https://jsxgraph.org/home/) remains a candidate for geometry. Test it against the SVG implementation if constrained dragging, zoom and snapping become expensive to maintain. Compare keyboard parity, mount and disposal, synchronized labels and actual bytes for ACT-02 and ACT-04 before adopting it.
- [Plotly Basic](https://github.com/plotly/plotly.js/blob/master/dist/README.md) brings a larger general plotting interface. Defer it while the required plots fit the existing scales and line tools. Revisit for advanced analysis if later approved.

## Investigation map

Each row connects the [backlog](../experiments/mvp-backlog.md) to AC-14. The listed comparison is the minimum focus for renderer tests. The SRS reference and boundary cases still apply.

| ACT | SIM | Execution | Primary view and tools | Verify |
| --- | --- | --- | --- | --- |
| ACT-01 | SIM-PH-03 | Timed | SVG vertical scale and linked position and velocity traces | Same-time marker, ground stop and height versus time squared slope |
| ACT-02 | SIM-M12-06 | Static | SVG plane, movable point, signed step and secant | Keyboard movement, corner and vertical normal |
| ACT-03 | SIM-CH12-02 | Static | SVG vessel, log control, labelled indicator bands | Both neutral points and temperature-specific indicator limits |
| ACT-04 | SIM-M-17 | Static | SVG arrows, components and construction toggles | Equal resultant under reversal and undefined direction at zero |
| ACT-05 | SIM-M-01 | Static | Segmented SVG paths and keyboard probe | Jump endpoints, excluded hole and pole between samples |
| ACT-06 | SIM-M-10 | Static | Editable dataset, SVG histogram and frequency table | Unique bin membership and grouped versus raw means |
| ACT-07 | SIM-M-26 | Static | SVG constraints, clipped shading and vertex table | Viewport clipping must never imply a bounded optimum |
| ACT-08 | SIM-M-13 | Batch | Outcome counts and running proportion curve | Seeded order, exact enumeration and undefined initial proportion |
| ACT-09 | SIM-PH12-04 | Timed | SVG trajectory, component arrows, time probe and ruler | Coordinate calibration, displacement and landing time |
| ACT-10 | SIM-PH-13 | Static | SVG vessels and thermometer, initial and final readings | Heat balance and indeterminate inference |
| ACT-11 | SIM-PH12-17 | Static | SVG fluid level, submerged portion and spring balance | Displaced weight and nonnegative tension |
| ACT-12 | SIM-CH-15 | Static | Piston, schematic particles and linked PV or VT curve | Absolute temperature, units and fixed variable |
| ACT-13 | SIM-CH-04 | Static | SVG energy ladder, spectrum and textual wavelength | Transition direction and nonvisible line labels |
| ACT-14 | SIM-CH-18 | Timed | Concentration and rate traces, event marks and particle schematic | Conserved total between interventions and three guided observations |

## Selective 3D and visual review

Prototype gas laws first if the design benefits from spatial depth. Buoyancy is the second candidate. Keep calorimetry in 2D unless a design trial improves thermometer interpretation. Load Three.js only on request. Check graphics support, handle context loss, cancel animation and dispose of geometry, textures and materials on exit. Preserve the same controls, readings and state in the 2D view. Particle motion illustrates a concept and never determines pressure or reaction rates.

For TASK-008E compare distinct art directions on the catalogue, free fall and one chemistry view. Aim for playful scientific illustrations, readable instruments and immediately discoverable controls. Try the same composition with a mathematics graph and a guided step. Judge visual appeal alongside reading accuracy, focus order, narrow layouts, reduced motion and the SRS desktop targets. Reject effects that obscure calibrated marks or make colour the sole signal. Record trade-offs before selecting a theme.
