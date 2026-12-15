# Contributing to Unified Virtual Lab

Use Node 24 and npm from the repository root. Install the pinned dependency tree with `npm ci --ignore-scripts`. Start Vite with `npm run dev`. Run `npm run format` on app code and `npm run check` before review. Do not format the historical design studies, imported catalogues or textbook records as application code.

## Where changes belong

- `src/app` owns routes, pages and page-level state. Use links for navigation, native controls for actions and labelled fields. Keep public URLs limited to the SIM ID and mode.
- `src/components` holds shared presentation. Keep view-specific elements in the page until a second use justifies extraction. Use the visual rules in [design](docs/design/README.md).
- `src/simulations/catalogue.ts` contains the approved SIM and ACT pairs. Keep one entry per simulation. Each curriculum link must identify a real grade–subject combination. Update the SRS mapping and tests together when scope changes.
- For TASK-010 add a module under `src/simulations/<subject>/<slug>/`. Keep equations, units and validation independent of React. Separate model, activity and visualization. Link curriculum evidence and expected values. Extract shared behavior when a contrasting investigation confirms the need.
- Use strict TypeScript, named exports, PascalCase components, camelCase values and explicit units for physical parameters. Keep fixtures out of production calculations. Prefer typed boundaries over casts. Add dependencies only with a stated use, licence review and loading cost. Update the lockfile and distributed notices for runtime dependency changes.

## Evidence for review

1. Identify the requirement, acceptance ID and affected simulation. Explain any contract change in the decision register. Keep unrelated changes separate.
2. Place unit and component tests beside the code. Include valid and invalid inputs, scientific references and justified tolerances. Use accessible roles and names in browser tests under `e2e/`.
3. Install browsers with `npx playwright install chromium firefox`. On Linux CI include `--with-deps`. Run `npm run check` then `npm run test:e2e`. The browser suite serves the production build on loopback port 4173. Run the build again after editing the app.
4. Include results, remaining limitations and screenshots for UI changes. Check keyboard-only navigation and narrow screens. Use [verification records](docs/testing/README.md) for product acceptance.
5. Exclude local textbook PDFs, credentials, environment files, test traces and generated builds. Follow [project instructions](AGENTS.md) for scope and publishing.
