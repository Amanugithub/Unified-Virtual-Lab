import type { Point } from '../../framework/Chart'

type Term = {
  tex: string
  at: (x: number) => number
  derivative: (x: number) => number
  constant: boolean
}
// Propagate the chain rule separately so sampling the graph remains inexpensive.
// A non-finite derivative signals a domain boundary or an unsupported local rule.
function outer(name: string, u: number) {
  switch (name) {
    case 'sin':
      return Math.cos(u)
    case 'cos':
      return -Math.sin(u)
    case 'tan':
      return 1 / Math.cos(u) ** 2
    case 'sqrt':
      return 0.5 / Math.sqrt(u)
    case 'abs':
      return u === 0 ? NaN : Math.sign(u)
    case 'exp':
      return Math.exp(u)
    case 'ln':
      return 1 / u
    case 'log':
      return 1 / (u * Math.LN10)
    case 'floor':
    case 'ceil':
      return Number.isInteger(u) ? NaN : 0
    case 'asin':
      return 1 / Math.sqrt(1 - u * u)
    case 'acos':
      return -1 / Math.sqrt(1 - u * u)
    case 'atan':
      return 1 / (1 + u * u)
    default:
      return NaN
  }
}
function derivative(op: string, a: Term, b: Term, x: number) {
  const u = a.at(x),
    v = b.at(x),
    du = a.derivative(x),
    dv = b.derivative(x)
  if (![u, v, du, dv].every(Number.isFinite)) return NaN
  switch (op) {
    case '+':
      return du + dv
    case '-':
      return du - dv
    case '*':
      return du * v + dv * u
    case '/':
      return (du - (u / v) * dv) / v
    case '^':
      if (b.constant) return v === 0 ? 0 : v * u ** (v - 1) * du
      return u > 0 ? u ** v * (dv * Math.log(u) + (v * du) / u) : NaN
    default:
      return NaN
  }
}
const constant = { constant: true, derivative: () => 0 }

const functions = new Map<string, (x: number) => number>([
  ['sin', Math.sin],
  ['cos', Math.cos],
  ['tan', (x) => (Math.abs(Math.cos(x)) < 1e-14 ? NaN : Math.tan(x))],
  ['sqrt', Math.sqrt],
  ['abs', Math.abs],
  ['exp', Math.exp],
  ['ln', Math.log],
  ['log', Math.log10],
  ['floor', Math.floor],
  ['ceil', Math.ceil],
  ['asin', Math.asin],
  ['acos', Math.acos],
  ['atan', Math.atan],
])
const precedence: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 4 }
const calculate: Record<string, (a: number, b: number) => number> = {
  '+': (a, b) => a + b,
  '-': (a, b) => a - b,
  '*': (a, b) => a * b,
  '/': (a, b) => a / b,
  '^': (a, b) => a ** b,
}
const finite = (y: number) => (Number.isFinite(y) ? y : NaN)

// Precedence climbing over a closed grammar. TeX is built only from known tokens.
export function parseFunction(source: string): Term {
  if (source.length > 120) throw Error('Use at most 120 characters.')
  const tokens =
    source
      .toLowerCase()
      .replace(/^\s*(?:y|f\s*\(\s*x\s*\))\s*=\s*/, '')
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/√/g, 'sqrt')
      .replace(/π/g, 'pi')
      .replace(/−/g, '-')
      .replace(/×/g, '*')
      .replace(/÷/g, '/')
      .replace(/\*\*/g, '^')
      .match(/\d+(?:\.\d*)?|\.\d+|[a-z]+|\S/g) ?? []
  if (tokens.length > 72) throw Error('Simplify the expression to 72 tokens or fewer.')
  let i = 0
  function close() {
    if (tokens[i++] !== ')') throw Error('Expected a closing parenthesis.')
  }
  function atom(): Term {
    const t = tokens[i++]
    if (!t) throw Error('Enter a value or x.')
    if (t === '-' || t === '+') {
      const arg = expression(3)
      return {
        constant: arg.constant,
        derivative: (x) => (t === '-' ? -arg.derivative(x) : arg.derivative(x)),
        tex: t + arg.tex,
        at: (x) => (t === '-' ? -arg.at(x) : arg.at(x)),
      }
    }
    if (t === '(') {
      const arg = expression(1)
      close()
      return { ...arg, tex: '\\left(' + arg.tex + '\\right)' }
    }
    if (t === 'x') return { constant: false, derivative: () => 1, tex: 'x', at: (x) => x }
    if (t === 'pi' || t === 'e')
      return {
        ...constant,
        tex: t === 'pi' ? '\\pi ' : 'e',
        at: () => (t === 'pi' ? Math.PI : Math.E),
      }
    if (Number.isFinite(Number(t))) return { ...constant, tex: t, at: () => Number(t) }
    const fn = functions.get(t)
    if (!fn) throw Error('Unknown symbol “' + t + '”. Use x as the variable.')
    if (tokens[i++] !== '(') throw Error('Use parentheses, like ' + t + '(x).')
    const arg = expression(1)
    close()
    const tex =
      t === 'sqrt'
        ? '\\sqrt{' + arg.tex + '}'
        : t === 'abs'
          ? '\\left|' + arg.tex + '\\right|'
          : '\\operatorname{' + t + '}\\left(' + arg.tex + '\\right)'
    return {
      tex,
      constant: arg.constant,
      derivative: (x) => (arg.constant ? 0 : finite(outer(t, arg.at(x)) * arg.derivative(x))),
      at: (x) => {
        const u = arg.at(x)
        return Number.isFinite(u) ? finite(fn(u)) : NaN
      },
    }
  }
  function expression(min: number): Term {
    let term = atom()
    while (i < tokens.length && tokens[i] !== ')') {
      const next = tokens[i]
      const implicit = next === '(' || /^[a-z]/.test(next)
      const op = implicit ? '*' : next
      if (!Object.hasOwn(precedence, op)) throw Error('Expected an operator before “' + next + '”.')
      const rank = precedence[op]
      if (rank < min) break
      if (!implicit) i++
      const a = term,
        b = expression(rank + (op === '^' ? 0 : 1))
      const tex =
        op === '/'
          ? '\\frac{' + a.tex + '}{' + b.tex + '}'
          : op === '^'
            ? '{' + a.tex + '}^{' + b.tex + '}'
            : a.tex + (op === '*' ? '\\cdot ' : op) + b.tex
      term = {
        tex,
        constant: a.constant && b.constant,
        derivative: (x) => finite(derivative(op, a, b, x)),
        at: (x) => {
          const left = a.at(x),
            right = b.at(x)
          return Number.isFinite(left) && Number.isFinite(right)
            ? finite(calculate[op](left, right))
            : NaN
        },
      }
    }
    return term
  }
  const result = expression(1)
  if (i !== tokens.length) throw Error('Unexpected closing parenthesis.')
  return result
}

// Break the path at invalid samples and unresolved jumps. Refine steep curves
// within the visible window before deciding whether two samples can connect.
export function sampleFunction(at: Term['at'], left = -7, right = 7, bottom = -7, top = 7) {
  const scale = (top - bottom) / 14
  const segments: Point[][] = []
  let line: Point[] = []
  function join(a: Point, b: Point, depth: number) {
    const [x, y] = a,
      [u, v] = b
    if (
      (y > top + scale && v > top + scale) ||
      (y < bottom - scale && v < bottom - scale) ||
      (!Number.isFinite(y) && !Number.isFinite(v))
    ) {
      line = []
      return
    }
    const mid = (x + u) / 2,
      w = at(mid)
    if (
      !Number.isFinite(y + v + w) ||
      Math.abs(w - (y + v) / 2) > 0.008 * scale ||
      Math.abs(y - v) > scale
    ) {
      if (depth < 6) {
        join(a, [mid, w], depth + 1)
        join([mid, w], b, depth + 1)
      } else line = []
      return
    }
    if (!line.length) {
      line = [a]
      segments.push(line)
    }
    line.push(b)
  }
  let prev: Point = [left, at(left)]
  for (let i = 1; i <= 1400; i++) {
    const x = left + (right - left) * (i / 1400)
    const next: Point = [x, at(x)]
    join(prev, next, 0)
    prev = next
  }
  return segments
}
