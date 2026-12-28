import { lazy, Suspense, useState, useEffect, type ComponentType } from 'react'

export function deferred<P extends object>(load: () => Promise<ComponentType<P>>) {
  return function Deferred(props: P) {
    function create() {
      return lazy(async () => {
        try {
          const Page = await load()
          function Ready(props: P) {
            useEffect(() => {
              const heading = document.querySelector('main h1')
              if (heading) document.title = heading.textContent + ' · Unified Virtual Lab'
            }, [])
            return <Page {...props} />
          }
          return { default: Ready }
        } catch {
          return {
            default: function Failed() {
              return (
                <div role="alert">
                  This page couldn’t load. Check your connection.{' '}
                  <button onClick={retry}>Retry</button>
                </div>
              )
            },
          }
        }
      })
    }

    const [Page, set] = useState(create)
    function retry() {
      set(create)
    }
    return (
      <Suspense fallback={<p role="status">Loading page…</p>}>
        <Page {...props} />
      </Suspense>
    )
  }
}
