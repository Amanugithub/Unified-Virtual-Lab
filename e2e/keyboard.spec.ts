import { expect, test, type Page } from '@playwright/test'

// Traverse the actual focus order, without Playwright moving focus to a locator.
async function activate(page: Page, name: string, reverse = false) {
  const control = page.getByRole(
    name.startsWith('Jump to ') ? 'link' : name === 'Elapsed time in seconds' ? 'slider' : 'button',
    {
      name,
      exact: true,
    },
  )
  const focused = control.and(page.locator(':focus'))
  for (let i = 0; i < 55; i++) {
    if (await focused.count()) {
      const outline = await page.evaluate(
        () => getComputedStyle(document.activeElement!).outlineStyle,
      )
      expect(outline, 'focus outline for ' + name).not.toBe('none')
      await page.keyboard.press(name === 'Elapsed time in seconds' ? 'End' : 'Enter')
      return
    }
    await page.keyboard.press(reverse ? 'Shift+Tab' : 'Tab')
  }
  throw Error('Could not reach ' + name + ' using the keyboard')
}

const workflows: Record<string, string[][]> = {
  'SIM-PH12-27': [['Small gap'], ['Wide gap']],
  'SIM-PH12-29': [['Red lamp'], ['Blue lamp']],
  'SIM-PH12-30': [['Half-wave trace'], ['Bridge trace'], ['Smoothed bridge']],
  'SIM-PH12-32': [['Active stage'], ['Driven hard']],
  'SIM-CH12-17': [['Two cells'], ['Four cells']],
  'SIM-PH-02': [['Acute pair'], ['Right angle']],
  'SIM-PH12-06': [['Outer marker'], ['Inner marker']],
  'SIM-PH12-10': [['Earth surface'], ['Twice the distance']],
  'SIM-PH12-13': [['Upper boundary'], ['Lower boundary']],
  'SIM-PH12-20': [['Closed vessel'], ['Valve open']],
  'SIM-CH-06': [['Nitrogen atom'], ['Oxygen atom']],
  'SIM-CH-12': [['Planar carbon'], ['Tetrahedral carbon']],
  'SIM-CH-10': [['Nonpolar pair'], ['Polar pair']],
  'SIM-CH12-01': [['Hydronium formation'], ['Lone pair donation']],
  'SIM-CH12-10': [['Inert anode'], ['Soluble anode']],
  'SIM-CH12-29': [['Short chain'], ['Complete chain']],
  'SIM-CH12-30': [['Loose chains'], ['Linked network']],
  'SIM-CH12-27': [['Half cover'], ['Full cover']],
  'SIM-CH12-31': [['Reference sky'], ['Transparent sky']],
  'SIM-CH12-33': [['Rain sample'], ['Long exposure']],
  'SIM-PH-20': [['Four LEDs'], ['Filament lamps']],
  'SIM-PH-23': [['Capture energy'], ['Reverse reaction']],
  'SIM-PH-24': [['Near detector'], ['Far detector']],
  'SIM-M12-30': [['Starting pay'], ['Higher pay']],
  'SIM-CH12-34': [['Iron with CO'], ['Iron with hydrogen']],
  'SIM-CH-19': [['Compact vessel'], ['Expanded vessel']],
  'SIM-CH12-13': [['Reference charge'], ['Double charge']],
  'SIM-CH12-20': [['Sealed chamber'], ['Open vent']],
  'SIM-CH12-23': [['Salt limited'], ['Limestone limited']],
  'SIM-CH12-26': [['Mixed glass'], ['Recycled glass']],
  'SIM-PH-09': [['Smooth slope'], ['Rough slope']],
  'SIM-PH-05': [['Small orbit'], ['Large orbit']],
  'SIM-PH-15': [['Melting ice'], ['Heating water']],
  'SIM-PH12-03': [['Low load'], ['High load']],
  'SIM-PH12-25': [['Equal windings'], ['Step down']],
  'SIM-CH-01': [['Gold foil'], ['Light target']],
  'SIM-CH-03': [['Violet beam'], ['Red beam']],
  'SIM-CH-13': [['Nitrogen pair'], ['Oxygen pair']],
  'SIM-CH-17': [['Coarse solid'], ['Powdered solid']],
  'SIM-CH12-04': [['Balanced buffer'], ['Base challenge']],
  'SIM-M-18': [['Secant line'], ['Tangent line']],
  'SIM-M-05': [['Single hole'], ['Double cancellation']],
  'SIM-M12-09': [['Product rule'], ['Chain rule']],
  'SIM-M12-12': [['Cylinder'], ['Cone']],
  'SIM-PH-08': [['Low anchors'], ['High anchors']],
  'SIM-PH12-21': [['Axial compass'], ['Twice as far']],
  'SIM-PH12-22': [['Air coil'], ['Iron core']],
  'SIM-PH-12': [['Thin insulation'], ['Double thickness']],
  'SIM-PH-14': [['Steel rail'], ['Aluminium rail']],
  'SIM-PH12-01': [['Air echo'], ['Water echo']],
  'SIM-CH-11': [['Cool copper'], ['Hot copper']],
  'SIM-CH12-05': [['Neutral salt'], ['Weak acid parent']],
  'SIM-CH12-09': [['Salt solution'], ['Weak electrolyte']],
  'SIM-CH12-08': [['Permanganate ion'], ['Dichromate ion']],
  'SIM-CH-16': [['High pressure'], ['Low pressure']],
  'SIM-CH12-24': [['Hard water soap'], ['Hard water detergent']],
  'SIM-M-06': [['Horizontal line'], ['Vertical line']],
  'SIM-M-27': [['Full price'], ['Sale price']],
  'SIM-M12-24': [['Base capacity'], ['Extra labour']],
  'SIM-M12-25': [['Direct proportion'], ['Delivery fee']],
  'SIM-PH-16': [['Opposite charges'], ['Equal positives']],
  'SIM-PH12-23': [['Slow pass'], ['Fast pass']],
  'SIM-PH-11': [['Elastic impact'], ['Stick together']],
  'SIM-M-25': [['Light cart'], ['Heavy cart']],
  'SIM-PH12-19': [['Uniform pipe'], ['Narrow throat']],
  'SIM-CH-20': [['Primary alcohol'], ['Secondary alcohol']],
  'SIM-CH-05': [['First shell'], ['Second shell']],
  'SIM-CH-07': [['Across a period'], ['Down a group']],
  'SIM-CH-08': [['Salt crystal'], ['Molten salt']],
  'SIM-CH12-14': [['Daniell cell'], ['Reverse leads']],
  'SIM-M-08': [['Level slice'], ['Parallel to generator']],
  'SIM-M-20': [['One cycle'], ['Double frequency']],
  'SIM-M12-10': [['Square enclosure'], ['Open box']],
  'SIM-M-02': [['First f then g'], ['First g then f']],
  'SIM-M-12': [['Ordered selections'], ['Unordered selections']],
  'SIM-PH12-07': [['Solid disc'], ['Thin hoop']],
  'SIM-PH12-26': [['Peak output'], ['Flux maximum']],
  'SIM-PH-19': [['Air gap'], ['Insert dielectric']],
  'SIM-PH-21': [['Helium nucleus'], ['Oxygen nucleus']],
  'SIM-PH12-28': [['Donor sample'], ['Acceptor sample']],
  'SIM-CH-09': [['Methane'], ['Water model']],
  'SIM-CH12-32': [['Light runoff'], ['High runoff']],
  'SIM-CH-14': [['Body centre'], ['Face centres']],
  'SIM-CH12-18': [['Damaged paint'], ['Damaged zinc']],
  'SIM-CH12-28': [['Ethene chain'], ['Propene chain']],
  'SIM-M-16': [['Add i'], ['Multiply by i']],
  'SIM-M12-21': [['First available'], ['Proportional sample']],
  'SIM-M12-26': [['Annual savings'], ['Monthly contributions']],
  'SIM-M-24': [['Right triangle'], ['Ambiguous case']],
  'SIM-M12-17': [['Eight slices'], ['Revolve the line']],
  'SIM-M-19': [['Slide right'], ['Mirror in vertical axis']],
  'SIM-M-14': [['Identity map'], ['Flatten square']],
  'SIM-M-15': [['Crossing lines'], ['Parallel lines']],
  'SIM-PH-06': [['At threshold'], ['Push harder']],
  'SIM-PH-18': [['Series loop'], ['Parallel branches']],
  'SIM-PH12-14': [['Equal pistons'], ['Wide output']],
  'SIM-PH12-08': [['One AU'], ['Four AU']],
  'SIM-CH-02': [['Equal mixture'], ['Natural silver']],
  'SIM-CH12-03': [['Concentrated acid'], ['Diluted acid']],
  'SIM-CH12-07': [['Before equivalence'], ['Equal moles']],
  'SIM-CH12-11': [['Silver · 96.5 C'], ['Copper · 96.5 C']],
  'SIM-M12-15': [['Above axis'], ['Below axis']],
  'SIM-PH12-12': [['Open arm higher'], ['Gas arm higher']],
  'SIM-M12-01': [['Halving'], ['Alternating']],
  'SIM-M-09': [['Inputs 00'], ['Inputs 01'], ['Inputs 10'], ['Inputs 11']],
  'SIM-PH-22': [
    ['Seed 42', 'Run batch'],
    ['Seed 73', 'Run batch'],
  ],
  'SIM-PH-03': [
    ['4.9 m drop', 'Elapsed time in seconds'],
    ['19.6 m drop', 'Elapsed time in seconds'],
  ],
  'SIM-M12-06': [['From left'], ['From right']],
  'SIM-CH12-02': [['Neutral 25 °C'], ['Neutral 37 °C']],
  'SIM-M-17': [['A then B'], ['B then A']],
  'SIM-M-01': [
    ['Floor left'],
    ['Floor right'],
    ['Removable hole left'],
    ['Removable hole right'],
    ['Reciprocal left'],
    ['Reciprocal right'],
  ],
  'SIM-M-10': [['Original data'], ['Move 20 to 19']],
  'SIM-M-26': [['Limit 4'], ['Limit 7']],
  'SIM-M-13': [
    ['Die · seed 42', 'Run batch', 'Repeat batch'],
    ['Die · seed 73', 'Run batch'],
  ],
  'SIM-PH12-04': [
    ['High arc', 'Elapsed time in seconds'],
    ['Low arc', 'Elapsed time in seconds'],
  ],
  'SIM-PH-13': [['Example 5.7'], ['Double water']],
  'SIM-PH12-17': [['Weigh in air'], ['Immerse in water']],
  'SIM-CH-15': [['Start volume'], ['Half volume'], ['100 kPa · 300 K'], ['100 kPa · 600 K']],
  'SIM-CH-04': [['3 → 2'], ['Reverse']],
  'SIM-CH-18': [[], ['Add 1 mol/L A'], ['Elapsed time in seconds']],
}
test.use({ viewport: { width: 1366, height: 768 } })
for (const [id, trials] of Object.entries(workflows)) {
  test(id + ' completes the guided observations with keyboard alone', async ({ page }) => {
    await page.goto('/#/lab/' + id + '/experiment')
    await page.locator('.instruction').waitFor()
    // Bypass the counting lab's long grid of selectable outcomes.
    if (id === 'SIM-M-12') await activate(page, 'Jump to parameters')
    for (const [i, actions] of trials.entries()) {
      for (const [j, action] of actions.entries()) {
        await activate(page, action, (i > 0 && j === 0) || action === 'Elapsed time in seconds')
      }
      await activate(page, 'Record observation')
      await expect(page.locator('.earned')).toHaveCount(i + 1)
    }
    await activate(page, 'Back to step 1 ↑')
    await expect(page.locator('.instruction')).toBeFocused()
    while (await page.getByRole('button', { name: 'Next step' }).count()) {
      await activate(page, 'Next step')
      await expect(page.locator('.instruction')).toBeFocused()
    }
    await activate(page, 'I’ve answered the question')
    await expect(page.getByText('Completed', { exact: true })).toBeFocused()
  })
}
