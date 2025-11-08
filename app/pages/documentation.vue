<script setup>
// This page serves the static documentation portal from /public/documentation/index.html
// It bypasses the middleware and content system to serve static files directly

import { readFileSync } from "fs";
import { join } from "path";

// Set page meta to avoid middleware
definePageMeta({
  middleware: [], // No middleware for this route
});

// SEO meta for the documentation portal
useSeoMeta({
  title: "ICJIA I2I v2 2024 - Documentation Portal",
  ogTitle: "ICJIA I2I v2 2024 - Documentation Portal",
  description:
    "Welcome to the comprehensive documentation portal for the ICJIA Institute to Innovate (I2I) v2 2024 project. Select a documentation section below to get started.",
  ogDescription:
    "Welcome to the comprehensive documentation portal for the ICJIA Institute to Innovate (I2I) v2 2024 project. Select a documentation section below to get started.",
});

// Read the static HTML file content
let htmlContent = "";
try {
  const filePath = join(process.cwd(), "public", "documentation", "index.html");
  htmlContent = readFileSync(filePath, "utf-8");

  // Extract just the body content (everything between <body> and </body>)
  const bodyMatch = htmlContent.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (bodyMatch) {
    htmlContent = bodyMatch[1];
  }
} catch (error) {
  console.error("Error reading documentation file:", error);
  htmlContent =
    '<p>Error loading documentation portal. Please try accessing <a href="/documentation/index.html">/documentation/index.html</a> directly.</p>';
}
</script>

<template>
  <div v-html="htmlContent"></div>
</template>
