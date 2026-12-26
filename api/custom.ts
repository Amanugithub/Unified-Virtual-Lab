import { z } from 'zod'
import { BadRequestException } from '@nestjs/common'
import { events, rules } from '../src/simulations/probability/model'
import { gateNames, parseTree, arity } from '../src/simulations/logic/tree'
import { ordered, isNetwork, inputNames } from '../src/simulations/logic/network'
import { operations } from '../src/simulations/investigations/matrices'
import type { Definition, Inputs } from '../src/framework/contracts'

const pin = z.int().min(0).max(8)
const coordinate = z.number().min(-1000).max(5000)
const wire = z.string().max(8)
const network = z.strictObject({
  extra: z.array(z.union([z.literal(0), z.literal(1)])).max(2),
  out: z.array(wire).min(1).max(2),
  parts: z
    .array(
      z.strictObject({
        id: z.string().regex(/^G[1-9][0-9]*$/),
        gate: z.enum(gateNames),
        x: coordinate,
        y: coordinate,
        from: z.array(wire).max(2),
      }),
    )
    .max(24),
})
const matrix = z
  .array(z.array(z.string().max(100)).min(1).max(4))
  .min(1)
  .max(3)
  .refine((m) => m.every((r) => r.length === m[0].length))
const book = z.strictObject({
  a: matrix,
  b: matrix,
  op: z.enum(operations),
  factor: z.string(),
  moves: z
    .array(
      z.strictObject({
        kind: z.enum(['Swap', 'Multiply row', 'Add multiple']),
        target: z.int().nonnegative(),
        source: z.int().nonnegative(),
        factor: z.number().min(-99).max(99),
      }),
    )
    .max(30),
})
const gas = z.strictObject({
  temperature: z.number().min(250).max(400),
  dose: z.number().min(0).max(3),
  volume: z.number().min(0.5).max(4),
})
const board = z.strictObject({
  branches: z.array(z.strictObject({ a: pin, b: pin, ohms: z.number().min(0).max(100) })).max(200),
  probes: z.tuple([pin, pin]),
})
const assay = z.strictObject({
  sample: z.int().min(0).max(2),
  initial: z.number().min(0).max(50),
  delivered: z.number().min(0).max(50),
  guess: z.string(),
  checked: z.boolean(),
  orange: z.boolean(),
})
const pair = z.tuple([z.string(), z.string()])
function requireValid(condition: boolean) {
  if (!condition) throw Error()
}
export function checkCustom(d: Definition, inputs: Inputs, value?: string) {
  if (!value) return
  try {
    requireValid(!!d.custom)
    switch (d.activity) {
      case 'ACT-08': {
        const [a, b, r, ...rest] = value.split(':')
        const size = events[inputs.event].sides
        requireValid(
          a.length === size &&
            /^[01]+$/.test(a) &&
            !rest.length &&
            (b === undefined ||
              (b.length === size &&
                /^[01]+$/.test(b) &&
                /^\d$/.test(r) &&
                Number(r) < rules.length)),
        )
        break
      }
      case 'ACT-19': {
        if (!isNetwork(value)) {
          parseTree(value)
          break
        }
        const net = network.parse(JSON.parse(value))
        const ids = net.parts.map((g) => g.id)
        const sources = new Set(['', ...inputNames(net), ...ids])
        requireValid(
          new Set(ids).size === ids.length &&
            net.out.every((v) => sources.has(v)) &&
            net.parts.every(
              (p) => p.from.length === arity(p.gate) && p.from.every((v) => sources.has(v)),
            ),
        )
        ordered(net)
        break
      }
      case 'ACT-22': {
        const m = book.parse(JSON.parse(value))
        const rows = m.a.length,
          cols = m.a[0].length
        requireValid(rows >= 2 && cols >= 2 && (cols <= 3 || m.op === 'Row operations'))
        if (['Inverse', 'Determinant', 'Solve system'].includes(m.op)) requireValid(rows === cols)
        if (['Add', 'Subtract'].includes(m.op))
          requireValid(m.b.length === rows && m.b[0].length === cols)
        if (m.op === 'Multiply') requireValid(m.b.length === cols)
        if (m.op === 'Solve system') requireValid(m.b.length === rows && m.b[0].length === 1)
        requireValid(m.moves.every((move) => move.target < m.a.length && move.source < m.a.length))
        break
      }
      case 'ACT-14':
        gas.parse(JSON.parse(value))
        break
      case 'ACT-25':
        board.parse(JSON.parse(value))
        break
      case 'ACT-30':
        assay.parse(JSON.parse(value))
        break
      case 'ACT-44':
      case 'ACT-73':
        pair.parse(JSON.parse(value))
        break
    }
    requireValid(!d.custom?.validate?.(value))
  } catch {
    throw new BadRequestException('Invalid custom model.')
  }
}
