/**
 * Everything the preview deployment adds, and nothing the production
 * build carries.
 *
 * The two draft-mode routes and the visual-editing overlay are injected
 * by this integration, which only runs when PREVIEW=true. That matters:
 * an `<script>` inside an `{enabled && ...}` in a component is still
 * hoisted and bundled by Astro whatever the condition says at runtime,
 * and the overlay library is 800KB. Injected here it cannot reach a
 * production build at all -- the integration is not in the list.
 */

/*
 * Runs on every preview page, unconditionally.
 *
 * It must not wait for the draft-mode cookie, which was the first thing
 * I tried: the overlay is what opens the channel to the Studio, and the
 * Studio turns draft mode ON through that channel. Gate the overlay on
 * draft mode and neither ever happens -- the Presentation tool sits
 * there saying "Unable to connect". Outside the Studio the overlay
 * finds no one to talk to and does nothing, which is the whole cost of
 * running it always, and this file is in the preview build alone.
 */
const OVERLAY = `
import { enableVisualEditing } from '@sanity/visual-editing-standalone';

const PERSPECTIVE = 'sanity-preview-perspective';

enableVisualEditing({
  refresh: () => {
    /* every page is rendered per request, so the fresh draft is one
       reload away */
    window.location.reload();
    return Promise.resolve();
  },
});

/* A way out, for someone looking at the preview directly with drafts
   on. Inside the Presentation tool the Studio controls draft mode and
   the link would only be in the way. */
if (
  window.self === window.top &&
  document.cookie.split('; ').some((c) => c.startsWith(PERSPECTIVE + '='))
) {
  const out = document.createElement('a');
  out.href = '/api/draft-mode/disable/';
  out.textContent = 'Showing drafts \\u2014 leave';
  out.style.cssText = [
    'position:fixed',
    'right:var(--margin)',
    'bottom:var(--footer-gap)',
    'z-index:20',
    'padding:6px 12px',
    'background:var(--ink)',
    'color:var(--ground)',
    'font:400 var(--caption-size)/var(--caption-line) var(--family)',
  ].join(';');
  document.body.append(out);
}
`;

/** @type {() => import('astro').AstroIntegration} */
export const preview = () => ({
  name: 'preview',
  hooks: {
    'astro:config:setup': ({ injectRoute, injectScript }) => {
      injectRoute({
        pattern: '/api/draft-mode/enable/',
        entrypoint: new URL('../src/preview/enable.ts', import.meta.url).pathname,
      });
      injectRoute({
        pattern: '/api/draft-mode/disable/',
        entrypoint: new URL('../src/preview/disable.ts', import.meta.url).pathname,
      });
      injectScript('page', OVERLAY);
    },
  },
});
