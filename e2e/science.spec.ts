import { test, expect } from '@playwright/test'
import { catalogue } from '../src/simulations/catalogue'

// Display fixtures follow the scientific review and the ACT-31–45 worked checks in expansion.md.
const cases: Record<
  string,
  { button?: string; seconds?: number; expected: Record<string, string> }
> = {
  'ACT-31': { expected: { 'Potential (V)': '0' } },
  'ACT-32': { expected: { Turns: '100' } },
  'ACT-33': { expected: { 'Momentum (kg·m/s)': '4' } },
  'ACT-34': { expected: { 'Period (s)': '3.14159' } },
  'ACT-35': { expected: { 'Outlet speed (m/s)': '1' } },
  'ACT-36': { expected: { Formula: 'C3H8O' } },
  'ACT-37': { expected: { 'Shell capacity': '2' } },
  'ACT-38': { expected: { Element: 'Sodium' } },
  'ACT-39': { expected: { Formula: 'NaCl' } },
  'ACT-40': { expected: { 'Cell voltage (V)': '1.1' } },
  'ACT-41': { expected: { Section: 'Circle' } },
  'ACT-42': { expected: { Value: '0' } },
  'ACT-43': { expected: { 'Area (cm²)': '300' } },
  'ACT-44': { expected: { Output: '9' } },
  'ACT-45': { expected: { Selections: '20' } },
  'ACT-46': { expected: { 'Torque (N·m)': '2' } },
  'ACT-47': { expected: { 'Frequency (Hz)': '10' } },
  'ACT-48': { expected: { 'Charge (nC)': '0' } },
  'ACT-49': { expected: { 'Mass number': '4' } },
  'ACT-50': { expected: { 'Current (mA)': '0' } },
  'ACT-51': { expected: { Shape: 'Tetrahedral' } },
  'ACT-52': { expected: { 'Day of minimum': '13' } },
  'ACT-53': { expected: { 'Particles per cell': '1' } },
  'ACT-54': { expected: { 'Iron attack index': '10' } },
  'ACT-55': { expected: { 'Monomers left': '9' } },
  'ACT-56': { expected: { 'Real output': '2' } },
  'ACT-57': { expected: { 'Sample mean': '57.45' } },
  'ACT-58': { expected: { 'Balance (birr)': '12120.00' } },
  'ACT-59': { expected: { Area: '6' } },
  'ACT-61': { expected: { 'Heat (J)': '0' } },
  'ACT-62': { expected: { 'Acceleration (m/s²)': '8' } },
  'ACT-63': { expected: { 'Temperature (°C)': '0' } },
  'ACT-64': { expected: { 'Critical tilt (°)': '45' } },
  'ACT-65': { expected: { 'Output RMS (V)': '12' } },
  'ACT-66': { expected: { 'Target protons': '79' } },
  'ACT-67': { expected: { 'Photon energy (eV)': '3.0996' } },
  'ACT-68': { expected: { 'Bond order': '3' } },
  'ACT-69': { expected: { 'Initial rate (M/s)': '0.05' } },
  'ACT-70': { expected: { pH: '4.76' } },
  'ACT-71': { expected: { Intersections: '2' } },
  'ACT-72': { expected: { 'Excluded inputs': '2' } },
  'ACT-73': { expected: { Slope: '5' } },
  'ACT-74': { expected: { 'Rise (cm/s)': '1' } },
  'ACT-76': { expected: { 'Required right (N)': '60' } },
  'ACT-77': { expected: { 'Field (µT)': '30' } },
  'ACT-78': { expected: { 'Pull (N)': '0.000243954' } },
  'ACT-79': { expected: { 'Conduction (W)': '1.2' } },
  'ACT-80': { expected: { 'Change (mm)': '6' } },
  'ACT-81': { expected: { 'Signal speed (m/ms)': '0.343' } },
  'ACT-82': { expected: { 'Resistance (Ω)': '0.168' } },
  'ACT-83': { expected: { pH: '7' } },
  'ACT-84': { expected: { 'Current (mA)': '2.528' } },
  'ACT-85': { expected: { 'Electrons needed': '5' } },
  'ACT-86': { expected: { 'Boiling point (°C)': '75.9381' } },
  'ACT-87': { expected: { 'Free surfactant (mmol)': '4' } },
  'ACT-88': { expected: { Distance: '3' } },
  'ACT-89': { expected: { 'Profit (birr)': '0' } },
  'ACT-91': { expected: { 'Coil current (mA)': '57.0128' } },
  'ACT-92': { expected: { 'Device current (mA)': '10' } },
  'ACT-93': { expected: { 'Pulse rate (Hz)': '50' } },
  'ACT-94': { expected: { 'Collector (mA)': '2' } },
  'ACT-95': { expected: { 'Runtime (h)': '4' } },
  'ACT-96': { expected: { 'Dot product': '6' } },
  'ACT-97': { expected: { 'Tangential velocity (m/s)': '4' } },
  'ACT-98': { expected: { 'Gravity (m/s²)': '9.81' } },
  'ACT-99': { expected: { 'Block bottom (cm)': '20' } },
  'ACT-100': { expected: { 'Gauge pressure (kPa)': '100' } },
  'ACT-101': { expected: { 'Unpaired electrons': '3' } },
  'ACT-102': { expected: { 'Ideal angle (°)': '120' } },
  'ACT-103': { expected: { 'Well depth': '1' } },
  'ACT-104': { expected: { 'Protons transferred (mmol)': '2' } },
  'ACT-105': { expected: { 'Anode amount (mmol)': '0.259108' } },
  'ACT-106': { expected: { 'Water molecules': '5' } },
  'ACT-107': { expected: { 'Strain (%)': '25' } },
  'ACT-108': { expected: { 'Water loss (kg N/ha)': '26.2533' } },
  'ACT-109': { expected: { 'Surface temperature (K)': '288.011' } },
  'ACT-110': { expected: { 'Rain pH': '4.98798' } },
  'ACT-111': { expected: { 'Monthly energy (kWh)': '6' } },
  'ACT-112': { expected: { 'Total Q (MeV)': '4.44884' } },
  'ACT-113': { expected: { 'Expected counts': '128' } },
  'ACT-114': { expected: { 'Income tax (birr)': '700' } },
  'ACT-115': { expected: { 'Recovered product (g)': '89.6' } },
  'ACT-116': { expected: { 'Final product (mol)': '2.17153' } },
  'ACT-117': { expected: { 'Primary output (g)': '48.6' } },
  'ACT-118': { expected: { 'Chamber filled (%)': '58.4087' } },
  'ACT-119': { expected: { 'Soda ash (g)': '636' } },
  'ACT-120': { expected: { 'Accepted output (kg)': '85.7725' } },
  'ACT-90': { expected: { 'Best profit (birr)': '36' } },
  'ACT-75': { expected: { 'Total (birr)': '100' } },
  'ACT-60': { expected: { 'Exact measure': '3' } },
  'ACT-21': { expected: { Area: '3' } },
  'ACT-22': { expected: { Determinant: '1' } },
  'ACT-23': { expected: { Solutions: 'One' } },
  'ACT-24': { expected: { 'Acceleration (m/s²)': '0' } },
  'ACT-25': { expected: { 'Total current (A)': '2' } },
  'ACT-26': { expected: { 'Output force (N)': '100' } },
  'ACT-27': { expected: { 'Period (years)': '1' } },
  'ACT-28': { expected: { 'Mean mass (u)': '107.905' } },
  'ACT-29': { expected: { Approximation: 'Within 5% rule' } },
  'ACT-30': { expected: { Phase: 'Acid excess' } },
  'ACT-17': { expected: { 'Gauge (Pa)': '4586.18', 'Absolute (Pa)': '100586.175' } },
  'ACT-18': { expected: { 'Last term': '17', 'Partial sum': '57' } },
  'ACT-19': { button: 'Inputs 01', expected: { 'First output': '1', 'Final output': '1' } },
  'ACT-20': {
    button: 'Run batch',
    expected: { 'Expected survivors': '100', 'Expected activity (Bq)': '6.93147' },
  },
  'ACT-01': {
    seconds: 2,
    expected: { 'Position (m)': '0', 'Velocity (m/s)': '-19.6', 'Elapsed (s)': '2' },
  },
  'ACT-02': {
    button: 'From left',
    expected: { 'Secant slope': '1.9', 'Tangent slope': '2', 'Normal slope': '-0.5' },
  },
  'ACT-03': { button: 'Neutral 37 °C', expected: { pH: '6.801', Classification: 'Neutral' } },
  'ACT-04': { expected: { Resultant: '(9, 8)', Magnitude: '12.0416 units' } },
  'ACT-05': { button: 'Floor left', expected: { x: '-1.2', 'f(x)': '-2' } },
  'ACT-06': { expected: { 'Raw mean': '14', Variance: '37.75', 'Midpoint mean': '13.75' } },
  'ACT-07': { expected: { Maximum: '3' } },
  'ACT-08': {
    button: 'Run batch',
    expected: { Theoretical: '3/6 ≈ 0.5', Observed: '0.53', Matches: '53' },
  },
  'ACT-09': {
    seconds: 1.6,
    expected: { 'Horizontal (m)': '24', 'Vertical change (m)': '19.2', 'Range (m)': '60' },
  },
  'ACT-10': {
    expected: {
      'Final (°C)': '22.4',
      'Water heat (J)': '4018.56',
      'Sample heat (J)': '-4018.56',
      'Inferred c (J/kg·K)': '452.541',
    },
  },
  'ACT-11': {
    button: 'Immerse in water',
    expected: { 'Weight (N)': '19.6', 'Buoyant force (N)': '9.8', 'Spring balance': '9.8 N' },
  },
  'ACT-12': {
    button: 'Half volume',
    expected: { 'Pressure (kPa)': '200', 'Volume (m³)': '0.012471' },
  },
  'ACT-13': {
    expected: {
      'Atomic ΔE (J)': '-3.02778e-19',
      'Photon energy (J)': '3.02778e-19',
      Wavelength: '656.917 nm',
      Region: 'Visible',
    },
  },
  'ACT-15': {
    button: 'Copper · 96.5 C',
    expected: { 'Charge (C)': '96.5', 'Deposit (g)': '0.03175' },
  },
  'ACT-16': {
    expected: {
      'Signed integral': '2.66667',
      'Area (square units)': '2.66667',
      'Rectangle sum': '2.625',
    },
  },
  'ACT-14': {
    button: 'Add 1 mol/L A',
    seconds: 3,
    expected: { 'B (mol/L)': '2.66658', 'Total (mol/L)': '4', 'B limit (mol/L)': '2.66667' },
  },
}

for (const { activity, id } of catalogue) {
  test(
    activity + ' agrees with reference readings and preserves geometry across modes',
    async ({ page }) => {
      const { button, seconds, expected } = cases[activity]
      await page.goto('/#/lab/' + id + '/explore')
      if (button) await page.getByRole('button', { name: button, exact: true }).click()
      if (seconds) await page.getByLabel('Elapsed time in seconds').fill(String(seconds))
      const metrics = page.locator('.display .metrics')
      await expect(metrics).toBeVisible()
      const read = () =>
        metrics
          .locator('div')
          .evaluateAll((rows) =>
            Object.fromEntries(
              rows.map((row) => [
                row.querySelector('dt')!.getAttribute('aria-label'),
                row.querySelector('dd')!.getAttribute('aria-label'),
              ]),
            ),
          )
      const geometry = () =>
        page.locator('.display').evaluate((scene) =>
          Array.from(
            scene.querySelectorAll('path,circle,rect,line,polyline,polygon,[style]'),
            (node) =>
              Array.from(node.attributes)
                .filter((a) =>
                  /^(d|x[12]?|y[12]?|cx|cy|r|width|height|points|transform|style)$/.test(a.name),
                )
                .map((a) => [a.name, a.value]),
          ),
        )
      const values = await read()
      expect(values).toMatchObject(expected)
      const figure = await geometry()
      expect(figure.length).toBeGreaterThan(0)
      expect(JSON.stringify(figure)).not.toMatch(/NaN|Infinity/)
      await page.getByRole('link', { name: 'Experiment', exact: true }).click()
      await expect(page.locator('nav a.active')).toHaveText('Experiment')
      expect(await read()).toEqual(values)
      expect(await geometry()).toEqual(figure)
    },
  )
}
test('a rounded pH does not imply neutrality or earn neutral guide credit', async ({ page }) => {
  await page.goto('/#/lab/SIM-CH12-02/experiment')
  await page.locator('#h').fill('1.000001e-7')
  await expect(page.locator('.neutral-note')).toContainText('rounds to the neutral value')
  await expect(page.locator('.metrics')).toContainText('Acidic')
  await page.getByRole('button', { name: 'Record observation', exact: true }).click()
  await expect(page.locator('.earned')).toHaveCount(0)
})
