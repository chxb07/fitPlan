# FitPlan

**Build your routine. Own your progress.**

FitPlan creates a personalized weekly workout schedule from your goals, training frequency, experience level, location, and available equipment. Plans are generated locally in the browser, can be tracked in the dashboard with exercise timers, and downloaded as a PDF — no account required.

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
[![TanStack Router](https://img.shields.io/badge/TanStack_Router-1.170-ff6b35?logo=tanstack)](https://tanstack.com/router)
[![i18next](https://img.shields.io/badge/i18next-27-26a69a?logo=i18next)](https://www.i18next.com/)
[![Vitest](https://img.shields.io/badge/Vitest-4-6e9f18?logo=vitest)](https://vitest.dev/)

---

## ✨ Features

- **Personalized workout generation** — Goals (strength, hypertrophy, weight loss, general fitness), frequency (3–6 days), experience (beginner to advanced), location (home/gym), and equipment
- **Deterministic weekly schedule** — Same preferences always produce the same plan; "Fresh take" regenerates exercises while preserving structure
- **Exercise library** — 70+ exercises with localized names, muscle groups, and illustrations
- **Smart session dashboard** — Exercise cards with set/rep prescriptions, countdown timers, rest-day recovery view
- **Progress tracking** — Mark exercises complete; optionally persist progress locally
- **PDF export** — Download your weekly plan with one click
- **Full internationalization** — English, French, Arabic (RTL support)
- **Light / Dark themes** — System preference detection with manual toggle, persisted to `localStorage`
- **Privacy-first** — No backend, no accounts, no analytics; everything runs in the browser
- **Accessible** — Semantic HTML, ARIA labels, keyboard navigation, reduced-motion support

---

## 🛠 Tech Stack

| Category | Technology |
|----------|------------|
| **Framework** | React 19 + TypeScript 5.8 |
| **Build / Dev** | Vite 8 + TanStack Start (SSR) |
| **Routing** | TanStack Router (file-based, type-safe) |
| **Styling** | Tailwind CSS 4 + CSS variables (OKLCH) |
| **UI Primitives** | Radix UI (headless, accessible) |
| **State / Persistence** | React Context + `localStorage` (validated via Zod) |
| **Internationalization** | i18next + react-i18next (EN, FR, AR) |
| **PDF Generation** | jsPDF (client-side) |
| **Testing** | Vitest + React Testing Library + JSDOM |
| **Linting** | ESLint + Oxlint (strict ruleset) |
| **Formatting** | Prettier |
| **Fonts** | Manrope (Latin) + IBM Plex Sans Arabic |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **npm** ≥ 10 (or pnpm / bun)

### Installation

```bash
# Clone the repository
git clone https://github.com/chxb07/fitPlan.git
cd fitPlan

# Install dependencies
npm install

# Start development server
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server with HMR |
| `npm run build` | Production build (client + SSR) |
| `npm run build:dev` | Development-mode build |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint + Oxlint (strict) |
| `npm run format` | Format code with Prettier |
| `npm run test` | Run Vitest test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run audit:exercise-images` | Audit exercise illustration coverage |

---

## 📁 Project Structure

```
fitplan/
├── public/                      # Static assets
│   └── assets/fitplan-ui/       # UI illustrations (PNG/WebP)
├── src/
│   ├── components/
│   │   ├── ui/                  # Radix-based primitive components
│   │   └── fitplan/             # Domain-specific components
│   │       ├── illustration-icon.tsx
│   │       ├── preferences-modal.tsx
│   │       ├── session.tsx
│   │       └── ui-glyph.tsx
│   ├── lib/
│   │   ├── fitplan/
│   │   │   ├── workouts.ts      # Exercise DB + deterministic generator
│   │   │   ├── storage.ts       # localStorage persistence (plan + progress)
│   │   │   ├── state.ts         # React Context + hooks
│   │   │   └── localization.ts  # Day/split/exercise translation helpers
│   │   ├── i18n.ts              # i18next config + resources (EN/FR/AR)
│   │   └── theme.ts             # Theme persistence + apply helpers
│   ├── routes/
│   │   ├── __root.tsx           # Root layout, theme/language init
│   │   ├── index.tsx            # Landing page (hero + wizard entry)
│   │   ├── build.tsx            # Preference wizard (multi-step)
│   │   └── plan.tsx             # Dashboard (calendar + session view)
│   ├── styles.css               # Global styles + design tokens (OKLCH)
│   └── test/                    # Vitest setup + integration tests
├── tools/oxlint/                # Oxlint strict config + type-aware rules
├── scripts/                     # Utility scripts (image audit, etc.)
├── .github/                     # GitHub Actions (CI/CD)
├── package.json
├── tsconfig.json
├── vite.config.ts
├── vitest.config.ts
└── oxlint.config.ts
```

---

## 🌍 Internationalization

FitPlan ships with **three locales**:

| Locale | Code | Direction | Font |
|--------|------|-----------|------|
| English | `en` | LTR | Manrope |
| French | `fr` | LTR | Manrope |
| Arabic | `ar` | RTL | IBM Plex Sans Arabic |

### Adding a new language

1. Add a new resource object to `src/lib/i18n.ts` following the existing key structure
2. Register the locale in `i18next.init()` → `resources`
3. Add the language to the `<select>` in `src/components/fitplan/header.tsx`
4. Test RTL/LTR switching and font loading

All 222 translation keys are kept in sync across locales via the validation test in `src/test/preferences-and-hero.test.tsx`.

---

## 🎨 Theming

- **CSS custom properties** in `src/styles.css` using OKLCH color space
- Two themes: `light` (default) and `dark` (`.dark` class on `<html>`)
- Theme toggle in header persists choice to `localStorage` (`fitplan-theme`)
- On first visit, respects `prefers-color-scheme` media query
- No flash: theme applied in `src/routes/__root.tsx` before paint

---

## 💾 Data Persistence

| Key | Content | When Saved |
|-----|---------|------------|
| `fitplan-plan` | Preferences + generated weekly variation | On every plan generation / regeneration |
| `fitplan-progress` | Completed exercise IDs | Only when "Remember my plan" is checked |
| `fitplan-theme` | `"light" \| "dark"` | On theme toggle |
| `fitplan-language` | `"en" \| "fr" \| "ar"` | On language change |

All data validated via Zod schemas in `src/lib/fitplan/storage.ts`.

---

## 🧪 Testing

```bash
# Run full suite
npm run test

# Watch mode during development
npm run test:watch
```

- **28 tests** covering: i18n key parity, hero rendering, wizard flow, plan generation, persistence, theme/language switching
- Test environment: JSDOM + React Testing Library
- CI runs tests on every push

---

## 🔧 Linting & Formatting

```bash
# Check + fix formatting
npm run format

# Lint (ESLint + Oxlint strict)
npm run lint
```

**Oxlint strict rules** (in `tools/oxlint/strict.ts`):
- No `as` casts, `any`, or `console.*`
- Named imports only (`import { x }`, not `import * as`)
- Explicit return types on exports
- Braces on every `if`
- Explicit conditions (`value !== null`, not `value`)
- Type-aware rules (unused vars, dead code, etc.)

---

## 🚀 Deployment

### Cloudflare Pages (recommended)

```bash
# Build output goes to .output/public
npm run build
# Deploy .output/public to Cloudflare Pages
# Build command: npm run build
# Output directory: .output/public
```

### Docker

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
```

### Static Export (no SSR)

```bash
# In vite.config.ts, set ssr: false for client-only
npm run build
# Deploy .output/public to any static host (Netlify, Vercel, GitHub Pages)
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/amazing-feature`
3. Make your changes with tests
4. Run `npm run lint && npm run test && npm run format`
5. Commit with a conventional message: `feat: add amazing feature`
6. Push and open a Pull Request

### Code Style

- Follow the existing patterns in `src/lib/fitplan/` for workout logic
- Use the Radix UI primitives in `src/components/ui/`
- Keep translation keys in sync across all locales
- Write tests for new user-facing behavior

---

## 📄 License

MIT License — see [LICENSE](LICENSE) for details.

---

## 🙏 Acknowledgments

- **Exercise illustrations** — Generated with AI, curated for clarity
- **Icons** — Custom 3D icons + Radix UI glyphs
- **Fonts** — [Manrope](https://fonts.google.com/specimen/Manrope) by Mikhail Sharanda, [IBM Plex Sans Arabic](https://github.com/IBM/plex) by IBM
- **Inspiration** — Simple, privacy-respecting fitness tools