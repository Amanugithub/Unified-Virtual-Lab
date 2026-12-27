import type { Subject } from '../simulations/catalogue'

// The static end frame doubles as the reduced-motion icon.
export function SubjectMark({ subject }: { subject: Subject }) {
  return (
    <svg
      className={'subject-mark ' + subject}
      viewBox="0 0 28 24"
      fill="none"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {subject === 'P' ? (
        <>
          <path d="M2 20H26" opacity=".45" />
          <path
            className="trace"
            d="M3 5Q5 5 10 18Q16 1 23 18"
            strokeDasharray="1 3"
            strokeWidth="1.5"
          />
          <circle className="projectile" cx="23" cy="17" r="3" fill="currentColor" stroke="none" />
        </>
      ) : subject === 'C' ? (
        <>
          <path d="M10 3H18M11 3V10L5 19Q4 22 7 22H21Q24 22 23 19L17 10V3" />
          <path
            d="M9 15Q13 13 16 15L20 15L23 20L22 22H6L5 20Z"
            fill="currentColor"
            stroke="none"
            opacity=".34"
          />
          <circle className="bubble" cx="11" cy="18" r="1.35" fill="currentColor" stroke="none" />
          <circle className="bubble" cx="16" cy="17" r="1.7" fill="currentColor" stroke="none" />
        </>
      ) : (
        <>
          <path d="M4 3V21H26" opacity=".55" />
          <path className="curve" pathLength="1" d="M5 17C10 17 13 16 17 11S21 5 25 4" />
          <circle className="point" cx="17" cy="11" r="2.6" fill="currentColor" stroke="none" />
        </>
      )}
    </svg>
  )
}
