// Slugify helper — port of the slugify lib usage in app/pages/*/[...slug].vue.

import slugify from 'slugify';

export function toSlug(str: string | undefined | null): string {
  if (!str) return '';
  return slugify(str, { lower: true, strict: true });
}
