import { AnswerOrbit } from '../../framework/LabOrbit'
import { useContext, useState, useMemo } from 'react'
import { Edit } from '../../framework/manipulation'
import type { Definition, Inputs } from '../../framework/contracts'
import { Formula } from '../../framework/Math'
import './predict.css'

type Trial = [string, Inputs]
type Exercise = [string, string, Trial, Trial, string, string]
export const predictions: Partial<Record<Definition['activity'], Exercise>> = {
  'ACT-91': [
    'What happens to coil current at 60 ms when the voltage is halved?',
    'Coil current (mA)',
    ['Six volts', {}],
    ['Three volts', { volts: 3 }],
    'I=V(1-e^{-t/\\tau})/R',
    'At a fixed elapsed time the coil current scales with the supply voltage.',
  ],
  'ACT-92': [
    'What happens to LED current when resistance doubles?',
    'Device current (mA)',
    ['310 Ω', {}],
    ['620 Ω', { ohms: 620 }],
    'I=(V_s-V_f)/R',
    'With the same LED drop and supply, doubling resistance halves the forward current.',
  ],
  'ACT-93': [
    'How does the pulse rate change with a bridge at the same input frequency?',
    'Pulse rate (Hz)',
    ['Single diode', {}],
    ['Bridge', { bridge: 1 }],
    'f_{pulse}=nf_{AC}',
    'A half-wave circuit passes one pulse per input cycle. A bridge passes two.',
  ],
  'ACT-94': [
    'How does collector current change when base bias rises by 10 µA at zero phase?',
    'Collector (mA)',
    ['20 µA', {}],
    ['30 µA', { bias: 30 }],
    'I_E=I_B+I_C,\\quad I_C=\\beta I_B\\; (\\text{active})',
    'In the active region collector current is base current multiplied by the gain.',
  ],
  'ACT-95': [
    'Does doubling the number of identical series cells change runtime at the same current?',
    'Runtime (h)',
    ['Two cells', {}],
    ['Four cells', { cells: 4 }],
    'P=IV,\\quad t=Q/I',
    'Each series cell supplies the same current. Runtime is charge capacity divided by current.',
  ],
  'ACT-96': [
    'What happens to the scalar product as the vectors become perpendicular?',
    'Dot product',
    ['60°', {}],
    ['90°', { angle: 90 }],
    '\\vec A\\cdot\\vec B=AB\\cos\\theta',
    'The cosine falls to zero at a right angle and becomes negative at obtuse angles.',
  ],
  'ACT-97': [
    'How does tangential velocity change halfway toward the centre at 2 s?',
    'Tangential velocity (m/s)',
    ['2 m', {}],
    ['1 m', { radius: 1 }],
    'v=r(\\omega_0+\\alpha t)',
    'At a fixed positive angular rate, tangential velocity increases in proportion to radius.',
  ],
  'ACT-98': [
    'How does the field change one Earth radius above the surface?',
    'Gravity (m/s²)',
    ['Surface', {}],
    ['One radius up', { height: 1 }],
    'g=GM/(R+h)^2',
    'Doubling distance from the centre reduces field strength to one quarter.',
  ],
  'ACT-99': [
    'How does the supported depth of the base change as block density increases?',
    'Block bottom (cm)',
    ['900 kg/m³', {}],
    ['1100 kg/m³', { density: 1100 }],
    'm=\\sum_i\\rho_i V_{\\rm displaced,i}',
    'A denser block must displace more mass, so its base moves deeper until it reaches the floor.',
  ],
  'ACT-100': [
    'How does the sealed gauge reading change as the temperature rises?',
    'Gauge pressure (kPa)',
    ['400 K', {}],
    ['500 K', { temp: 500 }],
    'P_{\\rm abs}/T=\\mathrm{constant}',
    'A sealed gas at fixed volume has absolute pressure proportional to absolute temperature.',
  ],
  'ACT-101': [
    'How does the number of unpaired electrons change from nitrogen to oxygen?',
    'Unpaired electrons',
    ['Nitrogen', {}],
    ['Oxygen', { z: 8 }],
    '\\mathrm{N}:1s^2\\,2s^2\\,2p^3',
    'Nitrogen has three singly occupied p orbitals. Further electrons pair until neon has none unpaired.',
  ],
  'ACT-102': [
    'How does the angle change when carbon forms four equivalent hybrids instead of three?',
    'Ideal angle (°)',
    ['Planar', {}],
    ['Tetrahedral', { mix: 2 }],
    '\\cos\\theta=-1/(n-1)',
    'Spreading two, three or four equivalent hybrids in space gives angles of 180°, 120° and about 109.5°.',
  ],
  'ACT-103': [
    'How does the model well depth change from methane to aligned water?',
    'Well depth',
    ['Methane', {}],
    ['Water', { kind: 2 }],
    'U=r^{-12}-2ar^{-6},\\quad D=a^2',
    'The model assigns a deeper minimum to stronger aligned attractions.',
  ],
  'ACT-104': [
    'How does the amount of transferred protons change as the selected transfer finishes?',
    'Protons transferred (mmol)',
    ['Halfway', {}],
    ['Complete', { progress: 100 }],
    '\\ce{HCl + H2O -> H3O+ + Cl-}',
    'Each reacting HCl transfers one proton. Progress scales the amount of limiting reactant consumed.',
  ],
  'ACT-105': [
    'What happens to the oxygen amount when charge doubles on graphite?',
    'Anode amount (mmol)',
    ['100 C', {}],
    ['200 C', { charge: 200 }],
    'n=Q/(zF)',
    'For a fixed half-reaction, product amount is proportional to charge passed.',
  ],
  'ACT-106': [
    'What happens to the number of water molecules when the chain grows?',
    'Water molecules',
    ['Five links', {}],
    ['Eleven links', { links: 11 }],
    'N_{\\rm links}=N_{\\rm monomers}-1',
    'Each new link in the diacid route releases one water molecule.',
  ],
  'ACT-107': [
    'How does strain change as bridges join the chains?',
    'Strain (%)',
    ['No bridges', {}],
    ['Linked chains', { cross: 40 }],
    '\\varepsilon=\\Delta L/L_0',
    'Cross-links increase stiffness in this model, reducing strain at equal pull.',
  ],
  'ACT-108': [
    'How does water loss change when plant cover doubles?',
    'Water loss (kg N/ha)',
    ['Half cover', {}],
    ['Full cover', { cover: 100 }],
    'N_0=N_{\\rm soil}+N_{\\rm plants}+N_{\\rm water}+N_{\\rm air}',
    'More plant cover increases uptake and reduces runoff, leaving less nitrate to enter water.',
  ],
  'ACT-109': [
    'What happens to surface temperature when the layer stops absorbing infrared?',
    'Surface temperature (K)',
    ['Reference', {}],
    ['Transparent', { absorption: 0 }],
    '\\sigma T^4(1-\\epsilon/2)=S(1-\\alpha)/4',
    'A layer absorbing more infrared returns more energy to the surface at fixed solar input and reflection.',
  ],
  'ACT-110': [
    'How does rain pH change after more oxides react?',
    'Rain pH',
    ['Six steps', {}],
    ['Eighteen steps', { time: 18 }],
    '\\mathrm{pH}=-\\log_{10}[\\mathrm{H}^+]',
    'As more oxides react in the same volume of water, acidity increases and pH falls.',
  ],
  'ACT-111': [
    'How does monthly electricity use change if daily hours double?',
    'Monthly energy (kWh)',
    ['Five hours', {}],
    ['Ten hours', { hours: 10 }],
    'E_{\\rm kWh}=P_{\\rm kW}t_{\\rm h}',
    'At fixed power, energy use scales directly with operating time.',
  ],
  'ACT-112': [
    'How does total energy release change as the number of captures doubles?',
    'Total Q (MeV)',
    ['Two captures', {}],
    ['Four captures', { events: 4 }],
    'Q=(m_{\\rm in}-m_{\\rm out})c^2',
    'Each capture releases the same amount of energy, so total Q scales with event count.',
  ],
  'ACT-113': [
    'What happens to the count when detector distance doubles?',
    'Expected counts',
    ['Two units', {}],
    ['Four units', { distance: 4 }],
    'N=N_0 t\\,2^{-n}/r^2',
    'At fixed transmission and time, doubling distance divides the ideal point-source count by four.',
  ],
  'ACT-114': [
    'How does income tax change as pay rises with deductions held fixed?',
    'Income tax (birr)',
    ['8000 birr', {}],
    ['12000 birr', { gross: 12000 }],
    'T=\\sum_i r_i B_i',
    'Only the part within each band faces that rate. Income tax increases as taxable pay grows above the exemption.',
  ],
  'ACT-115': [
    'What happens to recovered iron mass when the recovery percentage halves?',
    'Recovered product (g)',
    ['80% yield', {}],
    ['40% yield', { yieldPct: 40 }],
    'm_{\\rm collected}=m_{\\rm theoretical}Y/100',
    'Recovered mass scales with yield at fixed theoretical yield. Atom economy follows the equation.',
  ],
  'ACT-116': [
    'How does the equilibrium amount of ammonia change after expansion?',
    'Final product (mol)',
    ['Two litres', {}],
    ['Four litres', { volume: 4 }],
    'Q_c=\\frac{[NH_3]^2}{[N_2][H_2]^3}',
    'Expansion favours the side with more molecules in this mixture, reducing the equilibrium amount of ammonia.',
  ],
  'ACT-117': [
    'What happens to aluminium output when charge doubles?',
    'Primary output (g)',
    ['Six mol', {}],
    ['Twelve mol', { charge: 12 }],
    'm=\\eta n_e M/z',
    'At fixed efficiency each three productive moles of electrons give one mole of aluminium.',
  ],
  'ACT-118': [
    'How does filling change if the initial ammonia fraction falls?',
    'Chamber filled (%)',
    ['80% ammonia', {}],
    ['20% ammonia', { ammonia: 20 }],
    'PV=nRT',
    'More soluble gas removed from a closed chamber leaves more room for water at the same pressure.',
  ],
  'ACT-119': [
    'How does output change if salt increases from 12 to 24 mol with 8 mol of limestone?',
    'Soda ash (g)',
    ['12 mol salt', {}],
    ['24 mol salt', { salt: 24 }],
    'n_{\\rm soda}=\\min(n_{\\rm salt}/2,n_{\\rm limestone})',
    'Two moles of salt react per mole of limestone. Once the limestone is exhausted, extra salt cannot increase output.',
  ],
  'ACT-120': [
    'What happens to accepted glass mass at twice the feed?',
    'Accepted output (kg)',
    ['100 kg', {}],
    ['200 kg', { feed: 200 }],
    'm_{\\rm in}+m_{\\rm added}=m_{\\rm out}+m_{\\rm lost}',
    'At fixed composition and quality rate, doubling the initial glass batch doubles the accepted mass.',
  ],
  'ACT-76': [
    'What happens to the required right tension when both ropes become steeper?',
    'Required right (N)',
    ['Low anchors', {}],
    ['High anchors', { left: 60, right: 60 }],
    'T_R=\\frac{W\\cos\\alpha}{\\sin(\\alpha+\\beta)}',
    'A steeper rope supplies more upward force per newton. In balance the horizontal components cancel and the vertical components support the load.',
  ],
  'ACT-77': [
    'Double the axial distance. What happens to field strength?',
    'Field (µT)',
    ['Axial compass', {}],
    ['Twice as far', { x: 4 }],
    '\\vec B=\\frac{B_0}{r^3}(3(\\hat m\\cdot\\hat r)\\hat r-\\hat m)+\\vec B_E',
    'An isolated dipole falls off with the cube of distance. At a fixed radius the axial field is twice the equatorial field.',
  ],
  'ACT-78': [
    'How does inserting the iron model change the pull?',
    'Pull (N)',
    ['Air coil', {}],
    ['Iron core', { core: 2 }],
    'B=\\frac{\\mu_0 NI}{l/\\mu_r+g},\\quad F=\\frac{B^2 A}{2\\mu_0}',
    'For a fixed gap the core reduces reluctance. Reversing current changes polarity while the force depends on field squared.',
  ],
  'ACT-79': [
    'What happens to conduction when the wall thickness doubles?',
    'Conduction (W)',
    ['Thin insulation', {}],
    ['Double thickness', { thickness: 40 }],
    'P_c=kA\\Delta T/L,\\quad P_h=hA\\Delta T',
    'The same temperature difference is spread over twice the distance. The other two faces are unchanged. Radiation uses absolute temperatures.',
  ],
  'ACT-80': [
    'How does changing from steel to aluminium affect extension?',
    'Change (mm)',
    ['Steel rail', {}],
    ['Aluminium rail', { material: 1 }],
    '\\Delta L=\\alpha L_0\\Delta T',
    'At equal length and temperature rise the ratio of extensions equals the ratio of the linear coefficients.',
  ],
  'ACT-81': [
    'How does wave speed change from air to water?',
    'Signal speed (m/ms)',
    ['Air echo', {}],
    ['Water echo', { medium: 1 }],
    'd=vt/2',
    'Faster propagation shortens the delay. The pulse travels out and back, so multiplying speed by delay gives twice the range.',
  ],
  'ACT-82': [
    'Heat the copper wire at constant voltage. How does resistance change?',
    'Resistance (Ω)',
    ['Cool copper', {}],
    ['Hot copper', { temp: 100 }],
    'R=\\rho L/A,\\quad I=V/R',
    'Greater vibration increases scattering. Mobile electrons also bind the positive cores when a plane slips.',
  ],
  'ACT-83': [
    'Replace chloride with the conjugate base of a weak acid. How does pH change?',
    'pH',
    ['Neutral salt', {}],
    ['Weak acid parent', { kind: 1 }],
    'K_b(A^-)=K_w/K_a(HA)',
    'An anion that accepts protons produces hydroxide. A cation that donates protons produces hydronium. With two weak parents compare their strengths.',
  ],
  'ACT-84': [
    'What happens to the current when sodium chloride is replaced by equal-molar acetic acid?',
    'Current (mA)',
    ['Salt solution', {}],
    ['Weak electrolyte', { kind: 2 }],
    'I=V\\kappa A/d',
    'Only a fraction of acetic acid molecules produces mobile ions. Conductivity is a property of the solution. Conductance also depends on plate geometry.',
  ],
  'ACT-85': [
    'Which way does electron demand change when one dichromate replaces one permanganate?',
    'Electrons needed',
    ['Permanganate ion', {}],
    ['Dichromate ion', { kind: 1 }],
    '\\mathrm{Fe}^{2+}\\rightarrow\\mathrm{Fe}^{3+}+e^-',
    'Manganese gains five electrons. Two chromium atoms each gain three. The iron coefficient must supply all of those electrons.',
  ],
  'ACT-86': [
    'Lower the pressure above the same liquid. What happens to its boiling point?',
    'Boiling point (°C)',
    ['High pressure', {}],
    ['Low pressure', { external: 10 }],
    '\\log_{10}P_{mmHg}=A-B/(C+T)',
    'Boiling starts when vapour pressure reaches external pressure. Surface evaporation also occurs below the boiling point.',
  ],
  'ACT-87': [
    'In hard water, how does replacing soap with detergent change the soluble amount?',
    'Free surfactant (mmol)',
    ['Hard water soap', {}],
    ['Hard water detergent', { kind: 1 }],
    '2RCOO^-+Ca^{2+}\\rightarrow (RCOO)_2Ca\\downarrow',
    'Divalent ions bind pairs of soap anions. More dissolved surfactant remains available to form aggregates with the ideal detergent.',
  ],
  'ACT-88': [
    'Turn the horizontal line vertical about its anchor. How does this point’s distance change?',
    'Distance',
    ['Horizontal line', {}],
    ['Vertical line', { angle: 90 }],
    't_*=(P-A)\\cdot\\hat u,\\quad F=A+t_*\\hat u',
    'For a horizontal line the gap is vertical. For a vertical line the gap is horizontal. The perpendicular foot minimises distance for any direction.',
  ],
  'ACT-89': [
    'At unchanged sales volume what happens to profit after a 20% discount?',
    'Profit (birr)',
    ['Full price', {}],
    ['Sale price', { discount: 20 }],
    '\\Pi=q[p(1-d)-c]-F',
    'The margin per item pays fixed costs first. Only the remaining contribution is profit. A nonpositive margin cannot cover positive fixed costs.',
  ],
  'ACT-90': [
    'How does the maximum profit change with six additional labour hours?',
    'Best profit (birr)',
    ['Base capacity', {}],
    ['Extra labour', { hours: 18 }],
    '\\max(ax+by),\\quad 2x+y\\le H,\\ x+2y\\le S',
    'A linear objective reaches its continuous optimum at a feasible corner. Extra capacity helps only when it relaxes a binding constraint. Integer production can change the winning plan.',
  ],
  'ACT-32': [
    'When the magnet reverses direction at the same location, how does the signed EMF change?',
    'EMF (V)',
    ['Approach', { position: -4, speed: 4 }],
    ['Retreat', { position: -4, speed: -4 }],
    '\\mathcal E=-N v\\,d\\Phi/dx',
    'At the same point the flux gradient is unchanged. Reversing velocity changes the sign of the voltage.',
  ],
  'ACT-33': [
    'How does the lost energy change if both incoming velocities increase by 2 m/s?',
    'Energy lost (J)',
    ['Lab frame', { u: 3, v: -1, bounce: 0.5 }],
    ['Shift by 2', { u: 5, v: 1, bounce: 0.5 }],
    '\\Delta K_{lost}=\\tfrac12\\mu(1-e^2)(u-v)^2',
    'The closing speed remains 4 m/s. Only the relative motion contributes to the loss. The reduced mass is the product of the masses divided by their sum.',
  ],
  'ACT-34': [
    'What happens to total energy when the amplitude doubles?',
    'Energy (J)',
    ['Half metre', { amplitude: 0.5 }],
    ['One metre', { amplitude: 1 }],
    'E=\\tfrac12 kA^2',
    'Doubling the amplitude quadruples the energy. Check the period too. It stays constant for an ideal spring.',
  ],
  'ACT-36': [
    'Move the oxygen from carbon 1 to carbon 2 in propanol. What happens to the total number of bonds?',
    'Bonds',
    ['Terminal OH', { carbon: 3, site: 1 }],
    ['Central OH', { carbon: 3, site: 2 }],
    '\\ce{C3H8O}',
    'The oxygen has two bonds in both structures. The carbon bearing OH now has two carbon neighbours instead of one.',
  ],
  'ACT-38': [
    'Does first ionisation energy rise from magnesium to aluminium? Compare each with sodium.',
    'Energy difference (eV)',
    ['Na to Mg', { z: 11, other: 12 }],
    ['Na to Al', { z: 11, other: 13 }],
    '\\mathrm{Mg}:3s^2\\quad\\mathrm{Al}:3s^23p^1',
    'The new 3p electron is easier to remove than a 3s electron in the filled magnesium subshell.',
  ],
  'ACT-39': [
    'Double both ion counts. What happens to net charge?',
    'Net charge (e)',
    ['One formula unit', { metal: 1, nonmetal: 2, positive: 3, negative: 2 }],
    ['Two units', { metal: 1, nonmetal: 2, positive: 6, negative: 4 }],
    '3(+2)+2(-3)=0',
    'The electron count doubles and the reduced empirical formula stays the same.',
  ],
  'ACT-40': [
    'How does the cell voltage change when both copper ion concentrations increase tenfold?',
    'Cell voltage (V)',
    ['Dilute pair', { left: 1, right: 1, ca: 0.001, cb: 0.1 }],
    ['Tenfold pair', { left: 1, right: 1, ca: 0.01, cb: 1 }],
    'E=\\tfrac{0.05916}{2}\\log_{10}(c_R/c_L)',
    'The concentration ratio stays at 100, so the potential difference is unchanged.',
  ],
  'ACT-41': [
    'Move the cutting plane upwards at constant tilt. What happens to eccentricity?',
    'Eccentricity',
    ['Low cut', { tilt: 30, offset: 0.5 }],
    ['High cut', { tilt: 30, offset: 1.5 }],
    'e=\\sqrt2\\sin\\theta',
    'Tilt controls eccentricity. Raising the intercept rescales the ellipse. Use the axis values because the graph fits the new curve.',
  ],
  'ACT-42': [
    'For the same frequency multiplier, how does the period change from sine to tangent?',
    'Period (°)',
    ['Sine', { fn: 0, freq: 2 }],
    ['Tangent', { fn: 2, freq: 2 }],
    'T_{\\sin}=360^\\circ/B,\\quad T_{\\tan}=180^\\circ/B',
    'A half turn reverses both sine and cosine, leaving their ratio unchanged where it exists.',
  ],
  'ACT-43': [
    'Cut equal squares from a 60 cm sheet. How does the derivative change across the maximum?',
    'Derivative',
    ['8 cm cut', { problem: 1, resource: 60, size: 8 }],
    ['12 cm cut', { problem: 1, resource: 60, size: 12 }],
    "V'=(60-2x)(60-6x)",
    'The derivative goes from positive to negative at 10 cm. The other root leaves a base with zero area.',
  ],
  'ACT-44': [
    'Square a number and take its square root. How does the result change when the input goes from −3 to +3?',
    'Output',
    ['Input −3', { pair: 2, x: -3, mode: 0 }],
    ['Input +3', { pair: 2, x: 3, mode: 0 }],
    '\\sqrt{x^2}=\\lvert x\\rvert',
    'Squaring discards the original sign. A square root only inverts squaring on a nonnegative domain.',
  ],
  'ACT-45': [
    'Choose complementary groups from eight objects. How does the number of unordered choices change?',
    'Selections',
    ['Choose two', { n: 8, r: 2, order: 1 }],
    ['Choose six', { n: 8, r: 6, order: 1 }],
    '\\binom82=\\binom86',
    'Every chosen pair identifies exactly one group of six left behind.',
  ],
  'ACT-46': [
    'With a 5 kg mass on the handle, what happens to acceleration when you double the lever arm?',
    'Acceleration (rad/s²)',
    ['Half metre', { load: 5, arm: 0.5 }],
    ['Full metre', { load: 5, arm: 1 }],
    '\\alpha=Fr/(I_0+mr^2)',
    'Torque doubles, but inertia grows from 2.25 to 6 kg·m². Greater leverage does not guarantee greater acceleration.',
  ],
  'ACT-47': [
    'How does peak generator EMF change if the rotation rate doubles?',
    'EMF (V)',
    ['300 rpm', { rpm: 300 }],
    ['600 rpm', { rpm: 600 }],
    '\\mathcal E_{max}=NBA\\omega',
    'The flux changes twice as fast. The frequency also doubles.',
  ],
  'ACT-49': [
    'How does binding per nucleon change from carbon-12 to iron-56?',
    'Binding per nucleon (MeV)',
    ['Carbon-12', { z: 6, n: 6 }],
    ['Iron-56', { z: 26, n: 30 }],
    'E_b/A=\\Delta m c^2/A',
    'Dividing by the number of nucleons lets us compare average binding across nuclei of different sizes.',
  ],
  'ACT-50': [
    'What happens to hole density as the number of ionised donors increases?',
    'Holes / intrinsic',
    ['Few donors', { doping: 1 }],
    ['Many donors', { doping: 30 }],
    'p=n_i^2/n',
    'For this fixed-temperature equilibrium model, minority carriers decrease as majority carriers increase.',
  ],
  'ACT-53': [
    'Double the side length without changing the cell type. What happens to particle density?',
    'Particles per nm³',
    ['Small cube', { kind: 2, side: 0.3 }],
    ['Large cube', { kind: 2, side: 0.6 }],
    '\\rho_N=4/a^3',
    'Four particles belong to either face-centred cell. The larger volume is eight times the smaller one.',
  ],
  'ACT-54': [
    'How does the iron attack index change when scratched paint is replaced with scratched copper?',
    'Iron attack index',
    ['Paint', { coat: 1, scratch: 1 }],
    ['Copper', { coat: 3, scratch: 1 }],
    '\\ce{Fe -> Fe^2+ + 2e^-}',
    'Copper coupled to exposed iron can accelerate local corrosion. The multiplier here is illustrative.',
  ],
  'ACT-55': [
    'Keep the same repeat count but replace ethene with propene. What happens to chain mass?',
    'Chain contribution (g/mol)',
    ['Ten ethene units', { steps: 10 }],
    ['Ten propene units', { steps: 10, kind: 1 }],
    'M\\approx nM_{repeat}',
    'Replacing a hydrogen by a methyl group adds the mass of CH₂ per unit. End groups are excluded.',
  ],
  'ACT-56': [
    'Reflect a complex number across the real axis. What happens to its modulus?',
    'Modulus',
    ['Original', { a: 3, b: 4, c: 0, d: 0 }],
    ['Conjugate', { a: 3, b: 4, op: 4 }],
    '\\lvert a-bi\\rvert=\\sqrt{a^2+b^2}',
    'Reflection changes the imaginary sign and preserves distance from zero.',
  ],
  'ACT-58': [
    'For the same loan, how does paying 500 birr extra each month affect total interest?',
    'Final interest (birr)',
    ['Base payment', { mode: 1, years: 3 }],
    ['Extra payment', { mode: 1, years: 3, extra: 500 }],
    'I_t=iB_{t-1}',
    'Earlier repayment lowers the outstanding balance used for each following month’s interest. Compare both schedules.',
  ],
  'ACT-61': [
    'Does a heavier block reach the same point faster on a smooth ramp?',
    'Speed (m/s)',
    ['mass 1', { mass: 1 }],
    ['mass 4', { mass: 4 }],
    'v=\\sqrt{2g\\Delta h}',
    'Mass multiplies both the energy released and the kinetic energy. It cancels when solving for speed.',
  ],
  'ACT-62': [
    'Double the speed while staying on the same circle. What happens to inward acceleration?',
    'Acceleration (m/s²)',
    ['speed 4', { speed: 4 }],
    ['speed 8', { speed: 8 }],
    'a=v^2/r',
    'The velocity turns twice as quickly and its magnitude doubles. Acceleration quadruples.',
  ],
  'ACT-63': [
    'Add heat from the first appearance of liquid water until the last ice melts. How does temperature change?',
    'Temperature (°C)',
    ['heat 42', { heat: 42 }],
    ['heat 376', { heat: 376 }],
    'Q=mL_f',
    'At the melting point the extra energy changes the fraction of liquid.',
  ],
  'ACT-64': [
    'Raise the centre of mass above the same base. How does the tipping angle change?',
    'Critical tilt (°)',
    ['height 1', { height: 1 }],
    ['height 2', { height: 2 }],
    '\\tan\\theta_c=d/h',
    'For the same edge distance d, a higher centre brings the weight line to the edge at a smaller tilt.',
  ],
  'ACT-65': [
    'Double the secondary turns with the same resistive load. What happens to transferred power?',
    'Power each side (W)',
    ['secondary 100', { secondary: 100 }],
    ['secondary 200', { secondary: 200 }],
    'P=V_s^2/R',
    'The secondary voltage doubles. The load current also doubles, so the source supplies four times the power.',
  ],
  'ACT-66': [
    'At the same nonzero impact parameter, how does raising beam energy affect scattering?',
    'Deflection (°)',
    ['energy 2', { energy: 2 }],
    ['energy 8', { energy: 8 }],
    '\\tan(\\theta/2)\\propto 1/E',
    'A faster alpha particle turns less during the encounter.',
  ],
  'ACT-67': [
    'Raise the photon flux at a fixed frequency above threshold. What happens to the stopping voltage?',
    'Stopping potential (V)',
    ['flux 25', { flux: 25 }],
    ['flux 100', { flux: 100 }],
    'eV_s=hf-\\phi',
    'More photons can release more electrons. The energy per photon stays fixed.',
  ],
  'ACT-68': [
    'Move from nitrogen to oxygen. How does the number of unpaired electrons change?',
    'Unpaired spins',
    ['N₂', { atom: 2 }],
    ['O₂', { atom: 3 }],
    '(\\pi^*_{2p_x})^1(\\pi^*_{2p_y})^1',
    'The two extra electrons occupy different antibonding orbitals with parallel spins.',
  ],
  'ACT-69': [
    'Expose four times the surface area. How does the time to half concentration change?',
    'Half-time (s)',
    ['area 1', { area: 1 }],
    ['area 4', { area: 4 }],
    't_{1/2}=\\ln(2)/k_{\\rm eff}',
    'More exposed surface increases the effective rate in this first-order model.',
  ],
  'ACT-70': [
    'Add the same 5 mmol of base to two equal-ratio buffers. Which way does final pH move as the buffer gets stronger?',
    'pH',
    ['5 mmol each', { dose: 5, acid: 5, salt: 5 }],
    ['20 mmol each', { dose: 5, acid: 20, salt: 20 }],
    '\\mathrm{pH}\\approx pK_a+\\log_{10}([A^-]/[HA])',
    'The smaller dose of weak acid is exhausted. The larger buffer still has acid left.',
  ],
  'ACT-71': [
    'Move the line anchor upward without turning the line. How does the number of crossings change here?',
    'Intersections',
    ['ay 0', { ay: 0 }],
    ['ay 3', { ay: 3 }],
    'd<r\\Rightarrow 2\\text{ crossings}',
    'Compare the perpendicular distance from the centre with the radius. At equality only one crossing remains.',
  ],
  'ACT-72': [
    'Move the cancelled root to another distinct position. How many inputs remain excluded?',
    'Excluded inputs',
    ['a −2', { a: -2 }],
    ['a 2', { a: 2 }],
    '(x-a)/(x-a)=1\\quad(x\\ne a)',
    'Cancellation never restores an input excluded by the original denominator.',
  ],
  'ACT-73': [
    'For x squared and x plus one, switch from product to composition. How does the slope at one change?',
    'Slope',
    ['Product', { x: 1, rule: 0 }],
    ['Composition', { x: 1, rule: 2 }],
    "(f\\circ g)'(x)=f'(g(x))g'(x)",
    'The product gives 2 times 2 plus 1. The chain gives 2 times 2 times 1.',
  ],
  'ACT-74': [
    'Double the water depth in a cone at constant inflow. What happens to the rise rate?',
    'Rise (cm/s)',
    ['depth 25', { shape: 1, depth: 25 }],
    ['depth 50', { shape: 1, depth: 50 }],
    'dh/dt=Q/(\\pi r^2)',
    'The water surface radius doubles and its area quadruples. The same flow raises the level a quarter as fast.',
  ],
  'ACT-75': [
    'Double the group size and split the same bill equally. How does each share change?',
    'Birr per person',
    ['people 2', { people: 2 }],
    ['people 4', { people: 4 }],
    's=C/n',
    'The total stays fixed. Twice as many people each pay half as much.',
  ],
  'ACT-59': [
    'Hold two sides fixed and replace the included angle by its supplement. How does the area change?',
    'Area',
    ['30 degrees', { mode: 1, angle: 30 }],
    ['150 degrees', { mode: 1, angle: 150 }],
    'K=\\tfrac12bc\\sin A',
    'Supplementary angles have equal sines. The third side changes even though the area is the same.',
  ],
}
export function Predict({
  exercise,
  initial,
  view,
}: {
  exercise: Exercise
  initial: Inputs
  view: Definition['view']
}) {
  const [guess, choose] = useState<number | null>(null)
  const edit = useContext(Edit)
  const [question, key, a, b, tex, why] = exercise
  const revealed = guess !== null
  const results = useMemo(
    () =>
      revealed ? [a, b].map(([, values]) => view({ ...initial, ...values }, 0).readings[key]) : [],
    [revealed, a, b, view, initial, key],
  )
  const correct = Math.sign(Number(results[1]) - Number(results[0]))
  return (
    <details className="probe-lesson">
      <summary>Predict and compare</summary>
      <p>{question}</p>
      <small>
        {a[0]} → {b[0]} · {key}
      </small>
      <div className="presets">
        {['Decreases', 'Stays equal', 'Increases'].map((v, i) => (
          <button key={v} aria-pressed={guess === i - 1} onClick={() => choose(i - 1)}>
            {v}
          </button>
        ))}
      </div>
      {guess !== null && (
        <>
          <p role="status" className="orbit-note">
            <AnswerOrbit correct={guess === correct} />
            <span>
              {guess === correct ? 'Correct.' : 'Compare the two readings.'} {key} ·{' '}
              {results.join(' → ')}
            </span>
          </p>
          <Formula tex={tex} />
          <p>{why}</p>
          <small>
            Load a setup to try your own variation. Other parameters return to defaults.
          </small>
          <div className="presets">
            {[a, b].map(([label, values]) => (
              <button key={label} onClick={() => edit({ ...initial, ...values })}>
                Load {label}
              </button>
            ))}
            <button onClick={() => choose(null)}>Try again</button>
          </div>
        </>
      )}
    </details>
  )
}
