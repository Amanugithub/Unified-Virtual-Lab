# A · Technology evaluation

Initial comparison under DEC-010. The [readiness review](../design/README.md) records final scaffold choices. The application lockfile controls installed versions. The independent measurements below use separate probe versions. Prioritize correctness, keyboard access, light initial delivery, team familiarity and a maintainable way to add the 15th investigation. The project lead deferred the application backend.

| Concern | Choice | Alternatives and trade-off |
| --- | --- | --- |
| Application | React, strict TypeScript and Vite | Familiar to the team. Plain DOM code saves runtime bytes but requires more manual synchronization across panels. Vue is viable with retraining. A full-stack framework adds conventions for server features the release does not use. [Vite production builds](https://vite.dev/guide/build) support static delivery. |
| Navigation | React Router, hash routes | Centralize back, forward, invalid route and mode transitions. Reconsider if deployment requires clean paths. |
| State | Typed reducer and React context scoped to the workspace | Keep drafts local and high-frequency drawing outside catalogue updates. Adopt Zustand selectors if profiling shows excessive cross-panel rendering. Avoid two competing state owners. |
| Styling | CSS custom properties and Tailwind utilities | Use native controls first. Consider individual shadcn/ui components after visual exploration. Own the copied code, keyboard behavior and updates. Avoid locking in a theme during architecture. |
| Computation | Pure TypeScript, analytic formulas, focused utilities | Presets cover the backlog. A general expression evaluator such as Math.js adds parsing, domain and precision decisions without a current authoring need. |
| Content | Typed modules with build-time validation | Use explicit checks for identifiers, references and numerical domains. Consider Zod for imported untyped data at build time. Avoid sending a full schema library to every browser for trusted bundled definitions. |
| Graphics and notation | SVG, small D3 imports, Canvas for dense scenes, lazy KaTeX for complex formulas | [Rendering choices](visualization.md) cover interactive geometry and optional Three.js. Simple labels use accessible text. |
| Testing | Vitest, React Testing Library, Playwright | Model tests run without the DOM. Test controls by accessible role. Run workflows in Chromium and Firefox. Benchmark on actual SRS profiles separately. A single end-to-end suite would obscure numerical defects. |
| Tooling | npm lockfile, ESLint, Prettier, GitHub Actions | In TASK-009 record a supported Node release and pin CI. Run clean install, type check, lint, registry checks, unit tests, production build and browser smoke tests. Keep deployment separate. |

## Isolated measurements

On 15 December 2026, Node 24.22.2 and esbuild 0.28.2 produced the following independent browser bundles. The [entry points](probes/measure.mjs) keep the named exports reachable. Sizes are bytes, minified with production settings, then gzip level 9. These are import costs under this experiment. They exclude CSS, fonts, application code, license notices and data. Shared dependencies, Vite chunking and production hosting will change the totals.

| Entry | Direct versions | Minified | Gzip | Direct package licence |
| --- | --- | ---: | ---: | --- |
| React root, element and router | React and React DOM 19.3.1, React Router 8.5.4 | 263266 | 83154 | MIT |
| Linear scale and line generator | d3-scale 4.0.3, d3-shape 3.2.1 | 45799 | 14461 | ISC |
| JSXGraph default | 1.14.4 | 981111 | 256996 | MIT option under dual licence |
| Plotly Basic default | plotly.js-basic-dist-min 4.3.1 | 1207545 | 402317 | MIT |
| Three.js renderer, scene, camera, mesh, box and material | 0.187.0 | 533830 | 132114 | MIT |
| KaTeX render | 0.19.1 | 267580 | 76545 | MIT |
| Zod object with string and number | 4.6.7 | 453928 | 92486 | MIT |

The libraries provide different amounts of functionality. Compare a finished coordinate tool before expanding dependencies. Package licences above come from the inspected manifests. For delivery retain notices, check transitive licences and fonts, and record attribution. The temporary measurement build strips comments and must never ship.

## Repeating the probes

Copy the contents of [probes](probes/) into an empty temporary directory outside the application. Use a local Chromium executable or Playwright's installed browser. The original run used headless Chromium 158.0.8127.0 from @sparticuz/chromium 158.0.1. The commands pin direct dependencies. Transitive versions can vary.

```sh
npm install --ignore-scripts --no-audit --no-fund esbuild@0.28.2 typescript@7.0.2 playwright@1.66.0 react@19.3.1 react-dom@19.3.1 react-router@8.5.4 d3-scale@4.0.3 d3-shape@3.2.1 jsxgraph@1.14.4 plotly.js-basic-dist-min@4.3.1 three@0.187.0 katex@0.19.1 zod@4.6.7
node measure.mjs
npx playwright install chromium
node graph.mjs
npx tsc --strict --target es2022 --module esnext --noEmit contract.ts examples.ts --allowImportingTsExtensions
node --experimental-strip-types examples.ts
```

Set CHROME_PATH to use an existing executable and skip the browser installation. The [graph check](probes/graph.mjs) blocks network traffic in test pages. It counts path starts or segments for an explicitly marked pole. The [contract examples](probes/examples.ts) cover model interfaces independently of rendering. No project dependencies or deployment are created by the design documents.
