# Student accounts and personal labs

This extension adds optional accounts to all 120 labs. Students can keep using the guest library. A guest's stars stay on that device and guest trials last until the tab reloads or the session ends. Signing in closes the guest session without uploading it. Download guest reports first. There are no teacher accounts, classes, assignments or shared notebooks.

## Run on this workstation

Use Node 24 and PostgreSQL 18. The local helper requires initdb and pg_ctl on PATH and an ordinary non-root user.

```sh
npm ci --ignore-scripts
npm run api:local
```

In another terminal run `npm run dev -- --strictPort` and open [the library](http://localhost:5173). Choose **Sign in → Create account**. Keep your one-time code somewhere private. If you forget the password and lose the code, there is no email reset or administrator recovery.

The local helper creates a dedicated development database and random password in `~/.local/share/unified-virtual-lab`. It binds PostgreSQL to loopback port 55492, runs migrations, builds the API and starts it on port 3100. The database persists after stopping the API. Run `npm run db:stop` when finished. Use the same PostgreSQL major version across restarts. This helper is for local development only.

## Use an existing PostgreSQL database

Create a separate database and role for this application. Copy `.env.example` to `.env` and replace DATABASE_URL. Keep credentials out of Git. For local development use APP_ORIGIN=http://localhost:5173. Include the scheme and exact port with no trailing slash. A different hostname or Vite port requires a matching origin.

```sh
npm run db:migrate
npm run api:dev
```

Start Vite as above. Vite proxies /api to 127.0.0.1 on port 3100. Use `npm run api:start` to restart an existing build. The static guest build still works by itself. A static deployment needs a same-origin /api reverse proxy to enable student services.

## Student workflow and acceptance checks

1. Create a username of 3–32 characters starting with a letter or digit. Usernames are case insensitive and may contain hyphens and underscores. Passwords are 12–128 characters. Save the recovery code before continuing. A profile can use a nickname and an optional grade.
2. Star a lab, change settings and record trials. In **Observations** save a named notebook copy with a hypothesis and notes. Copies preserve model inputs, custom setup, recorded trials, selected comparison and conclusion. Reopening a copy reconstructs the lab graphs from the saved data. A report downloads as printable HTML with observations and notes. It contains no live graph or image capture.
3. Use **Check my understanding**. Each lab has a three-option question and an independently checked challenge. The API evaluates the model using submitted parameters and clock or batch data. For custom models return to presets for challenge credit, except for the probability event builder. Guide progress and notebook observations are student work. They do not confer mastery.
4. Open **My labs**. The latest quiz and challenge results each count for one check. Both must pass for mastery. Suggestions prioritize missed topics, then partially completed topics, then new labs, favoring the selected grade within each group. A streak counts consecutive UTC practice days ending today or yesterday.
5. On another device sign in or choose **Sync now**. Check stars, recent work, guide state, notebook copies and results. Edit the same copy on both devices. A stale write should ask which version to keep. Closing a tab before the saving indicator clears can lose the newest changes.
6. Reset a password using username and code. Verify that old sessions and the previous code no longer work. Password changes also rotate the code. Account deletion requires the password and removes related database records. Downloaded reports and unsent drafts on other devices remain on those devices.

## API contract

NestJS controllers expose JSON under /api. Prisma manages migrations and uses the PostgreSQL driver adapter. Zod checks requests and generates input schemas for the [development API explorer](http://localhost:5173/api/docs). The server build uses esbuild to share the browser model definitions without shipping server dependencies to the browser. Regenerate both builds after changing scientific models.

| Method and path under /api | Operation |
| --- | --- |
| GET /health | PostgreSQL connectivity check |
| POST /auth/register or /auth/login | Send username and password. Returns student and sets a browser cookie. Registration also returns recoveryCode once. |
| POST /auth/recover | Send username, code and new password in password. Returns a new recoveryCode. Sign in again. |
| POST /auth/logout | Send an empty JSON object to revoke the current login. |
| GET or PATCH /account | Read the profile or replace name and grade. Grade is 11, 12 or null. |
| POST /account/credentials | Send current and password. Revokes all sessions and returns a new recoveryCode. |
| DELETE /account | Send password to delete the account. |
| GET /library | Read owned items in update order, including deletion markers. |
| POST /library/sync | Submit one revisioned change. |
| GET /library/reports/{key} | Download an owned notebook entry as HTML. |
| GET /learning/{lab}/quiz | Fetch question and options. |
| POST /learning/{lab}/attempts | Send a fresh UUID id and kind. For quiz include zero-based choice. For challenge include trial with inputs, time and optional batch, events and custom. Retry the same attempt with the same id. |
| GET /learning/summary | Read checks, streak, mastery, achievements, recommendations and recent results. |

Writes require the configured Origin, application/json and X-UVL set to 1. The browser sends X-Student with the current account ID on authenticated requests to detect account changes in another tab. Ownership always comes from the server session.

Each sync request carries kind, lab, key, revision, mutation and data. Use revision zero for a new record and a fresh UUID for each mutation. For star and lab use the catalogue ID as key. For notebook use a new UUID. Data is true for a star, a Session for lab, or a notebook object with title, hypothesis, notes, session and pair. Set data to null to delete. Retries of the last accepted mutation return the stored revision. Conflicts return HTTP 409 with the current item. A user can explicitly replace it using its revision or discard their local change.

The idb library queues unsent changes in IndexedDB by student ID. A loaded lab can keep working through an interruption. Sync resumes on reconnection, page visibility changes, sign-in or **Sync now**. Initial sign-in, loading uncached labs, grading and server reports require connectivity. Browser storage can be blocked or cleared. Wait for **Saved** before leaving a shared computer and always sign out. Workspaces have limits of 200 rows, 150 interventions, 100 saved designs and a 2 MiB request body. Up to 1,000 active notebook copies are allowed. The current API reads a whole personal library and calculates progress from attempt history. Measure and paginate those queries before a large rollout.

## Render API with Vercel and Neon

Use the repository root as the build context and Dockerfile as the Dockerfile path. Leave the Docker command override empty. Render builds the default stage, applies pending migrations with Prisma and starts NestJS on the injected PORT. The named web stage is only for the separate Compose deployment.

Set DATABASE_URL to your Neon connection string in Render, APP_ORIGIN to `https://unified-virtual-lab.vercel.app` without a trailing slash or hash and TRUST_PROXY to `1` behind Render’s proxy. Set the health check path to `/api/health`. Check that both the Render and Vercel URLs return HTTP 200 and `{"ok":true}` at that path. Vercel forwards API requests through the rewrite in vercel.json.

## Deployment and operations

For the Compose stack set SITE_HOST to the public DNS name without scheme or port. Set POSTGRES_PASSWORD to a new URL-safe secret such as the output of `openssl rand -hex 32`. Do not deploy the example values. Point DNS at the server, allow ports 80 and 443 and run `docker compose up --build -d`. Caddy serves the static build and forwards /api to one internal API container. The migration job waits for PostgreSQL and must succeed before the API starts. Database and certificate data live in named volumes. Localhost HTTPS may require trusting Caddy's local CA.

Production requires an HTTPS APP_ORIGIN and uses Secure, HttpOnly, SameSite=Lax host-only cookies. Only enable TRUST_PROXY=1 with exactly one trusted proxy and no public access to the API port. Passwords use salted scrypt. Random session tokens and recovery codes are stored as digests. Logins expire after 14 days. Throttling is per route and IP in one process. Assess shared school networks and configure shared limits before scaling out. Helmet supplies API response headers. No public Swagger route is enabled in production.

Back up PostgreSQL before migrations. For example, run `docker compose exec -T db pg_dump -U uvl -Fc uvl > lab.dump` outside the repository. Protect backups as student data. Test restore into an isolated database and verify health, login and notebook access before switching traffic. Review retention, consent, abuse controls and school privacy requirements before using real student data. Avoid recording request bodies, cookies or recovery codes in logs.

Design references include [OWASP password storage](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), [session management](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html) and [password recovery](https://cheatsheetseries.owasp.org/cheatsheets/Forgot_Password_Cheat_Sheet.html).

## Verification

- `npm run check` checks formatting, lint, unit tests and frontend build. The 120 challenge fixtures also exercise the grading model and quiz metadata.
- `npm run test:e2e` runs the guest suite against a production frontend preview.
- With DATABASE_URL set to a migrated test database, run `npm run api:build` and `npm run api:test`. The test launches its own API on port 4311 and creates randomly named test users.
- With Vite and the API running, run `npx playwright install chromium` and `npm run api:browser`. This test signs in from two browser contexts, records offline work, downloads a report, resolves concurrent edits and deletes its account.
