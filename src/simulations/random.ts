// Counter and MurmurHash3 finalizer shared by the synthetic experiments.
export function words(seed: number) {
  let state = seed
  return () => {
    state = (state + 0x9e3779b9) >>> 0
    let n = Math.imul(state ^ (state >>> 16), 0x85ebca6b)
    n = Math.imul(n ^ (n >>> 13), 0xc2b2ae35)
    n = (n ^ (n >>> 16)) >>> 0
    return n
  }
}
