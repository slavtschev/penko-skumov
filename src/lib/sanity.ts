import { createClient, type ClientPerspective, type StegaConfig } from '@sanity/client';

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

/* Where the Studio lives. Stega needs it to build the edit link it
   hides inside each string, and the client THROWS without it the moment
   stega is switched on -- so a draft-mode request would 500, and a page
   that renders published content would show nothing to click. */
export const studioUrl =
  import.meta.env.PUBLIC_SANITY_STUDIO_URL ?? 'https://penkoskumov.sanity.studio';

/* Stega hides about 1,200 invisible characters inside every string it
   touches. That is harmless in a sentence on the page and fatal in a
   value the code reads: "projects" stops matching the group enum, a
   file name stops finding its dimensions, a year stops parsing. The
   client already spares slugs and ids; these are the fields of ours
   that are data rather than prose, and they are spared here.

   The rule is the field's purpose, not its type: if a string is looked
   up, compared, parsed or put in a URL, it belongs in this set. */
const DATA_FIELDS = new Set([
  'group',
  'file',
  'legacyFile',
  'legacyPage',
  'portraitFile',
  'cover',
  'frame',
  'series',
  'slug',
  'id',
  'order',
]);

const encodeThis: NonNullable<StegaConfig['filter']> = (props) => {
  const key = String(props.resultPath.at(-1) ?? '');
  if (DATA_FIELDS.has(key)) return false;
  return props.filterDefault(props);
};

export const client = createClient({
  projectId,
  dataset,
  apiVersion: '2026-03-01',
  /* Never the CDN: a build should see what was published a second ago,
     and draft content is not on the CDN at all. */
  useCdn: false,
  stega: { studioUrl, filter: encodeThis },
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
