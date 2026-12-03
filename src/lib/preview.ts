import type { AstroCookies } from 'astro';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import type { ClientPerspective } from '@sanity/client';
import type { LoadOptions } from './sanity';

/**
 * Draft mode.
 *
 * The preview deployment decides per request whether a page is built
 * from what is published or from what is being written: the Presentation
 * tool sets a cookie through /api/draft-mode/enable, and every page
 * passes these options to the content readers. On the production build
 * there is no request and no cookie, so this returns nothing and the
 * readers stay on the published perspective.
 *
 * The token is read from process.env rather than import.meta.env on
 * purpose: Vite can inline import.meta.env at build time, which would
 * put the token in a built file, and Netlify's secret scanning would
 * rightly fail the deploy. Read at request time it never lands anywhere.
 */
export function isDraft(cookies: AstroCookies): boolean {
  return cookies.has(perspectiveCookieName);
}

function parsePerspective(raw: string | undefined): ClientPerspective | undefined {
  if (!raw) return undefined;
  const decoded = decodeURIComponent(raw);
  /* a content release stack arrives as a JSON array */
  if (decoded.startsWith('[')) {
    try {
      return JSON.parse(decoded) as ClientPerspective;
    } catch {
      return undefined;
    }
  }
  return decoded as ClientPerspective;
}

export function draftOptions(cookies: AstroCookies): LoadOptions {
  const raw = cookies.get(perspectiveCookieName)?.value;
  if (!raw) return {};

  return {
    perspective: parsePerspective(raw) ?? 'drafts',
    token: process.env.SANITY_API_READ_TOKEN,
  };
}
