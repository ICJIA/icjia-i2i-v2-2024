# Phase 1: Current Dependency Versions Documentation

**Date**: 2025-10-15  
**Node.js**: v20.19.5 LTS  
**Yarn**: 1.22.22  

## Current Package.json Dependencies

### Core Framework
- **nuxt**: ^3.13.2 → **Target**: ^4.1.3+
- **@nuxt/content**: ^2.13.2 → **Target**: ^2.13.4 (KEEP v2.x)
- **@nuxt/devtools**: 1.5.1 → **Target**: Latest compatible
- **@nuxt/image**: ^1.8.0 → **Target**: ^1.11.0+

### UI Framework
- **vuetify**: ^3.7.2 → **Target**: ^3.10.5 (ALREADY UPDATED)
- **vite-plugin-vuetify**: ^2.0.4 → **Target**: Latest compatible

### Vue Ecosystem
- **@vueuse/nuxt**: ^11.1.0 → **Target**: Latest compatible
- **vue-chartjs**: ^5.3.1 → **Target**: Latest compatible

### Build Tools & Utilities
- **@axe-core/playwright**: ^4.10.2
- **@nuxtjs/google-fonts**: ^3.2.0
- **@nuxtjs/plausible**: ^1.0.2
- **nuxt-gtag**: ^3.0.1
- **playwright**: ^1.56.0

### Content & Data
- **axios**: ^1.7.7
- **dompurify**: ^3.1.6
- **fuse.js**: ^7.0.0
- **markdown-it**: ^14.1.0
- **markdown-it-attrs**: ^4.2.0
- **moment**: ^2.30.1
- **sitemap**: ^8.0.0
- **yaml**: ^2.5.1

### Styling & Fonts
- **@fortawesome/fontawesome-free**: ^6.6.0
- **@mdi/font**: ^7.4.47
- **font-awesome**: 4.7.0
- **material-design-icons-iconfont**: ^6.7.0
- **sass**: ^1.79.3

### Development & Testing
- **consola**: ^3.2.3
- **prettier**: ^3.3.3
- **kill-port**: ^2.0.1
- **loading-attribute-polyfill**: ^2.1.1

### Utilities
- **aos**: ^2.3.4
- **lodash.throttle**: ^4.0.1
- **mitt**: ^3.0.1
- **request**: ^2.88.2
- **slugify**: ^1.6.6
- **uuid**: ^10.0.0

## Current Working State Verification

### ✅ Development Server
```bash
yarn dev --port=8000
# Status: Working ✅
# Port: localhost:3000 (ignores --port=8000 flag)
# Build time: ~3-5 seconds
```

### ✅ Static Generation
```bash
yarn generate
# Status: Working ✅
# Routes: 90 prerendered
# Build time: ~25 seconds
# Output: .output/public/
```

### ✅ Creator Scripts
All creator scripts execute successfully:
- createContentDirectory.js ✅
- createManualPages.js ✅
- createDocumentationHTML.js ✅
- createMarkdownPages.js ✅
- createMarkdownSpotlights.js ✅
- createMarkdownAnnouncements.js ✅
- createMarkdownBiographies.js ✅
- createMarkdownGraduations.js ✅
- createSearchIndex.mjs ✅
- createSitemap.mjs ✅
- createSiteRoutes.js ✅

## Git State

### Current Branch: main
### Commits ahead of origin: 3

### Recent Commits:
1. `0e20595` - Update generated files after Node.js 20 testing
2. `853fc7b` - Phase 0 Complete: Node.js 20 compatibility verified
3. `[previous]` - Pre-migration state documentation and migration prompt

### Backup Tags Created:
- `pre-migration-backup-2025-10-15` - Complete pre-migration backup
- `pre-nodejs-20-upgrade` - Before Node.js upgrade
- `pre-nuxt-4-upgrade` - Before Nuxt 4 upgrade
- `nodejs-20-working` - Working state with Node.js 20.19.5

## Next Steps for Phase 2

### Nuxt 4 Upgrade Plan:
1. Update package.json: `nuxt: ^3.13.2` → `nuxt: ^4.1.3`
2. Update @nuxt/content: `^2.13.2` → `^2.13.4` (stay on v2.x)
3. Update @nuxt/image: `^1.8.0` → `^1.11.0`
4. Update nuxt.config.js:
   - Change `generate.routes` → `nitro.prerender.routes`
   - Update `compatibilityDate`
5. Test and verify functionality

### Critical Constraints:
- ❌ **NEVER** upgrade @nuxt/content to v3
- ✅ Keep @nuxt/image stable (no alpha/beta)
- ✅ Maintain static site generation workflow
- ✅ Ensure Netlify compatibility

## Rollback Commands

### To Node.js 18 + Nuxt 3 (Pre-migration):
```bash
git reset --hard pre-migration-backup-2025-10-15
nvm use 18.12.1
rm -rf node_modules yarn.lock .nuxt .output
yarn install
```

### To Node.js 20 + Nuxt 3 (Current):
```bash
git reset --hard nodejs-20-working
nvm use 20
rm -rf node_modules yarn.lock .nuxt .output
yarn install
```
