# CLAUDE.md — Aperant Admin Panel Project Constitution

> **Scope:** This document is read by Claude Code / Aperant agents at the start of every session. It defines **non-negotiable invariants**. Any deviation requires explicit human approval.
>
> **Canonical spec sources (in priority order):**
> 1. `specs/admin-panel/requirements.md` — WHAT to build (EARS requirements)
> 2. `specs/admin-panel/design.md` — HOW to build it (architecture)
> 3. `specs/admin-panel/tasks.md` — WHEN to build what (ordered phases)
> 4. This file (`CLAUDE.md`) — global invariants + coding rules

---

## 🚨 Inviolable Rules

### Rule 1: Frontend-Only (Phase 1)
- **DO NOT** create any backend code. No FastAPI, no Express, no Node server, no Docker Compose for a backend.
- **DO NOT** introduce real databases, real authentication, real storage, or real payment gateways.
- All API behavior is simulated via **MSW (Mock Service Worker)**.
- The only runtime is the **Vite dev server** and Vitest/Playwright test runners.

### Rule 2: Backend-Agnostic Services
- The `services/` layer is the **ONLY** layer allowed to import `axios` or call HTTP.
- **Views / pages / components SHALL NOT import axios or call fetch directly.**
- **Hooks SHALL NOT import axios directly** — they call service methods via singletons.
- This invariant exists so that swapping MSW → live FastAPI requires **zero code changes**.

### Rule 3: DTO Naming = Pydantic Naming
- Every TypeScript DTO interface SHALL match the eventual Pydantic model name exactly.
- Convention: `XxxBase`, `XxxCreate`, `XxxUpdate`, `XxxResponse`.
- Use `snake_case` for backend fields (to match Pydantic's default). Do NOT camelCase field names in DTOs.
- Example: `created_at`, not `createdAt`. `user_id`, not `userId`.

### Rule 4: No Hardcoded User-Facing Strings
- Every string visible to the user SHALL be wrapped in `t('namespace.key')`.
- Hardcoded Turkish or English strings in JSX/TSX files are **always a bug**.
- Exception: test fixtures, console.error messages, HTML meta tags.

### Rule 5: Strict TypeScript
- `tsconfig.json` SHALL have `strict: true` and `noUncheckedIndexedAccess: true`.
- **No `any` types** except in third-party shim declarations (`.d.ts` files).
- Prefer `unknown` over `any` when type is genuinely unknown.
- **No non-null assertions (`!`) without a comment explaining why it is safe.**

### Rule 6: State Separation
- **Redux Toolkit** = client-owned state only: `auth`, `theme`, `locale`, `ui`.
- **React Query** = server-owned state only: anything from `/api/v1/*`.
- **NEVER** store API response data in Redux slices.
- **NEVER** store UI state (sidebar open, modal visible) in React Query cache.

### Rule 7: File Size Discipline
- No single file SHALL exceed **300 lines** (excluding generated types, fixture arrays, and i18n JSON files).
- When approaching the limit, extract sub-components, custom hooks, or utility functions.

### Rule 8: Folder Structure Is Canonical
- The folder structure in `design.md` §2 is **immutable**.
- Do not introduce new top-level directories under `src/` without updating `design.md` first.
- Do not move files between layers to "fix an import issue" — fix the import pattern instead.

---

## 📐 Code Style & Conventions

### TypeScript
- Prefer `type` for unions/intersections, `interface` for object shapes that may be extended.
- Use `readonly` for arrays and object properties that should not be mutated.
- Destructure in function parameters when it improves readability.
- Use `as const` for literal-typed config objects.

### React
- **Functional components only.** No class components.
- **React 19 compiler is enabled** — do not manually add `useMemo` / `useCallback` unless profiling shows a measurable issue.
- Hook rules: always at the top, never inside conditions/loops.
- Prefer named exports over default exports, **except** for page/route components (where default exports aid lazy loading).

### MUI
- Use the `sx` prop for per-instance styling.
- Use `styled()` from `@mui/material/styles` only for reused styled components.
- Never use inline `style={{ ... }}` except for truly dynamic values (e.g. `transform: rotate(${deg}deg)`).
- Always use theme tokens: `theme.palette.primary.main`, not `'#1976d2'`.
- Respond to dark mode via theme, never via CSS media queries.

### Forms
- Always use **react-hook-form + zod** via `@hookform/resolvers/zod`.
- Validation messages SHALL be i18n keys, not hardcoded strings.
- Use the shared form components in `src/components/forms/` — do not wire raw MUI TextField to RHF in pages.

### Naming
- Components: `PascalCase` files + named export (except pages) — e.g. `ListingsListPage.tsx`.
- Hooks: `camelCase` files starting with `use` — e.g. `useListings.ts`.
- Services: `PascalCaseService.ts` — e.g. `ListingsService.ts`.
- Models: domain entity `PascalCase.ts` — e.g. `Listing.ts`.
- Redux slices: `camelCaseSlice.ts` — e.g. `authSlice.ts`.
- i18n keys: `dot.case` — e.g. `listings.actions.approve`.
- React Query keys: via `queryKeys` factory, never ad-hoc arrays.

### Imports
- Always use the `@/` path alias for `src/*`.
- Group imports: (1) external packages, (2) `@/` internal, (3) relative (`./`, `../`), (4) styles/types.
- No circular imports between layers (Biome enforces).

---

## 🔒 Layer Dependency Rules

```
views/components  ──► hooks ──► services ──► api
       │               │
       ▼               ▼
     store          store (read-only via selectors)
```

- `views/` MAY import from: `hooks/`, `store/`, `components/`, `layouts/`, `utils/`, `types/`, `constants/`, `i18n/`, `theme/`, `models/` (for types).
- `hooks/` MAY import from: `services/`, `store/`, `constants/queryKeys`, `models/`.
- `services/` MAY import from: `api/`, `models/`.
- `api/` MAY import from: `store/` (for reading auth token), `utils/`, `types/`.
- `store/` MAY import from: `models/`, `utils/`.
- `models/` MAY import from: nothing project-specific. Pure domain types.

**Forbidden imports:**
- `services/` importing `hooks/` or `views/`
- `store/` importing `services/` (except via thunks — use `extraReducers` + thunks carefully)
- Any circular import

---

## 🧪 Testing Requirements

- Every `services/*Service.ts` → unit test with mocked axios.
- Every Redux slice → unit test covering all actions.
- Every `utils/*.ts` pure function → unit test.
- Every **page** → at least one Playwright smoke test.
- Never skip tests to "fix later". If a feature lacks a test, the task is not DONE.

---

## 🌐 i18n Rules

- Always add keys to **both** `tr/*.json` and `en/*.json` in the same commit.
- TR is the default; EN is the fallback.
- Key structure: `<namespace>.<feature>.<sub>`. Examples:
  - `listings.list.title`
  - `listings.actions.approve`
  - `forms.validation.required`
  - `errors.http.401`
- Use i18next interpolation: `t('users.greeting', { name })`.
- For plurals, use i18next's plural suffixes (`_zero`, `_one`, `_other`).

---

## 🎨 Theme Rules

- Two modes: `light` and `dark`. System preference supported via `mode: 'system'`.
- Color tokens live in `src/theme/palette.ts`. Never use hex colors directly in components.
- Persistence key: `aperant.theme` in localStorage.

---

## 🌍 Environment Variables

All env vars SHALL be prefixed `VITE_` and documented in `.env.example`.

| Var | Purpose | Default (dev) |
|---|---|---|
| `VITE_API_BASE_URL` | Base URL for API calls | `http://localhost:5173/api/v1` |
| `VITE_USE_MOCKS` | Enable MSW interception | `true` |
| `VITE_APP_VERSION` | Version shown in footer | from `package.json` at build time |

---

## 📦 Package Management

- Use `pnpm` (not npm or yarn).
- Lock file is `pnpm-lock.yaml` — always commit it.
- No `package-lock.json` or `yarn.lock` SHALL exist in the repo.

---

## 🔄 Git & Commit Conventions

- **Conventional Commits** required:
  - `feat(listings): add approval dialog`
  - `fix(auth): handle 401 on token refresh`
  - `refactor(services): extract BaseService CRUD`
  - `chore(deps): bump mui to 6.2`
  - `test(services): add ListingsService unit tests`
  - `docs(readme): update dev setup`
- Branch naming: `feature/<task-slug>` (matches Aperant task slug).
- No direct commits to `main`. PRs only (even solo work — forces review discipline).

---

## ❌ Forbidden Patterns

1. ❌ `axios` imported outside `src/api/`
2. ❌ Hardcoded strings in JSX (Turkish or English)
3. ❌ `any` type outside of `.d.ts` files
4. ❌ Classes for React components
5. ❌ `document.getElementById` / direct DOM manipulation (use refs)
6. ❌ Inline `style={{ ... }}` for non-dynamic styles
7. ❌ Storing fetched API data in Redux
8. ❌ Storing UI state in React Query cache
9. ❌ Circular imports between layers
10. ❌ Committing `console.log` in production code (Biome warns)
11. ❌ Skipping tests to meet a deadline
12. ❌ Introducing a new UI library (stick to MUI)
13. ❌ Using `enum` — prefer `as const` objects + union types
14. ❌ `useMemo` / `useCallback` without evidence of a performance problem (React 19 compiler handles this)
15. ❌ Mutating Redux state outside `createSlice` reducers (Immer handles it inside, but still don't mutate passed-in objects)

---

## ✅ When in Doubt

1. Re-read `specs/admin-panel/design.md` — it probably has the answer.
2. Check how the **Listings module** (reference implementation) solved it.
3. If truly ambiguous, pause the agent via `PAUSE` file or `HUMAN_INPUT.md` and ask.

---

## 📝 Project Context (for agent grounding)

- **Product:** Aperant — a Turkish real-estate marketplace focused on **land/plot (arsa) listings**, competing with Sahibinden.com's land section.
- **User of this panel:** Platform admins (super_admin, moderator, content_manager roles).
- **Primary language:** Turkish (users, UI, domain terms). English is a secondary translation.
- **Deployment target:** Static hosting (Vercel / Netlify / S3+CloudFront) for the frontend. Backend (FastAPI) will be separate.
- **Timeline:** Phase 1 is frontend MVP. Phase 2 (backend) begins after Phase 1 sign-off.

---

**Last updated:** Initial draft. Update this file whenever an invariant changes.
