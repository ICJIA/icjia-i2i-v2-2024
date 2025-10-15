# Pre-Migration State Documentation

**Date**: 2025-10-15
**Migration**: Nuxt 3 → 4, Vuetify 3.7 → 3.10, Node.js 18 → 20

## Current Versions (BEFORE Migration)

### Core Dependencies

- **Node.js**: v18.12.1 (from .nvmrc)
- **Nuxt**: ^3.13.2
- **Vuetify**: ^3.7.2
- **@nuxt/content**: ^2.13.2 (MUST stay v2.x)
- **@nuxt/image**: ^1.8.0
- **Vue.js**: 3.5.12 (via Nuxt)

### Package Manager

- **Yarn**: 1.22.22

### Project Structure (BEFORE /app migration)

```
icjia-i2i-v2-2024/
├── app.vue                 # Root component (in root)
├── app.config.js           # App configuration (in root)
├── components/             # Vue components (in root)
├── composables/            # Composable functions (in root)
├── pages/                  # Page components (in root)
├── plugins/                # Nuxt plugins (in root)
├── assets/                 # CSS, images, fonts (in root)
├── content/                # Markdown content (stays in root)
├── public/                 # Static files (stays in root)
├── server/                 # Server routes (stays in root)
├── creators/               # Build scripts (stays in root)
├── nuxt.config.js          # Nuxt configuration (stays in root)
├── package.json            # Dependencies (stays in root)
└── .nvmrc                  # Node version: v18.12.1
```

### Current Configuration

- **nuxt.config.js**: Uses `generate.routes` (needs → `nitro.prerender.routes`)
- **CSS imports**: Uses `~/` aliases (needs → `@/` for /app)
- **SCSS imports**: `./node_modules/vuetify/_styles.scss` (needs path adjustment)
- **Netlify**: No explicit Node.js version set

## Git State

- **Branch**: main
- **Status**: Clean (except MIGRATION-PROMPT.md untracked)
- **Last commit**: [to be documented]

## Build Commands (BEFORE Migration)

- `yarn dev`: Development server on port 8000
- `yarn generate`: Static site generation
- `yarn scripts`: Creator scripts for content generation

## Rollback Instructions

### Complete Rollback to Pre-Migration State

```bash
# 1. Rollback to pre-migration backup tag
git reset --hard pre-migration-backup-2025-10-15

# 2. Restore Node.js 18.12.1
nvm use 18.12.1
# Verify: node --version should show v18.12.1

# 3. Clean and reinstall dependencies
rm -rf node_modules yarn.lock .nuxt .output
yarn install

# 4. Verify working state
yarn dev          # Should start on localhost:8000
yarn generate     # Should complete successfully
```

### Restore Original Dependencies

```bash
# If package.json was modified, restore from backup
git checkout pre-migration-backup-2025-10-15 -- package.json
yarn install
```

### Restore Netlify Configuration

```bash
# If netlify.toml was modified, restore original
git checkout pre-migration-backup-2025-10-15 -- netlify.toml
```

## Expected Migration Targets

### Target Versions

- **Node.js**: 20.x LTS
- **Nuxt**: ^4.1.3+
- **Vuetify**: ^3.10.5
- **@nuxt/content**: ^2.13.4 (stay v2.x)
- **@nuxt/image**: ^1.11.0

### Target Structure (AFTER /app migration)

```
icjia-i2i-v2-2024/
├── app/                    # NEW: Application directory
│   ├── app.vue             # Moved from root
│   ├── app.config.js       # Moved from root
│   ├── components/         # Moved from root
│   ├── composables/        # Moved from root
│   ├── pages/              # Moved from root
│   ├── plugins/            # Moved from root
│   └── assets/             # Moved from root
├── content/                # STAYS in root
├── public/                 # STAYS in root
├── server/                 # STAYS in root
├── creators/               # STAYS in root
├── nuxt.config.js          # STAYS in root (updated)
├── package.json            # STAYS in root (updated)
└── .nvmrc                  # Updated to "20"
```

## Critical Notes

- **@nuxt/content**: NEVER upgrade to v3 (breaking API changes)
- **Node.js**: Required upgrade to 20+ for Nuxt 4
- **Netlify**: Requires explicit Node.js 20 configuration
- **Path aliases**: Will change with /app directory structure

---

## Migration Status

### Phase 0: Node.js Compatibility Testing - ✅ COMPLETED

- ✅ Node.js upgraded from v18.12.1 to v20.19.5 LTS
- ✅ .nvmrc updated to "20"
- ✅ Vuetify SCSS import path fixed for 3.10.5 compatibility
- ✅ Netlify configuration updated with Node.js 20
- ✅ Development server verified working
- ✅ Static generation verified working (90 routes)
- ✅ Build time: ~25 seconds (similar performance)
- ✅ Git tag created: `nodejs-20-working`

### Phase 1: Preparation & Enhanced Backup - 🔄 IN PROGRESS

- 🔄 Document current dependency versions
- ⏳ Create additional backup tags
- ⏳ Verify current build state
- ⏳ Prepare for Nuxt 4 upgrade

### Phase 2: Nuxt 4 Upgrade - ✅ COMPLETE

**Completed**: 2025-10-15

- ✅ Upgraded nuxt: ^3.13.2 → ^4.1.3
- ✅ Upgraded @nuxt/content: ^2.13.2 → ^2.13.4 (v2.x maintained)
- ✅ Upgraded @nuxt/image: ^1.8.0 → ^1.11.0
- ✅ Updated nuxt.config.js: generate.routes → nitro.prerender.routes
- ✅ Updated compatibilityDate to 2025-10-15
- ✅ Verified development server working (Nuxt 4.1.3)
- ✅ Verified static generation working (90 routes prerendered)
- ✅ Git tag created: `nuxt-4-working`

### Phase 3: Netlify Deployment Testing - ✅ COMPLETE

**Completed**: 2025-10-15

- ✅ Fixed netlify.toml publish directory: `dist` → `.output/public`
- ✅ Verified Node.js 20 environment configuration
- ✅ Tested complete build process (21 seconds)
- ✅ Verified static generation (90 routes prerendered)
- ✅ Tested static site serving (all routes return 200)
- ✅ Confirmed Netlify deployment readiness
- ✅ Git tag created: `netlify-ready`

### Phase 4: Vuetify Upgrade - ✅ COMPLETE (already at 3.10.5)

### Phase 5: App Directory Migration - ⏳ PENDING

### Phase 6: Final Testing & Validation - ⏳ PENDING
