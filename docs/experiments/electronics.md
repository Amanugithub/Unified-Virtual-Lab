# Electronics and energy · ACT-91–95

The new expansion has three independent phases. Phase 2 was selected first. These phase numbers apply to this batch of candidates.

| Phase | Labs | Status |
| --- | --- | --- |
| 1 · Mechanics and fluids | Vector products, rotational kinematics, surface gravity, density and layering, pressure vessels | [Implemented](expansion-105.md) |
| 2 · Electronics and energy | Electric Bell & Relay, Diode Applications, Rectifiers & Smoothing, Transistor Lab, Batteries & Fuel Cells | Implemented |
| 3 · Molecular and chemical behaviour | Electron configuration, hybridization, intermolecular forces, acid–base theories, preferential discharge | [Implemented](expansion-105.md) |

Open Learning paths → Electronics and energy. The [activity register](additions.md) maps these five investigations to seven candidates. The references below identify topics in the local Grade 12 student books. The numerical examples, parameter ranges and approximations are teaching choices. Independent subject review is pending.

## Investigations

| Lab | Textbook anchor | Reproducible experiment |
| --- | --- | --- |
| ACT-91 Electric Bell & Relay | Physics §4.7, figures 4.18–4.19 | At 6 V and 400 turns, a 1 mm gap gives pickup at 13.86 ms. A 2.5 mm gap requires 30 ampere-turns, above the available 24. Restore the small gap and select the bell. At 100 ms it has struck three times. |
| ACT-92 Diode Applications | Physics §§5.2–5.3, figures 5.13–5.14 | A red LED with 5 V and 310 Ω draws 10 mA. Flip it to block current. In sensing mode cover the detector by setting illumination to zero. In clamp mode compare the load voltage with and without the shunt. |
| ACT-93 Rectifiers & Smoothing | Physics §5.3, figures 5.9–5.12 | Switch a 50 Hz supply from half-wave to bridge. The rate rises to 100 Hz. At the negative peak open diode 3 and explain the missing pulse. Repair the bridge and add 470 µF to reduce ripple. |
| ACT-94 Transistor Lab | Physics §5.4, figures 5.15–5.21 and Example 5.1 | With gain 100 and 20 µA base current, collector current is 2 mA. At 6 V with a 1 kΩ load the ceiling is 5.8 mA. Try both limits at 90° and 270°, then centre the signal and reduce the swing. |
| ACT-95 Batteries & Fuel Cells | Chemistry §2.5, Activity 2.12 and figure 2.16 | At 0.5 A, two or four identical 2 Ah cells in series last four hours. Four cells deliver twice the energy. Switch to hydrogen and compare hydrogen use with oxygen use per cell. |

## Model boundaries

- **Relay.** The coil rises exponentially with a fixed 20 ms time constant and 100 Ω resistance. An illustrative threshold of 12 ampere-turns per millimetre triggers pickup. The bell breaks the circuit instantly and the spring returns over 24 ms. Contact travel is schematic.
- **Diodes.** LEDs have fixed conducting drops. Reverse leakage and heating are omitted. The ideal photocurrent scales linearly with illumination up to 2 mA and is limited by supply voltage and resistance. An ideal parallel clamp diverts current only above its threshold.
- **Rectification.** Sample 300 intervals per cycle with one warm-up cycle. The capacitor retains the greater of the available rectified voltage and its exponentially decayed voltage. The scope shows two steady cycles. Mean and peak-to-peak ripple use one cycle. An open bridge branch still leaves two diode drops in the surviving path. Source impedance and switching transients are omitted.
- **Transistor.** An ideal current source sets base drive. Negative drive is clipped to zero. Active gain is constant up to saturation at a collector–emitter voltage magnitude of 0.2 V. PNP reverses voltage sign and current direction. Currents are reported as magnitudes.
- **Cells.** Constant current discharges identical series cells. Modelled open-circuit voltage decreases linearly with charge used for alkaline and NiMH cells. Delivered energy integrates terminal voltage over charge. In the acid fuel cell, each mole of hydrogen supplies two moles of electrons to the external circuit. The hydrogen reservoir is finite and oxygen is in excess. Operation stops at exhaustion.

The moving wire marks indicate conventional current direction. Their speed does not measure current. The circuits use predefined layouts and configurable components. Calculations live in [models.ts](../../src/simulations/electronics/models.ts). See [model checks](../../src/simulations/electronics/models.test.ts) and [browser exercises](../../e2e/electronics.spec.ts).
