# Aperant Admin Panel — Task Breakdown

> **Execution:** Each task is a separate Aperant Kanban task. Complete them **in order**. Do not start a task until the previous one's QA gate passes.
>
> **Canonical References:** Every task SHALL read `specs/admin-panel/requirements.md`, `specs/admin-panel/design.md`, and `CLAUDE.md` before implementation.

---

## Task 1 — Project Scaffolding & Infrastructure

**Slug:** `01-scaffold`
**Complexity:** STANDARD
**Estimated phases:** 6

### Goal
Initialize the Vite + React + TypeScript project with the complete folder structure per `design.md` §2, install and configure all required dependencies, set up Biome, and verify the dev server runs with a placeholder home page.

### Acceptance Criteria (EARS)

- [ ] WHEN `pnpm install` is run THEN all dependencies from `requirements.md` §2 SHALL be installed at the specified major versions
- [ ] WHEN `pnpm dev` is run THEN the dev server SHALL start on port 5173 AND a placeholder page SHALL render without errors
- [ ] WHEN `pnpm typecheck` is run THEN TypeScript SHALL pass with zero errors using strict config
- [ ] WHEN `pnpm lint` is run THEN Biome SHALL pass with zero errors
- [ ] WHEN inspecting the repo THEN the folder structure SHALL match `design.md` §2 exactly (empty files/dirs are acceptable as scaffolding)
- [ ] WHEN inspecting `tsconfig.json` THEN it SHALL have `strict: true`, `noUncheckedIndexedAccess: true`, and path alias `@/*` → `src/*`
- [ ] WHEN inspecting `vite.config.ts` THEN it SHALL have the `@/` alias AND React SWC plugin AND proper env var handling
- [ ] WHEN inspecting `.env.example` THEN it SHALL document `VITE_API_BASE_URL` and `VITE_USE_MOCKS`
- [ ] WHEN inspecting `package.json` scripts THEN it SHALL have: `dev`, `build`, `preview`, `typecheck`, `lint`, `format`, `test`, `test:e2e`

### Deliverables
- Complete folder scaffolding (empty files or `// TODO` placeholders acceptable)
- `package.json`, `vite.config.ts`, `tsconfig.json`, `biome.json`, `.env.example`, `README.md`
- `src/main.tsx`, `src/App.tsx` with minimal boot
- Git repository initialized with `.gitignore`

### Out of Scope
- MSW setup (Task 4)
- Real routing beyond a stub (Task 6)
- Any domain feature (Task 7+)

---

## Task 2 — Theme System & i18n Foundation

**Slug:** `02-theme-i18n`
**Complexity:** STANDARD
**Estimated phases:** 6

### Goal
Build the MUI theme system (Light + Dark), wire it through Redux + React Context, and initialize react-i18next with TR (default) and EN namespaces populated with skeleton keys.

### Acceptance Criteria (EARS)

- [ ] WHEN the app mounts THEN it SHALL apply the Light theme by default OR system preference if configured
- [ ] WHEN user dispatches `themeSlice.toggleMode()` THEN the theme SHALL switch between light and dark with a smooth transition
- [ ] WHEN the theme changes THEN the choice SHALL persist to localStorage under key `aperant.theme`
- [ ] WHEN the app reloads THEN the previously chosen theme SHALL be restored
- [ ] WHEN `i18n.init()` is called THEN TR SHALL be the default language AND EN SHALL be the fallback
- [ ] WHEN user dispatches `localeSlice.setLanguage('en')` THEN `i18next.changeLanguage('en')` SHALL be called AND the choice SHALL persist to localStorage under key `aperant.locale`
- [ ] WHEN inspecting `src/i18n/locales/` THEN both `tr/` and `en/` SHALL exist AND SHALL contain the namespaces listed in `design.md` §7.1 AND each SHALL have at least 10 placeholder keys
- [ ] WHEN inspecting any component in this task THEN no hardcoded user-facing strings SHALL exist (all via `t()`)
- [ ] WHEN Redux store is inspected in devtools THEN `auth`, `theme`, `locale`, `ui` slices SHALL be registered

### Deliverables
- `src/theme/` complete (palette.ts, typography.ts, components.ts, ThemeProvider.tsx, index.ts)
- `src/i18n/index.ts` + `src/i18n/locales/tr/*.json` + `src/i18n/locales/en/*.json`
- `src/store/` complete with all 4 slices (authSlice can be stubbed, implemented fully in Task 6)
- A tiny demo page showing theme toggle + language toggle working

### Out of Scope
- Auth implementation (Task 6)
- Real navigation menu translations (added incrementally per module)

---

## Task 3 — API Client, Axios Interceptors & Model DTOs

**Slug:** `03-api-client`
**Complexity:** COMPLEX
**Estimated phases:** 8

### Goal
Build the `ApiClient` singleton class, implement all three axios interceptors (auth, refresh, error), define all DTO type interfaces with Pydantic-exact naming, and implement `BaseService` + stubs for every concrete service.

### Acceptance Criteria (EARS)

- [ ] WHEN `ApiClient.getInstance()` is called twice THEN the SAME instance SHALL be returned (singleton verified)
- [ ] WHEN a request is made with a valid access token in Redux THEN the `authInterceptor` SHALL attach `Authorization: Bearer <token>`
- [ ] WHEN a 401 response is received THEN the `refreshInterceptor` SHALL call `/auth/refresh` using a dedicated axios instance (no interceptors, to avoid loops) AND retry the original request ONCE with the new token
- [ ] IF the refresh call returns 401 or 403 THEN the interceptor SHALL dispatch `authSlice.logout()` AND reject with a normalized error
- [ ] WHEN any response returns a non-2xx status THEN the `errorInterceptor` SHALL normalize it into `{ code: string, message: string, fields?: Record<string, string[]> }` shape
- [ ] WHEN inspecting `src/models/*.ts` THEN every entity listed in `requirements.md` §3.1 SHALL have `XxxBase`, `XxxCreate`, `XxxUpdate`, `XxxResponse` interfaces
- [ ] WHEN inspecting service files THEN every service listed in `design.md` §2 SHALL exist AND extend `BaseService` AND export a singleton instance
- [ ] WHEN inspecting `src/constants/queryKeys.ts` THEN a key factory SHALL be defined per domain
- [ ] WHEN `pnpm test` is run THEN unit tests SHALL exist for `ApiClient`, each interceptor, and `BaseService` CRUD methods (using axios mock adapter or similar)

### Deliverables
- `src/api/client.ts`, `src/api/interceptors/*.ts`, `src/api/endpoints.ts`, `src/api/types.ts`
- `src/models/*.ts` — all DTOs
- `src/services/*.ts` — all services as stubs extending BaseService
- `src/constants/queryKeys.ts`
- Unit tests in `tests/unit/services/`

### Out of Scope
- MSW handlers (Task 4)
- React Query hooks (Task 5)

---

## Task 4 — MSW Setup & Fixture Data

**Slug:** `04-msw-mocks`
**Complexity:** COMPLEX
**Estimated phases:** 8

### Goal
Install and configure MSW, write handlers for every endpoint in every service, seed realistic Turkish fixture data, and wire MSW to start conditionally based on `VITE_USE_MOCKS`.

### Acceptance Criteria (EARS)

- [ ] WHEN `npx msw init public/ --save` is run THEN `public/mockServiceWorker.js` SHALL be generated
- [ ] WHEN `VITE_USE_MOCKS=true` in dev THEN MSW SHALL start BEFORE the React app renders AND log "[MSW] Mocking enabled"
- [ ] WHEN `VITE_USE_MOCKS=false` THEN MSW SHALL NOT start AND real HTTP calls SHALL pass through
- [ ] WHEN any service method is called in mock mode THEN MSW SHALL intercept AND return realistic data within 200-600ms latency
- [ ] WHEN inspecting `src/mocks/handlers/` THEN every service listed in `design.md` §2 SHALL have a corresponding handler file with at least the CRUD endpoints stubbed
- [ ] WHEN inspecting `src/mocks/fixtures/` THEN seed data SHALL use Turkish names, Turkish location data (İstanbul/Ankara/İzmir districts), TRY currency
- [ ] WHEN listings endpoint is called with pagination params THEN the response SHALL follow `PaginatedResponse<T>` shape from `design.md` §9.4
- [ ] WHEN `/auth/login` is called with mock credentials `admin@aperant.test / admin123` THEN a valid JWT-like payload SHALL be returned (the token can be a fake string but structure must match)
- [ ] WHEN `/auth/refresh` is called with a valid refresh token THEN new tokens SHALL be returned
- [ ] WHEN an unknown endpoint is hit THEN MSW SHALL log a warning (`onUnhandledRequest: 'warn'`)

### Deliverables
- `src/mocks/browser.ts`, `src/mocks/handlers/*.ts`, `src/mocks/fixtures/*.ts`
- `public/mockServiceWorker.js`
- Boot integration in `src/main.tsx`

### Out of Scope
- React Query integration (Task 5)
- Actual UI consuming the mocks (Task 7+)

---

## Task 5 — React Query Wiring, Hooks & Redux Integration

**Slug:** `05-query-redux`
**Complexity:** STANDARD
**Estimated phases:** 6

### Goal
Configure the QueryClient with sensible defaults, implement React Query hooks (queries + mutations) for every domain, complete the Redux auth flow, and verify end-to-end data flow from mock → service → hook → component via a test page.

### Acceptance Criteria (EARS)

- [ ] WHEN inspecting `src/main.tsx` THEN a single `QueryClient` SHALL be created with defaults: `staleTime: 60_000`, `retry: 1`, `refetchOnWindowFocus: false`
- [ ] WHEN inspecting `src/hooks/queries/` THEN a query hook SHALL exist for every list + detail endpoint across all domains
- [ ] WHEN inspecting `src/hooks/mutations/` THEN mutation hooks SHALL exist for every non-CRUD service method (approve, reject, ban, etc.) AND generic create/update/delete per domain
- [ ] WHEN a mutation succeeds THEN relevant queries SHALL be invalidated via `queryKey` factory
- [ ] WHEN `authSlice.loginSuccess` is dispatched THEN the auth state SHALL include tokens + user AND `status` SHALL be `'authenticated'`
- [ ] WHEN `authSlice.logout` is dispatched THEN tokens SHALL be cleared AND `queryClient.clear()` SHALL be called (wired via middleware or explicit call)
- [ ] WHEN a dev test page (`/_dev/queries`) renders `useListings()` THEN it SHALL show mock data fetched via MSW
- [ ] WHEN devtools panel is opened THEN React Query Devtools SHALL be visible in dev mode only

### Deliverables
- QueryClient setup in `src/main.tsx`
- `src/hooks/queries/*.ts` and `src/hooks/mutations/*.ts` — all hooks
- Completed `authSlice` with thunks calling `AuthService`
- Dev test page at `/_dev/queries` demonstrating end-to-end flow
- Playwright smoke test: login with mock credentials, see dashboard stub

### Out of Scope
- Real dashboard/listings UI (Task 7+)
- Layout shell (Task 6)

---

## Task 6 — Layouts, Routing & Protected Routes

**Slug:** `06-layouts-routing`
**Complexity:** COMPLEX
**Estimated phases:** 8

### Goal
Build the full `AdminLayout` responsive switcher, web layout (Header + Sidebar 1 + Sidebar 2 + Footer), mobile layout (Header + Drawer + Bottom Tab Bar + FAB), configure React Router v6 with all routes from `design.md` §10, and implement `ProtectedRoute`.

### Acceptance Criteria (EARS)

- [ ] WHEN viewport is ≥ md (900px+) THEN `WebLayout` SHALL render (Header + Sidebar1 + Sidebar2 + Footer)
- [ ] WHEN viewport is < md THEN `MobileLayout` SHALL render (Header + BottomTabBar)
- [ ] WHEN viewport crosses the md breakpoint THEN the layout SHALL switch seamlessly without state loss in Redux/Query
- [ ] WHEN user clicks an icon in Sidebar 1 THEN Sidebar 2 SHALL open with that module's sub-navigation AND the icon SHALL appear active
- [ ] WHEN user clicks the Sidebar 2 toggle THEN Sidebar 2 SHALL collapse smoothly (250ms CSS transition) AND main content SHALL expand
- [ ] WHEN user clicks the avatar in Sidebar 1's bottom THEN a popover SHALL appear with: profile link, theme toggle, language switcher, logout button
- [ ] WHEN user taps the hamburger on mobile THEN the drawer SHALL slide in from the left with the full navigation
- [ ] WHEN user taps the FAB in the bottom tab bar THEN it SHALL navigate to `/admin/listings/new` (page can be placeholder)
- [ ] WHEN user is unauthenticated AND navigates to `/admin/*` THEN `ProtectedRoute` SHALL redirect to `/login`
- [ ] WHEN user is authenticated but lacks role permission THEN the route SHALL redirect to `/403`
- [ ] WHEN inspecting `src/routes/paths.ts` THEN all PATHS from `design.md` §10 SHALL be defined as a typed const object
- [ ] WHEN the Logo in the header is clicked THEN it SHALL navigate to `/admin/dashboard`
- [ ] WHEN notification bell is clicked THEN a dropdown menu SHALL open showing mock notifications
- [ ] WHEN profile selector in web header is clicked THEN a dropdown SHALL show current user + role + quick links
- [ ] WHEN breadcrumbs are rendered on any admin page THEN they SHALL be derived from the route path AND be fully translated
- [ ] WHEN the app initially loads AND the user is authenticated THEN they SHALL land on `/admin/dashboard`
- [ ] WHEN the bottom tab bar is rendered AND a text input is focused (mobile virtual keyboard active) THEN the bar SHALL hide

### Deliverables
- `src/layouts/AdminLayout.tsx`, `src/layouts/web/*.tsx`, `src/layouts/mobile/*.tsx`
- `src/routes/index.tsx`, `src/routes/paths.ts`
- `src/components/navigation/ProtectedRoute.tsx`, `Breadcrumbs.tsx`
- All module routes scaffolded as empty pages displaying their title via i18n
- Login page fully functional (form + submit via `useLogin` mutation)
- `403` and `404` error pages
- Playwright smoke tests: login → dashboard, protected redirect, mobile layout switch

### Out of Scope
- Actual module content (Task 7+)

---

## Task 7 — First Domain Module: Listings (Full CRUD + Actions)

**Slug:** `07-listings-module`
**Complexity:** COMPLEX
**Estimated phases:** 8

### Goal
Implement the complete Listings module end-to-end as the **reference implementation** that all subsequent modules (Users, Categories, etc.) will follow. This includes: list page with DataGrid + filters + pagination, detail page, create/edit pages with RHF+zod, and all actions (approve/reject/feature).

### Acceptance Criteria (EARS)

- [ ] WHEN user navigates to `/admin/listings` THEN a DataGrid SHALL display listings with columns: thumbnail, title, category, location, price, owner, status, created_at, actions
- [ ] WHEN user applies a status filter (pending/approved/rejected/expired) THEN the DataGrid SHALL update via a re-fetch AND the URL SHALL reflect the filter as a query param
- [ ] WHEN user changes pagination (25/50/100) THEN the URL AND the query SHALL update accordingly
- [ ] WHEN user clicks a row THEN navigation SHALL go to `/admin/listings/:id`
- [ ] WHEN the detail page loads THEN it SHALL display full listing data + media gallery + owner info + action buttons
- [ ] WHEN user clicks "Approve" on a pending listing THEN a confirmation dialog SHALL open AND on confirm `useApproveListing` SHALL be called AND success toast SHALL appear AND the data SHALL optimistically update
- [ ] WHEN user clicks "Reject" THEN a modal SHALL open requiring a reason (min 10 chars, validated by zod) AND on submit `useRejectListing` SHALL be called
- [ ] WHEN user clicks "Feature" THEN a modal SHALL prompt for duration (7/14/30 days)
- [ ] WHEN user clicks "New Listing" (from FAB or button) THEN `/admin/listings/new` SHALL render a form with all required fields AND submit via `useCreateListing`
- [ ] WHEN user clicks "Edit" on a listing THEN `/admin/listings/:id/edit` SHALL render the same form pre-filled
- [ ] WHEN any form is submitted with invalid data THEN zod errors SHALL be displayed via MUI TextField helperText
- [ ] WHEN all listings pages are inspected THEN no hardcoded strings SHALL exist (everything via `t('listings.*')`)
- [ ] WHEN user has insufficient role THEN action buttons (approve/reject/delete) SHALL be hidden or disabled based on role matrix in `constants/roles.ts`
- [ ] WHEN Playwright E2E test runs THEN it SHALL: login → navigate to listings → filter by pending → click first row → approve → verify toast → verify list updates

### Deliverables
- `src/views/listings/*` — all pages + components
- i18n keys populated in `listings.json` (both TR + EN)
- Playwright E2E test for the full listings flow

---

## Task 8+ — Remaining Modules (Parallel-izable)

Each remaining module follows the **Listings template** from Task 7. Create a separate Aperant task per module. Order of priority:

| Order | Slug | Module |
|---|---|---|
| 8 | `08-users-module` | User management (list, detail, ban, role change) |
| 9 | `09-categories-locations` | Categories + Location tree (3-tier) + Zoning statuses |
| 10 | `10-dashboard-charts` | Dashboard with stat cards + Recharts visualizations + activity feed |
| 11 | `11-moderation` | Moderation queue + report actions |
| 12 | `12-packages-transactions` | Packages CRUD + Transactions list |
| 13 | `13-content-management` | Banners + FAQs + Blog CRUD |
| 14 | `14-reports-analytics` | Report builder + CSV export |
| 15 | `15-settings-logs` | Settings + Audit log + Activity log |

### Per-module acceptance criteria template

Every Task 8+ SHALL satisfy:

- [ ] WHEN viewing the module THEN it SHALL follow the Listings module patterns (DataGrid + filter + pagination + detail + create/edit)
- [ ] WHEN all strings are inspected THEN they SHALL be i18n-routed
- [ ] WHEN a Playwright smoke test runs THEN it SHALL cover the main list flow
- [ ] WHEN inspecting files THEN no file SHALL exceed 300 lines

---

## Global Gate Criteria (applies to every task)

Before a task is considered DONE, the Aperant QA loop SHALL verify:

1. ✅ `pnpm typecheck` passes with zero errors
2. ✅ `pnpm lint` passes with zero errors
3. ✅ `pnpm build` produces a valid production bundle
4. ✅ `pnpm test` — all unit tests pass
5. ✅ No file exceeds 300 lines (excluding fixtures and generated types)
6. ✅ No hardcoded user-facing strings (grep check for Turkish/English literals in JSX)
7. ✅ No direct `axios` import outside of `src/api/`
8. ✅ No direct API response data in Redux slices
9. ✅ Every new interactive element has i18n-based accessible labels
10. ✅ Commit messages follow Conventional Commits format
