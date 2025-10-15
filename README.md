# Institute to Innovate (i2i)

The Illinois Criminal Justice Information Authority (ICJIA) has launched a new capacity-building hub for statewide community- based organizations entitled Institute 2 Innovate (i2i). The i2i staff will help organizations strengthen infrastructure, increase sustainability, and address capacity needs. Cohort members will include local organizations that have yet to receive funding from the state of Illinois and ICJIA grantees with capacity constraints.

## 🚀 Recent Updates

### Nuxt 4 Migration (October 2024)

This project has been successfully migrated from **Nuxt 3** to **Nuxt 4.1.3** with the following improvements:

- ✅ **Node.js 20.19.5 LTS** - Upgraded from v18 for better performance and security
- ✅ **Nuxt 4.1.3** - Latest stable release with enhanced features and performance
- ✅ **Modern App Directory Structure** - Migrated to `/app` directory for better organization
- ✅ **Vuetify 3.10.5** - Latest Material Design components
- ✅ **@nuxt/content 2.13.4** - Maintained at v2.x for stability (v3.x has breaking changes)
- ✅ **@nuxt/image 1.11.0** - Enhanced image optimization
- ✅ **Netlify Deployment** - Fully compatible with static site generation

### Accessibility Improvements

The site now meets **WCAG 2.1 AA standards** and passes **SiteImprove accessibility audits**:

- ✅ **ARIA Landmarks** - All content properly contained in semantic landmarks
- ✅ **Skip Navigation** - Accessible skip links for keyboard users
- ✅ **Screen Reader Support** - Enhanced navigation for assistive technologies
- ✅ **Semantic HTML** - Proper heading hierarchy and document structure

## 🛠 Technical Stack

- **Framework**: Nuxt 4.1.3 (Vue 3.5.22)
- **Node.js**: 20.19.5 LTS (required)
- **Package Manager**: Yarn 1.22.22
- **UI Framework**: Vuetify 3.10.5 (Material Design)
- **Content Management**: @nuxt/content 2.13.4
- **Image Optimization**: @nuxt/image 1.11.0
- **Deployment**: Netlify (Static Site Generation)
- **Build Tool**: Vite 7.1.10

## 📋 Prerequisites

- **Node.js 20.19.5 LTS** (required for Nuxt 4 compatibility)
- **Yarn 1.22.22** (package manager)
- **NVM** (Node Version Manager) - recommended for version management

## Install

```bash
git clone https://github.com/ICJIA/icjia-i2i-v2-2024.git
cd icjia-i2i-v2-2024
nvm use  # Switches to Node.js 20.19.5 LTS
cp .env.sample .env
yarn install
```

> **Note**: If you don't have `nvm` installed:
>
> - **macOS**: `brew install nvm`
> - **Linux/WSL**: `curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash`

## Start development server

Start the development server on http://localhost:8000

```bash
yarn dev
```

## Preview

```bash
yarn preview
```

## Manually generate static site and serve locally (port 3000):

```bash
yarn generate:serve
```

> Note: Vercel's 'Serve' must be installed globally: `npm install -g serve`

## Manually run build scripts for a remote API (i.e., a headless CMS such as Strapi)

```bash
yarn scripts
```

## 🏗 Build Process

The project uses a sophisticated build pipeline with creator scripts that generate content from external APIs:

### Content Generation Scripts

```bash
yarn scripts  # Runs all creator scripts
```

**Individual Scripts:**

- `yarn create:contentDirectory` - Cleans and prepares content directories
- `yarn create:manualPages` - Generates manual route definitions
- `yarn create:documentation` - Converts markdown documentation to HTML
- `yarn create:pages` - Fetches and generates page content from API
- `yarn create:spotlights` - Generates spotlight organization pages
- `yarn create:announcements` - Creates announcement pages
- `yarn create:biographies` - Generates team member biography pages
- `yarn create:graduations` - Creates graduation ceremony pages
- `yarn create:searchIndex` - Builds search index and site metadata
- `yarn create:sitemap` - Generates XML sitemap
- `yarn create:routes` - Compiles all route definitions

## 🚀 Production

Build the application for production:

```bash
yarn generate  # Runs scripts + nuxt generate
```

This command:

1. Clears cache (`.nuxt` and `.output` directories)
2. Runs all creator scripts to fetch latest content
3. Generates static site to `.output/public/`
4. Optimizes assets and creates 90+ static routes

### Deployment

**Netlify Configuration:**

- **Build Command**: `yarn generate`
- **Publish Directory**: `.output/public`
- **Node Version**: 20.19.5 LTS
- **Auto-Deploy**: Triggered on pushes to `main` branch

The site is automatically deployed to Netlify when changes are pushed to the main branch.

## 📁 Project Structure

```
icjia-i2i-v2-2024/
├── app/                          # Nuxt 4 app directory
│   ├── components/               # Vue components
│   │   └── content/             # Content-specific components
│   ├── pages/                   # Route pages
│   ├── assets/                  # Static assets (CSS, images)
│   ├── middleware/              # Route middleware
│   └── app.vue                  # Root app component
├── creators/                    # Build scripts for content generation
│   ├── createContentDirectory.js
│   ├── createMarkdownPages.js
│   ├── createSearchIndex.mjs
│   └── ...                     # Additional creator scripts
├── content/                     # Markdown content files
├── public/                      # Static files (served directly)
│   ├── logos/                  # Organization logos
│   └── ...                     # Other static assets
├── .output/                     # Generated build output
│   └── public/                 # Static site files for deployment
├── nuxt.config.js              # Nuxt configuration
├── package.json                # Dependencies and scripts
└── netlify.toml               # Netlify deployment config
```

## 🔄 Migration Notes

### From Nuxt 3 to Nuxt 4

The migration involved several key changes:

1. **Directory Structure**: Moved from root-level `components/`, `pages/`, etc. to `/app` directory
2. **Node.js Version**: Upgraded from v18 to v20.19.5 LTS (required for Nuxt 4)
3. **Configuration**: Updated `nuxt.config.js` with `compatibilityVersion: 4`
4. **Dependencies**: Updated all packages to Nuxt 4 compatible versions
5. **Build Output**: Changed from `.output/public` to maintain compatibility

### Accessibility Compliance

- **ARIA Landmarks**: All page content wrapped in semantic HTML5 elements
- **Skip Links**: Keyboard navigation support with proper focus management
- **Screen Readers**: Enhanced support for assistive technologies
- **SiteImprove**: Passes accessibility audits with zero violations

## 🐛 Troubleshooting

### Common Issues

**Node.js Version Mismatch:**

```bash
nvm use  # Ensure you're using Node.js 20.19.5 LTS
```

**Build Failures:**

```bash
yarn clear:cache  # Clear Nuxt cache
rm -rf node_modules && yarn install  # Reinstall dependencies
```

**Missing Environment Variables:**

```bash
cp .env.sample .env  # Copy environment template
# Edit .env with your API endpoints
```

### Performance Tips

- Use `yarn dev` for development (faster hot reload)
- Use `yarn generate:serve` to test production build locally
- Monitor build times with creator scripts (typically ~20 seconds total)
