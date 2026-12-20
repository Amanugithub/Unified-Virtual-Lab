import { Bookmark, Undo2, X } from 'lucide-react'
import type { Snapshot, Field } from './contracts'
import { Notation } from './Math'

export function Reference({
  base,
  pin,
  live,
  restore,
  disabled,
  fields,
}: {
  base?: Snapshot
  pin: (s?: Snapshot) => void
  live: Snapshot
  restore: (s: Snapshot) => void
  disabled: boolean
  fields: Field[]
}) {
  const changes = base ? fields.filter((f) => base.inputs[f.key] !== live.inputs[f.key]) : []
  return (
    <section className="reference" aria-label="Live comparison">
      <div>
        <button disabled={disabled} onClick={() => pin(live)}>
          <Bookmark size={15} />
          {base ? 'Update baseline' : 'Pin readings'}
        </button>
        {base ? (
          <>
            <button onClick={() => restore(base)}>
              <Undo2 size={15} />
              Reuse setup
            </button>
            <button aria-label="Remove baseline" onClick={() => pin(undefined)}>
              <X size={16} />
            </button>
          </>
        ) : (
          <small>Pin this run, then change a setting to compare.</small>
        )}
      </div>
      {base && (
        <>
          <small>
            {[
              ...changes.map((f) => f.label),
              ...(base.custom !== live.custom ? ['Custom design'] : []),
            ].join(' · ') || 'Same settings'}{' '}
            · Reuse starts a fresh run.
          </small>
          <div className="diffs" aria-live="polite">
            {Object.entries(base.readings).map(([k, v]) =>
              v === live.readings[k] ? null : (
                <span key={k}>
                  <Notation text={k} />{' '}
                  <span className="before">
                    <Notation text={v} />
                  </span>{' '}
                  →{' '}
                  <b>
                    <Notation text={live.readings[k] ?? '—'} />
                  </b>
                </span>
              ),
            )}
            {Object.entries(live.readings)
              .filter(([k]) => !(k in base.readings))
              .map(([k, v]) => (
                <span key={k}>
                  <Notation text={k} />{' '}
                  <b>
                    <Notation text={v} />
                  </b>
                </span>
              ))}
          </div>
        </>
      )}
    </section>
  )
}
