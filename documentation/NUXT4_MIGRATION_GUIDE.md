tto# Nuxt 4.2.1 Migration Guide

## Table of Contents

- [Executive Summary](#executive-summary)
- [Migration Timeline](#migration-timeline)
- [Problems Encountered and Solutions](#problems-encountered-and-solutions)
- [Streamlined Migration Path](#streamlined-migration-path)
- [Technical Configuration Details](#technical-configuration-details)
- [Git References](#git-references)
- [Troubleshooting](#troubleshooting)
- [Best Practices](#best-practices)

## Executive Summary

This document details the complete migration of the ICJIA i2i project from **Nuxt 4.1.3 to Nuxt 4.2.1**, including the critical transition from Nuxt 3 directory structure to Nuxt 4 directory structure. The migration involved resolving multiple complex issues including dependency conflicts, directory structure changes, creator script path updates, and Netlify deployment configuration.

**Key Metrics:**

- **Migration Duration**: Multiple iterations over several days
- **Final Build Time**: ~35 seconds on Netlify
- **Routes Prerendered**: 90 routes successfully
- **Creator Scripts Updated**: 8 scripts with path corrections
- **Git Commits**: 6 major commits with safety checkpoints

**Technology Stack After Migration:**

- **Nuxt**: 4.2.1 (from 4.1.3)
- **Rollup**: 4.53.1 (from 4.52.4)
- **patch-package**: 8.0.1 (newly added)
- **Node.js**: 20.19.5 LTS
- **Directory Structure**: Nuxt 4 standard (`/app` directory)

## Migration Timeline

1. **Initial Upgrade Attempt** → Failed due to patch-package dependency issues
2. **Rollback and Analysis** → Identified root cause: Rollup postinstall script
3. **Directory Structure Migration** → Critical prerequisite for Nuxt 4
4. **Successful Upgrade** → Nuxt 4.2.1 with proper configuration
5. **Creator Scripts Fix** → Path updates for new directory structure
6. **Netlify Configuration** → Final deployment directory alignment

## Problems Encountered and Solutions

### Problem 1: patch-package Dependency Conflict

**Error Message:**

```
patch-package: not found
Build script returned non-zero exit code: 2
```

**Root Cause:**
Rollup 4.53.0 (dependency of Nuxt 4.2.1) introduced a new `postinstall: "patch-package"` script that required patch-package to be available during dependency installation, but it wasn't installed.

**Failed Solutions Attempted:**

- Adding patch-package to devDependencies (wrong installation order)
- Moving to dependencies (Netlify cache issues)
- Cache-busting environment variables

**Working Solution:**

```bash
# Rollback to working state
git checkout 383f082  # netlify-deployment-fixed tag
```

**Why It Worked:**
Rollback restored Rollup 4.52.4 which didn't have the problematic postinstall script.

### Problem 2: Directory Structure Mismatch

**Error Symptoms:**

- Build completed without errors
- Website displayed default Nuxt welcome page instead of i2i content
- Module resolution errors: `Cannot find module '~/assets/css/variables.scss'`

**Root Cause:**
Project was using Nuxt 3 directory structure (files in root) but Nuxt 4 expects `/app` directory structure by default.

**Solution Applied:**

```bash
# Create safety checkpoint
git tag pre-nuxt4-directory-structure

# Create /app directory and migrate files
mkdir app
mv components pages assets composables middleware plugins app.vue error.vue app.config.js app/

# Update creator scripts paths
# (See detailed path updates in Problem 4)

# Test and commit
git tag post-nuxt4-directory-structure
```

**Configuration Update:**

```javascript
// nuxt.config.js
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  srcDir: "app/", // Explicit Nuxt 4 directory
  // ... rest of config
});
```

### Problem 3: Successful Nuxt 4.2.1 Upgrade

**After directory structure migration, the upgrade succeeded:**

```bash
yarn add nuxt@^4.2.1 patch-package@^8.0.1
```

**Key Changes:**

- **package.json**: Updated Nuxt 4.1.3 → 4.2.1
- **patch-package**: Added 8.0.1 to resolve Rollup postinstall issues
- **.nvmrc**: Updated to Node.js 20.19.5
- **netlify.toml**: Updated Node version and publish directory

### Problem 4: Creator Scripts Path Resolution

**Error Message:**

```
ENOENT: no such file or directory, open './public/routesPages.json'
```

**Root Cause:**
Creator scripts were still writing to `./public/` paths but needed to write to `app/assets/json/` after directory migration.

**Scripts Updated (Output Paths):**

```javascript
// Before (all scripts)
jsonfile.writeFileSync(`./public/pages.json`, data);

// After (all scripts)
jsonfile.writeFileSync(`app/assets/json/pages.json`, data);
```

**Files Modified:**

- `creators/createMarkdownPages.js`
- `creators/createMarkdownSpotlights.js`
- `creators/createMarkdownAnnouncements.js`
- `creators/createMarkdownBiographies.js`
- `creators/createMarkdownGraduations.js`
- `creators/createManualPages.js`

**Scripts Updated (Input Paths):**

```javascript
// Before
const pages = require("../public/pages.json");

// After
const pages = require("../app/assets/json/pages.json");
```

**Files Modified:**

- `creators/createSearchIndex.mjs`
- `creators/createSiteRoutes.js`

### Problem 5: Missing Environment Variables

**Error Symptoms:**

- Netlify build failing with exit code 2
- Creator scripts unable to fetch API data
- Build never completing to generate output directory

**Root Cause:**
Creator scripts required `NUXT_PUBLIC_API_BASE_URL` and `NUXT_PUBLIC_BASE_URL` environment variables but they weren't configured in netlify.toml.

**Solution Applied:**

```toml
# netlify.toml
[build.environment]
  NODE_VERSION = "20.19.5"
  YARN_VERSION = "1.22.22"
  NUXT_COMPATIBILITY_VERSION = "4"
  # Required API environment variables for creator scripts
  NUXT_PUBLIC_API_BASE_URL = "https://i2i.icjia-api.cloud"
  NUXT_PUBLIC_BASE_URL = "https://i2i.icjia.dev"
```

### Problem 6: Netlify Output Directory Mismatch

**Error Message:**

```
Deploy directory '.output/public' does not exist
Build script returned non-zero exit code: 2
```

**Root Cause Analysis:**
Despite Nuxt 4 configuration, Netlify's build environment was generating output to `dist` (Nuxt 3 behavior) instead of `.output/public` (Nuxt 4 behavior).

**Evidence from Netlify Logs:**

```
[success] [nitro] Generated public dist
[success] [nitro] You can preview this build using `npx serve dist`
[success] [nuxi] You can now deploy `dist` to any static hosting!
```

**Solution Applied:**

```toml
# netlify.toml - Updated publish directory to match actual build output
[build]
  command = "yarn generate"
  publish = "dist"  # Changed from ".output/public"
```

**Why This Worked:**
The build was actually successful (90 routes prerendered in 35.05s), but netlify.toml was looking for output in the wrong directory. Matching the publish directory to the actual build output resolved the deployment.

## Streamlined Migration Path

Based on our experience, here's the most efficient migration approach:

### Phase 1: Preparation and Safety

```bash
# 1. Create safety checkpoint
git tag pre-nuxt4-migration

# 2. Ensure clean working directory
git status
git stash  # if needed

# 3. Update Node.js version
echo "20.19.5" > .nvmrc
nvm use
```

### Phase 2: Directory Structure Migration (CRITICAL FIRST STEP)

```bash
# 4. Create Nuxt 4 directory structure
mkdir app
mv components pages assets composables middleware plugins app.vue error.vue app.config.js app/

# 5. Update nuxt.config.js import paths
# Change: import appRoutes from "./public/appRoutes.json"
# To: import appRoutes from "./app/assets/json/appRoutes.json"

# 6. Add explicit srcDir to nuxt.config.js
# Add: srcDir: "app/"

# 7. Test directory structure migration
yarn dev  # Verify site loads correctly
yarn generate  # Verify build works

# 8. Create checkpoint
git add -A
git commit -m "Migrate to Nuxt 4 directory structure"
git tag nuxt4-directory-structure-complete
```

### Phase 3: Creator Scripts Path Updates

```bash
# 9. Update all creator scripts BEFORE upgrading Nuxt
# Change output paths: ./public/ → app/assets/json/
# Change input paths: ../public/ → ../app/assets/json/

# 10. Test creator scripts
yarn create:all  # Verify all scripts work

# 11. Commit creator script fixes
git add -A
git commit -m "Update creator scripts for Nuxt 4 directory structure"
```

### Phase 4: Nuxt Version Upgrade

```bash
# 12. Upgrade Nuxt and add patch-package
yarn add nuxt@^4.2.1 patch-package@^8.0.1

# 13. Update netlify.toml environment variables
# Add: NUXT_PUBLIC_API_BASE_URL and NUXT_PUBLIC_BASE_URL

# 14. Test complete build
yarn generate  # Should complete successfully

# 15. Commit upgrade
git add -A
git commit -m "Upgrade to Nuxt 4.2.1 with patch-package"
git tag nuxt-4.2.1-upgrade-complete
```

### Phase 5: Netlify Deployment

```bash
# 16. Push to trigger Netlify build
git push origin main

# 17. Monitor Netlify build logs
# If build generates to 'dist' instead of '.output/public':
# Update netlify.toml: publish = "dist"

# 18. Final deployment verification
# Verify site loads correctly on Netlify
```

## Technical Configuration Details

### Final nuxt.config.js Configuration

```javascript
export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },

  // Explicitly set srcDir for Nuxt 4
  srcDir: "app/",

  // Import from new location
  // import appRoutes from "./app/assets/json/appRoutes.json"

  // ... rest of configuration unchanged
});
```

### Final netlify.toml Configuration

```toml
[build]
  command = "yarn generate"
  publish = "dist"  # Matches actual build output

[build.environment]
  NODE_VERSION = "20.19.5"
  YARN_VERSION = "1.22.22"
  NUXT_COMPATIBILITY_VERSION = "4"
  NUXT_PUBLIC_API_BASE_URL = "https://i2i.icjia-api.cloud"
  NUXT_PUBLIC_BASE_URL = "https://i2i.icjia.dev"
```

### Final package.json Dependencies

```json
{
  "dependencies": {
    "nuxt": "^4.2.1",
    "patch-package": "^8.0.1"
  }
}
```
