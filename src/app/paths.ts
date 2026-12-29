import { catalogue } from '../simulations/catalogue'
const routes: [string, string, number[]][] = [
  ['Motion in two dimensions', 'How does a launch turn into a curved path?', [4, 1, 9, 33, 27]],
  ['Atoms to crystals', 'How do electron arrangements shape a material?', [37, 38, 39, 51, 53]],
  ['Rates and accumulation', 'How can slope and area describe change?', [5, 2, 43, 16, 60]],
  ['Electricity and magnetism', 'How do charges produce current and motion?', [31, 25, 48, 32, 47]],
  [
    'Acids and the environment',
    'How does a solution respond to a change in composition?',
    [14, 3, 29, 30, 52],
  ],
  ['Chance and evidence', 'When does a sample represent the population?', [45, 8, 6, 57, 20]],
  ['Forces and machines', 'How can you transfer force through matter?', [24, 46, 26, 11, 17]],
  ['Energy and matter', 'How do energy, temperature and flow interact?', [10, 12, 35, 34, 42]],
  [
    'Geometry in action',
    'How can coordinates describe a shape and its image?',
    [59, 21, 22, 41, 56],
  ],
  [
    'From particles to devices',
    'What connects atomic structure to electronic switches?',
    [28, 49, 13, 50, 19],
  ],
  [
    'Chemistry of materials',
    'How can we build and protect useful materials?',
    [36, 55, 40, 15, 54],
  ],
  [
    'Models for decisions',
    'How can equations help you compare possible outcomes?',
    [44, 23, 7, 18, 58],
  ],
  [
    'Energy in motion',
    'When does a force change speed, direction or balance?',
    [64, 62, 61, 63, 65],
  ],
  [
    'From atoms to solutions',
    'How does microscopic structure explain observations?',
    [66, 67, 68, 69, 70],
  ],
  ['Quantities and change', 'How do constraints shape a mathematical model?', [75, 71, 72, 73, 74]],
  [
    'Fields and signals',
    'How do fields and waves carry information or exert a force?',
    [76, 77, 78, 81, 82],
  ],
  [
    'Heat and solutions',
    'How do energy and dissolved ions change what we observe?',
    [79, 80, 86, 83, 84],
  ],
  ['Balancing quantities', 'How do constraints determine a solution?', [85, 87, 88, 89, 90]],
  [
    'Electronics and energy',
    'How do circuits switch, convert and deliver electrical energy?',
    [91, 92, 93, 94, 95],
  ],
  ['Mechanics and fluids', 'How do motion and forces change with position?', [96, 97, 98, 99, 100]],
  [
    'Molecular and chemical behaviour',
    'How do electrons shape bonding and reactions?',
    [101, 102, 103, 104, 105],
  ],
  [
    'Materials and environmental science',
    'How do molecular changes affect materials, ecosystems and the atmosphere?',
    [106, 107, 108, 109, 110],
  ],
  [
    'Applied science and everyday decisions',
    'How can measurements and calculations guide a choice?',
    [111, 112, 113, 114, 115],
  ],
  [
    'Industrial chemistry',
    'How do chemical changes and material recovery shape industrial output?',
    [116, 117, 118, 119, 120],
  ],
]
export const paths = routes.map(([title, question, steps]) => ({
  title,
  question,
  labs: steps.map((n) => catalogue.find((l) => +l.activity.slice(4) === n)!),
}))
