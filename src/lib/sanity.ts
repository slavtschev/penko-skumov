import { createClient, type ClientPerspective } from '@sanity/client';

/**
 * The dataset the site is built from.
 *
 * One function fetches everything, and it takes the perspective as an
 * argument rather than reading it from a module-level flag, because the
 * preview deployment has to decide per request: a visitor gets the
 * published content, an editor inside the Presentation tool gets their
 * drafts. On the production build there is no request and no cookie, so
 * it is always "published" and the fetch happens once, at build.
 */
export const projectId = import.meta.env.PUBLIC_SANITY_PROJECT_ID ?? 'xyyvo3kw';
export const dataset = import.meta.env.PUBLIC_SANITY_DATASET ?? 'production';

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-03-01',
  /* Never the CDN: a build should see what was published a second ago,
     and draft content is not on the CDN at all. */
  useCdn: false,
});

export interface LoadOptions {
  /** Set by the preview deployment's draft-mode cookie; absent in production. */
  perspective?: ClientPerspective;
  /** The read token, needed only to see drafts. */
  token?: string;
}

export async function load<T>(
  query: string,
  params: Record<string, unknown> = {},
  options: LoadOptions = {},
): Promise<T> {
  const drafts = Boolean(options.perspective && options.perspective !== 'published');

  return client.fetch<T>(query, params, {
    perspective: options.perspective ?? 'published',
    /* Stega is what click-to-edit reads, and it is also what would break
       this design: ink.ts measures the first and last character of a
       string to place it, so invisible characters at the end of one send
       every right-aligned offset astray. It is on only for drafts, and
       every call site that measures or puts a string in <head> has to
       clean it first. */
    stega: drafts,
    ...(drafts && options.token ? { token: options.token } : {}),
  });
}
