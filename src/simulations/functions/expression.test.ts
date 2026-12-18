import { expect, it } from 'vitest'
import { parseFunction, sampleFunction } from './expression'
it('combines implicit products, right-associated powers, unary signs and radians', () => {
  expect(parseFunction('-x^2 + 2x + (x+1)(x-1)').at(3)).toBe(5)
  expect(parseFunction('f(x) = √(x²) + x³').at(-2)).toBe(-6)
  expect(parseFunction('2^3^2').at(0)).toBe(512)
  expect(parseFunction('2^-2').at(1)).toBe(0.25)
  expect(parseFunction('2sin(pi/2) + ln(e) + log(100)').at(0)).toBeCloseTo(5, 12)
  expect(parseFunction('sqrt(abs(x))').at(-4)).toBe(2)
})
it('rejects unexpected symbols and incomplete expressions', () => {
  for (const bad of [
    '',
    'x +',
    'foo(x)',
    'x;1',
    '2 3',
    '(x',
    'x)',
    'sin x',
    'x.constructor',
    'x'.repeat(121),
  ])
    expect(() => parseFunction(bad)).toThrow()
})
it('leaves domain gaps, poles and jumps unconnected', () => {
  for (const source of ['1/(x-0.123)', 'floor(x)', 'tan(x)']) {
    const lines = sampleFunction(parseFunction(source).at)
    expect(lines.length).toBeGreaterThan(1)
    const split = source.startsWith('1') ? 0.123 : source === 'tan(x)' ? Math.PI / 2 : 0
    for (const line of lines) expect(line[0][0] < split && line.at(-1)![0] >= split).toBe(false)
  }
  expect(parseFunction('sqrt(-1)^0').at(0)).toBeNaN()
  expect(
    sampleFunction(parseFunction('sqrt(x)').at)
      .flat()
      .every(([x]) => x >= 0),
  ).toBe(true)
})
