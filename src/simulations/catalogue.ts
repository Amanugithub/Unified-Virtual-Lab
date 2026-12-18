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
    topic: 'Vector addition',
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
    topic: 'Statistics',
    pairs: ['M11', 'M12'],
    objective: 'Compare raw and grouped data before and after changing one observation.',
  },
  {
    id: 'SIM-M-26',
    activity: 'ACT-07',
    title: 'Linear Programming',
    topic: 'Optimization',
    pairs: ['M12'],
    objective: 'Move a constraint and identify which vertex maximizes the objective.',
  },
  {
    id: 'SIM-M-13',
    activity: 'ACT-08',
    title: 'Probability Experiments',
    topic: 'Random trials',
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
    objective: 'Investigate volume at constant temperature and at constant pressure.',
  },
  {
    id: 'SIM-CH-04',
    activity: 'ACT-13',
    title: 'Hydrogen Spectra',
    topic: 'Energy levels',
    pairs: ['C11', 'P12'],
    objective: 'Compare wavelengths when a hydrogen transition is reversed.',
  },
  {
    id: 'SIM-CH-18',
    activity: 'ACT-14',
    title: 'Dynamic Equilibrium',
    topic: 'Reversible reactions',
    pairs: ['C11'],
    objective: 'Compare the effect of adding reactant with changing both reaction rates.',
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
]
export interface Filters {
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
