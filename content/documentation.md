---
title: "ICJIA I2I v2 2024 - Documentation Portal"
summary: "Welcome to the comprehensive documentation portal for the ICJIA Institute to Innovate (I2I) v2 2024 project. Select a documentation section below to get started."
showTableOfContents: false
---

<style>
/* CSS Variables for theme management */
:root {
    --bg-primary: #f8f9fa;
    --bg-secondary: #ffffff;
    --text-primary: #333333;
    --text-secondary: #666666;
    --border-color: #e0e0e0;
    --accent-primary: #1976d2;
    --accent-secondary: #1565c0;
    --shadow: rgba(0,0,0,0.1);
}

[data-theme="dark"] {
    --bg-primary: #1a1a1a;
    --bg-secondary: #2d2d2d;
    --text-primary: #e0e0e0;
    --text-secondary: #b0b0b0;
    --border-color: #404040;
    --accent-primary: #64b5f6;
    --accent-secondary: #42a5f5;
    --shadow: rgba(0,0,0,0.3);
}

/* Card-based layout styles */
.docs-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 24px;
    margin: 40px 0;
}

.doc-card {
    background: var(--bg-secondary);
    border: 2px solid var(--border-color);
    border-radius: 12px;
    padding: 24px;
    text-decoration: none;
    color: inherit;
    transition: all 0.3s ease;
    display: block;
    position: relative;
    overflow: hidden;
}

.doc-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 25px var(--shadow);
    border-color: var(--accent-primary);
    text-decoration: none;
}

.doc-card:focus {
    outline: 2px solid var(--accent-primary);
    outline-offset: 2px;
}

.card-icon {
    font-size: 2.5em;
    margin-bottom: 16px;
    display: block;
}

.card-title {
    font-size: 1.5em;
    font-weight: 700;
    margin: 0 0 12px 0;
    color: var(--accent-primary);
    font-family: 'Lato', sans-serif;
}

.card-description {
    color: var(--text-secondary);
    line-height: 1.6;
    margin-bottom: 20px;
    font-size: 0.95em;
}

.card-meta {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: auto;
    padding-top: 16px;
    border-top: 1px solid var(--border-color);
}

.card-status {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.85em;
    font-weight: 600;
    padding: 4px 12px;
    border-radius: 20px;
}

.status-complete {
    background: #e8f5e8;
    color: #2e7d32;
}

.status-pending {
    background: #fff3e0;
    color: #f57c00;
}

[data-theme="dark"] .status-complete {
    background: #1b5e20;
    color: #a5d6a7;
}

[data-theme="dark"] .status-pending {
    background: #e65100;
    color: #ffcc02;
}

.card-updated {
    font-size: 0.8em;
    color: var(--text-secondary);
    font-style: italic;
}

/* Responsive adjustments */
@media (max-width: 768px) {
    .docs-grid {
        grid-template-columns: 1fr;
        gap: 16px;
        margin: 20px 0;
    }
    
    .doc-card {
        padding: 20px;
    }
    
    .card-icon {
        font-size: 2em;
    }
    
    .card-title {
        font-size: 1.3em;
    }
}
</style>

<div class="docs-grid">
    <!-- Project Documentation Card -->
    <a href="/documentation/project-documentation.html" class="doc-card" target="_blank">
        <div class="card-icon">📚</div>
        <h2 class="card-title">Project Documentation</h2>
        <p class="card-description">
            Comprehensive technical documentation including setup instructions, 
            architecture overview, development workflow, and troubleshooting guides 
            for developers working on the I2I v2 2024 project.
        </p>
        <div class="card-meta">
            <div class="card-status status-complete">
                <span>✅</span>
                <span>Complete</span>
            </div>
            <div class="card-updated">Last updated: November 8, 2024</div>
        </div>
    </a>

    <!-- Migration Guide Card -->
    <a href="/documentation/nuxt4-migration-guide.html" class="doc-card" target="_blank">
        <div class="card-icon">🚀</div>
        <h2 class="card-title">Nuxt 4.2.1 Migration Guide</h2>
        <p class="card-description">
            Step-by-step migration guide from Nuxt 4.1.3 to 4.2.1, including 
            directory structure changes, configuration updates, and deployment 
            fixes for the I2I project.
        </p>
        <div class="card-meta">
            <div class="card-status status-complete">
                <span>✅</span>
                <span>Complete</span>
            </div>
            <div class="card-updated">Last updated: November 8, 2024</div>
        </div>
    </a>

    <!-- Accessibility Guide Card -->
    <a href="/documentation/accessibility-guide.html" class="doc-card" target="_blank">
        <div class="card-icon">♿</div>
        <h2 class="card-title">Accessibility Guide</h2>
        <p class="card-description">
            WCAG 2.1 AA compliance guide with audit results, accessibility 
            testing procedures, and implementation guidelines for maintaining 
            inclusive design standards.
        </p>
        <div class="card-meta">
            <div class="card-status status-complete">
                <span>✅</span>
                <span>Complete</span>
            </div>
            <div class="card-updated">Last updated: November 8, 2024</div>
        </div>
    </a>

    <!-- Accessibility Audit Card -->
    <a
        href="#"
        class="doc-card"
        onclick="alert('Run yarn audit:accessibility to generate accessibility reports in /reports/ directory'); return false;"
    >
        <div class="card-icon">🔍</div>
        <h2 class="card-title">Accessibility Audit</h2>
        <p class="card-description">
            Automated accessibility audit using axe-core 4.8.2 for all 
            documentation pages. Generates detailed reports with WCAG 2.1 AA 
            compliance checking and violation summaries.
        </p>
        <div class="card-meta">
            <div class="card-status status-pending">
                <span>🔄</span>
                <span>Run Audit</span>
            </div>
            <div class="card-updated">Run: yarn audit:accessibility</div>
        </div>
    </a>

    <!-- Performance Analysis Card -->
    <a
        href="#"
        class="doc-card"
        onclick="alert('Run yarn audit:performance or yarn audit:all to generate performance reports in /reports/ directory'); return false;"
    >
        <div class="card-icon">⚡</div>
        <h2 class="card-title">Performance Analysis</h2>
        <p class="card-description">
            Automated static file performance analysis for all documentation
            pages. Includes performance scores, file size analysis, accessibility
            checks, and optimization recommendations.
        </p>
        <div class="card-meta">
            <div class="card-status status-pending">
                <span>🔄</span>
                <span>Run Audit</span>
            </div>
            <div class="card-updated">Run: yarn audit:performance</div>
        </div>
    </a>

    <!-- Combined Audit Card -->
    <a
        href="#"
        class="doc-card"
        onclick="alert('Run yarn audit:all to generate combined accessibility and performance reports with professional dashboard in /reports/ directory'); return false;"
    >
        <div class="card-icon">📊</div>
        <h2 class="card-title">Combined Audit Dashboard</h2>
        <p class="card-description">
            Comprehensive audit combining accessibility and performance analysis 
            with professional dashboard reports. Generates combined HTML reports 
            with color-coded results and recommendations.
        </p>
        <div class="card-meta">
            <div class="card-status status-pending">
                <span>🔄</span>
                <span>Run Audit</span>
            </div>
            <div class="card-updated">Run: yarn audit:all</div>
        </div>
    </a>
</div>
