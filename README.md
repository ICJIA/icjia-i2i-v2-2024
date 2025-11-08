# Institute to Innovate (i2i)

The Illinois Criminal Justice Information Authority (ICJIA) has launched a new capacity-building hub for statewide community-based organizations entitled Institute 2 Innovate (i2i). The i2i staff will help organizations strengthen infrastructure, increase sustainability, and address capacity needs. Cohort members will include local organizations that have yet to receive funding from the state of Illinois and ICJIA grantees with capacity constraints.

## Technology Stack

- **Framework**: Nuxt 4.2.1 (Vue.js 3)
- **Node.js**: 20.19.5 (LTS)
- **Package Manager**: Yarn 1.22.22
- **Deployment**: Netlify (Static Site Generation)
- **Content Management**: Strapi CMS (Headless)
- **Styling**: Vuetify 3 + Custom SCSS

## Documentation

- **📖 [Complete Documentation Portal](https://i2i.illinois.gov/documentation/)** - Comprehensive setup, development, and deployment guide
- **🚀 [Nuxt 4.2.1 Migration Guide](https://i2i.illinois.gov/documentation/nuxt4-migration-guide.html)** - Detailed migration documentation covering the upgrade from Nuxt 4.1.3 to 4.2.1, including directory structure changes, creator script updates, and Netlify deployment fixes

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

| Command                    | Description                                   |
| -------------------------- | --------------------------------------------- |
| `yarn dev`                 | Start development server (port 8000)          |
| `yarn build`               | Build for production                          |
| `yarn generate`            | Generate static site                          |
| `yarn generate:serve`      | Generate and serve locally (port 3000)        |
| `yarn preview`             | Preview production build                      |
| `yarn scripts`             | Run all creator scripts                       |
| `yarn clear:cache`         | Clear Nuxt cache                              |
| `yarn audit:accessibility` | Run accessibility audit on documentation      |
| `yarn audit:performance`   | Run static file performance analysis          |
| `yarn audit:all`           | Run both accessibility and performance audits |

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

### Audit Scripts

The project includes automated accessibility and performance audit scripts:

```bash
# Run accessibility audit on documentation pages
yarn audit:accessibility

# Run static file performance analysis on documentation pages
yarn audit:performance

# Run both accessibility and performance audits
yarn audit:all
```

**Audit Features:**

- **Accessibility**: Uses axe-core 4.8.2 to audit all documentation pages
- **Performance**: Static file analysis for performance, accessibility, best practices, and SEO scores
- **Automated Updates**: Accessibility results automatically update the documentation portal
- **Report Generation**: Creates detailed JSON and HTML reports in `/reports/` directory
- **WCAG Compliance**: Checks against WCAG 2.1 AA standards

**Generated Reports:**

- `/reports/accessibility-audit-[timestamp].json` - Detailed accessibility results
- `/reports/performance-audit-[timestamp].json` - Performance analysis summary
- `/reports/performance-[page]-[timestamp].html` - Individual page performance reports
- `/reports/combined-audit-[timestamp].html` - Combined audit dashboard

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
│   └── documentation/   # Documentation portal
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

- **[Documentation Portal](https://i2i.illinois.gov/documentation/)** - Complete troubleshooting guide
- **[Migration Guide](https://i2i.illinois.gov/documentation/nuxt4-migration-guide.html)** - Nuxt 4 upgrade issues and solutions

### Documentation Maintenance

When updating documentation, remember to update the "Last updated" dates in the documentation portal cards:

```bash
# Edit the documentation portal to update dates
# File: public/documentation/index.html
# Look for "card-updated" elements and update with current date
# Format: "Last updated: Month DD, YYYY"
```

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
