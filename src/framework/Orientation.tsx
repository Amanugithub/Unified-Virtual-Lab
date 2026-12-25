type Project = (point: [number, number, number]) => number[]
// Use the scene camera so the floor and compass follow even an inverted view.
export function GroundGrid({
  project,
  height = 0,
  light = false,
}: {
  project: Project
  height?: number
  light?: boolean
}) {
  const at = (x: number, z: number) => project([x, height, z]).slice(0, 2).join(',')
  const centre = project([0, height, 0]),
    side = project([100, height, 0]),
    back = project([0, height, 100])
  const area = Math.abs(
    (side[0] - centre[0]) * (back[1] - centre[1]) - (side[1] - centre[1]) * (back[0] - centre[0]),
  )
  return (
    <g
      aria-hidden="true"
      pointerEvents="none"
      stroke={light ? '#296759' : '#a6e2e5'}
      opacity={Math.min(0.21, area / 8500)}
      fill="none"
    >
      {Array.from({ length: 13 }, (_, i) => {
        const u = (i - 6) * 22
        return (
          <path
            key={i}
            d={'M' + at(u, -132) + 'L' + at(u, 132) + 'M' + at(-132, u) + 'L' + at(132, u)}
            strokeWidth={u === 0 ? 1.8 : 0.7}
          />
        )
      })}
    </g>
  )
}
export function Orientation({ project }: { project: Project }) {
  const origin = project([0, 0, 0])
  const axes = ['X', 'Y', 'Z'].map((name, i) => {
    const p = project([i === 0 ? 32 : 0, i === 1 ? 32 : 0, i === 2 ? 32 : 0])
    return {
      name,
      x: p[0] - origin[0],
      y: p[1] - origin[1],
      color: ['#ff9d79', '#73efc3', '#8fcaff'][i],
    }
  })
  // Separate overlapping labels when looking along a diagonal.
  for (let pass = 0; pass < 3; pass++)
    for (const [i, a] of axes.entries())
      for (const b of axes.slice(i + 1)) {
        const x = b.x - a.x,
          y = b.y - a.y,
          d = Math.hypot(x, y)
        if (d >= 21) continue
        const dx = ((d > 1 ? x / d : 1) * (21 - d)) / 2,
          dy = ((d > 1 ? y / d : 0) * (21 - d)) / 2
        a.x -= dx
        a.y -= dy
        b.x += dx
        b.y += dy
      }
  return (
    <g
      className="axis-compass"
      transform="translate(54 54)"
      pointerEvents="none"
      aria-label="Model orientation, Y up"
    >
      <circle r="47" fill="#0f2738" fillOpacity=".9" stroke="#76abbf" strokeOpacity=".48" />
      {axes.map(({ name, color, x, y }) => (
        <g key={name}>
          <line x2={-x * 0.84} y2={-y * 0.84} stroke={color} strokeDasharray="3 3" opacity=".52" />
          <line x2={x} y2={y} stroke={color} strokeWidth="2.4" />
        </g>
      ))}
      <circle r="3" fill="white" />
      {axes.map(({ name, color, x, y }) => (
        <g key={name} transform={'translate(' + x + ' ' + y + ')'}>
          <circle r="10" fill={color} />
          <text
            style={{ fill: '#112b39', fontSize: 13, fontWeight: 800 }}
            textAnchor="middle"
            y="4.5"
          >
            {name}
          </text>
        </g>
      ))}
    </g>
  )
}
