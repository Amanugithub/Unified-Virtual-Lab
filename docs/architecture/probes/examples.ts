import { frame, type Timed, type Static, type Batch } from './contract.ts'

function check(ok: boolean, name: string) {
  if (!ok) throw Error(name)
}
const drop: Timed<{height:number}, {position:number; velocity:number}> = {
  kind: 'timed', stepSeconds: 0.1,
  duration: p => Math.sqrt(2*p.height/9.8),
  sample: (p,t) => ({ position: p.height - 4.9*t*t, velocity: -9.8*t })
}
for (const hz of [30,60]) {
  for (let tick=0; tick<=hz*3; tick++) {
    const f = frame(drop,{height:19.6},tick/hz,[])
    if (tick===hz) check(Math.abs(f.readings.position - 14.7)<1e-10,'drop at 1 s')
    if (tick>=2*hz) check(f.finished && f.seconds===2 && f.readings.position===0 &&
      f.readings.velocity===-19.6,'stop at impact')
  }
}
const secant: Static<{h:number}, {slope:number}> = {
  kind: 'static',
  evaluate: ({h}) => {
    if (h===0) throw Error('Choose a nonzero step')
    return { slope: ((1+h)**2 - 1)/h }
  }
}
for (const h of [-0.1,0.1]) {
  check(Math.abs(secant.evaluate({h}).slope-(2+h))<1e-10,'signed secant')
}
let rejected = false
try { secant.evaluate({h:0}) } catch { rejected = true }
check(rejected,'zero step')
const neutral: Static<{kw:number}, {pH:number}> = {
  kind: 'static', evaluate: ({kw}) => ({ pH: -Math.log10(Math.sqrt(kw)) })
}
check(neutral.evaluate({kw:1e-14}).pH === 7 &&
  neutral.evaluate({kw:2.5e-14}).pH.toFixed(3)==='6.801','neutral pH')

// A deterministic fixture for replay. This is not a statistical quality test.
const batch: Batch<{sides:number},{hits:number}> = {
  kind:'batch',
  run: ({sides},seed,count) => {
    let state=seed
    const outcomes=Array.from({length:count},()=>{
      state=(Math.imul(state,1664525)+1013904223)>>>0
      return 1+Math.floor(state/2**32*sides)
    })
    return {outcomes, readings:{hits:outcomes.filter(x=>x>=4).length}}
  }
}
const replay=()=>batch.run({sides:6},42,100)
const first=replay()
check(first.outcomes.length===100 && JSON.stringify(first)===JSON.stringify(replay()),'batch replay')
const row=structuredClone(first)
first.readings.hits=-1
check(row.readings.hits>=0,'independent observation')
console.log('Drop, secant, neutral pH, seeded replay and snapshot checks passed')

import { validateIndex, type Summary } from './contract.ts'
const entries: Summary[] = [
  { id:'SIM-PH-03', activity:'ACT-01', title:'Free fall',
    links:[{pair:'P11',topic:'Motion',source:'PH-03'}] },
  { id:'SIM-M12-06', activity:'ACT-02', title:'Secants',
    links:[{pair:'M12',topic:'Derivatives',source:'M12-06'}] }
]
const known = new Set(['ACT-01','ACT-02'])
validateIndex(entries,known)
for (const [fixture,id] of [
  [[...entries,entries[0]], 'SIM-PH-03'],
  [[{...entries[0],activity:'ACT-99'}], 'ACT-99'],
  [[entries[0],{...entries[1],activity:'ACT-01'}], 'ACT-01']
] as const) {
  let error = ''
  try { validateIndex(fixture,known) } catch (e) { error = String(e) }
  check(error.includes(id),'registry error should identify '+id)
}
console.log('Registry acceptance and rejection checks passed')
