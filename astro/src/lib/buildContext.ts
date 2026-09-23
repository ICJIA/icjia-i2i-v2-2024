// src/lib/buildContext.ts
//
// Which build is this? Netlify sets CONTEXT to "production" only for the build
// that serves i2i.illinois.gov. Branch deploys (the v3 draft), deploy previews
// and local builds get another value, or none.
//
// Scaffolding written for i2i's reviewers — the red "content needed" notices,
// the "Logo needed" tiles on /cohorts/ — renders on every build except the live
// one. Those panels are a conversation with i2i about what to supply, and the
// announcements one argues with the reader about search rankings; none of it
// is for the public. (BaseLayout's analytics tag and docs-portal/build.mjs make
// the same CONTEXT check for their own reasons.)
export function isLiveSiteBuild(): boolean {
  return process.env['CONTEXT'] === 'production';
}
