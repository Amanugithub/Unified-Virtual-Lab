export function distribution(data: number[], width: number) {
  if (
    !data.length ||
    !Number.isFinite(width) ||
    width <= 0 ||
    data.some((v) => !Number.isFinite(v))
  )
    throw RangeError('Supply finite observations and positive width.')
  const n = data.length
  const mean = data.reduce((a, b) => a + b, 0) / n
  const variance = data.reduce((s, v) => s + (v - mean) ** 2, 0) / n
  const first = Math.min(0, Math.floor(Math.min(...data) / width))
  const bins = Array.from(
    { length: Math.floor(Math.max(...data) / width) - first + 1 },
    (_, i) => ({ low: (first + i) * width, count: 0 }),
  )
  for (const value of data) bins[Math.floor(value / width) - first].count++
  const grouped = bins.reduce((s, b) => s + (b.low + width / 2) * b.count, 0) / n
  const sorted = [...data].sort((a, b) => a - b)
  const median = (sorted[Math.floor((n - 1) / 2)] + sorted[Math.floor(n / 2)]) / 2
  const frequency = new Map<number, number>()
  for (const v of sorted) frequency.set(v, (frequency.get(v) ?? 0) + 1)
  const peak = Math.max(...frequency.values())
  const modes = peak === 1 ? [] : [...frequency.keys()].filter((x) => frequency.get(x) === peak)
  return { median, modes, mean, variance, sd: Math.sqrt(variance), bins, grouped }
}
