import { ControlHelp } from '../../framework/ControlHelp'
import { useState } from 'react'
import type { Definition, EditorProps } from '../../framework/contracts'
import { fmt } from '../../framework/contracts'
import { Formula, texNumber } from '../../framework/Math'
import { Dropdown } from '../../framework/Dropdown'
import {
  operations,
  multiply,
  describe,
  calculate,
  eliminate,
  applyMove,
  minor,
  cofactor,
  determinant,
  type Operation,
  type RowMove,
  type Matrix,
} from './matrices'
import './studio.css'

type Book = { a: string[][]; b: string[][]; op: Operation; factor: string; moves: RowMove[] }
const numeric = (a: string[][]) => a.map((row) => row.map(Number))
const strings = (a: Matrix) => a.map((row) => row.map(String))
const parse = (s: string): Book => JSON.parse(s)
const encode = JSON.stringify
const square = (op: Operation) => ['Determinant', 'Inverse', 'Solve system'].includes(op)
const usesB = (op: Operation) => ['Add', 'Subtract', 'Multiply', 'Solve system'].includes(op)
function resize(a: string[][], rows: number, cols: number) {
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => a[i]?.[j] ?? String(Number(i === j))),
  )
}
function layout(
  book: Book,
  op: Operation,
  r = book.a.length,
  c = book.a[0].length,
  n = book.b[0].length,
): Book {
  if (op !== 'Row operations') c = Math.min(3, c)
  const a = resize(book.a, r, square(op) ? r : c)
  const b = !usesB(op)
    ? book.b
    : resize(
        book.b,
        op === 'Multiply' ? c : r,
        op === 'Multiply' ? n : op === 'Solve system' ? 1 : c,
      )
  return { ...book, a, b, op, moves: [] }
}
const tex = (m: Matrix) =>
  '\\begin{bmatrix}' +
  m.map((row) => row.map((n) => texNumber(fmt(n))).join('&')).join('\\\\') +
  '\\end{bmatrix}'
const plain = (m: Matrix) => m.map((row) => '[' + row.map(fmt).join(', ') + ']').join(' ')
function validate(s: string) {
  const { a, b, op, factor, moves } = parse(s)
  const entries = [...a.flat(), ...(usesB(op) ? b.flat() : []), ...(op === 'Scale' ? [factor] : [])]
  if (
    entries.some(
      (v) =>
        !v.trim() ||
        !Number.isFinite(+v) ||
        Math.abs(+v) > 99 ||
        Math.abs(+v * 100 - Math.round(+v * 100)) > 1e-8,
    )
  )
    return 'Use values from −99 to 99 with up to two decimal places.'
  if (
    moves
      .reduce(applyMove, numeric(a))
      .flat()
      .some((x) => Math.abs(x) > 1e6)
  )
    return 'Row values exceed one million. Undo the last step.'
}
function Editor({ value, change, inputs: p, editInputs, error }: EditorProps) {
  const [target, setTarget] = useState(0),
    [source, setSource] = useState(1),
    [factor, setFactor] = useState('-1')
  if (!value)
    return (
      <div className="presets">
        <button
          onClick={() => {
            setTarget(0)
            setSource(1)
            change(
              encode({
                a: strings([
                  [p.a, p.b],
                  [p.c, p.d],
                ]),
                b: strings([
                  [2, 1],
                  [1, 3],
                ]),
                factor: '2',
                moves: [],
                op: 'Multiply',
              }),
            )
          }}
        >
          Open matrix workbench
        </button>
      </div>
    )
  const book = parse(value),
    { a, b, op, moves } = book
  const save = (next: Book) => change(encode(next))
  const r = a.length,
    c = a[0].length
  const dimension = (
    label: string,
    n: number,
    update: (next: number) => void,
    options = [2, 3],
  ) => (
    <div>
      <small>{label}</small>
      <ControlHelp
        label={label}
        text={
          label === 'Target row'
            ? 'Select the row to change.'
            : label === 'Source row'
              ? 'Select the row used to modify the target row.'
              : 'Resize the matrix along this dimension. Linked dimensions follow the operation.'
        }
      />
      <Dropdown
        label={label}
        value={String(n)}
        options={options.map((i) => ({ label: String(i), value: String(i) }))}
        onChange={(v) => update(+v)}
      />
    </div>
  )
  const table = (name: 'a' | 'b', data: string[][]) => (
    <div>
      <strong>
        {name.toUpperCase()} · {data.length} × {data[0].length}
      </strong>
      <ControlHelp
        label="Matrix entries"
        text="Edit the number at any row and column to recalculate the result."
      />{' '}
      <div
        className="matrix-cells"
        style={{ gridTemplateColumns: 'repeat(' + data[0].length + ',minmax(0,1fr))' }}
      >
        {data.map((row, i) =>
          row.map((v, j) => (
            <input
              type="number"
              step="any"
              key={i + '-' + j}
              aria-label={name.toUpperCase() + ' row ' + (i + 1) + ' column ' + (j + 1)}
              value={v}
              onChange={(e) =>
                save({
                  ...book,
                  moves: [],
                  [name]: data.map((line, k) =>
                    k === i ? line.map((x, l) => (l === j ? e.target.value : x)) : line,
                  ),
                })
              }
            />
          )),
        )}
      </div>
    </div>
  )
  const example = (a: Matrix, b: Matrix, op: Operation) => {
    setTarget(0)
    setSource(1)
    save({ ...book, a: strings(a), b: strings(b), op, moves: [] })
  }
  const row = (kind: RowMove['kind']) => (
    <button
      disabled={
        !!error ||
        moves.length >= 30 ||
        (kind !== 'Multiply row' && target === source) ||
        (kind !== 'Swap' && (!Number.isFinite(+factor) || !+factor || Math.abs(+factor) > 99))
      }
      onClick={() =>
        save({
          ...book,
          moves: [...moves, { kind, target, source, factor: kind === 'Swap' ? 1 : +factor }],
        })
      }
    >
      {kind}
    </button>
  )
  const current = moves.reduce(applyMove, numeric(a))
  return (
    <div className="matrix-editor">
      <div className="presets">
        <button onClick={() => change('')}>Return to map</button>
        {r === 2 && c === 2 && (
          <button
            disabled={
              !!error ||
              current
                .flat()
                .some((v) => Math.abs(v) > 10 || Math.abs(v * 100 - Math.round(v * 100)) > 1e-8)
            }
            onClick={() => {
              const [a, b, c, d] = current.flat()
              editInputs({ a, b, c, d }, true)
            }}
          >
            Map current A
          </button>
        )}
      </div>
      <strong>Matrix workbench</strong>
      <div className="presets">
        {operations.map((name) => (
          <button
            key={name}
            aria-pressed={name === op}
            onClick={() => {
              if (name !== op) save(layout(book, name))
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <p>
        {
          {
            Multiply: 'Match A columns with B rows. Try swapping the factors.',
            Add: 'Add corresponding entries. Both matrices have the same shape.',
            Subtract: 'Subtract each entry of B from the matching entry of A.',
            Scale: 'Multiply every entry of A by the scalar.',
            Transpose: 'Every row of A becomes a column.',
            Determinant: 'Expand along the top row, then inspect any cofactor.',
            Inverse: 'Test whether multiplying by the inverse gives the identity.',
            'Solve system':
              'Enter the coefficients in A and the constants in B. Compare two solution methods.',
            'Row operations': 'Try reducing an augmented matrix to echelon form.',
          }[op]
        }
      </p>
      <div className="matrix-size">
        {dimension('A rows', r, (v) => {
          setTarget(0)
          setSource(1)
          save(layout(book, op, v))
        })}
        {!square(op) &&
          dimension(
            'A columns',
            c,
            (v) => save(layout(book, op, r, v)),
            op === 'Row operations' ? [2, 3, 4] : [2, 3],
          )}
        {op === 'Multiply' &&
          dimension('B columns', b[0].length, (v) => save(layout(book, op, r, c, v)), [1, 2, 3])}
      </div>
      <div className="matrix-pair">
        {table('a', a)}
        {usesB(op) && table('b', b)}
      </div>
      {op === 'Scale' && (
        <>
          <ControlHelp label="Scalar" text="Multiply every matrix entry by this number." />{' '}
          <label>
            Scalar{' '}
            <input
              type="number"
              step="any"
              value={book.factor}
              onChange={(e) => save({ ...book, factor: e.target.value })}
            />
          </label>
        </>
      )}
      {op === 'Row operations' && (
        <>
          <p>
            Change the target row, swap it with the source, or add a multiple of the source. Editing
            A starts a new calculation.
          </p>
          <div className="matrix-size">
            {dimension(
              'Target row',
              target + 1,
              (v) => setTarget(v - 1),
              r === 2 ? [1, 2] : [1, 2, 3],
            )}
            {dimension(
              'Source row',
              source + 1,
              (v) => setSource(v - 1),
              r === 2 ? [1, 2] : [1, 2, 3],
            )}
            <ControlHelp
              label="Multiplier"
              text="Scale a row by this factor or use this multiple of the source row during addition."
            />{' '}
            <label>
              Multiplier{' '}
              <input
                type="number"
                step="any"
                value={factor}
                onChange={(e) => setFactor(e.target.value)}
              />
            </label>
          </div>
          <div className="presets">
            {row('Swap')}
            {row('Multiply row')}
            {row('Add multiple')}
            <button
              disabled={!moves.length}
              onClick={() => save({ ...book, moves: moves.slice(0, -1) })}
            >
              Undo row
            </button>
            <button onClick={() => save({ ...book, moves: [] })}>Restore A</button>
          </div>
          <small>
            Use different rows and a nonzero multiplier up to 99 in magnitude. {moves.length} of 30
            steps.
          </small>
        </>
      )}
      {op === 'Multiply' && b[0].length === r && (
        <div className="presets">
          <button onClick={() => save({ ...book, a: b, b: a })}>Swap factors</button>
        </div>
      )}
      {error && <p role="alert">{error}</p>}
      <div className="presets">
        <button
          onClick={() =>
            example(
              [
                [1, 2, 3],
                [4, 5, 6],
              ],
              [
                [2, 0],
                [1, 2],
                [0, 1],
              ],
              'Multiply',
            )
          }
        >
          Rectangular product
        </button>
        <button
          onClick={() =>
            example(
              [
                [1, 2, 1],
                [0, 1, 0],
                [3, -1, 5],
              ],
              [[1], [0], [1]],
              'Determinant',
            )
          }
        >
          Explore cofactors
        </button>
        <button
          onClick={() =>
            example(
              [
                [1, 1, 1],
                [2, -1, 1],
                [1, 2, -1],
              ],
              [[6], [3], [2]],
              'Solve system',
            )
          }
        >
          Three unknowns
        </button>
        <button
          onClick={() =>
            example(
              [
                [1, 2, 1, 0],
                [3, 4, 0, 1],
              ],
              [[1], [2]],
              'Row operations',
            )
          }
        >
          Reduce to inverse
        </button>
      </div>
    </div>
  )
}
function Result({
  a,
  b,
  op,
  result,
}: {
  a: Matrix
  b: Matrix
  op: Operation
  result: Matrix | null
}) {
  const [cell, pick] = useState(0)
  const expand = op === 'Determinant' || op === 'Inverse'
  const cells = expand ? a : result
  const i = cells ? Math.floor(cell / cells[0].length) : 0,
    j = cells ? cell % cells[0].length : 0
  return (
    <div className="matrix-answer">
      {result ? (
        <Formula
          tex={
            {
              Multiply: 'AB',
              Add: 'A+B',
              Subtract: 'A-B',
              Transpose: 'A^T',
              Scale: 'kA',
              Determinant: '\\det A',
              Inverse: 'A^{-1}',
              'Row operations': 'A_{\\rm current}',
              'Solve system': 'X',
            }[op] +
            '=' +
            (op === 'Determinant' ? texNumber(fmt(result[0][0])) : tex(result))
          }
        />
      ) : (
        <strong>Singular matrix · no inverse</strong>
      )}
      {op === 'Multiply' && <p>Pick a product entry to see which row and column make it.</p>}
      {expand && (
        <p>
          Pick an entry of A to remove its row and column. The remaining determinant gives the
          minor.
        </p>
      )}
      {cells && (expand || op === 'Multiply') && (
        <div className="presets">
          {cells.map((row, r) =>
            row.map((_, c) => (
              <button
                key={r + '-' + c}
                aria-pressed={r === i && c === j}
                onClick={() => pick(r * row.length + c)}
              >
                {expand ? 'A' : 'Product'} {r + 1},{c + 1}
              </button>
            )),
          )}
        </div>
      )}
      {op === 'Multiply' && result && (
        <Formula
          tex={
            a[i].map((v, k) => '(' + v + ')(' + b[k][j] + ')').join('+') + '=' + fmt(result[i][j])
          }
        />
      )}
      {expand && (
        <>
          <Formula
            tex={
              'C_{' +
              (i + 1) +
              (j + 1) +
              '}=(-1)^{' +
              (i + 1) +
              '+' +
              (j + 1) +
              '}\\det' +
              tex(minor(a, i, j)) +
              '=' +
              fmt(cofactor(a, i, j))
            }
          />
          <Formula
            tex={
              '\\det A=' +
              a[0].map((v, k) => '(' + v + ')(' + fmt(cofactor(a, 0, k)) + ')').join('+') +
              '=' +
              fmt(determinant(a))
            }
          />
        </>
      )}
      {op === 'Inverse' && result && (
        <Formula
          tex={
            'AA^{-1}=' +
            tex(multiply(a, result).map((row) => row.map((x) => (Math.abs(x) < 1e-9 ? 0 : x))))
          }
        />
      )}
    </div>
  )
}
export const workbench: NonNullable<Definition['custom']> = {
  Editor,
  replaces: ['a', 'b', 'c', 'd', 'x', 'y'],
  validate,
  view(_, value) {
    const book = parse(value),
      { op, moves } = book,
      a = numeric(book.a),
      b = numeric(book.b)
    const result = calculate(moves.reduce(applyMove, a), b, op, +book.factor)
    const system = op === 'Solve system' ? eliminate(a, b) : null
    return {
      scene: (
        <div className="math-view matrix-answer">
          {a.length === a[0].length && op !== 'Row operations' && (
            <small>
              {a.every((row, i) => row.every((v, j) => v === Number(i === j)))
                ? 'Identity matrix'
                : a.every((row, i) => row.every((v, j) => i === j || v === 0))
                  ? 'Diagonal matrix'
                  : a.every((row, i) => row.every((v, j) => v === a[j][i]))
                    ? 'Symmetric matrix'
                    : 'Square matrix'}{' '}
              · {determinant(a) === 0 ? 'Singular' : 'Invertible'}
            </small>
          )}
          {system ? (
            <>
              <strong>{system.status}</strong>
              {result && (
                <>
                  <p>Cramer’s rule · replace each column with B in turn.</p>
                  {result.map(([x], j) => (
                    <Formula
                      key={j}
                      tex={
                        'x_{' +
                        (j + 1) +
                        '}=\\frac{' +
                        fmt(
                          determinant(
                            a.map((row, i) => row.map((v, k) => (k === j ? b[i][0] : v))),
                          ),
                        ) +
                        '}{' +
                        fmt(determinant(a)) +
                        '}=' +
                        fmt(x)
                      }
                    />
                  ))}
                </>
              )}
              <details>
                <summary>Compare with row reduction</summary>
                {system.steps.map(({ m, label }, i) => (
                  <div key={i}>
                    <p>{label}</p>
                    <Formula
                      tex={
                        '\\left[\\begin{array}{' +
                        'c'.repeat(a.length) +
                        '|c}' +
                        m.map((row) => row.map((v) => texNumber(fmt(v))).join('&')).join('\\\\') +
                        '\\end{array}\\right]'
                      }
                    />
                  </div>
                ))}
              </details>
            </>
          ) : (
            <Result
              key={op + a.length + a[0].length + b[0].length}
              a={a}
              b={b}
              op={op}
              result={result}
            />
          )}
          {moves.map((move, i) => (
            <p key={i}>
              {i + 1}. {describe(move)}
            </p>
          ))}
        </div>
      ),
      readings: {
        Operation: op,
        Result: result
          ? op === 'Determinant'
            ? fmt(result[0][0])
            : plain(result)
          : (system?.status ?? 'No inverse'),
      },
      extraCells: {
        A: plain(a),
        ...(usesB(op) ? { B: plain(b) } : {}),
        ...(op === 'Scale' ? { Scalar: book.factor } : {}),
        ...(moves.length ? { 'Row steps': moves.map(describe).join(' · ') } : {}),
      },
    }
  },
}
