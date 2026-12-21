export const subjects = { P: 'Physics', M: 'Mathematics', C: 'Chemistry' } as const
export type Subject = keyof typeof subjects
type Pair = `${Subject}${11 | 12}`
export interface Simulation {
  id: `SIM-${string}`
  activity: `ACT-${string}`
  title: string
  topic: string
  pairs: Pair[]
  objective: string
}
export const catalogue: Simulation[] = [
  {
    id: 'SIM-PH-03',
    activity: 'ACT-01',
    title: 'Free Fall',
    topic: 'Motion and acceleration',
    pairs: ['P11'],
    objective: 'Find how release height changes the time a ball takes to reach the ground.',
  },
  {
    id: 'SIM-M12-06',
    activity: 'ACT-02',
    title: 'Secants & Tangents',
    topic: 'Derivatives',
    pairs: ['M12'],
    objective: 'Compare slopes on either side of a point as the step shrinks.',
  },
  {
    id: 'SIM-CH12-02',
    activity: 'ACT-03',
    title: 'pH & Indicators',
    topic: 'Acids and bases',
    pairs: ['C12'],
    objective: 'Compare neutral water at two temperatures and interpret indicator colours.',
  },
  {
    id: 'SIM-M-17',
    activity: 'ACT-04',
    title: 'Planar Vectors',
    topic: 'Vector addition, dot product and projection',
    pairs: ['M11', 'P11'],
    objective: 'Reverse the order of two displacements and compare their resultants.',
  },
  {
    id: 'SIM-M-01',
    activity: 'ACT-05',
    title: 'Function Families',
    topic: 'Custom functions, graphs and discontinuities',
    pairs: ['M11'],
    objective: 'Probe both sides of a jump, hole and pole.',
  },
  {
    id: 'SIM-M-10',
    activity: 'ACT-06',
    title: 'Distribution & Spread',
    topic: 'Statistics, histograms and frequency polygons',
    pairs: ['M11', 'M12'],
    objective: 'Compare raw and grouped data before and after changing one observation.',
  },
  {
    id: 'SIM-M-26',
    activity: 'ACT-07',
    title: 'Linear Programming',
    topic: 'Optimization',
    pairs: ['M12'],
    objective: 'Compare corner values and test whether a minimum or maximum is attained.',
  },
  {
    id: 'SIM-M-13',
    activity: 'ACT-08',
    title: 'Probability Experiments',
    topic: 'Random experiments, sample spaces and events',
    pairs: ['M11'],
    objective: 'Compare the frequency of an event with its theoretical probability.',
  },
  {
    id: 'SIM-PH12-04',
    activity: 'ACT-09',
    title: 'Ball Trajectory',
    topic: 'Projectile motion',
    pairs: ['P12'],
    objective: 'Compare range and flight time for two launch angles.',
  },
  {
    id: 'SIM-PH-13',
    activity: 'ACT-10',
    title: 'Calorimetry',
    topic: 'Heat transfer',
    pairs: ['P11'],
    objective: 'Infer a material’s specific heat from the final temperature of a mixture.',
  },
  {
    id: 'SIM-PH12-17',
    activity: 'ACT-11',
    title: 'Buoyancy',
    topic: 'Apparent weight',
    pairs: ['P12'],
    objective: 'Compare an object’s weight in air and water with the weight of displaced water.',
  },
  {
    id: 'SIM-CH-15',
    activity: 'ACT-12',
    title: 'Gas Laws',
    topic: 'Pressure and volume',
    pairs: ['C11', 'P12'],
    objective: 'Explore how pressure, volume and temperature change when one stays fixed.',
  },
  {
    id: 'SIM-CH-04',
    activity: 'ACT-13',
    title: 'Hydrogen Spectra',
    topic: 'Energy levels',
    pairs: ['C11', 'P12'],
    objective: 'Explore hydrogen line series and reverse transitions to compare wavelengths.',
  },
  {
    id: 'SIM-CH-18',
    activity: 'ACT-14',
    title: 'Dynamic Equilibrium',
    topic: 'Reversible reactions',
    pairs: ['C11'],
    objective:
      'Compare rate changes with shifts caused by concentration, pressure and temperature.',
  },
  {
    id: 'SIM-CH12-11',
    activity: 'ACT-15',
    title: 'Electrolysis',
    topic: 'Current, charge and deposited mass',
    pairs: ['C12'],
    objective: 'Compare silver and copper deposits at equal charge.',
  },
  {
    id: 'SIM-M12-15',
    activity: 'ACT-16',
    title: 'Area & Accumulation',
    topic: 'Definite integrals and rectangle sums',
    pairs: ['M12'],
    objective: 'Compare the signed integral, geometric area and rectangle sum.',
  },
  {
    id: 'SIM-PH12-12',
    activity: 'ACT-17',
    title: 'Pressure Columns',
    topic: 'Gauge and absolute pressure',
    pairs: ['P12'],
    objective: 'Read the pressure difference across an open manometer.',
  },
  {
    id: 'SIM-M12-01',
    activity: 'ACT-18',
    title: 'Sequences & Series',
    topic: 'Arithmetic and geometric sums',
    pairs: ['M12'],
    objective: 'Compare patterns in terms and partial sums.',
  },
  {
    id: 'SIM-M-09',
    activity: 'ACT-19',
    title: 'Boolean Networks',
    topic: 'Digital logic gates and Boolean expressions',
    pairs: ['P12'],
    objective: 'Trace two binary inputs through a pair of gates.',
  },
  {
    id: 'SIM-PH-22',
    activity: 'ACT-20',
    title: 'Radioactive Decay',
    topic: 'Half-life and activity',
    pairs: ['P11'],
    objective: 'Compare a seeded population with expected decay over time.',
  },
  {
    id: 'SIM-M-19',
    activity: 'ACT-21',
    title: 'Plane Transformations',
    topic: 'Translation, reflection and rotation',
    pairs: ['M11'],
    objective: 'Follow a triangle through a slide, flip or turn and check its orientation.',
  },
  {
    id: 'SIM-M-14',
    activity: 'ACT-22',
    title: 'Matrix Studio',
    topic: 'Matrix products, determinants and row operations',
    pairs: ['M11'],
    objective: 'Build a matrix from two columns and see when its inverse disappears.',
  },
  {
    id: 'SIM-M-15',
    activity: 'ACT-23',
    title: 'Linear Systems',
    topic: 'Simultaneous equations and elimination',
    pairs: ['M11'],
    objective: 'Move two lines and classify their common points.',
  },
  {
    id: 'SIM-PH-06',
    activity: 'ACT-24',
    title: 'Friction Track',
    topic: 'Newton’s laws and friction',
    pairs: ['P11'],
    objective: 'Find the smallest push that breaks static friction and compare sliding forces.',
  },
  {
    id: 'SIM-PH-18',
    activity: 'ACT-25',
    title: 'DC Circuit Bench',
    topic: 'Current, resistance and Ohm’s law',
    pairs: ['P11'],
    objective: 'Build a network and compare voltmeter and ammeter readings.',
  },
  {
    id: 'SIM-PH12-14',
    activity: 'ACT-26',
    title: 'Hydraulic Press',
    topic: 'Pascal’s principle',
    pairs: ['P12'],
    objective: 'Trade piston distance for force while keeping work constant.',
  },
  {
    id: 'SIM-PH12-08',
    activity: 'ACT-27',
    title: 'Planetary Orbits',
    topic: 'Kepler’s laws',
    pairs: ['P12'],
    objective: 'Sweep equal time intervals and compare periods at different semi-major axes.',
  },
  {
    id: 'SIM-CH-02',
    activity: 'ACT-28',
    title: 'Isotope Mixer',
    topic: 'Atomic mass and abundance · silver, boron, lithium',
    pairs: ['C11'],
    objective: 'Blend silver, boron or lithium isotopes and infer abundance from an average mass.',
  },
  {
    id: 'SIM-CH12-03',
    activity: 'ACT-29',
    title: 'Weak Acids & Bases',
    topic: 'Ionisation and dilution',
    pairs: ['C12'],
    objective: 'Track ionisation on dilution and check the five percent approximation.',
  },
  {
    id: 'SIM-CH12-07',
    activity: 'ACT-30',
    title: 'Titration Bench',
    topic: 'Strong acid and base neutralisation',
    pairs: ['C12'],
    objective: 'Estimate an unknown acid concentration and compare the endpoint with equivalence.',
  },
]
export interface Filters {
  layout?: 'gallery' | 'compact'
  group?: 'all' | 'method' | 'subject' | 'grade' | 'az'
  subject: Subject | ''
  grade: string
  query: string
}
export const initialFilters: Filters = { subject: '', grade: '', query: '' }

export function matches(lab: Simulation, filters: Filters) {
  const query = filters.query.trim().toLowerCase()
  return lab.pairs.filter((pair) => {
    const subject = pair[0] as Subject
    return (
      (!filters.subject || filters.subject === subject) &&
      pair.endsWith(filters.grade) &&
      [lab.title, lab.topic, subjects[subject], lab.id].some((value) =>
        value.toLowerCase().includes(query),
      )
    )
  })
}
