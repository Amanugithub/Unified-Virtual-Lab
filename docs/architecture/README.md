# Architecture and technical decisions

**Student account extension · DEC-029** — The [student backend](../backend.md) adds optional username accounts, single-use recovery codes, cross-device workspaces, personal notebooks, reports and learning checks for all 90 labs. Earlier browser-only storage rules still describe guest sessions. Teacher workflows remain outside this extension.

TASK-008A–D · 15 December 2026 · Working design for the [SRS](../requirements/srs.md) and [14 investigations](../experiments/mvp-backlog.md)

| Decision area | Record |
| --- | --- |
| A · Stack, alternatives and download costs | [Technology evaluation](technology.md) |
| B · Application, session and deployment | This document |
| C · Extension and execution | [Contracts](contracts.md) and [TypeScript design](probes/contract.ts) |
| D · Rendering by investigation | [Visualization strategy](visualization.md) |

The [decision register](../decisions/decision-register.md) distinguishes the agreed delivery boundary from technical recommendations. TASK-008E–G cover visual exploration, design iteration and readiness review. No screen composition is fixed here.

## B · One browser application

Deploy one versioned set of static files over HTTPS. A single application owns navigation and one in-memory session. Separate folders within one repository suffice. A separate deployment per simulation would duplicate accessibility, navigation and version handling.

```mermaid
flowchart TD
    Host[Static HTTPS host] -->|public assets| Shell[Catalogue and router]
    Shell --> Registry[Metadata and lazy loaders]
    Registry -->|selected module| Work[Active workspace]
    Work -->|validated commands| Session[Session controller]
    Session -->|inputs and events| Model[Independent scientific model]
    Model -->|snapshot| Session
    Session -->|same revision| View[Scene, controls and accessible readings]
    Session -->|explicit capture| Rows[Observation table and plots]
    Session --> Guide[Guidance and progress]
    Guide -->|step or restart| Session
```

### Ownership and dependency direction

| Proposed location | Owns | Boundary |
| --- | --- | --- |
| app | Catalogue, filters, hash routes, registry composition, failure and retry | Only this layer imports the complete registry. A route contains a public SIM ID and mode only. |
| framework | Contracts, session reducer, time driver, observation capture, guided progress, shared controls | Knows capabilities and types. Never switches on subject or individual SIM IDs. |
| simulations/&lt;subject&gt;/&lt;slug&gt; | Definition, typed model, activity, custom controls, renderer and model tests | Models use pure functions and explicit constants. Views receive read-only results and issue commands. A shared simulation has one owner and several curriculum links. |
| components | Accessible primitives, typography, chart and measurement components | No equations, active session or direct module imports. |

Proposed navigation is catalogue → selected SIM and mode → same workspace in another mode or back to catalogue. Hash navigation allows refresh on static hosting without server rewrites. Keep filters in memory. Invalid routes offer the catalogue. A new document starts a new session even when its public route opens a specific model.

### Loading and session integrity

1. Build a manifest of lightweight summaries and literal dynamic import functions. Load the selected investigation on demand. Keep diagrams, formula rendering, heavy libraries and optional 3D out of catalogue imports.
2. Increment a selection token on navigation, retry or end session. Accept a load result or error only if its token and session generation still match. Clear failed loader promises. On a missing chunk offer retry and return. If a new deployment requires refresh, warn about losing work before any reload.
3. Key workspaces by SIM ID. Save valid inputs, model state, mode, running time, guided attempt and rows in memory. Pause on departure. Release timers, listeners, observers and renderer resources. Recreate the view from state on return. Never advance an inactive model.
4. Ending a session requires confirmation. Invalidate pending work, dispose resources, clear every workspace and filter, and replace the route with the catalogue. Browser history can reopen public entries with empty state. Register no learner data with storage, analytics or logging clients. Check network requests, browser stores and history under NFR-07.

### Delivery today and future extensions

**First release.** No application server, login, database or learner API. Serve the manifest, fonts, icons and scientific assets from the same release. Publish hashed assets before the entry page and retain prior chunks during rollout. Keep the previous complete build available for rollback. Choose the static host during deployment using HTTPS, asset caching, rollback and access from representative devices as criteria.

**Offline readiness.** Keep computations local and avoid remote runtime dependencies. Do not register a service worker in the first build. A later offline experiment can cache a versioned public shell and selected modules, verify completeness before switching versions, and test offline startup, partial downloads, quota failure and recovery after reconnection. Never treat a cached module as saved student progress. Refresh still clears the session. Offline delivery is secondary.

**Saved progress.** If approved, revise FR-08 and NFR-07 first. Define identity, consent, retention and deletion. A future sync adapter can map completed attempts to a versioned record containing SIM, ACT, model and content versions, inputs, units, seed or timed events and observations. Use stable attempt IDs, revisions and explicit conflict handling for concurrent edits. Show unsynced changes and retry safely. Keep guest access independent. No speculative database tables or sync client are required today.

**Assignments.** Future teacher ownership, class membership, assignment revisions and submissions require server-side authorization and separate acceptance checks. Reference a versioned activity and preserve the exact version a student used. Consider Node/TypeScript and PostgreSQL alongside Django when those workflows exist. Keep equations independent of these services.

## Readiness checks

The [design review](../design/README.md) records the TASK-008G choices, including the use of plain CSS for the shell. For TASK-010 demonstrate one timed and two static investigations, then test a batch fixture. Inspect the change list for AC-02. Record actual bundle, browser, device and learner evidence under the [testing guide](../testing/README.md). The isolated probes do not establish product compliance.
