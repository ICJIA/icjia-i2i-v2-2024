This prompt is designed to extract as much information as possible from legacy projects to create comprehensive documentation for new developers. It depends on the AI agent's ability to scan the entire codebase. If this isn't possible—if the AI can't index all the project's files for context—then consider generating a single text file of the project's main files and their content. In each GitHub repository, you can use the 'Open in Gitingest' button at the top of the repository to create a text representation of the codebase that can be shared with the AI.

Analyze the codebase accessible at the following Git repository: [Insert Repository URL Here]. Generate a comprehensive technical overview specifically tailored for new developers onboarding to this legacy project. The goal is to quickly bring them up to speed on how to navigate, run, and contribute to the codebase effectively.

Please structure the overview using the following sections, providing detailed information and specific file/code examples where relevant. Pay special attention to potential 'gotchas,' legacy challenges, and established best practices within this project.

At the beginning of the document, clearly indicate the GitHub repository URL and note if this is the primary/master repository or if there are related repositories that developers should be aware of.

Prioritize depth for sections 3, 4, 5, 6, 7, and 10.

Please be as detailed as possible.

**Project Overview:**

Project name and primary purpose/business domain.

Core technologies (frameworks, languages) and specific versions (e.g., Nuxt.js, Vue.js, Node.js).
High-level architecture (SSG, SSR, SPA, Monolith, Microservices, etc.).
Primary deployment platform(s) and general deployment strategy.

**Technical Stack Analysis:**

Frontend framework details and key UI libraries/dependencies.

Content management approach (CMS type, headless/integrated, API details).
Build tools (Webpack, Vite, etc.) and core build scripts (package.json focus).
Key third-party services/integrations (Authentication, Payments, Analytics, etc.).
State management solution(s) (Vuex, Pinia, etc.) and usage patterns.
Styling approach (CSS Modules, Tailwind, SCSS, Styled Components) and methodology.
Dependency Management: Note that dependencies should be updated with extreme caution. Any updated dependency may cause issues throughout the project, so updates should be performed incrementally with thorough testing.

**Version Compatibility Matrix:**

Create a matrix of key dependencies and their compatible versions.
Document which dependency versions are known to work well together.
Identify dependencies that have strict version requirements.
Note any dependencies that should not be upgraded without significant testing.

**Project Structure:**

Map of key directories (src, components, pages, store, server, config, etc.) and their primary purpose.

Location and explanation of critical configuration files (nuxt.config.js, environment variables, etc.).
How content (if applicable) is organized within the codebase or CMS.
Asset management (images, fonts, static files) location and handling.
Routing system implementation (file-based, explicit configuration).

**Build and Development:**

Detailed steps for setting up the local development environment.

Comprehensive Scripts Reference with detailed explanation of each script in package.json (or equivalent), organized by category (build scripts, development scripts, content generation scripts, utility scripts, etc.).
Explanation of the build process and common build scripts (development, production, testing, etc.).
Workflow for content generation/updates (if applicable, e.g., SSG builds).
Overview of the deployment pipeline (CI/CD tools, stages, triggers).
Detailed deployment configuration, including environment variables management.
Essential local development commands and common workflows.

**Key Features and Implementation:**

How the CMS (if any) is integrated and data is fetched/rendered.
Implementation details for dynamic routing or complex page structures.
SEO strategies employed (meta tags, sitemaps, structured data).
Analytics integration (tools used, events tracked).
Notable performance optimization techniques used.
Internationalization (i18n) setup and workflow (if applicable).

**Data Flow:**

Patterns for integrating with backend APIs (REST, GraphQL, SDKs).
Content fetching strategies (build time, runtime, client-side, server-side).
Any significant data transformation or manipulation layers.
Caching mechanisms used (client-side, server-side, CDN).

**Component Architecture:**

Detailed breakdown of key components and their relationships.
Component communication patterns (props, events, provide/inject, etc.).
Reusable component patterns and how they're implemented.
Include code examples of typical component structures.
If possible, describe component hierarchy in a way that could be visualized as a diagram.

**Development Patterns & Legacy Considerations:**

Component organization philosophy (Atomic Design, feature-based, etc.).
Strategies for code reuse (composables, mixins, utility classes/functions).
Testing approach: Frameworks used (Jest, Vitest, Cypress), types of tests present (unit, integration, e2e), how to run them, and general coverage assessment. Highlight areas critically lacking tests.
Common error handling patterns.
Performance considerations during development.
Legacy Alert: Point out areas known or suspected to contain significant technical debt, complex logic needing careful handling, or non-standard patterns. Describe code commenting practices (or lack thereof).

**Infrastructure & Deployment:**

Hosting environment details (AWS, Vercel, Netlify, Docker container, etc.).
Detailed hosting platform configuration, including build settings, environment variables, and domain configuration.
Key external API endpoints the application relies on.
Environment variable configuration and management (.env files, CI/CD variables).
Specific details about how environment variables are managed between local development and production environments, including any sample files provided and how secrets are handled.
Key security measures in place (authentication/authorization methods, secrets management).
Infrastructure-level caching strategies (CDN, server cache).
Monitoring and logging approaches used in production.

**Security Considerations:**

Authentication and authorization mechanisms.
API security measures.
Data protection strategies.
CSRF, XSS, and other security vulnerability protections.
Secure handling of environment variables and secrets.
Any security-related dependencies and their purpose.

**Performance Metrics:**

Baseline performance expectations (load times, bundle sizes, etc.).
Key performance indicators monitored.
Known performance bottlenecks and mitigation strategies.
Tools used for performance monitoring and optimization.

**Accessibility Compliance:**

Level of accessibility compliance (WCAG 2.0, 2.1, etc.).
Accessibility features implemented.
Known accessibility issues.
Tools or libraries used for accessibility testing.

**Browser & Device Compatibility:**

List of supported browsers and versions.
Mobile/responsive design approach.
Known compatibility issues and workarounds.
Device-specific optimizations.

**Development Guidelines:**

Code style guide (ESLint, Prettier configs) and contribution conventions.
Expected component structure and naming conventions.
File naming conventions.
Preferred state management patterns.
Documentation expectations (inline comments, READMEs, external docs).

**Getting Started Steps:**

List all required system-level dependencies (Node version, package manager, Docker, database, etc.).
Step-by-step guide for environment setup from cloning the repo.
Commands for the first-time build and running the application locally.
Walkthrough of a common development task (e.g., adding a new component/page).
Troubleshooting guide for common local setup issues or errors.

**Common Errors and Solutions:**

Document frequently encountered errors during development.
Provide solutions or workarounds for each error.
Include error messages, their likely causes, and resolution steps.
Note any edge cases that might cause unexpected behavior.

Include a dedicated section titled **"Legacy 'Gotchas' and Development Challenges"** that comprehensively documents potential pitfalls, legacy issues, and development challenges specific to this project. This should include:

- Content generation dependencies and potential issues
- Environment configuration challenges
- Build process complexity
- Content management limitations
- Framework-specific integration considerations
- Routing and navigation quirks
- TypeScript support limitations
- Testing limitations
- Performance considerations
- Deployment considerations

**Technical Debt Inventory:**

Categorize and document areas of technical debt.
Assign severity/priority levels to each item.
Estimate effort required to address each item.
Note any dependencies between technical debt items.
Suggest potential approaches for addressing the most critical items.

**Upgrade Paths:**

Document potential upgrade paths for major dependencies.
Estimate effort and risk for each upgrade.
Note dependencies between upgrades.
Suggest a phased approach for modernizing the codebase if applicable.

Please provide specific file paths and brief code examples where they significantly aid understanding. Note any major 'gotchas' or deviations from standard practices for the frameworks used.
