# ICJIA I2I v2 2024 Project Documentation

> **Quick Start for New Developers**: If you're new to this project, start with [Setup Instructions](#setup-instructions) and then review the [Development Workflow](#development-workflow) section.

## Table of Contents

1. [Project Overview](#project-overview)
2. [Quick Start Guide](#quick-start-guide)
3. [Setup Instructions](#setup-instructions)
4. [Technology Stack](#technology-stack)
5. [Architecture Overview](#architecture-overview)
6. [Directory Structure](#directory-structure)
7. [Development Workflow](#development-workflow)
8. [Key Components](#key-components)
9. [API Documentation](#api-documentation)
10. [Database Schema](#database-schema)
11. [Build and Deployment](#build-and-deployment)
12. [Configuration](#configuration)
13. [Troubleshooting](#troubleshooting)
14. [Node.js Development Guide for New Developers](#nodejs-development-guide-for-new-developers)

---

## Project Overview

**Repository:** https://github.com/ICJIA/icjia-i2i-v2-2024.git

**Website:** https://i2i.illinois.gov

The **Institute to Innovate (I2I)** is a capacity-building hub launched by the Illinois Criminal Justice Information Authority (ICJIA) for statewide community-based organizations. The I2I staff helps organizations strengthen infrastructure, increase sustainability, and address capacity needs. This is the second version of the I2I website, built in 2024 as a modern Nuxt.js application.

### Purpose and Goals

- Provide information about the I2I program and its approach
- Showcase cohort members and their achievements
- Offer resources, training, and technical assistance
- Facilitate communication through announcements and newsletters
- Support grant opportunities and program graduations

### Target Audience

- Community-based organizations seeking capacity building
- ICJIA grantees with capacity constraints
- Stakeholders in Illinois criminal justice system
- Program participants and alumni

---

## Quick Start Guide

> **⚡ For experienced developers who want to get up and running quickly**

### Prerequisites Check

- **Operating System**: macOS, Linux, or Windows with WSL2 (Windows native is NOT supported)
- **Node.js**: v20.19.5 (use nvm for version management)
- **Package Manager**: Yarn v1.22.22
- **Git**: Latest version

### 5-Minute Setup

```bash
# 1. Clone the repository
git clone https://github.com/ICJIA/icjia-i2i-v2-2024.git
cd icjia-i2i-v2-2024

# 2. Use correct Node.js version
nvm use

# 3. Copy environment variables
cp .env.sample .env

# 4. Install dependencies
yarn install

# 5. Start development server
yarn dev
```

The development server will start at `http://localhost:8000` and automatically open in your browser.

### What Happens During Setup

- **Content Generation**: Creator scripts fetch data from Strapi CMS and generate static content
- **Route Generation**: Dynamic routes are created for all content types
- **Search Index**: Full-text search index is built for client-side search
- **Asset Processing**: Images, fonts, and styles are optimized

### Next Steps

- Review the [Development Workflow](#development-workflow) for daily development tasks
- Check [Key Components](#key-components) to understand the codebase structure
- See [Troubleshooting](#troubleshooting) if you encounter any issues

---

## Setup Instructions

### Platform Requirements

⚠️ **CRITICAL PLATFORM COMPATIBILITY WARNING** ⚠️

This project is **NOT compatible with vanilla Windows** (native Windows without WSL2). Development requires one of these supported platforms:

#### Supported Platforms

1. **Windows with WSL2** (Windows Subsystem for Linux 2) - **MANDATORY** for Windows users
2. **macOS** (Apple Silicon M1/M2/M3/M4 preferred over Intel for better performance)
3. **Linux** (Debian/Ubuntu distributions recommended, other distributions may work but are not supported)

#### Why Unix-like Systems are Required

**Technical Reasoning**: Node.js development tools, file system operations, and build processes work more reliably on Unix-like systems because:

- Many npm packages have native dependencies that don't compile properly on Windows
- File watchers and build tools perform poorly on Windows file systems
- Path resolution and symlink handling differ significantly from Unix systems
- Unix-like environments provide better compatibility with shell scripts and build processes
- The project's creator scripts rely on Unix-style file operations and permissions

#### Unsupported Platforms

- **Native Windows (Command Prompt/PowerShell)**: Not supported, will cause build failures
- **Windows Git Bash**: Not supported, lacks proper Unix environment
- **Windows with Node.js directly installed**: Not supported, compatibility issues guaranteed

### Prerequisites

#### Required Software

1. **Node.js v20.19.5** (exact version required)

   - **Why this version?** The project is locked to this specific version for stability
   - **Installation**: Use nvm (Node Version Manager) for easy version switching
   - **Verification**: Run `node --version` to confirm

2. **nvm (Node Version Manager)**

   - **Purpose**: Manages multiple Node.js versions on your system
   - **Required for**: Switching to the exact Node.js version specified in `.nvmrc`

3. **Yarn v1.22.22** (package manager)

   - **Why Yarn?** Better dependency resolution and faster installs than npm
   - **Version Lock**: Project is configured for this specific version
   - **Installation**: `npm install -g yarn@1.22.22`

4. **Git** (version control)
   - **Minimum Version**: Git 2.20+
   - **Required for**: Cloning repository and version control

#### Optional but Recommended

- **VS Code** with recommended extensions:
  - Vue Language Features (Volar)
  - TypeScript Vue Plugin (Volar)
  - ESLint
  - Prettier
  - Auto Rename Tag
  - Bracket Pair Colorizer

### Platform-Specific Setup

#### macOS Setup

**Step 1: Install Homebrew** (if not already installed)

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

**Step 2: Install nvm**

```bash
# Install nvm via Homebrew
brew install nvm

# Add nvm to your shell profile
echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.zshrc
echo '[ -s "/opt/homebrew/share/nvm/nvm.sh" ] && \. "/opt/homebrew/share/nvm/nvm.sh"' >> ~/.zshrc
echo '[ -s "/opt/homebrew/share/nvm/bash_completion" ] && \. "/opt/homebrew/share/nvm/bash_completion"' >> ~/.zshrc

# Reload shell configuration
source ~/.zshrc
```

**Step 3: Install Node.js and Yarn**

```bash
# Install and use the correct Node.js version
nvm install 18.12.1
nvm use 18.12.1
nvm alias default 18.12.1

# Install Yarn
npm install -g yarn@1.22.22

# Verify installations
node --version  # Should output: v20.19.5
yarn --version  # Should output: 1.22.22
```

#### Linux (Ubuntu/Debian) Setup

**Step 1: Update system packages**

```bash
sudo apt update && sudo apt upgrade -y
```

**Step 2: Install nvm**

```bash
# Download and install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Reload shell configuration
source ~/.bashrc
```

**Step 3: Install Node.js and Yarn**

```bash
# Install and use the correct Node.js version
nvm install 18.12.1
nvm use 18.12.1
nvm alias default 18.12.1

# Install Yarn
npm install -g yarn@1.22.22

# Verify installations
node --version  # Should output: v20.19.5
yarn --version  # Should output: 1.22.22
```

#### Windows with WSL2 Setup

**Step 1: Install WSL2**

1. Enable WSL2 on Windows 10/11:

   ```powershell
   # Run in PowerShell as Administrator
   wsl --install
   ```

2. Install Ubuntu distribution:

   ```powershell
   # Install Ubuntu 22.04 LTS (recommended)
   wsl --install -d Ubuntu-22.04
   ```

3. Restart your computer when prompted

4. Open Ubuntu from Start Menu and complete initial setup

**Step 2: Configure WSL2 Environment**

```bash
# Update Ubuntu packages
sudo apt update && sudo apt upgrade -y

# Install essential build tools
sudo apt install -y curl wget git build-essential
```

**Step 3: Install nvm, Node.js, and Yarn**

```bash
# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc

# Install Node.js
nvm install 18.12.1
nvm use 18.12.1
nvm alias default 18.12.1

# Install Yarn
npm install -g yarn@1.22.22

# Verify installations
node --version  # Should output: v20.19.5
yarn --version  # Should output: 1.22.22
```

**Step 4: Configure VS Code for WSL2**

1. Install "Remote - WSL" extension in VS Code
2. Open WSL2 terminal and navigate to your project
3. Run `code .` to open VS Code in WSL2 mode

### Project Setup

#### Step 1: Clone Repository

```bash
# Clone the repository
git clone https://github.com/ICJIA/icjia-i2i-v2-2024.git

# Navigate to project directory
cd icjia-i2i-v2-2024
```

#### Step 2: Environment Configuration

```bash
# Copy environment variables template
cp .env.sample .env

# Edit environment variables if needed (optional for development)
# The default values in .env.sample work for local development
```

**Environment Variables Explained:**

- `NUXT_PUBLIC_API_BASE_URL`: Strapi CMS API endpoint (default: https://i2i.icjia-api.cloud)
- `NUXT_PUBLIC_BASE_URL`: Site base URL (default: https://i2i.illinois.gov)
- `PLAUSIBLE_DOMAIN`: Analytics domain
- `PLAUSIBLE_API_HOST`: Analytics script URL

#### Step 3: Node.js Version Management

```bash
# Use the project's specified Node.js version
nvm use

# This reads the .nvmrc file and switches to v20.19.5
# If you see an error, install the version first:
# nvm install 18.12.1
```

#### Step 4: Install Dependencies

```bash
# Install all project dependencies
yarn install

# This process may take 2-5 minutes depending on your internet connection
# and system performance
```

**What happens during `yarn install`:**

- Downloads all npm packages specified in package.json
- Creates yarn.lock file (if not present) to lock dependency versions
- Runs postinstall scripts (including `nuxt prepare`)
- Sets up Nuxt.js development environment

#### Step 5: Initial Build and Development Server

```bash
# Start development server
yarn dev

# This command:
# 1. Clears cache (.nuxt and .output directories)
# 2. Runs creator scripts to generate content
# 3. Starts Nuxt.js development server on port 8000
# 4. Opens browser automatically
```

**Expected Output:**

```
✅ Created documentation directory
✅ Documentation HTML created successfully
✅ Read PROJECT_DOCUMENTATION.md successfully
✅ Converted markdown to HTML
...
✔ Vite server built in 2408ms
✔ Nuxt Nitro server built in 388 ms
  ➜ Local:    http://localhost:8000/
  ➜ Network:  use --host to expose
```

### Verification Steps

#### 1. Verify Development Server

- Open `http://localhost:8000` in your browser
- You should see the I2I homepage
- Navigation should work properly
- Search functionality should be available

#### 2. Verify Content Generation

```bash
# Check that content files were generated
ls -la content/
ls -la public/*.json

# You should see:
# - content/announcements/
# - content/biographies/
# - content/graduations/
# - content/spotlights/
# - public/announcements.json
# - public/biographies.json
# - etc.
```

#### 3. Verify Build Process

```bash
# Test production build
yarn generate

# This should complete without errors and create .output/public/
```

### Common Setup Issues and Solutions

#### Issue: "nvm: command not found"

**Solution:**

```bash
# Reload shell configuration
source ~/.bashrc  # Linux
source ~/.zshrc   # macOS with zsh

# Or restart your terminal
```

#### Issue: "Node.js version mismatch"

**Solution:**

```bash
# Check current version
node --version

# Switch to correct version
nvm use 18.12.1

# If version not installed
nvm install 18.12.1
nvm alias default 18.12.1
```

#### Issue: "Yarn command not found"

**Solution:**

```bash
# Install Yarn globally
npm install -g yarn@1.22.22

# Verify installation
yarn --version
```

#### Issue: "Permission denied" errors on Linux/macOS

**Solution:**

```bash
# Fix npm permissions
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules

# Or use nvm (recommended)
nvm use 18.12.1
```

#### Issue: "Build fails with native dependency errors"

**Solution:**

```bash
# Install build tools (Linux)
sudo apt install build-essential python3

# Install build tools (macOS)
xcode-select --install

# Clear cache and reinstall
yarn cache clean
rm -rf node_modules yarn.lock
yarn install
```

#### Issue: "Port 8000 already in use"

**Solution:**

```bash
# Kill process using port 8000
yarn kill-port 8000

# Or use different port
yarn dev --port 3000
```

### Development Environment Verification

After successful setup, verify your environment:

```bash
# Check versions
node --version    # Should be v20.19.5
yarn --version    # Should be 1.22.22
git --version     # Should be 2.20+

# Check project structure
ls -la            # Should show all project directories

# Test all build commands
yarn scripts      # Should run without errors
yarn dev          # Should start development server
yarn generate     # Should build static site
```

---

## Technology Stack

### Core Framework

- **Nuxt.js 3.13.2** - Vue.js meta-framework for static site generation (SSG)
- **Vue.js 3.5.12** - Progressive JavaScript framework with Composition API
- **Node.js 18.12.1** - JavaScript runtime (version locked via .nvmrc)

### UI Framework & Styling

- **Vuetify 3.7.2** - Material Design 3 component framework for Vue
- **Material Design Icons (MDI) 7.4.47** - Comprehensive icon library (7,000+ icons)
- **SCSS/Sass 1.79.3** - CSS preprocessor with advanced features
- **Google Fonts** - Web fonts: Roboto (body), Lato (headings), Raleway (display), Caveat Brush (accent)

### Content Management & Data

- **Nuxt Content 2.13.2** - File-based CMS with Markdown support and frontmatter
- **Strapi v4 (Headless CMS)** - External API for dynamic content management
- **REST API** - RESTful API integration with Strapi backend
- **Markdown-it 14.1.0** - Markdown parser with plugins for attributes and anchors
- **JSON Data Files** - Generated static data files for search and navigation

### Build Tools & Development

- **Vite 5.4.8** - Fast build tool and development server with HMR
- **Yarn 1.22.22** - Package manager (version locked for consistency)
- **TypeScript 5.6.2** - Type checking and enhanced IDE support
- **ESLint 9.12.0** - Code linting with Vue and TypeScript rules
- **Prettier 3.3.3** - Opinionated code formatting
- **Nuxt DevTools 1.5.1** - Development debugging and inspection tools
- **VueUse 11.1.0** - Collection of Vue composition utilities

### Search & Utilities

- **Fuse.js 7.0.0** - Fuzzy search library for client-side search functionality
- **Axios 1.7.7** - Promise-based HTTP client for API requests to Strapi
- **Moment.js 2.30.1** - Date parsing, validation, manipulation, and formatting
- **DOMPurify 3.1.6** - XSS sanitizer for HTML content from CMS
- **Slugify 1.6.6** - URL-friendly string generation for routes and IDs
- **UUID 10.0.0** - RFC4122 compliant unique identifier generation
- **YAML 2.5.1** - YAML parsing for frontmatter in Markdown files
- **@nuxtjs/sitemap 6.1.1** - Automatic XML sitemap generation

### Analytics & Monitoring

- **Google Analytics 4 (gtag)** - Web analytics and user behavior tracking
- **Plausible Analytics** - Privacy-focused, GDPR-compliant analytics
  - Domain: `i2i.illinois.gov`
  - Script: `https://analytics.icjia-api.cloud/js/plausible.js`

### Deployment & Infrastructure

- **Netlify** - Static site hosting with automatic deployments from Git
- **Netlify Build Plugins** - Automated optimization and processing
- **Custom Domain** - `i2i.illinois.gov` with SSL/TLS encryption
- **CDN** - Global content delivery network for fast loading

---

## Architecture Overview

### High-Level Architecture

The I2I website follows a **Static Site Generation (SSG)** architecture with dynamic content fetching:

1. **Hybrid Content Strategy**: Combines file-based Markdown content with API-driven content from Strapi CMS
2. **Build-Time Generation**: Content is fetched and processed during build time to create static pages
3. **Client-Side Search**: Implements client-side search using pre-built search indices
4. **Responsive Design**: Mobile-first approach with Vuetify's responsive grid system

### Content Flow Architecture

```
Strapi CMS (API) → Creator Scripts → JSON Files → Nuxt Content → Static Pages
Local Markdown → Nuxt Content → Static Pages
```

### Key Design Patterns

- **JAMstack Architecture**: JavaScript, APIs, and Markup
- **Component-Based Architecture**: Reusable Vue components
- **File-Based Routing**: Automatic route generation from file structure
- **State Management**: Composables for reactive state
- **Middleware Pattern**: Route validation and protection

---

## Directory Structure

```
icjia-i2i-v2-2024/
├── assets/                    # Static assets and styles
│   ├── css/                   # Global stylesheets
│   ├── img/                   # Images and graphics
│   └── json/                  # Generated JSON data files
├── components/                # Vue components
│   └── content/               # Content-specific components
├── composables/               # Vue 3 composables for state management
├── content/                   # Markdown content files (generated)
│   ├── announcements/         # Announcement pages
│   ├── biographies/           # Team member biographies
│   ├── graduations/           # Graduation ceremony content
│   └── spotlights/            # Cohort spotlights
├── creators/                  # Build scripts for content generation
├── middleware/                # Nuxt middleware for route protection
├── pages/                     # File-based routing pages
├── plugins/                   # Nuxt plugins (Vuetify configuration)
├── public/                    # Static public assets
└── src/                       # Generated search indices
```

### Key Configuration Files

- `nuxt.config.js` - Main Nuxt configuration
- `app.config.js` - Application-specific configuration
- `package.json` - Dependencies and scripts
- `yarn.lock` - Dependency lock file
- `netlify.toml` - Deployment configuration
- `tsconfig.json` - TypeScript configuration
- `jsconfig.json` - JavaScript project configuration
- `.nvmrc` - Node.js version specification
- `.env.sample` - Environment variables template
- `global.js` - Global configuration and utilities
- `LICENSE.md` - Project license information

---

## Key Components

### Layout Components

#### TheNav.vue

- **Purpose**: Main navigation bar with responsive menu
- **Features**:
  - Dropdown menus for complex navigation
  - Mobile hamburger menu
  - Logo with home navigation
  - Search and translate functionality
- **State Management**: Uses `useNavToggle()` composable

#### TheSidebar.vue

- **Purpose**: Mobile navigation drawer
- **Features**:
  - Accordion-style menu structure
  - Responsive visibility
  - External link handling
- **Integration**: Synced with main navigation state

#### TheFooter.vue

- **Purpose**: Site footer with links and branding
- **Features**:
  - ICJIA branding and external links
  - Social media integration (commented out)
  - Scroll-to-top functionality

#### TheBreadcrumbBar.vue

- **Purpose**: Navigation breadcrumbs (conditional display)
- **Usage**: Shown on all pages except home page

### Content Components

#### ContentDoc

- **Purpose**: Renders Markdown content with Vue components
- **Features**:
  - MDC (Markdown Components) support
  - Custom error handling templates
  - Dynamic content rendering

#### TheTableOfContents

- **Purpose**: Generates table of contents for long-form content
- **Features**:
  - Automatic heading detection
  - Smooth scrolling navigation
  - Responsive sidebar placement

### Page Components

#### Dynamic Route Pages

- `[...slug].vue` - Catch-all route for content pages
- `announcements/[...slug].vue` - Announcement detail pages
- `biographies/[...slug].vue` - Biography detail pages
- `graduations/[...slug].vue` - Graduation detail pages
- `spotlights/[...slug].vue` - Spotlight detail pages

### Utility Components

- **Search Functionality**: Fuse.js integration for client-side search
- **Image Galleries**: Vuetify carousel components for media display
- **Attachments**: File download and display components
- **MediaGallery**: Photo gallery component with lightbox functionality
- **MediaSlider**: Image carousel for graduation and event photos
- **TheTranslationModal**: Google Translate integration modal
- **TheCookieWarning**: GDPR compliance cookie notification

---

## API Documentation

### Strapi CMS Integration

The application integrates with a headless Strapi CMS for dynamic content management.

#### Base Configuration

- **API Base URL**: Configured via `NUXT_PUBLIC_API_BASE_URL` environment variable
- **Default**: `https://i2i.icjia-api.cloud`
- **Protocol**: GraphQL over HTTP POST

#### Content Types

##### Pages

```graphql
query {
  pages {
    data {
      id
      attributes {
        title
        slug
        hideFromSearch
        hideFromSitemap
        showTableOfContents
        summary
        body
        section
        createdAt
        updatedAt
        publishedAt
        searchMeta
        mediaTitle
        media {
          data {
            id
            attributes {
              caption
              url
              formats
            }
          }
        }
      }
    }
  }
}
```

##### Announcements

```graphql
query {
  announcements {
    data {
      id
      attributes {
        title
        slug
        dateOverride
        category
        hideFromSearch
        hideFromSitemap
        showTableOfContents
        summary
        body
        createdAt
        updatedAt
        publishedAt
        searchMeta
        mediaTitle
        media { ... }
        splash { ... }
        attachments { ... }
      }
    }
  }
}
```

##### Biographies

- Team member profiles with photos and descriptions
- Similar structure to announcements with person-specific fields

##### Graduations

- Graduation ceremony content with photo galleries
- Media-rich content with multiple image support

##### Spotlights

- Cohort member spotlights with logos and external links
- Organization profiles and achievements

#### Data Processing Flow

1. **Creator Scripts**: Fetch data from Strapi GraphQL API
2. **Content Generation**: Transform API responses to Markdown files
3. **Route Generation**: Create route mappings for static generation
4. **Search Index**: Build searchable content indices
5. **Sitemap Generation**: Create XML sitemap for SEO

---

## Database Schema

The application uses Strapi CMS as its content management system. While we don't have direct database access, the content structure follows these patterns:

### Content Models

#### Pages

- `id` (Number) - Unique identifier
- `title` (String) - Page title
- `slug` (String) - URL-friendly identifier
- `body` (Rich Text) - Main content
- `summary` (Text) - Page description
- `section` (String) - Content categorization
- `hideFromSearch` (Boolean) - Search visibility
- `hideFromSitemap` (Boolean) - Sitemap inclusion
- `showTableOfContents` (Boolean) - TOC display
- `searchMeta` (Text) - Additional search terms
- `media` (Media Collection) - Associated images
- Timestamps: `createdAt`, `updatedAt`, `publishedAt`

#### Media

- `id` (Number) - Unique identifier
- `url` (String) - File URL
- `caption` (String) - Image description
- `formats` (JSON) - Image size variants
- `width`, `height`, `size` - File metadata

### Relationships

- **One-to-Many**: Pages → Media (multiple images per page)
- **One-to-Many**: Announcements → Attachments
- **One-to-One**: Spotlights → Logo

### Data Validation

- Required fields: `title`, `slug`, `body`
- Unique constraints: `slug` per content type
- File type restrictions: Images (jpg, png, webp), Documents (pdf, doc, docx)

---

## Development Workflow

> **New Developer Note**: This section covers the day-to-day development workflow. Make sure you've completed the [Setup Instructions](#setup-instructions) first.

### Daily Development Commands

```bash
# Start your development session
cd icjia-i2i-v2-2024
nvm use                    # Ensure correct Node.js version
yarn dev                   # Start development server (http://localhost:8000)

# Update content from CMS (when content changes)
yarn scripts               # Fetch latest content from Strapi CMS

# Test production build
yarn generate              # Generate static site for production
yarn preview               # Preview the generated site locally
```

### Git Workflow & Branching Strategy

#### Branch Structure

- **`main`** - Production branch (auto-deploys to i2i.illinois.gov)
- **`feature/feature-name`** - Feature development branches
- **`hotfix/issue-description`** - Critical bug fixes

#### Standard Workflow

```bash
# 1. Start new feature
git checkout main
git pull origin main
git checkout -b feature/new-feature-name

# 2. Make changes and commit
git add .
git commit -m "feat: add new feature description"

# 3. Push and create pull request
git push origin feature/new-feature-name
# Create PR on GitHub for code review

# 4. After approval, merge to main
git checkout main
git pull origin main
git branch -d feature/new-feature-name
```

#### Commit Message Conventions

```bash
feat: add new feature
fix: resolve bug in component
docs: update documentation
style: format code with prettier
refactor: restructure component logic
test: add unit tests
chore: update dependencies
```

### Content Development Process

#### Working with Strapi CMS Content

1. **Content Creation/Updates**:

   - Access Strapi admin panel (contact admin for credentials)
   - Create or modify content (pages, announcements, biographies, etc.)
   - Publish changes in Strapi

2. **Sync Content Locally**:

   ```bash
   yarn scripts              # Fetches all content from Strapi API
   yarn dev                  # Restart dev server to see changes
   ```

3. **Content Types Available**:
   - **Pages**: Static pages (about, contact, etc.)
   - **Announcements**: News and updates
   - **Biographies**: Team member profiles
   - **Spotlights**: Organization features
   - **Graduations**: Cohort completion stories

#### Working with Local Markdown Content

1. **Create new Markdown file** in appropriate `content/` subdirectory
2. **Add frontmatter** with required metadata:
   ```yaml
   ---
   title: "Page Title"
   description: "Page description for SEO"
   slug: "url-friendly-slug"
   date: "2024-01-15"
   ---
   ```
3. **Run content generation**:
   ```bash
   yarn scripts              # Regenerates routes and search index
   ```

### Code Standards & Best Practices

#### File Organization

```
components/
├── Base/                 # Reusable base components
├── Layout/              # Layout-specific components
├── Content/             # Content display components
└── UI/                  # UI-specific components

pages/
├── index.vue            # Homepage
├── [...slug].vue        # Dynamic pages from CMS
└── search.vue           # Search page

assets/
├── scss/                # Global styles
└── images/              # Static images
```

#### Vue.js Component Standards

```vue
<template>
  <!-- Use semantic HTML -->
  <article class="component-name">
    <h1>{{ title }}</h1>
    <!-- Use Vuetify components when possible -->
    <v-btn color="primary" @click="handleClick"> Click me </v-btn>
  </article>
</template>

<script setup>
// Use Composition API
import { ref, computed } from "vue";

// Props definition
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
});

// Reactive data
const isLoading = ref(false);

// Computed properties
const displayTitle = computed(() => {
  return props.title.toUpperCase();
});

// Methods
const handleClick = () => {
  isLoading.value = true;
  // Handle click logic
};
</script>

<style scoped>
.component-name {
  /* Component-specific styles */
  padding: 1rem;
}
</style>
```

#### Naming Conventions

- **Files**: `kebab-case.vue` (e.g., `user-profile.vue`)
- **Components**: `PascalCase` (e.g., `UserProfile`)
- **Variables**: `camelCase` (e.g., `userName`)
- **Constants**: `UPPER_SNAKE_CASE` (e.g., `API_BASE_URL`)

### Testing & Quality Assurance

#### Manual Testing Checklist

- [ ] **Responsive Design**: Test on mobile, tablet, desktop
- [ ] **Cross-Browser**: Chrome, Firefox, Safari, Edge
- [ ] **Navigation**: All links work correctly
- [ ] **Search**: Search functionality returns relevant results
- [ ] **Content**: All content displays properly
- [ ] **Performance**: Page load times are acceptable
- [ ] **Accessibility**: Keyboard navigation works

#### Build Testing

```bash
# Test static site generation
yarn generate

# Check for build errors
yarn generate --verbose

# Preview generated site
yarn preview

# Test specific routes
curl http://localhost:3000/
curl http://localhost:3000/about
curl http://localhost:3000/search
```

### Common Development Tasks

#### Adding a New Page

**Option 1: Via Strapi CMS**

1. Create new page in Strapi admin
2. Add content and metadata
3. Publish the page
4. Run `yarn scripts` to sync locally

**Option 2: Via Local Markdown**

1. Create file in `content/` directory:
   ```bash
   touch content/new-page.md
   ```
2. Add frontmatter and content:

   ```markdown
   ---
   title: "New Page"
   description: "Description for SEO"
   slug: "new-page"
   ---

   # New Page Content

   Your content here...
   ```

3. Regenerate content:
   ```bash
   yarn scripts
   ```

#### Modifying Navigation

1. **Edit navigation configuration**:

   ```bash
   # Edit the main navigation
   code app.config.js
   ```

2. **Update navigation arrays**:

   ```javascript
   export default defineAppConfig({
     navMenu: [
       { title: "Home", to: "/" },
       { title: "About", to: "/about" },
       // Add new menu item
       { title: "New Page", to: "/new-page" },
     ],
   });
   ```

3. **Test responsive behavior**:
   - Desktop navigation bar
   - Mobile hamburger menu
   - Tablet navigation

#### Adding New Vue Components

1. **Create component file**:

   ```bash
   touch components/UI/NewComponent.vue
   ```

2. **Implement component**:

   ```vue
   <template>
     <div class="new-component">
       <!-- Component template -->
     </div>
   </template>

   <script setup>
   // Component logic
   </script>

   <style scoped>
   .new-component {
     /* Component styles */
   }
   </style>
   ```

3. **Use in pages or other components**:
   ```vue
   <template>
     <NewComponent />
   </template>
   ```

#### Updating Styles and Theming

1. Global styles: Edit `assets/css/app.css`
2. Component styles: Use scoped styles in components
3. Variables: Update `assets/css/variables.scss`

---

## Build and Deployment

### Build Scripts Overview

The project uses a complex build process that combines content generation with static site generation:

#### Core Build Commands

```bash
# Development with content generation
yarn dev

# Production build
yarn build

# Static site generation
yarn generate

# Static site generation with local serving
yarn generate:serve

# Production build with serving
yarn build:serve

# Content generation only
yarn scripts

# Clear cache and generated content
yarn clear:cache

# Code linting and formatting
yarn lint:js            # ESLint with auto-fix
yarn lint               # Run linting (note: uses npm internally)

# Development scripts
yarn scripts:dev        # Quick content generation for development
yarn preview            # Preview built application
```

#### Content Generation Scripts

Located in the `creators/` directory, these scripts fetch and process content:

1. **createContentDirectory.js** - Clears and prepares content directories
2. **createMarkdownPages.js** - Fetches pages from Strapi API
3. **createMarkdownAnnouncements.js** - Processes announcements
4. **createMarkdownBiographies.js** - Generates team member pages
5. **createMarkdownGraduations.js** - Creates graduation content
6. **createMarkdownSpotlights.js** - Builds spotlight pages
7. **createManualPages.js** - Generates manual/static pages
8. **createDocumentationHTML.js** - Converts PROJECT_DOCUMENTATION.md to HTML
9. **createSearchIndex.mjs** - Generates search indices
10. **createSitemap.mjs** - Creates XML sitemap
11. **createSiteRoutes.js** - Compiles all routes for static generation

#### Individual Script Commands

```bash
# Run individual content generation scripts
yarn create:contentDirectory    # Clear and prepare directories
yarn create:pages              # Generate pages from Strapi
yarn create:announcements      # Generate announcements
yarn create:biographies        # Generate team biographies
yarn create:graduations        # Generate graduation content
yarn create:spotlights         # Generate cohort spotlights
yarn create:manualPages        # Generate manual pages
yarn create:documentation     # Generate HTML documentation
yarn create:searchIndex        # Build search index
yarn create:sitemap           # Generate XML sitemap
yarn create:routes            # Compile route mappings
```

#### Build Process Flow

```
1. Clear cache and content → 2. Run creator scripts → 3. Generate static files → 4. Deploy
```

#### Documentation Generation

The build process includes automatic generation of HTML documentation:

- **Source**: `PROJECT_DOCUMENTATION.md` in project root
- **Output**: `public/documentation/index.html`
- **Features**:
  - Responsive design with project styling
  - Syntax highlighting for code blocks
  - Table of contents with working links
  - Print-friendly styles
  - Mobile-optimized layout
- **Access Control**: Excluded from search engines via `robots.txt`

### Deployment Configuration

#### Netlify Configuration (`netlify.toml`)

```toml
[[headers]]
  for = "/*"
  [headers.values]
    Access-Control-Allow-Origin = "*"
    X-Greeting = "Hello from Chicago!"
```

#### Environment Variables for Production

- `NUXT_PUBLIC_API_BASE_URL` - Strapi API endpoint
- `NUXT_PUBLIC_BASE_URL` - Site base URL
- `NUXT_THUMBOR_KEY` - Image processing service key

#### Deployment Process

1. **Automatic Deployment**: Triggered on push to main branch
2. **Build Command**: `yarn generate` (runs full content generation and build)
3. **Publish Directory**: `dist/` (generated static files)
4. **Build Time**: Approximately 3-5 minutes depending on content volume

#### Build Optimization

- **Route Pre-generation**: All routes defined in `appRoutes.json`
- **Image Optimization**: Vuetify and Nuxt Image for responsive images
- **Bundle Optimization**: Vite tree-shaking and code splitting
- **CSS Optimization**: PostCSS with cssnano for minification

### Production Considerations

- **Content Updates**: Require rebuild and redeployment
- **Cache Invalidation**: Handled automatically by Netlify
- **Error Handling**: 404 pages redirect to custom error page
- **SEO**: Automatic sitemap generation and meta tag management

---

## Configuration

### Environment Variables

#### Required Variables

```env
NUXT_PUBLIC_API_BASE_URL=https://i2i.icjia-api.cloud
NUXT_PUBLIC_BASE_URL=https://i2i.illinois.gov
```

#### Analytics Variables

```env
PLAUSIBLE_DOMAIN=i2i.illinois.gov
PLAUSIBLE_API_HOST=https://analytics.icjia-api.cloud/js/plausible.js
```

#### Optional Variables

```env
NUXT_THUMBOR_KEY=your_thumbor_key_here
NUXT_MANUAL_ROUTES=["search","translate","contact"]
```

### Application Configuration (`app.config.js`)

#### Site Settings

- `title` - Site title
- `description` - Site description
- `api` - API base URL
- `root` - Domain root
- `isTranslationEnabled` - Translation feature toggle
- `underConstruction` - Maintenance mode toggle

#### Navigation Configuration

- `navMenu` - Main navigation structure
- `sidebarMenu` - Mobile navigation structure
- `footerMenu` - Footer navigation links

#### Menu Structure Example

```javascript
navMenu: [
  {
    main: "Resources",
    link: "/resources",
    children: [
      {
        title: "Special Announcements",
        link: "/announcements",
      },
      {
        title: "Training & Technical Assistance",
        link: "/training-and-technical-assistance",
      },
      {
        divider: true,
      },
      {
        title: "2023 Inaugural cohort",
        link: "/cohorts",
      },
    ],
  },
];
```

### Nuxt Configuration (`nuxt.config.js`)

#### Key Settings

- **SSG Mode**: Static site generation enabled
- **Content Module**: File-based CMS configuration
- **Vuetify Integration**: Material Design components
- **Google Fonts**: Web font optimization
- **Analytics**: Google Analytics and Plausible integration

#### Module Configuration

```javascript
modules: [
  "nuxt-gtag", // Google Analytics
  "@nuxtjs/google-fonts", // Web fonts
  "@vueuse/nuxt", // Vue utilities
  "@nuxt/content", // Content management
];
```

#### Build Configuration

- **Transpilation**: Vuetify components
- **Optimization**: Vite with dependency pre-bundling
- **Image Processing**: Responsive image generation

#### SEO Configuration (`robots.txt`)

```
User-agent: *
Allow: /
Disallow: /documentation/
Sitemap: https://i2i.illinois.gov/sitemap.xml
```

- **Purpose**: Controls search engine crawling behavior
- **Documentation Access**: Internal documentation excluded from indexing
- **Sitemap**: Automatic reference to generated XML sitemap

---

## Troubleshooting

### Common Issues and Solutions

#### Build Failures

**Issue**: Content generation scripts fail

```bash
Error: API endpoint not responding
```

**Solution**:

1. Verify `NUXT_PUBLIC_API_BASE_URL` is correct
2. Check Strapi CMS availability
3. Ensure network connectivity

**Issue**: Route generation errors

```bash
Error: Cannot read property 'attributes' of undefined
```

**Solution**:

1. Run `yarn clear:cache` to clear generated content
2. Verify all content types have required fields
3. Check for malformed content in Strapi

#### Platform-Specific Issues

**Windows Users Attempting Native Development (Common Mistakes):**

**Issue**: `ENOENT: no such file or directory, scandir`

```bash
Error: ENOENT: no such file or directory, scandir 'C:\Users\...'
```

**Solution**: Use WSL2, not native Windows. This error occurs because Windows file system operations differ from Unix systems.

**Issue**: `gyp ERR! stack Error: Can't find Python executable`

```bash
gyp ERR! stack Error: Can't find Python executable "python"
```

**Solution**: Use WSL2 with proper Linux environment. Native Windows lacks proper build tools for many npm packages.

**Issue**: File watchers not working or extremely slow

```bash
# Hot reload not working, changes not detected
```

**Solution**: Use WSL2 file system (`/home/username/`) not Windows file system (`/mnt/c/`). Windows file watchers have poor performance.

**Issue**: `EPERM: operation not permitted` on file operations

```bash
Error: EPERM: operation not permitted, unlink 'C:\...'
```

**Solution**: Use WSL2 with proper Unix permissions. Windows file permissions conflict with Node.js operations.

**Issue**: Build scripts failing with path resolution errors

```bash
Error: Cannot resolve module './components/...'
```

**Solution**: Use WSL2 for proper Unix path handling. Windows path separators cause module resolution issues.

**WSL2-Specific Issues:**

**Issue**: Poor performance when project stored in `/mnt/c/`
**Solution**: Store projects in WSL2 file system (`/home/username/`) for optimal performance.

**Issue**: VS Code not connecting to WSL2
**Solution**:

1. Install "Remote - WSL" extension
2. Open project from WSL2 terminal: `code .`
3. Ensure WSL2 is running: `wsl --list --verbose`

**Issue**: Memory issues with WSL2
**Solution**: Configure WSL2 memory limits in `.wslconfig` file:

```ini
[wsl2]
memory=8GB
processors=4
```

**Issue**: Network connectivity issues in WSL2
**Solution**: Use WSL2 IP address for local development server access. Check with `ip addr show eth0`.

#### Development Server Issues

**Issue**: Port 8000 already in use

```bash
Error: listen EADDRINUSE: address already in use :::8000
```

**Solution**:

1. Kill existing process: `yarn kill-port 8000`
2. Or use different port: `nuxt dev --port=8001`

**Issue**: Hot reload not working
**Solution**:

1. Clear Nuxt cache: `rm -rf .nuxt .output`
2. Restart development server
3. Check file permissions

#### Content Display Issues

**Issue**: Images not loading
**Solution**:

1. Verify image URLs in Strapi
2. Check CORS settings on API server
3. Ensure image formats are supported

**Issue**: Search not working
**Solution**:

1. Regenerate search index: `yarn create:searchIndex`
2. Verify search index file exists in `src/searchIndex.json`
3. Check Fuse.js configuration

#### Deployment Issues

**Issue**: Netlify build fails
**Solution**:

1. Check build logs for specific errors
2. Verify environment variables are set
3. Ensure all dependencies are in `package.json`

**Issue**: 404 errors on deployed site
**Solution**:

1. Verify routes are generated correctly
2. Check `appRoutes.json` includes all pages
3. Ensure middleware validation is working

#### Performance Issues

**Issue**: Slow build times
**Solution**:

1. Optimize creator scripts to fetch only necessary data
2. Implement caching for API responses
3. Consider incremental builds

**Issue**: Large bundle size
**Solution**:

1. Analyze bundle with `yarn build --analyze`
2. Remove unused dependencies
3. Implement code splitting for large components

### Debug Mode

Enable debug logging by setting:

```env
DEBUG=nuxt:*
```

### Getting Help

1. **Check Console**: Browser developer tools for client-side errors
2. **Build Logs**: Netlify build logs for deployment issues
3. **API Status**: Verify Strapi CMS is accessible
4. **Documentation**: Refer to Nuxt.js and Vuetify documentation
5. **Community**: ICJIA development team or Vue.js community

### Maintenance Tasks

#### Regular Maintenance

- **Weekly**: Update content in Strapi CMS
- **Monthly**: Review and update dependencies
- **Quarterly**: Performance audit and optimization

#### Dependency Updates

```bash
# Check for outdated packages
yarn outdated

# Update dependencies (with caution)
yarn upgrade-interactive
```

> **Warning**: Dependency updates should be performed incrementally with thorough testing, as noted in the original prompt requirements.

---

## Node.js Development Guide for New Developers

This section provides comprehensive guidance for developers new to Node.js or needing platform-specific setup instructions for the I2I project.

### Node.js Fundamentals

#### What is Node.js?

Node.js is a JavaScript runtime built on Chrome's V8 JavaScript engine that allows you to run JavaScript on the server side. It's the foundation for modern web development tools and frameworks like Nuxt.js.

#### Package Management Ecosystem

- **yarn**: Package manager (faster, more reliable than npm)
- **npm**: Node Package Manager (comes with Node.js, but we use yarn)
- **package.json**: Project configuration file listing dependencies and scripts
- **lock files**: `yarn.lock` ensures consistent dependency versions

#### Understanding package.json

```json
{
  "scripts": {
    "dev": "yarn clear:cache && yarn scripts && nuxt dev --port=8000 -o",
    "build": "yarn clear:cache && yarn scripts && nuxt build"
  },
  "dependencies": {
    "nuxt": "^3.13.2", // Production dependencies
    "vuetify": "^3.7.2"
  },
  "devDependencies": {
    "@nuxt/content": "^2.13.2" // Development-only dependencies
  }
}
```

#### Environment Variables

Environment variables store configuration that changes between environments:

```bash
# .env file
NUXT_PUBLIC_API_BASE_URL=https://i2i.icjia-api.cloud
NUXT_PUBLIC_BASE_URL=https://i2i.illinois.gov
```

**Best Practices:**

- Never commit `.env` files with secrets
- Use `.env.sample` as a template
- Prefix Nuxt variables with `NUXT_`

#### Common Project Structure

```
project/
├── package.json          # Project configuration
├── yarn.lock            # Dependency lock file
├── .env                 # Environment variables (not committed)
├── .env.sample          # Environment template
├── node_modules/        # Installed dependencies (not committed)
├── src/                 # Source code
└── dist/                # Built files
```

### Platform-Specific Setup Instructions

#### Windows with WSL2 (Recommended)

**Step 1: Install WSL2**

```powershell
# Run in PowerShell as Administrator
wsl --install
# Restart computer when prompted
```

**Step 2: Install Ubuntu from Microsoft Store**

- Open Microsoft Store
- Search for "Ubuntu 22.04 LTS"
- Install and launch

**Step 3: Update Ubuntu**

```bash
sudo apt update && sudo apt upgrade -y
```

**Step 4: Install nvm (Node Version Manager)**

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
# Restart terminal or run:
source ~/.bashrc
```

**Step 5: Install Node.js**

```bash
nvm install --lts
nvm use --lts
```

**Step 6: Install Yarn**

```bash
yarn --version || npm install -g yarn
```

**WSL2 Best Practices:**

- Store projects in WSL file system (`/home/username/`) for better performance
- Use WSL terminal for all development commands
- Install VS Code with WSL extension for seamless editing

**Common WSL2 Issues:**

```bash
# If nvm command not found:
echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.bashrc
echo '[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"' >> ~/.bashrc
source ~/.bashrc

# If permission errors:
sudo chown -R $(whoami) ~/.yarn
```

#### macOS Setup

**Step 1: Install Homebrew**

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

**Step 2: Install nvm**

```bash
brew install nvm
# Add to shell profile
echo 'export NVM_DIR="$HOME/.nvm"' >> ~/.zshrc
echo '[ -s "/opt/homebrew/share/nvm/nvm.sh" ] && \. "/opt/homebrew/share/nvm/nvm.sh"' >> ~/.zshrc
source ~/.zshrc
```

**Step 3: Install Node.js**

```bash
nvm install --lts
nvm use --lts
```

**Step 4: Install Yarn**

```bash
yarn --version || npm install -g yarn
```

**macOS Common Issues:**

```bash
# If Xcode command line tools missing:
xcode-select --install

# If permission errors:
sudo chown -R $(whoami) ~/.yarn

# If nvm not found after installation:
source ~/.zshrc
```

#### Linux (Ubuntu/Debian)

**Step 1: Update System**

```bash
sudo apt update && sudo apt upgrade -y
```

**Step 2: Install curl and build tools**

```bash
sudo apt install -y curl build-essential
```

**Step 3: Install nvm**

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
source ~/.bashrc
```

**Step 4: Install Node.js**

```bash
nvm install --lts
nvm use --lts
```

**Step 5: Install Yarn**

```bash
yarn --version || npm install -g yarn
```

**Alternative: Using Package Manager**

```bash
# Install Node.js via apt (not recommended for development)
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### Essential Command Line Skills

#### Basic Terminal Navigation

```bash
# Navigate directories
cd /path/to/directory    # Change directory
cd ..                    # Go up one level
cd ~                     # Go to home directory
pwd                      # Print current directory

# List files
ls                       # List files
ls -la                   # List with details and hidden files
ls -lh                   # List with human-readable sizes

# File operations
mkdir project-name       # Create directory
rm -rf folder-name       # Remove directory and contents
cp file.txt backup.txt   # Copy file
mv old-name new-name     # Move/rename file
```

#### Package Manager Commands

```bash
# Yarn commands (preferred for this project)
yarn install             # Install all dependencies
yarn add package-name    # Add new dependency
yarn add -D package-name # Add development dependency
yarn remove package-name # Remove dependency
yarn upgrade             # Update dependencies
yarn cache clean         # Clear yarn cache

# npm equivalents (use yarn instead)
# npm install              # Use: yarn install
# npm install package-name # Use: yarn add package-name
# npm uninstall package-name # Use: yarn remove package-name
# npm update               # Use: yarn upgrade
# npm cache clean --force  # Use: yarn cache clean
```

#### Process Management

```bash
# Check what's running on a port
lsof -i :8000           # Check port 8000
netstat -tulpn | grep :8000  # Alternative method

# Kill processes
kill -9 PID             # Kill process by ID
pkill -f "node"         # Kill all node processes
yarn kill-port 8000     # Kill process on specific port (if available)

# Background processes
yarn dev &              # Run in background
jobs                    # List background jobs
fg %1                   # Bring job to foreground
```

#### File Permissions (Linux/macOS)

```bash
# Check permissions
ls -la file.txt

# Change permissions
chmod 755 script.sh     # Make executable
chmod 644 file.txt      # Read/write for owner, read for others

# Change ownership
sudo chown username:group file.txt
sudo chown -R $(whoami) ~/.yarn  # Fix yarn permissions
```

### Development Workflow Best Practices

#### Using nvm for Node Version Management

```bash
# List available Node versions
nvm list-remote

# Install specific version
nvm install 18.17.0
nvm install --lts       # Install latest LTS

# Switch versions
nvm use 18.17.0
nvm use --lts

# Set default version
nvm alias default 18.17.0

# Check current version
node --version
yarn --version
```

#### Understanding Dependencies

```bash
# Production dependencies (needed in production)
yarn add axios          # API client
yarn add vuetify        # UI framework

# Development dependencies (only needed during development)
yarn add -D eslint      # Code linting
yarn add -D prettier    # Code formatting

# Global packages (available system-wide)
yarn global add serve   # Static file server
# Note: yarn is typically installed via npm initially
```

#### Cache Clearing Strategies

```bash
# Clear all caches (nuclear option)
yarn cache clean
rm -rf node_modules
rm yarn.lock
yarn install

# Project-specific cache clearing
yarn clear:cache        # Custom script in this project
rm -rf .nuxt .output    # Nuxt cache directories

# Browser cache
# Use Ctrl+Shift+R (hard refresh) or open DevTools > Network > Disable cache
```

#### Debugging Techniques

```bash
# Enable debug logging
DEBUG=nuxt:* yarn dev   # Nuxt debug logs
NODE_ENV=development yarn dev  # Development mode

# Check environment variables
printenv | grep NUXT    # Show Nuxt variables
echo $NODE_ENV          # Check Node environment

# Verbose output
yarn install --verbose  # Detailed installation logs
yarn dev --verbose      # Verbose development logs
```

### Project-Specific Quick Start

#### Complete Setup for I2I Project

```bash
# 1. Clone the repository
git clone https://github.com/ICJIA/icjia-i2i-v2-2024.git
cd icjia-i2i-v2-2024

# 2. Set correct Node version
nvm use
# If .nvmrc doesn't exist, use LTS
nvm use --lts

# 3. Copy environment file
cp .env.sample .env
# Edit .env with your preferred editor
nano .env  # or code .env

# 4. Install dependencies
yarn install

# 5. Generate content and start development
yarn dev

# 6. Open browser to http://localhost:8000
```

#### Verifying Setup

```bash
# Check Node and package manager versions
node --version          # Should be v20.19.5 (as specified in .nvmrc)
yarn --version          # Should be 1.22.x

# Check if development server is running
curl http://localhost:8000  # Should return HTML

# Check if content generation worked
ls content/             # Should contain generated markdown files
ls public/*.json        # Should contain generated JSON files
```

#### Common Project Troubleshooting

```bash
# Issue: Port 8000 already in use
yarn kill-port 8000
# Or use different port:
yarn dev --port=8001

# Issue: Content not loading
yarn scripts            # Regenerate all content
yarn clear:cache        # Clear Nuxt cache
yarn dev

# Issue: Dependencies out of sync
rm -rf node_modules yarn.lock
yarn install

# Issue: Permission errors (Linux/macOS)
sudo chown -R $(whoami) ~/.yarn

# Issue: Build fails
yarn clear:cache
yarn scripts
yarn generate --verbose  # See detailed error messages
```

#### Development Workflow Commands

```bash
# Daily development workflow
yarn dev                # Start development server

# Content updates
yarn scripts            # Fetch latest content from CMS
yarn create:searchIndex # Regenerate search index

# Testing builds
yarn generate           # Test static site generation
yarn preview            # Preview generated site

# Production deployment
git add .
git commit -m "Update content"
git push origin main    # Triggers automatic deployment
```

### Useful Tools and Extensions

#### VS Code Extensions for Vue/Nuxt Development

```json
{
  "recommendations": [
    "Vue.volar", // Vue 3 language support
    "Vue.vscode-typescript-vue-plugin", // TypeScript support
    "bradlc.vscode-tailwindcss", // Tailwind CSS (if used)
    "esbenp.prettier-vscode", // Code formatting
    "dbaeumer.vscode-eslint", // JavaScript linting
    "ms-vscode-remote.remote-wsl", // WSL support
    "formulahendry.auto-rename-tag", // HTML tag renaming
    "christian-kohler.path-intellisense", // Path autocompletion
    "ms-vscode.vscode-json" // JSON support
  ]
}
```

#### VS Code Settings for This Project

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "files.associations": {
    "*.vue": "vue"
  },
  "emmet.includeLanguages": {
    "vue": "html"
  }
}
```

#### Browser Developer Tools Tips

```javascript
// Console debugging
console.log("Debug info:", data);
console.table(arrayData); // Display arrays as tables
console.group("API Calls"); // Group related logs

// Network tab
// - Filter by XHR to see API calls
// - Check response status codes
// - Inspect request/response headers

// Vue DevTools (browser extension)
// - Install Vue.js devtools extension
// - Inspect component data and props
// - Track Vuex/Pinia state changes
```

#### Command Line Utilities

```bash
# Install useful global tools
yarn global add serve          # Static file server
yarn global add http-server    # Alternative static server
yarn global add nodemon        # Auto-restart on file changes
yarn global add npm-check-updates # Check for dependency updates

# Usage examples
serve dist/                    # Serve built files
http-server public/            # Serve public directory
yarn dlx serve dist/           # Use without global install
```

#### Git Workflow for This Project

```bash
# Daily workflow
git status                     # Check current changes
git add .                      # Stage all changes
git commit -m "Descriptive message"
git push origin main           # Deploy to production

# Feature development
git checkout -b feature/new-component
# Make changes
git add .
git commit -m "Add new component"
git push origin feature/new-component
# Create pull request on GitHub

# Staying up to date
git pull origin main           # Get latest changes
```

#### Performance Monitoring

```bash
# Bundle analysis
yarn build --analyze          # Analyze bundle size

# Performance testing
lighthouse http://localhost:8000 --view  # Google Lighthouse

# Memory usage
node --inspect yarn dev        # Enable Node.js inspector
# Open chrome://inspect in Chrome
```

#### Troubleshooting Resources

- **Node.js Issues**: Check Node.js version compatibility
- **Package Issues**: Clear cache and reinstall dependencies
- **Build Issues**: Check environment variables and API connectivity
- **Performance Issues**: Use browser DevTools and Lighthouse
- **Git Issues**: Use `git status` and `git log` to understand state

**Getting Help:**

1. Check browser console for JavaScript errors
2. Check terminal output for build errors
3. Verify environment variables are set correctly
4. Test API endpoints manually
5. Compare with working setup on another machine

---

_This documentation was generated based on comprehensive analysis of the ICJIA I2I v2 2024 codebase. For additional information or updates, please refer to the project repository and development team._
