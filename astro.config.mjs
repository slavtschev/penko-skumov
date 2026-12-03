// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

import { prune } from './scripts/prune-assets.mjs';
import { preview } from './scripts/preview.mjs';
import { redirects } from './scripts/write-redirects.mjs';
import { siteFiles } from './scripts/write-site-files.mjs';

/*
 * One repository, two deployments: the live site, built to files and
 * served by Netlify, and the preview site, rendered per request on
 * Vercel so the Studio's Presentation tool can show unpublished work.
 *
 * Without PREVIEW the build is what it has always been: every page
 * prerendered to a file, no server, no adapter. With PREVIEW=true -- set
 * only on the preview site -- the same pages render on demand instead,
 * because draft mode is a cookie read per request and a file cannot read
 * a cookie. The three build hooks that rewrite dist/ afterwards belong
 * to the static build alone.
 */
const isPreview = process.env.PREVIEW === 'true';

export default defineConfig({
  // Where this build is going. The site is deployed to a test URL before
  // the real domain, so it comes from the environment. See src/lib/site.ts.
  site: (process.env.SITE_URL ?? process.env.URL ?? 'http://localhost:4321').replace(/\/$/, ''),
  // Clean URLs: /, /projects/, /about/, /contact/
  output: isPreview ? 'server' : 'static',
  /* The preview deployment runs on Vercel, the live site on Netlify.
     imageService: true hands the photographs to Vercel's optimiser;
     without it Astro serves them from its own /_image endpoint, which
     under trailingSlash "always" is emitted as /_image/ while the route
     is /_image, and every photograph 404s. */
  ...(isPreview ? { adapter: vercel({ imageService: true }) } : {}),
  trailingSlash: 'always',
  build: { format: 'directory' },
  devToolbar: { enabled: false },
  /* The viewer is a page per frame, so opening one is a navigation and
     felt slow. Hovering a frame fetches it, so the click lands on a
     document already in cache. */
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
  // Astro emits each photograph's original alongside the variants it makes
  // from it; nothing links to them. See scripts/prune-assets.mjs.
  integrations: isPreview ? [preview()] : [prune(), redirects(), siteFiles()],
});
