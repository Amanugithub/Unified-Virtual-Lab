import {
  investigation,
  field,
  whole,
  choice,
  Actions,
  Trend,
  fmt,
  task,
  Explain,
  Bars,
} from './kit'
import { finance } from './maths'
export default investigation({
  activity: 'ACT-58',
  source: 'Mathematics 12 §§5.2–5.3 · time value of money, saving and borrowing',
  notes:
    'Classroom model in birr. Constant nominal annual percentage compounded monthly. Deposits and payments occur at month end. Loan payments amortize principal with optional extra principal and a capped final payment. No fees, taxes or rounding between payments.',
  fields: [
    choice('mode', 'Plan', ['Savings', 'Loan']),
    field('principal', 'Opening principal (birr)', 12000, 100, 1000000, 100),
    field('rate', 'Annual rate (%)', 12, 0, 30, 0.25),
    whole('years', 'Term (years)', 1, 1, 30),
    field('deposit', 'Monthly savings (birr)', 0, 0, 10000, 50),
    field('extra', 'Extra loan payment (birr)', 0, 0, 10000, 50),
    whole('month', 'Inspect month', 1, 0, 360),
  ],
  cases: [
    ['Annual savings', {}, 'Compare the final balance with the opening principal.'],
    ['Monthly contributions', { deposit: 500 }, 'Separate deposits from interest.'],
  ],
  metric: 'Final interest (birr)',
  predict: 'How does the timing of deposits affect earned interest?',
  conclude: 'Compare paying extra each month on a loan with extending its term.',
  view(p) {
    const f = finance(p),
      loan = !!p.mode,
      month = Math.min(p.month, f.term),
      r = f.rows[month],
      last = f.rows[f.term],
      plain = finance({ ...p, extra: 0, deposit: 0 })
    const money = (x: number) => x.toFixed(2)
    return {
      challenge: task(
        'Pay a loan off before the end of its term.',
        'Add to the regular payment.',
        'Less outstanding principal means less future interest.',
        loan && !!f.payoff && f.payoff < f.term,
      ),
      scene: (
        <div className="math-view">
          <strong>
            {loan
              ? 'Base payment ' + money(f.base) + ' birr · cleared in ' + f.payoff + ' months'
              : 'Savings after ' + f.term + ' months · ' + money(last.balance) + ' birr'}
          </strong>
          <Trend
            title="Balance (birr)"
            axis="Month"
            max={f.term}
            discrete
            value={month}
            curves={[
              ['Selected plan', (t) => f.rows[t].balance],
              [loan ? 'No extra payments' : 'No deposits', (t) => plain.rows[t].balance],
            ]}
            set={['Inspect month', 'month']}
          />
          <Actions
            items={[
              [loan ? 'Switch to savings' : 'Switch to loan', { mode: 1 - p.mode }],
              ['No interest', { rate: 0 }],
              ['Add 500 monthly', { deposit: 500, extra: 500 }],
              ['Final month', { month: f.term }],
              ['First month', { month: 1 }],
            ]}
          />
          <strong>Month {month} · breakdown in birr</strong>
          <p>
            Opening balance {money(f.rows[Math.max(0, month - 1)].balance)}{' '}
            {month
              ? ' + ' +
                money(r.charge) +
                ' interest ' +
                (loan ? '− ' : '+ ') +
                money(r.amount) +
                (loan ? ' payment' : ' deposit')
              : ''}{' '}
            = {money(r.balance)} birr. Values shown to two decimals.
          </p>
          <Bars
            items={[
              [
                loan ? 'Principal repaid' : 'Total contributed',
                loan ? p.principal - r.balance : p.principal + r.paid,
              ],
              [loan ? 'Interest paid' : 'Interest earned', r.interest],
              ['Balance', r.balance],
            ]}
          />
          <details className="lab-task">
            <summary>Open monthly schedule</summary>
            <div className="study-ledger" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th>Month</th>
                    <th>Interest</th>
                    <th>{loan ? 'Paid' : 'Added'}</th>
                    <th>Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {f.rows.map((v) => (
                    <tr key={v.month} className={month === v.month ? 'current' : ''}>
                      <td>{v.month}</td>
                      <td>{money(v.charge)}</td>
                      <td>{money(v.amount)}</td>
                      <td>{money(v.balance)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </details>
          <Explain
            title="Check the recurrence"
            tex={loan ? 'B_{t+1}=B_t(1+i)-P' : 'B_{t+1}=B_t(1+i)+D'}
          >
            Monthly rate {fmt(p.rate / 12)}%.{' '}
            {loan
              ? 'Extra payments save ' +
                money(plain.rows[f.term].interest - last.interest) +
                ' birr of interest.'
              : 'With simple interest the opening principal alone would earn ' +
                money((p.principal * p.rate * p.years) / 100) +
                ' birr.'}{' '}
            The selected month stops at the end of the plan.
          </Explain>
        </div>
      ),
      readings: {
        Month: String(month),
        'Balance (birr)': money(r.balance),
        'Final interest (birr)': money(last.interest),
        'Final balance (birr)': money(last.balance),
        'Total paid in (birr)': money(last.paid + (loan ? 0 : p.principal)),
      },
    }
  },
})
