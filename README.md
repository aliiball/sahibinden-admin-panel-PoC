# Aperant Admin Panel — PoC V1

Aperant arsa pazar yeri için admin paneli — **Vite + React 19 + TypeScript (strict) + MUI + Redux Toolkit + React Query + MSW**.

Phase 1 — frontend-only PoC. Tüm backend davranışı MSW (Mock Service Worker) ile simüle ediliyor. Gerçek backend entegrasyonu Phase 2'de gelecek.

## Dev

```bash
pnpm install
pnpm msw:init     # bir kerelik (public/mockServiceWorker.js)
pnpm dev
```

Demo girişleri:

| Rol | E-posta | Şifre |
|---|---|---|
| Admin | `admin@aperant.test` | `admin123` |
| Moderator | `moderator@aperant.test` | `moderator123` |

## Scripts

- `pnpm dev` — dev server (port 5173)
- `pnpm build` — production bundle (`dist/`)
- `pnpm preview` — build çıktısını lokal olarak serve et
- `pnpm typecheck` — TypeScript strict kontrol
- `pnpm lint` — Biome lint
- `pnpm format` — Biome format
- `pnpm test` — Vitest unit testleri
- `pnpm test:e2e` — Playwright E2E testleri

## Environment

`.env.example` dosyasına bak.

- `VITE_BASE_PATH` — Uygulamanın yayınlanacağı base path. Lokal için `/` (varsayılan), GitHub Pages için `/<repo-name>/`.
- `VITE_API_BASE_URL` — Set edilmezse `${VITE_BASE_PATH}api/v1` olarak türetilir. MSW handler'ları ve axios baseURL bu değeri kullanır. Gerçek backend varsa absolute URL ver.
- `VITE_USE_MOCKS` — `true` iken MSW tüm istekleri yakalar. Gerçek backend entegrasyonunda `false`.
- `VITE_APP_VERSION` — Footer'da gösterilen sürüm.

## GitHub Pages deploy

Push'a basıldığında `.github/workflows/deploy.yml` devreye girer:

1. `pnpm install --frozen-lockfile`
2. `VITE_BASE_PATH=/<repo-name>/` ile `pnpm build`
3. `dist/` içeriğini Pages artefaktı olarak yükle ve deploy et
4. Build adımı `dist/404.html`'i `dist/index.html`'den kopyalar (SPA fallback — iç sayfalara refresh/direkt link için)

**Repo ayarları:** `Settings → Pages → Source: GitHub Actions` seçili olmalı.

## Mimari

Katman kuralları ve diğer sabitler için `CLAUDE.md`'ye bak. Kısaca:

```
views  ──►  hooks  ──►  services  ──►  api
  │           │
  ▼           ▼
store       store (read-only)
```

- `services/` dışında hiçbir yer `axios` import edemez.
- Server state'i her zaman React Query'de, client state'i Redux'ta.
- Tüm kullanıcı string'leri `t('...')` ile i18n'den gelir (TR default, EN fallback).
