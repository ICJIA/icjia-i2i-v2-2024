# ICJIA I2I v2 2024 Project Summary

## Project Overview
The **Institute to Innovate (I2I)** website is a modern web application built for the Illinois Criminal Justice Information Authority (ICJIA). It serves as a capacity-building hub for community-based organizations. This project represents the second version of the I2I website ("v2 2024"), recently migrated to **Nuxt 4**.

The application is designed as a **Static Site Generator (SSG)** that consumes content from a Headless CMS (Strapi) and local configuration to build a performant, accessible, and SEO-friendly website.

## Architecture & Design Pattern

The project follows a distinct **"Creator Scripts"** architecture pattern:

1.  **Data Ingestion (Pre-build)**:
    *   A set of Node.js scripts in the `creators/` directory run before the Nuxt build.
    *   These scripts fetch data from the **Strapi CMS API** and local configuration.
    *   They generate:
        *   **Markdown files** in `content/` (for Nuxt Content).
        *   **JSON data files** in `app/assets/json/` (for client-side use and routing).
        *   **Search Indices** (for Fuse.js).
        *   **Sitemaps** and **Routes**.

2.  **Static Generation (Build)**:
    *   Nuxt reads the generated content and JSON files.
    *   `nuxt.config.js` imports the generated `appRoutes.json` to prerender all dynamic routes.
    *   The site is built as a static asset bundle.

3.  **Client-Side Hydration**:
    *   The site loads as static HTML for fast initial paint and SEO.
    *   Vue.js hydrates the page to provide interactive features like search, navigation, and dynamic UI components (Vuetify).

## Technology Stack

### Core Framework & Runtime
*   **Nuxt**: `^4.2.1` - The latest version of the Vue meta-framework (recently migrated).
*   **Vue.js**: `^3.5.12` (via Nuxt) - The underlying reactive JavaScript framework.
*   **Node.js**: `20.19.5` - Runtime environment (enforced via `.nvmrc`).
*   **TypeScript**: `^5.6.2` - Static type checking.

### UI & Styling
*   **Vuetify**: `^3.7.2` - Material Design 3 component library.
*   **Vite Plugin Vuetify**: `^2.0.4` - Tree-shaking and auto-import for Vuetify.
*   **Sass (SCSS)**: `^1.79.3` - CSS pre-processor.
*   **Material Design Icons**: `^7.4.47` (@mdi/font) - Iconography.
*   **Font Awesome**: `^6.6.0` (@fortawesome/fontawesome-free) - Additional icons.
*   **Google Fonts**: `^3.2.0` (@nuxtjs/google-fonts) - Web font optimization.

### Content & Data Management
*   **Strapi CMS**: Headless CMS for dynamic content (Announcements, Biographies, Spotlights, etc.).
*   **Nuxt Content**: `^2.13.4` - File-based CMS system for rendering Markdown.
*   **Axios**: `^1.7.7` - Promise-based HTTP client for API requests.
*   **Fuse.js**: `^7.0.0` - Fuzzy search library for client-side search.
*   **Moment.js**: `^2.30.1` - Date manipulation and formatting.
*   **DOMPurify**: `^3.1.6` - HTML sanitizer for security.
*   **YAML**: `^2.5.1` - YAML parser.
*   **Slugify**: `^1.6.6` - URL slug generation.
*   **UUID**: `^10.0.0` - Unique identifier generation.

### Testing & Quality Assurance
*   **Playwright**: `^1.56.0` - End-to-end testing framework.
*   **Axe Core (Playwright)**: `^4.10.2` - Accessibility testing engine.
*   **ESLint**: `^9.12.0` - Pluggable JavaScript linter.
*   **Prettier**: `^3.3.3` - Opinionated code formatter.

### Infrastructure & Tooling
*   **Yarn**: `1.22.22` - Package manager (locked version).
*   **Vite**: `^5.4.8` - Next generation frontend tooling.
*   **Netlify**: Hosting platform (configured via `netlify.toml`).
*   **Patch-Package**: `^8.0.1` - Fixes for broken node modules.
*   **Concurrently**: `^9.2.1` - Run multiple commands concurrently.
*   **Kill-Port**: `^2.0.1` - Utility to kill processes on specific ports.

### Analytics
*   **Nuxt Plausible**: `^1.0.2` - Privacy-friendly analytics.
*   **Nuxt Gtag**: `^3.0.1` - Google Analytics 4 integration.

## Directory Structure

The project uses the **Nuxt 4** directory structure with the source code located in `app/`.

*   **`app/`**: Main application source.
    *   `app.vue`: Root component.
    *   `pages/`: File-based routing (includes dynamic routes like `[...slug].vue`).
    *   `components/`: Vue components (UI, Layouts, Content renderers).
    *   `assets/`: Static assets (CSS, Images) and **generated JSON data**.
    *   `composables/`: Shared state and logic (e.g., `useNavToggle`).
*   **`creators/`**: Node.js scripts for fetching data and generating content/routes.
*   **`content/`**: Generated Markdown files (consumed by Nuxt Content).
*   **`public/`**: Static files served at the root (robots.txt, favicon).
*   **`reports/`**: Output for accessibility and performance audits.

## Key Features

1.  **Dynamic Content Generation**: Automatically converts CMS content into static Markdown/JSON.
2.  **Client-Side Search**: Fast, fuzzy search across all content types using pre-built indices.
3.  **Accessibility First**: Includes dedicated scripts (`auditAccessibility.js`) and reports to ensure WCAG compliance.
4.  **Responsive Design**: Mobile-first layout using Vuetify's grid system and responsive components (`TheNav`, `TheSidebar`).
5.  **Performance Optimized**: Static generation ensures fast load times; `auditPerformance.js` monitors metrics.

## Development Workflow

1.  **Setup**: `nvm use` -> `yarn install`.
2.  **Data Sync**: `yarn scripts` runs the creator scripts to fetch data and generate content.
3.  **Dev Server**: `yarn dev` starts the Nuxt development server.
4.  **Build**: `yarn generate` builds the static site for production.
