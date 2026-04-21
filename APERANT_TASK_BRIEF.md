# Aperant Task Briefs — Kanban Paste-in Descriptions

> **How to use:** For each task below, copy the block between the `BEGIN COPY` and `END COPY` markers into Aperant's "New Task" Kanban dialog as the task description. Create tasks **in order** — do not start Task 2 until Task 1 is QA-approved.
>
> **Why this works:** Aperant's `spec_gatherer.md` agent extracts structured requirements from the prose you paste. By referencing the canonical `specs/admin-panel/*.md` files (which you commit to the repo BEFORE opening Aperant), you force the agent to read those files as canonical context instead of inventing its own interpretation.

---

## 🏁 Pre-Flight Checklist (one-time, before Task 1)

Before opening Aperant for the first time, do this in your empty Git repository:

1. Commit `CLAUDE.md` at the repo root.
2. Commit `specs/admin-panel/requirements.md`.
3. Commit `specs/admin-panel/design.md`.
4. Commit `specs/admin-panel/tasks.md`.
5. Initial commit message: `chore: add project specs and constitution`
6. Open the repo in Aperant. Verify the repo is detected and `.aperant/` directory appears (gitignored).
7. Now create Task 1.

---

## Task 1 — Project Scaffolding & Infrastructure

### Kanban Title
`[01-scaffold] Project Scaffolding & Infrastructure`

### Paste-in Description

```
BEGIN COPY ───────────────────────────────────────────────────────────

## Context

Read these files FIRST and treat them as the canonical specification:
- `CLAUDE.md` — project-wide invariants (MANDATORY to read before any file creation)
- `specs/admin-panel/requirements.md` — functional requirements (EARS format)
- `specs/admin-panel/design.md` — architectural contract (folder structure, class schemas, patterns)
- `specs/admin-panel/tasks.md` — full task breakdown (this task is Task 1 of 7+)

## Goal

Scaffold a new Vite + React 19 + TypeScript (strict) project in the repository root. Install and configure all dependencies listed in `requirements.md` §2. Create the complete folder structure per `design.md` §2. Configure Biome for lint/format. Verify the dev server runs with a placeholder page.

## Critical Constraints

- This is a **FRONTEND-ONLY** project. DO NOT create FastAPI, Express, Docker backend, or any Node server. MSW will simulate the API in Task 4.
- Use **pnpm** as the package manager (not npm, not yarn).
- Use the **exact** folder structure in `design.md` §2. Create empty files or files with `// TODO: implement in Task N` comments as placeholders where needed.
- TypeScript config MUST have `strict: true`, `noUncheckedIndexedAccess: true`, and the `@/` → `src/` path alias.
- DO NOT implement any domain features, routing beyond a stub, Redux stores, or MSW in this task — those are separate tasks.

## Acceptance Criteria (EARS)

WHEN `pnpm install` is run THEN all dependencies from requirements.md §2 SHALL be installed at the specified major versions.

WHEN `pnpm dev` is run THEN the dev server SHALL start on port 5173 AND a placeholder page SHALL render without console errors.

WHEN `pnpm typecheck` is run THEN TypeScript SHALL pass with zero errors in strict mode.

WHEN `pnpm lint` is run THEN Biome SHALL pass with zero errors.

WHEN the repo structure is inspected THEN every directory and file specified in `design.md` §2 SHALL exist (placeholder content is acceptable).

WHEN `tsconfig.json` is inspected THEN it SHALL have `strict: true`, `noUncheckedIndexedAccess: true`, AND path alias `@/*` mapped to `src/*`.

WHEN `vite.config.ts` is inspected THEN it SHALL resolve the `@/` alias AND use the React SWC plugin.

WHEN `.env.example` is inspected THEN it SHALL document `VITE_API_BASE_URL` and `VITE_USE_MOCKS`.

WHEN `package.json` scripts section is inspected THEN it SHALL have: `dev`, `build`, `preview`, `typecheck`, `lint`, `format`, `test`, `test:e2e`.

## Done Definition

- Placeholder landing page shows "Aperant Admin — Initializing" via MUI (proves MUI is wired)
- All scripts in package.json work
- Repo commits follow Conventional Commits
- No backend code exists anywhere in the repo

END COPY ─────────────────────────────────────────────────────────────
```

---

## Task 2 — Theme System & i18n Foundation

### Kanban Title
`[02-theme-i18n] MUI Theme (Light/Dark) + react-i18next (TR/EN)`

### Paste-in Description

```
BEGIN COPY ───────────────────────────────────────────────────────────

## Context

Task 1 (project scaffolding) is complete. Now build the theme system and i18n infrastructure.

Read these files FIRST:
- `CLAUDE.md` — especially Rules 4, 7, and the i18n/Theme sections
- `specs/admin-panel/design.md` §6 (theme) and §7 (i18n)
- `specs/admin-panel/requirements.md` §4.13 (theme & localization requirements)

## Goal

Build the MUI theme system supporting Light + Dark modes. Wire it through Redux (`themeSlice`) with localStorage persistence. Initialize react-i18next with TR default and EN fallback, with all 6 namespaces listed in `design.md` §7.1 populated with skeleton keys.

## Critical Constraints

- Color tokens MUST live in `src/theme/palette.ts`. Never hardcode hex colors in components.
- The theme SHALL respect system preference when the user has not yet chosen (`mode: 'system'`).
- Persistence keys: `aperant.theme` and `aperant.locale` in localStorage.
- All 4 Redux slices (`auth`, `theme`, `locale`, `ui`) must be created. `auth` can remain a stub — Task 5 completes it.
- i18n namespaces: `common`, `navigation`, `listings`, `users`, `forms`, `errors`, `dashboard`, `settings`. Each must have at least 10 placeholder keys in BOTH tr/*.json and en/*.json.

## Acceptance Criteria (EARS)

WHEN the app mounts THEN it SHALL apply Light mode by default OR system preference if set.

WHEN `themeSlice.toggleMode()` is dispatched THEN the theme SHALL switch with a smooth transition.

WHEN the theme changes THEN the value SHALL persist to `localStorage['aperant.theme']`.

WHEN the app reloads THEN the previously chosen theme SHALL be restored.

WHEN `i18n.init()` runs THEN TR SHALL be the default AND EN SHALL be the fallback.

WHEN `localeSlice.setLanguage('en')` is dispatched THEN `i18next.changeLanguage('en')` SHALL be called AND persist to `localStorage['aperant.locale']`.

WHEN `src/i18n/locales/` is inspected THEN both `tr/` and `en/` SHALL exist with all namespaces AND each SHALL have at least 10 skeleton keys.

WHEN any component from this task is inspected THEN no hardcoded user-facing strings SHALL exist — all must be via `t()`.

WHEN Redux devtools is open THEN `auth`, `theme`, `locale`, `ui` slices SHALL be registered.

## Deliverable

A small demo page at `/demo/theme-i18n` with a theme toggle button and a TR↔EN language toggle button, both persisting across page reloads.

## Done Definition

- Theme tokens centralized, no hex in components
- Both localStorage keys verified on reload
- All i18n namespaces created for TR and EN
- Demo page demonstrates both toggles working

END COPY ─────────────────────────────────────────────────────────────
```

---

## Task 3 — API Client, Interceptors & Models

### Kanban Title
`[03-api-client] ApiClient + Interceptors + DTO Models + Service Stubs`

### Paste-in Description

```
BEGIN COPY ───────────────────────────────────────────────────────────

## Context

Tasks 1-2 are complete. Now build the HTTP layer, type system, and service scaffolding. This is a COMPLEX task — expect ~8 phases.

Read these files FIRST:
- `CLAUDE.md` — Rules 2, 3, 5, 6 are especially relevant
- `specs/admin-panel/design.md` §3 (class schemas), §8 (JWT flow), §9 (MSW-FastAPI contract)
- `specs/admin-panel/requirements.md` §3 (domain model + DTO naming), §4.1 (auth requirements)

## Goal

Implement:
1. `ApiClient` singleton class (src/api/client.ts)
2. Three axios interceptors: auth, refresh, error (src/api/interceptors/)
3. All DTO model interfaces with Pydantic-exact naming (src/models/)
4. `BaseService` abstract class + all concrete service stubs (src/services/)
5. React Query key factory (src/constants/queryKeys.ts)
6. Unit tests for ApiClient, each interceptor, and BaseService CRUD methods

## Critical Constraints

- DTO naming is SACRED: `XxxBase`, `XxxCreate`, `XxxUpdate`, `XxxResponse` for every entity listed in `requirements.md` §3.1. Field names in snake_case (matching Pydantic).
- `ApiClient` must be a true singleton (private constructor + static getInstance).
- `refreshInterceptor` MUST use a DEDICATED axios instance WITHOUT interceptors to avoid infinite refresh loops.
- Services must extend `BaseService` and export a singleton instance (e.g. `export const listingsService = new ListingsService()`).
- Views / hooks will import `listingsService`, never `axios`. Enforce this.
- Every non-CRUD service method (approve, reject, ban, feature, etc.) goes on the specific service, not BaseService.

## Acceptance Criteria (EARS)

WHEN `ApiClient.getInstance()` is called twice THEN the same instance SHALL be returned.

WHEN a request is made AND Redux auth state has an accessToken THEN the `authInterceptor` SHALL attach `Authorization: Bearer <token>`.

WHEN a 401 response is received THEN the `refreshInterceptor` SHALL call `/auth/refresh` (via dedicated instance) AND retry the original request once with the new token.

IF the refresh call returns 401/403 THEN the interceptor SHALL dispatch `authSlice.logout()` AND reject with normalized error.

WHEN any non-2xx response is received THEN `errorInterceptor` SHALL normalize it into `{ code, message, fields? }`.

WHEN `src/models/` is inspected THEN every entity from `requirements.md` §3.1 SHALL have Base, Create, Update, Response interfaces.

WHEN `src/services/` is inspected THEN every service SHALL extend BaseService AND export a singleton.

WHEN `pnpm test` is run THEN unit tests for ApiClient and all three interceptors SHALL pass.

WHEN any view or hook is grep'd for `import.*axios` THEN zero matches SHALL be found (only `src/api/` may import axios).

## Done Definition

- All model interfaces match Pydantic naming convention
- All services are stubs that extend BaseService correctly
- Interceptors are tested and handle edge cases (no infinite loops)
- Unit test coverage for api/ and services/ layers

END COPY ─────────────────────────────────────────────────────────────
```

---

## Task 4 — MSW Setup & Fixture Data

### Kanban Title
`[04-msw-mocks] Mock Service Worker + Turkish Fixture Data`

### Paste-in Description

```
BEGIN COPY ───────────────────────────────────────────────────────────

## Context

Tasks 1-3 are complete. The ApiClient is working but all calls currently fail (no server). Now set up MSW to intercept requests and serve realistic Turkish mock data.

Read these files FIRST:
- `CLAUDE.md` — Rule 1 (frontend-only, MSW is the ONLY data source in Phase 1)
- `specs/admin-panel/design.md` §9 (MSW→FastAPI swap contract — MANDATORY)
- `specs/admin-panel/requirements.md` §4.14 (MSW contract)

## Goal

1. Install MSW, run `npx msw init public/ --save`
2. Create `src/mocks/browser.ts` with conditional worker start
3. Write handlers for every endpoint in every service in `src/mocks/handlers/`
4. Seed fixtures in `src/mocks/fixtures/` with realistic Turkish data
5. Wire MSW boot into `src/main.tsx` based on `VITE_USE_MOCKS` env var

## Critical Constraints

- MSW MUST start BEFORE React renders (use async boot pattern in main.tsx).
- `VITE_USE_MOCKS=true` → start MSW. `VITE_USE_MOCKS=false` → skip MSW entirely.
- Response shapes MUST match the agreed FastAPI shapes in `design.md` §9.4 (PaginatedResponse<T>, ISO 8601 timestamps, snake_case fields).
- Error responses MUST follow FastAPI's shape: `{ "detail": "..." }` or `{ "detail": [{ "loc": [...], "msg": "...", "type": "..." }] }`.
- Simulate 200-600ms latency on every handler.
- Fixtures MUST use Turkish data: İstanbul/Ankara/İzmir locations, Turkish names, TRY currency.
- Mock login credentials: `admin@aperant.test` / `admin123` → returns a valid JWT-shaped (but fake) token payload.

## Acceptance Criteria (EARS)

WHEN `VITE_USE_MOCKS=true` AND `pnpm dev` runs THEN the console SHALL log "[MSW] Mocking enabled" BEFORE any React component mounts.

WHEN `VITE_USE_MOCKS=false` THEN MSW SHALL NOT start AND real HTTP requests SHALL pass through.

WHEN any service method is called AND MSW is enabled THEN a handler SHALL intercept AND respond within 200-600ms.

WHEN `/auth/login` is called with `admin@aperant.test` / `admin123` THEN a valid-shaped JWT response SHALL be returned with user + tokens.

WHEN `/auth/refresh` is called with the mock refresh token THEN new tokens SHALL be returned.

WHEN `/listings` is called with pagination params THEN the response SHALL follow `PaginatedResponse<T>` shape exactly.

WHEN inspecting `src/mocks/handlers/` THEN every service from `design.md` §2 SHALL have a corresponding handler file.

WHEN inspecting `src/mocks/fixtures/` THEN data SHALL use Turkish names (Ahmet, Ayşe, Mehmet...), Turkish cities, and TRY currency.

WHEN an unknown endpoint is hit THEN MSW SHALL warn (`onUnhandledRequest: 'warn'`).

## Done Definition

- Every endpoint from every service has at least one handler (can return stub data)
- Fixtures are realistic enough to demo the UI convincingly
- Dev test: browser network tab shows MSW-intercepted responses with proper shapes

END COPY ─────────────────────────────────────────────────────────────
```

---

## Task 5 — React Query Hooks + Redux Auth Flow

### Kanban Title
`[05-query-redux] React Query Wiring + Complete Auth Flow`

### Paste-in Description

```
BEGIN COPY ───────────────────────────────────────────────────────────

## Context

Tasks 1-4 are complete. Services work, MSW intercepts, but there are no hooks consuming them yet. Complete the data layer by wiring React Query + finalizing the auth slice.

Read these files FIRST:
- `CLAUDE.md` — Rule 6 (state separation) is CRITICAL here
- `specs/admin-panel/design.md` §3.4 (hook pattern), §4 (Redux slices)
- `specs/admin-panel/requirements.md` §4.1 (auth requirements)

## Goal

1. Configure the QueryClient with project defaults (staleTime 60s, retry 1, no refetchOnWindowFocus)
2. Implement query hooks for every list + detail endpoint
3. Implement mutation hooks for every non-CRUD service method + generic CRUD per domain
4. Complete `authSlice` with login/logout thunks calling AuthService
5. On logout, clear React Query cache via `queryClient.clear()`
6. Build a dev test page at `/_dev/queries` demonstrating end-to-end flow
7. Write Playwright smoke test: login with mock credentials → see data

## Critical Constraints

- Queries use the `queryKeys` factory from Task 3 — never inline array keys.
- Mutations invalidate queries via `queryKey` factory on success.
- React Query Devtools SHALL be visible in dev mode only (`import.meta.env.DEV`).
- The auth flow: Login → dispatch `authSlice.loginSuccess({ tokens, user })` → redirect. Logout → dispatch `authSlice.logout()` → clear tokens → `queryClient.clear()` → redirect to `/login`.

## Acceptance Criteria (EARS)

WHEN `main.tsx` is inspected THEN a single QueryClient SHALL be created with defaults: staleTime 60000, retry 1, refetchOnWindowFocus false.

WHEN `src/hooks/queries/` is inspected THEN every list and detail endpoint SHALL have a corresponding hook.

WHEN `src/hooks/mutations/` is inspected THEN every special-action service method (approve, reject, ban, feature, etc.) SHALL have a hook.

WHEN a mutation succeeds THEN related queries SHALL be invalidated via `queryClient.invalidateQueries({ queryKey })`.

WHEN `authSlice.loginSuccess` is dispatched THEN the slice SHALL store tokens + user AND `status` SHALL be `'authenticated'`.

WHEN `authSlice.logout` is dispatched THEN tokens SHALL be cleared AND `queryClient.clear()` SHALL be called.

WHEN the dev page `/_dev/queries` is opened THEN `useListings()` SHALL show mock data fetched via MSW.

WHEN the Playwright smoke test runs THEN it SHALL successfully log in AND see data.

## Done Definition

- Full login/logout cycle works with MSW
- Data from MSW shows up in UI via the full chain: MSW → axios → service → hook → component
- React Query Devtools available in dev
- First E2E test passes

END COPY ─────────────────────────────────────────────────────────────
```

---

## Task 6 — Layouts, Routing & Protected Routes

### Kanban Title
`[06-layouts-routing] Responsive Layout Shell + Full Routing`

### Paste-in Description

```
BEGIN COPY ───────────────────────────────────────────────────────────

## Context

Tasks 1-5 are complete. The data layer works. Now build the UI shell the user actually sees. This is COMPLEX — expect 8 phases.

Read these files FIRST:
- `CLAUDE.md` — especially layout discipline
- `specs/admin-panel/design.md` §5 (layout hierarchy), §10 (routes)
- `specs/admin-panel/requirements.md` §4.2 (web layout), §4.3 (mobile layout)

## Goal

Build the complete responsive layout shell:
- `AdminLayout` — responsive switcher using MUI breakpoints
- Web layout (≥md): Full-width Header + Sidebar 1 (icon rail) + Sidebar 2 (collapsible labeled panel) + Footer
- Mobile layout (<md): Compact Header + Drawer (slide-in from hamburger) + Bottom Tab Bar with 5 slots + center FAB
- Full routing via React Router v6 with ProtectedRoute
- Login page fully functional (form → `useLogin` mutation → redirect)
- 403 and 404 error pages
- All module routes scaffolded as placeholder pages (title-only, via i18n)

## Critical Constraints

- Web layout follows the VS Code "activity bar" pattern (Sidebar 1 = dar ikon rail always visible; Sidebar 2 = collapsible labeled panel).
- Sidebar 2 collapse/expand SHALL use a 250ms CSS transition.
- Mobile bottom tab: [Dashboard] [Listings] [+FAB elevated] [Notifications] [Profile]. The FAB is visually elevated (larger, primary color, rises above the bar).
- Mobile drawer opens from the left when hamburger is tapped; contains full navigation.
- Profile popover (web, in Sidebar 1 bottom) shows: current user, role, profile link, theme toggle, language switcher, logout.
- Header Logo navigates to `/admin/dashboard`.
- Notification bell opens a dropdown with mock notifications.
- Profile selector dropdown in header (top-left on web) shows current user + role + quick links.
- Bottom tab bar SHALL hide when a text input is focused (use visual viewport API or a focus listener).
- `ProtectedRoute` wraps all `/admin/*` routes; redirects to `/login` if unauthenticated, to `/403` if role insufficient.

## Acceptance Criteria (EARS)

WHEN viewport is ≥ 900px THEN WebLayout SHALL render.

WHEN viewport is < 900px THEN MobileLayout SHALL render.

WHEN viewport crosses the md breakpoint THEN the layout SHALL switch seamlessly without losing Redux/Query state.

WHEN user clicks a Sidebar 1 icon THEN Sidebar 2 SHALL open showing that module's sub-nav AND the icon SHALL appear active.

WHEN user clicks the Sidebar 2 toggle THEN Sidebar 2 SHALL collapse with a 250ms transition AND main content SHALL expand.

WHEN user clicks the avatar in Sidebar 1 bottom THEN a popover SHALL open with profile, theme toggle, language switcher, logout.

WHEN user taps hamburger on mobile THEN a drawer SHALL slide in from the left with full navigation.

WHEN user taps the FAB on mobile THEN it SHALL navigate to `/admin/listings/new`.

WHEN unauthenticated user visits `/admin/*` THEN ProtectedRoute SHALL redirect to `/login`.

WHEN authenticated user with insufficient role visits a restricted route THEN the redirect SHALL go to `/403`.

WHEN `src/routes/paths.ts` is inspected THEN all paths from `design.md` §10 SHALL be defined as a typed const object.

WHEN user taps the Logo THEN navigation SHALL go to `/admin/dashboard`.

WHEN breadcrumbs render THEN they SHALL be fully translated via i18n.

WHEN a text input is focused on mobile THEN the bottom tab bar SHALL hide.

## Done Definition

- Full login → dashboard happy path works (with Task 5's mock credentials)
- All module routes accessible but show placeholder pages
- Mobile and web layouts both demoed
- Playwright tests: login, protected redirect, mobile layout switch at breakpoint

END COPY ─────────────────────────────────────────────────────────────
```

---

## Task 7 — Listings Module (Reference Implementation)

### Kanban Title
`[07-listings-module] Listings CRUD + Actions (Full Reference Impl)`

### Paste-in Description

```
BEGIN COPY ───────────────────────────────────────────────────────────

## Context

Tasks 1-6 are complete. The shell is ready. Now build the first full domain module — Listings — which will serve as the pattern template for all remaining modules.

Read these files FIRST:
- `CLAUDE.md` — all rules apply
- `specs/admin-panel/design.md` §3.4 (hook patterns), §11 (forms)
- `specs/admin-panel/requirements.md` §4.5 (listing management requirements)

## Goal

Implement the complete Listings module:
1. `/admin/listings` — DataGrid list page with filters, pagination, search
2. `/admin/listings/:id` — detail page with media gallery + actions
3. `/admin/listings/new` — create form
4. `/admin/listings/:id/edit` — edit form (reuses create form)
5. All actions: Approve, Reject (with reason modal), Feature, Delete
6. URL state sync for filters and pagination
7. Full i18n coverage (TR + EN)
8. Playwright E2E test covering the happy path

## Critical Constraints

- DataGrid = MUI X DataGrid (Community edition). Columns: thumbnail, title, category, location, price, owner, status, created_at, actions.
- Filters: status dropdown (pending/approved/rejected/expired), category dropdown, location dropdown, price range, date range.
- Pagination options: 25 (default), 50, 100.
- URL query params must reflect all active filters + pagination.
- Forms use react-hook-form + zod (via shared form components from `src/components/forms/`).
- Approve: confirmation dialog → `useApproveListing` → success toast → optimistic update.
- Reject: modal with reason textarea (min 10 chars, zod-validated) → `useRejectListing` → toast.
- Feature: modal with duration selector (7/14/30 days) → `useFeatureListing` → toast.
- Action buttons SHALL be hidden/disabled based on role matrix from `src/constants/roles.ts`.
- No hardcoded strings. All via `t('listings.*')` — populate both TR + EN i18n JSON files.
- No file in this module SHALL exceed 300 lines.

## Acceptance Criteria (EARS)

WHEN user navigates to `/admin/listings` THEN a DataGrid SHALL display listings with the specified columns.

WHEN user applies a status filter THEN the DataGrid SHALL re-fetch AND the URL SHALL reflect the filter.

WHEN user changes pagination size THEN the URL AND query SHALL update.

WHEN user clicks a row THEN navigation SHALL go to `/admin/listings/:id`.

WHEN the detail page loads THEN it SHALL show full listing data + media gallery + action buttons.

WHEN user clicks "Approve" THEN a confirmation dialog SHALL open AND on confirm `useApproveListing` SHALL be called AND a success toast SHALL appear AND the data SHALL optimistically update.

WHEN user clicks "Reject" THEN a modal SHALL prompt for reason (min 10 chars) validated by zod.

WHEN user clicks "Feature" THEN a modal SHALL prompt for duration (7/14/30 days).

WHEN user clicks "New Listing" THEN `/admin/listings/new` SHALL render the form.

WHEN user clicks "Edit" THEN the form SHALL render pre-filled with current data.

WHEN the form is submitted with invalid data THEN zod errors SHALL display via MUI helperText.

WHEN a user with insufficient role is logged in THEN action buttons SHALL be hidden or disabled per role matrix.

WHEN the Playwright E2E runs THEN it SHALL: login → navigate to listings → filter by pending → click first row → approve → verify toast → verify list updates.

WHEN `listings.json` is inspected THEN it SHALL exist in both `tr/` and `en/` with comprehensive keys.

## Done Definition

- All 4 pages (list/detail/new/edit) fully functional with MSW
- All 3 special actions work with modals + toast feedback
- URL state sync verified for filters and pagination
- Role-based visibility verified
- i18n coverage complete (grep test: no hardcoded strings)
- Playwright E2E test passes
- No file exceeds 300 lines

## Pattern Template

This module is the REFERENCE. Tasks 8-15 (other modules) will follow this exact pattern:
- DataGrid list page → detail page → create/edit forms
- Role-based action visibility
- URL state sync for filters
- Full i18n coverage
- Playwright smoke test

END COPY ─────────────────────────────────────────────────────────────
```

---

## Tasks 8+ — Remaining Modules

Use Task 7 as your template. Create one Aperant task per module. Modify the Task 7 brief substituting:
- Module name and slug
- Service/hook names
- Domain-specific actions
- Domain-specific filter fields
- Section reference in requirements.md

### Order

1. `[08-users-module]` — User management (list, detail, ban, role change) — requirements.md §4.6
2. `[09-categories-locations]` — Categories CRUD + 3-tier Location tree + Zoning — §4.7
3. `[10-dashboard-charts]` — Dashboard with stat cards + Recharts + activity feed — §4.4
4. `[11-moderation]` — Moderation queue — §4.9
5. `[12-packages-transactions]` — Packages CRUD + Transactions list — §4.10
6. `[13-content-management]` — Banners + FAQs + Blog — §4.11
7. `[14-reports-analytics]` — Report builder + CSV export — §4.8
8. `[15-settings-logs]` — Settings + Audit log + Activity log — §4.12

---

## 💡 Tips for Running Aperant

1. **Always run tasks in order.** Don't parallelize tasks 1-7 — they have strict dependencies.
2. **Review each task's QA report before approving merge.** Aperant may have hallucinated a file path or skipped a requirement.
3. **Use the `HUMAN_INPUT.md` file** inside `.aperant/specs/NNN-*/` to inject clarifications mid-run without canceling the task.
4. **Use `PAUSE` file** to pause a running task if you notice drift.
5. **If the agent suggests introducing a backend or Node server** → decline and reiterate Rule 1 from `CLAUDE.md`.
6. **Tasks 8-15 can be parallelized** once Task 7 is merged (they depend only on the shared infrastructure, not on each other).
7. **Expect each COMPLEX task to take 30-90 minutes of agent time** depending on your Claude subscription. STANDARD tasks: 15-40 minutes.

---

## 🎯 Final Sanity Checks After All Tasks

After Task 15 is merged:

1. Run `pnpm build` — verify bundle size budgets from `design.md` §14.2
2. Run `pnpm test:e2e` — all Playwright tests pass
3. Run `pnpm typecheck && pnpm lint` — zero errors
4. Grep for `any` in source: should only appear in `.d.ts` files
5. Grep for `axios` in `src/` outside `api/` — should be empty
6. Grep for Turkish strings in JSX files — should be empty
7. Toggle `VITE_USE_MOCKS=false` and point `VITE_API_BASE_URL` to a fake URL → verify app breaks cleanly (network errors, not render errors). This proves the MSW-FastAPI swap contract holds.

When all green → Phase 1 is DONE. Ready for backend integration.
