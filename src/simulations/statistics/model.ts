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
  return { mean, variance, sd: Math.sqrt(variance), bins, grouped }
}
