import { defaults, type Definition } from '../src/framework/contracts'
import { predictions } from '../src/simulations/investigations/Predict'

// Question, correct response, two distractors, feedback.
const concepts: Record<number, [string, string, string, string, string]> = {
  1: [
    'From rest in uniform gravity, quadrupling drop height multiplies fall time by…',
    '2',
    '4',
    '16',
    'Distance is proportional to time squared.',
  ],
  2: [
    'As the horizontal step approaches zero at a smooth point, what does the secant slope approach?',
    'The derivative',
    'The area',
    'The intercept',
    'The derivative is the limit of difference quotients.',
  ],
  3: [
    'At fixed temperature, increasing hydronium concentration tenfold changes pH by…',
    '−1',
    '+1',
    '−10',
    'pH uses a negative base-ten logarithm.',
  ],
  4: [
    'Two equal vectors point in opposite directions. What is their sum?',
    'Zero vector',
    'A unit vector',
    'Double the first vector',
    'Each component cancels its opposite.',
  ],
  5: [
    'Replacing f(x) with f(x−3) shifts the graph…',
    'Right by 3',
    'Left by 3',
    'Down by 3',
    'The original input now occurs three units farther right.',
  ],
  6: [
    'Which statistic resists a single extreme outlier most effectively?',
    'Median',
    'Mean',
    'Range',
    'The median depends on the middle rank.',
  ],
  7: [
    'A bounded polygon has a linear objective. Where can you always find an optimum?',
    'At a vertex',
    'At the centre',
    'Outside the polygon',
    'If an entire edge is optimal, its endpoints are also optimal.',
  ],
  8: [
    'How many equally likely outcomes are there for two ordered six-sided dice?',
    '36',
    '12',
    '21',
    'Each of six first outcomes pairs with six second outcomes.',
  ],
  9: [
    'Without drag, what happens to horizontal velocity during flight?',
    'It stays constant',
    'It becomes zero at the peak',
    'It reverses at the peak',
    'Gravity only accelerates the ball vertically.',
  ],
  10: [
    'In an insulated mixture with no phase change, heat lost by the hot sample equals…',
    'Heat gained by the cold sample',
    'Total initial energy',
    'Zero',
    'Total energy is conserved.',
  ],
  11: [
    'Which quantity equals the buoyant force?',
    'Weight of displaced fluid',
    'Volume of displaced fluid',
    'Mass of the object',
    'The displaced fluid weight sets the upward force.',
  ],
  12: [
    'At fixed temperature and amount of ideal gas, halving volume changes pressure by a factor of…',
    '2',
    '0.5',
    '4',
    'Pressure times volume stays constant.',
  ],
  13: [
    'Which transition emits a photon?',
    'Level 3 to 2',
    'Level 2 to 3',
    'Level 1 to 4',
    'Moving to lower energy releases the difference.',
  ],
  14: [
    'At dynamic equilibrium, which quantities must be equal?',
    'Forward and reverse rates',
    'Reactant and product concentrations',
    'Rate constants',
    'Opposing reactions continue at equal rates.',
  ],
  15: [
    'Which quantity stays fixed when current doubles and time halves?',
    'Charge passed',
    'Current density at fixed area',
    'Duration',
    'Charge is current multiplied by time.',
  ],
  16: [
    'What does reversing the limits of a definite integral do?',
    'Reverses its sign',
    'Squares its value',
    'Always makes it zero',
    'Signed accumulation depends on direction.',
  ],
  17: [
    'In one stationary liquid, pressure at equal depth is…',
    'The same',
    'Larger in a wider vessel',
    'Smaller in a wider vessel',
    'Hydrostatic pressure depends on density, gravity and depth.',
  ],
  18: [
    'A geometric series with nonzero first term converges when…',
    'Absolute ratio is below 1',
    'Ratio exceeds 1',
    'Ratio equals −1',
    'Powers of the ratio must decay to zero.',
  ],
  19: [
    'Which gate outputs one only when both inputs are one?',
    'AND',
    'OR',
    'XOR',
    'AND requires both conditions to hold.',
  ],
  20: [
    'After three half-lives, what fraction remains on average?',
    '1/8',
    '1/3',
    '1/6',
    'Each half-life halves the expected count.',
  ],
  21: [
    'Which operation reverses the orientation of a triangle?',
    'Reflection',
    'Translation',
    'Rotation',
    'Reflection reverses the order of the vertices.',
  ],
  22: [
    'A square matrix with determinant zero has…',
    'No inverse',
    'An identity inverse',
    'A unique inverse',
    'A singular map cannot be undone on the whole space.',
  ],
  23: [
    'Two distinct parallel lines represent a system with…',
    'No solution',
    'One solution',
    'Infinitely many solutions',
    'A solution must lie on both lines.',
  ],
  24: [
    'Before slipping, static friction can…',
    'Adjust up to its limit',
    'Only equal its maximum',
    'Only be zero',
    'Static friction opposes impending relative motion.',
  ],
  25: [
    'Which quantity is equal across parallel branches?',
    'Potential difference',
    'Resistance',
    'Current',
    'Each branch connects the same two nodes.',
  ],
  26: [
    'In an ideal hydraulic press, the larger piston supplies more force and travels…',
    'A shorter distance',
    'A longer distance',
    'The same distance',
    'Both pistons displace equal volumes.',
  ],
  27: [
    'Where does a planet move fastest in an elliptical orbit?',
    'Nearest the star',
    'Farthest from the star',
    'At every point equally',
    'Equal areas are swept out in equal times.',
  ],
  28: [
    'An isotope mixture has a mean mass…',
    'Between the isotope masses',
    'Above both masses',
    'Equal to their sum',
    'Abundances are weights that sum to one.',
  ],
  29: [
    'Diluting a weak acid generally increases…',
    'Fraction ionised',
    'Acid concentration',
    'Hydronium concentration',
    'The fraction dissociated can rise as the total concentration falls.',
  ],
  30: [
    'What defines the equivalence point?',
    'Stoichiometric amounts have reacted',
    'pH always equals seven',
    'All liquid has evaporated',
    'Equivalence follows the balanced equation.',
  ],
  31: [
    'Reversing only the test charge reverses…',
    'Electric force',
    'Electric field',
    'Source charge',
    'Force equals test charge times field.',
  ],
  35: [
    'A steady incompressible stream enters a narrower pipe. Its speed…',
    'Increases',
    'Decreases',
    'Stays constant',
    'Volume flow rate is conserved.',
  ],
  37: [
    'How many electrons can share one orbital?',
    '2',
    '3',
    '6',
    'Paired electrons must have opposite spins.',
  ],
  48: [
    'In an isolated charged capacitor, inserting a dielectric keeps which quantity constant?',
    'Free charge',
    'Voltage',
    'Capacitance',
    'There is no external path for charge transfer.',
  ],
  51: [
    'Why is water bent rather than linear?',
    'Two central lone pairs',
    'No bond pairs',
    'Four bonded atoms',
    'Lone pairs occupy two of four electron domains.',
  ],
  52: [
    'Higher biological oxygen demand tends to…',
    'Reduce dissolved oxygen',
    'Produce pure oxygen',
    'Remove all nutrients',
    'Decomposition consumes dissolved oxygen.',
  ],
  57: [
    'What can persist even with a very large sample?',
    'Selection bias',
    'Exactly zero error',
    'Guaranteed representativeness',
    'More observations cannot repair a biased sampling frame.',
  ],
  60: [
    'A washer has outer radius R and inner radius r. Its area is…',
    'π(R²−r²)',
    'π(R−r)²',
    'π(R²+r²)',
    'Subtract the inner disk from the outer disk.',
  ],
}
export function quiz(d: Definition) {
  const n = Number(d.activity.slice(4))
  const exercise = predictions[d.activity]
  if (exercise) {
    const [question, key, a, b, , why] = exercise
    const values = [a, b].map(([, p]) => Number(d.view({ ...defaults(d), ...p }, 0).readings[key]))
    const correct = 1 + Math.sign(values[1] - values[0])
    return {
      question: question + ' ' + a[0] + ' → ' + b[0] + ' · ' + key,
      options: ['Decreases', 'Stays equal', 'Increases'],
      correct,
      why: values.join(' → ') + '. ' + why,
    }
  }
  const [question, answer, ...rest] = concepts[n]
  const correct = n % 3
  const options = rest.slice(0, 2)
  options.splice(correct, 0, answer)
  return { question, options, correct, why: rest[2] }
}
