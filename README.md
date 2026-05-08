# Institute to Innovate (i2i)

[![Version](https://img.shields.io/badge/version-0.5.5-blue.svg)](CHANGELOG.md)

The Illinois Criminal Justice Information Authority (ICJIA) has launched a new capacity-building hub for statewide community-based organizations entitled Institute 2 Innovate (i2i). The i2i staff will help organizations strengthen infrastructure, increase sustainability, and address capacity needs. Cohort members will include local organizations that have yet to receive funding from the state of Illinois and ICJIA grantees with capacity constraints.

## Stack

- **Nuxt 4** (`^4.4.4`) — Vue 3 application framework, static-site generation
- **Nuxt UI 4** (`^4.7.1`) — UI primitives (UModal, UDropdownMenu, UTooltip, UIcon, UApp, UInput)
- **Tailwind CSS v4** (`^4.2.4`) — utility-first styling (CSS-first import via `app/assets/css/main.css`)
- **`@nuxt/icon`** (`^2.2.2`) — Iconify-backed icons (MDI set: `i-mdi-*`)
- **`@nuxt/content`** — markdown content processing
- **Native HTML / semantic elements** wherever Nuxt UI doesn't add value

## Migrated away from

| Package | Replacement |
|---|---|
| `vuetify` | Nuxt UI 4 + Tailwind + native HTML |
| `vite-plugin-vuetify` | (no equivalent needed) |
| `@mdi/font` | `@nuxt/icon` Iconify MDI set |
| `font-awesome` 4.x, `@fortawesome/fontawesome-free`, `material-design-icons-iconfont` | `@nuxt/icon` (none of the FA fonts were actually used) |
| `aos` (animate-on-scroll) | (removed — scroll-in animations dropped) |
| `@nuxt/image` | Native `<img loading="lazy" decoding="async">` |
| `vue-chartjs` | (removed — was unused dead dep) |

## Component-authoring conventions

- **Buttons:** `<UButton>` for actionable, `<NuxtLink>` for navigation. **Never** `<component :is="…">` with a string component name (confirmed antipattern; production builds drop the link).
- **Icons:** `<UIcon name="i-mdi-…">` (Iconify MDI set). For dynamic icon names from data, normalize: `:name="\`i-\${name.startsWith('mdi-') ? name : 'mdi-' + name}\`"`.
- **Closed drawers / modals when not visible:** use the `inert` attribute, not `aria-hidden`.
- **Markdown images:** rendered through the local `app/components/content/ProseImg.vue` override (plain `<img loading="lazy" decoding="async">`, no zoom dialog). The default Nuxt UI 4 ProseImg wraps images in a Reka UI `DialogTrigger` with invalid ARIA on `<img>`.
- **Reactive objects in `onMounted`:** `const x = ref({...}); x.value = …` — never `let x = {}; x = …` (`let` reassignment doesn't trigger reactivity).
- **External vs internal links:** explicit `v-if`/`v-else` (not the `<component :is>` antipattern):
  ```vue
  <a v-if="external" :href="url" target="_blank" rel="noopener noreferrer">…</a>
  <NuxtLink v-else :to="url">…</NuxtLink>
  ```
- **`<UApp>` is required** as the outer wrapper in `app/app.vue` to provide tooltip/dialog provider context for Nuxt UI 4.

## Performance

Mobile Lighthouse scores against the production static build (post-migration, v0.5.x):

- **A11y: 100 on all 15 audited routes** (hard gate; maintained throughout migration)
- **Avg mobile Performance: 87** (+11 vs. pre-migration baseline of 76)
- See `docs/perf/baseline-2026-05-07.md` and `docs/perf/final-2026-05-08.md` for the full per-route comparison.

## Migration history

This site migrated from Vuetify 3 to Nuxt UI 4 in May 2026 (branch `feat/nuxt-ui-migration`, v0.4.4 → v0.5.5, ~40 commits on 2026-05-07/08). The migration playbook was the DVFR site (`icjia-dvfr-nuxt4`). See `docs/superpowers/specs/2026-05-07-vuetify-to-nuxt-ui-migration-design.md` for the design spec, `docs/superpowers/plans/2026-05-07-vuetify-to-nuxt-ui-migration.md` for the per-task implementation plan, and `CHANGELOG.md` for the full commit-by-commit history.

## Technology Stack

- **Framework**: Nuxt 4 (`^4.4.4`) with Vue.js 3
- **Node.js**: 20.19.5 (LTS)
- **Package Manager**: Yarn 1.22.22
- **Deployment**: Netlify (Static Site Generation)
- **Content Management**: Strapi CMS (Headless)
- **Styling**: Nuxt UI 4 + Tailwind CSS v4 + Custom SCSS

## Documentation

- **[CHANGELOG](CHANGELOG.md)** - Version history and release notes
- **[Documentation Portal](https://i2i.illinois.gov/docs/)** - Project documentation and reports
- **[Accessibility Audit Report](https://i2i.illinois.gov/docs/accessibility/)** - WCAG 2.1 Level AA compliance report with axe-core testing across desktop, tablet, and mobile viewports

## Quick Start

### Prerequisites

- **Node.js**: 20.19.5 (LTS) - Use `nvm` for version management
- **Yarn**: 1.22.22 or later
- **Git**: Latest version

### Installation

```bash
# Clone the repository
git clone https://github.com/ICJIA/icjia-i2i-v2-2024.git
cd icjia-i2i-v2-2024

# Use the correct Node.js version
nvm use

# Copy environment configuration
cp .env.sample .env

# Install dependencies
yarn install
```

> **Note**: If you don't have `nvm` installed:
>
> - **macOS**: `brew install nvm`
> - **Linux/WSL**: `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash`

## Development

### Start Development Server

Start the development server on http://localhost:8000

```bash
yarn dev
```

This command will:

1. Clear cache (`yarn clear:cache`)
2. Run creator scripts (`yarn scripts`)
3. Start Nuxt development server with hot reload

### Available Scripts

| Command               | Description                              |
| --------------------- | ---------------------------------------- |
| `yarn dev`            | Start development server (port 8000)     |
| `yarn build`          | Build for production                     |
| `yarn generate`       | Generate static site                     |
| `yarn generate:serve` | Generate and serve locally (port 3000)   |
| `yarn preview`        | Preview production build                 |
| `yarn scripts`        | Run all creator scripts                  |
| `yarn clear:cache`    | Clear Nuxt cache                         |
| `yarn test`           | Run test suite (Vitest)                  |
| `yarn test:watch`     | Run tests in watch mode                  |
| `yarn audit:a11y`     | Run full accessibility audit (all pages) |

### Creator Scripts

The project uses custom creator scripts to generate content from the Strapi CMS:

```bash
# Run all creator scripts
yarn scripts

# Run individual scripts
yarn create:pages          # Generate page content
yarn create:spotlights     # Generate spotlight content
yarn create:announcements  # Generate announcements
yarn create:biographies    # Generate biography content
yarn create:graduations    # Generate graduation content
yarn create:searchIndex    # Generate search index
yarn create:sitemap        # Generate XML sitemap
yarn create:routes         # Generate route definitions
```

### Testing

```bash
# Run unit tests (119 tests)
yarn test

# Run tests in watch mode during development
yarn test:watch
```

**Test Coverage:**

- Date formatting utilities (useDateFormat composable)
- Accessibility compliance (skip links, landmarks, ARIA, keyboard navigation, reduced motion)
- Component integrity (all components exist, use Composition API)
- Content data validation (JSON files, search index, content directories)
- App configuration (version, scripts, dependencies)

### Pre-Push Checklist

Before pushing to trigger a Netlify deploy:

```bash
yarn test            # Run unit tests
yarn dev             # Start dev server, then in another terminal:
yarn audit:a11y      # Run accessibility audit
```

### Accessibility Audit

The project includes an automated WCAG 2.1 Level AA accessibility audit:

```bash
# Run full accessibility audit (requires dev server running)
yarn audit:a11y
```

**Audit Features:**

- **Full Site Coverage**: Tests all pages from sitemap.xml
- **Multi-Viewport Testing**: Desktop (1920x1080), Tablet (768x1024), Mobile (375x812)
- **Theme Testing**: Tests both light and dark themes
- **axe-core Integration**: Uses axe-core 4.11 for WCAG compliance testing
- **Automated Report Generation**: Creates HTML report at `/public/docs/accessibility/index.html`

**Generated Reports:**

- `/public/docs/accessibility/index.html` - Interactive HTML accessibility report
- `/public/docs/accessibility/results.json` - Full audit data
- `/public/docs/accessibility/violations.json` - Violations only (if any)

## Production

### Build for Production

```bash
yarn generate
```

This creates a static site in the `dist` directory.

### Deployment

- **Platform**: Netlify
- **Branch**: `main` (auto-deploy)
- **Build Command**: `yarn generate`
- **Publish Directory**: `dist`
- **Node Version**: 20.19.5

The site automatically deploys when changes are pushed to the `main` branch.

## Project Structure

```
├── app/                    # Nuxt 4 application directory
│   ├── assets/            # Static assets and JSON data
│   ├── components/        # Vue components
│   ├── composables/       # Vue composables
│   ├── pages/            # Page components (auto-routing)
│   ├── plugins/          # Nuxt plugins
│   └── middleware/       # Route middleware
├── creators/             # Content generation scripts
├── public/              # Static files
│   └── docs/            # Documentation portal & accessibility reports
├── nuxt.config.js       # Nuxt configuration
├── netlify.toml         # Netlify deployment config
└── package.json         # Dependencies and scripts
```

## Environment Variables

Required environment variables (see `.env.sample`):

- `NUXT_PUBLIC_API_BASE_URL` - Strapi CMS API endpoint
- `NUXT_PUBLIC_BASE_URL` - Site base URL
- `NUXT_COMPATIBILITY_VERSION` - Force Nuxt 4 behavior

## Troubleshooting

For common issues and solutions, see:

- **[Documentation Portal](https://i2i.illinois.gov/docs/)** - Project documentation
- **[Accessibility Report](https://i2i.illinois.gov/docs/accessibility/)** - Current accessibility status

### Accessibility Report Updates

To regenerate the accessibility report after making changes:

```bash
# Start the dev server (if not running)
yarn dev

# In another terminal, run the accessibility audit
yarn audit:a11y
```

The report is automatically saved to `public/docs/accessibility/` and will be deployed with the site.

### Quick Fixes

```bash
# Clear cache and rebuild
yarn clear:cache && yarn dev

# Reinstall dependencies
rm -rf node_modules yarn.lock
yarn install

# Check Node.js version
node --version  # Should be 20.19.5
nvm use         # Switch to correct version
```
