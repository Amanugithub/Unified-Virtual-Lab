# Custom functions and Boolean expressions

Use the editors in Explore or Experiment. Record observation stores the current rule and readings with the trial. Changes to the editor leave earlier rows intact. Compare trials shows the rules side by side. Custom trials do not count toward the prescribed guide targets. Reset restores the default model and keeps the table. Sessions last until refresh or tab closure.

## Secants & Tangents · ACT-02

[Graph controls](../design/secants-plane.png) · [Compare a corner](../design/secants-corner.png) · [Custom rule on mobile](../design/secants-mobile.png)

Start with the square or choose one of eleven other presets. **Enter your own function** uses the same grammar as [Function Families](#function-families--act-05). For example, try `sin(2x)+x/2`. Set the fixed point to −1 and the signed step to 1.4. The secant slope is about 1.6619 and the tangent slope at A is about −0.332294. Clear the custom rule to see the function menu again.

- Drag A along the curve to move both points with the same signed step. Drag B to change the step. The number fields also allow direct edits. Both inputs range from −10 to 10. The smallest step magnitude is 0.0001.
- **Approach A** shrinks the step on the chosen side. Pause, replay, reverse the step or choose a value in **Compare slopes from both sides**. The table uses step sizes from 1 through 0.0001. Record observations manually. Opening **Line equations through A** shows the matching line equations where available.
- Use the legend to hide or show each layer. The normal starts hidden to keep the two slopes easy to distinguish. The graph uses equal scales. **Fit** includes the origin and the two defined points. **Focus on A and B** frames the current pair. Pan with the hand tool and a drag or arrow keys. Ctrl or Command with the scroll wheel zooms around the pointer. The expand button gives the graph the full workspace width.
- The [model](../../src/simulations/derivatives/model.ts) preserves the textbook square and absolute-value cases. The [expression evaluator](../../src/simulations/functions/expression.ts) propagates derivatives with chain, product, quotient and power rules. The secant still uses the two function values. Near cancellation can affect floating-point differences. A missing finite derivative may indicate a corner, jump, endpoint or a composition whose intermediate derivative is undefined. The evaluator does not simplify such compositions. An undefined sample point or an absolute ordinate above ten billion blocks capture. The adaptive curve sampler can miss very narrow features or isolated holes.
- [Model checks](../../src/simulations/derivatives/model.test.ts) cover the presets, custom derivatives, gaps and camera bounds. [Browser checks](../../e2e/secants.spec.ts) cover point dragging, playback, zoom, line equations, custom capture and the two-sided comparison.

## Function Families · ACT-05

[Preview a custom graph](../design/custom-function.png)

Type a rule in the box above the graph. For example, try `2sin(x) + 0.5x`, then use Probe x to read the result at 2. Enter `1/(x - 2)` to see two branches and an undefined reading at 2. The independent graph cursor inspects values without changing the recorded probe. Clear the input or choose a preset to return to family shifts.

- The variable is x. Use pi or π, e, parentheses and the arithmetic operators +, −, *, / and ^. Products such as 2x work. Exponents associate to the right. Enter parentheses to distinguish `-x^2` from `(-x)^2`.
- Functions include sin, cos, tan, asin, acos, atan, sqrt, abs, exp, ln, log, floor and ceil. Angles use radians and log uses base 10. Write function arguments in parentheses.
- Expressions accept up to 120 characters and 72 tokens. Syntax errors keep the last valid plot on screen and block recording. Undefined or nonfinite values appear as Undefined.
- The [parser and sampler](../../src/simulations/functions/expression.ts) evaluate a fixed grammar with floating-point arithmetic and generate TeX from recognized tokens. The plot divides the [visible window](../architecture/visualization.md#graph-navigation-and-playback) into 1,400 intervals, refining steep or curved intervals up to six times. Gaps indicate invalid samples or unresolved changes. Very narrow features, rapid oscillations and isolated holes may be missed. Use the analytic presets to study exact exclusions.

## Boolean Networks · ACT-19

[Circuit builder](../design/expression-builder.png) · [Practice table](../design/logic-practice.png) · [Build challenge](../design/logic-challenge.png)

### Free wiring

[Three-input majority vote](../design/free-wiring.png) · [Find a difference](../design/wiring-compare.png) · [Half adder on mobile](../design/wiring-mobile.png)

Open **Free wiring** to copy the current two-gate circuit, or choose **Wire this circuit** in the expression builder. The board can start blank or use one of four Grade 12 Physics figures. The edge labels Y and Z always name the outputs on this board. The textbook practice tables retain the printed signal names.

1. Choose two to four inputs and one or two outputs. Tap a gate to add it, or drag it into place. Connect a filled source pin to a receiving pin by dragging or selecting both in either order. One source can feed several pins. Wire crossings do not make connections.
2. Choose a connected input to unplug it or attach a different source. Select a gate to change its type. NOT keeps only input 1. Switching back to a binary gate opens the second pin. Use drag or the arrow keys to move a gate. Delete removes a focused gate. Escape cancels a pending connection. On a small screen use Full size for larger targets or Fit circuit for an overview.
3. Flip switches or trace a row. Open **Which inputs can change the output?** to find two rows differing by a single switch that changes the result. Show gate columns to check intermediate values. Predict Y asks for the next row before applying its inputs.
4. Pin a completed circuit, edit it, and compare every row. A single differing output disproves equivalence. An exact match proves it for the selected input and output counts under the ideal model. Saved designs can also serve as references.

Try these investigations.

- Copy Fig. 5.31 and pin it. Bypass the two gates with a wire from B to Y. All four outputs still match. Undo, swap OR for XOR, and test 11. This is the only differing row.
- Pin Fig. 5.32 and build a single OR gate on a blank board. Both return 0111 in row order 00, 01, 10, 11. Compare Figures 5.34 and 5.35 to AND and NAND respectively.
- **Extension**. In Half adder, Y is the sum bit and Z is the carry. Verify that A + B equals Y + 2Z using ordinary arithmetic. In Majority vote, Y is high for at least two high inputs. Add a fourth switch without wiring it. Which pairs of rows establish that it has no effect?

The [network model](../../src/simulations/logic/network.ts) orders up to 24 gates by their signal dependencies. It rejects feedback before replacing a connection. A question mark denotes an open signal. Complete all gate inputs and output pins before recording. **Save design** keeps the board in the current tab through lab navigation until refresh or session end. Use Record observation to preserve an exact reading, including input bits, connections, intermediate values and outputs. Undo and redo cover up to 40 board edits while the editor is open.

[Model tests](../../src/simulations/logic/network.test.ts) check the textbook conversions, feedback rejection, shared inputs, the majority function and the sum and carry bits. [Browser tests](../../e2e/wiring.spec.ts) cover drawing, rewiring, prediction, comparison, switching modes, touch and keyboard operation.

### Build and trace

Choose **Build your own expression** to copy the current circuit. Start fresh gives you one input. Drop a gate on that input or select a tool and a destination in either order. Keyboard users can activate both with Enter or Space. Each gate uses its circuit symbol, name and colour.

- AND, OR, NAND, NOR and XOR use two inputs. A replacement keeps existing branches where possible. On an input, a binary gate starts with A and B. NOT wraps the selected signal. A small circle at a gate output inverts the result. XOR is an extension beyond the five gates introduced in §5.6.
- Select a gate for its rule and removal control. Removal keeps its first input. Dropping A or B replaces the entire branch. Undo and Redo cover up to 30 structural edits while the builder is open.
- Flip the A and B switches or select a truth-table row. Each repeated letter refers to the same input. Follow the labelled signals, the worked steps and the expression. The book uses a plus sign for OR, a dot for AND and an overbar for inversion.
- Open **Build a circuit from a challenge**. Make a dry-soil controller, then implement OR using only NAND and AND using only NOR. The lab checks all four input pairs and the gate restrictions. Select a mismatching row to inspect it. The gate guide lets you load individual gates and try their rules.
- The [tree model](../../src/simulations/logic/tree.ts) supports two independent binary inputs and up to four layers of gates. It assumes ideal positive logic without feedback, analog thresholds or propagation delays. Independent wires labelled B in the drawing stand for fan-out from one source.

### Textbook practice

Grade 12 Physics §5.6, printed pp. 163–170 (PDF pp. 169–176), and Unit 5 review, printed p. 176 (PDF p. 182). The practice dialog hides the computed values. Fill the cells, check the answers and use the feedback to correct an individual signal. Answers and the solved count stay available when switching activities during the same lab visit. These exercises are separate from recorded observations and guide credit.

The reference columns below use row order 00, 01, 10, 11. Review diagrams use local names for unlabelled wires.

| Activity | Circuit | Expected columns |
| --- | --- | --- |
| Exercise 5.1 · Fig. 5.31 | OR feeds AND with a second copy of B | C 0111, D 0101, Q 0101 |
| Exercise 5.2 · Fig. 5.32 | NAND combines NOR and inverted B | C 1010, D 1000, E 0111 |
| Exercise 5.3 · Fig. 5.33 | Identify a gate from its outputs | Both printed tables show 1110, matching NAND. The separate 1000 NOR item is additional practice. |
| Review 16 · Fig. 5.34 | Invert NAND | C 1110, Y 0001, equivalent to AND |
| Review 17 · Fig. 5.35 | OR combines two inverted inputs | C 1100, D 1010, Y 1110, equivalent to NAND |

The [signal tests](../../src/simulations/logic/tree.test.ts) check intermediate columns and both universal-gate constructions. [Browser tests](../../e2e/logic.spec.ts) exercise editing, challenge feedback, tracing and practice. In an additional Chromium walkthrough at 360 × 800 CSS pixels, all six activities accepted the expected answers and fit within the dialog width. Switching back to the builder and reopening practice retained the six solved activities. A simulated touch drag placed a NOT gate on the output. Both universal-gate challenges were solved through the editor and checked against all four input pairs. These checks used browser automation. Physical device testing and independent teacher and learner review remain open.

## Menus and checks

The [shared dropdown](../../src/framework/Dropdown.tsx) serves grade filters, parameters and trial selection. [Preview the open menu](../design/dropdown.png). Use arrows or type to find an option, Enter to choose and Escape to dismiss. Reduced motion disables the transition.

[Browser checks](../../e2e/custom.spec.ts) cover menus, invalid edits, mode switches, dragging, touch selection, keyboard placement, undo and trial comparison. [Function tests](../../src/simulations/functions/expression.test.ts) and [logic tests](../../src/simulations/logic/tree.test.ts) cover the underlying rules.
