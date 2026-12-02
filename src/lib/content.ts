import { z } from 'astro/zod';
import dimensions from '../../source/dimensions.json';
import { toHtml, type Block } from './portable-text';
import { load, type LoadOptions } from './sanity';

/**
 * The content, read from Sanity.
 *
 * This replaces the content collections that read src/content/*.json.
 * The shape it hands the pages is unchanged -- `{ id, data }` entries
 * with the same fields and the same Zod schemas validating them -- so
 * the pages only swapped `getCollection('series')` for `getSeries()`.
 *
 * It is not a content collection because a collection is built once, at
 * build time, and the preview deployment has to decide published-or-draft
 * per request. One function, one code path, and the perspective comes in
 * as an argument.
 *
 * Photograph dimensions are NOT in Sanity. They belong to the file, and
 * the files are still the old site's: source/dimensions.json is written
 * by scripts/fetch-source.mjs, which reads each JPEG's header. When the
 * originals move into Sanity the dimensions come from the asset's own
 * metadata and this merge goes away.
 */

const sizes = dimensions as Record<string, { width: number; height: number }>;

const size = (file: string | null) => {
  if (!file) return null;
  const found = sizes[file];
  if (!found) {
    throw new Error(
      `No dimensions for "${file}". Run: npm run source:images`,
    );
  }
  return found;
};

/* --- the schemas, unchanged from the content collections ------------- */

const group = z.enum(['projects', 'archive']);

const seriesSchema = z.object({
  slug: z.string(),
  title: z.string(),
  years: z.string(),
  group,
  order: z.number().int().positive(),
  place: z.string().nullable(),
  epigraph: z.string().nullable(),
  epigraphSource: z.string().nullable(),
  statement: z.string().nullable(),
  cover: z.string().nullable(),
  legacyPage: z.string().nullable(),
});

const frameSchema = z.object({
  id: z.string(),
  series: z.string(),
  order: z.number().int().positive(),
  file: z.string(),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  place: z.string().nullable(),
  year: z.string().nullable(),
  alt: z.string().nullable(),
});

const homeSchema = z.object({
  quotation: z.string(),
  quotationSource: z.string().nullable(),
  slides: z.array(
    z.discriminatedUnion('kind', [
      z.object({ n: z.number().int().positive(), kind: z.literal('quotation') }),
      z.object({
        n: z.number().int().positive(),
        kind: z.literal('photograph'),
        caption: z.string(),
        series: z.string().nullable(),
        file: z.string().nullable(),
        width: z.number().int().positive().nullable(),
        height: z.number().int().positive().nullable(),
      }),
    ]),
  ),
});

const aboutSchema = z.object({
  portrait: z
    .object({
      file: z.string(),
      width: z.number().int().positive(),
      height: z.number().int().positive(),
      credit: z.string().nullable(),
    })
    .nullable(),
  bio: z.array(z.string()),
  affiliations: z.array(z.object({ years: z.string().nullable(), html: z.string() })),
  exhibitions: z.array(z.object({ year: z.string(), entries: z.array(z.string()) })),
  publications: z.array(z.object({ year: z.string(), entries: z.array(z.string()) })),
});

const contactSchema = z.object({
  title: z.string(),
  sentence: z.string().nullable(),
  email: z.string().nullable(),
  phone: z.string().nullable(),
  phoneDisplay: z.string().nullable(),
  instagram: z.string().nullable(),
  facebook: z.string().nullable(),
  prints: z.array(
    z.object({
      frame: z.string(),
      size: z.string().nullable(),
      sizeConfirmed: z.boolean(),
    }),
  ),
});

/* --- the queries ----------------------------------------------------- */

const SERIES = `*[_type == "series"] | order(order asc) {
  "slug": slug.current, title, years, group, order,
  place, epigraph, epigraphSource, statement,
  "cover": cover._ref, legacyPage
}`;

const FRAMES = `*[_type == "frame"] | order(series->order asc, order asc) {
  "id": _id, "series": series->slug.current, order,
  "file": legacyFile, place, year, alt
}`;

const HOME = `*[_id == "home"][0]{
  quotation, quotationSource,
  slides[]{
    _type, _key, caption,
    "file": coalesce(legacyFile, frame->legacyFile),
    "series": series->slug.current
  }
}`;

const ABOUT = `*[_id == "about"][0]{
  "portraitFile": portraitLegacyFile, portraitCredit,
  bio,
  affiliations[]{years, entry},
  exhibitions[]{year, entry},
  publications[]{year, entry}
}`;

const CONTACT = `*[_id == "contact"][0]{
  title, sentence, email, phone, phoneDisplay, instagram, facebook,
  prints[]{"frame": frame._ref, size, sizeConfirmed}
}`;

/* --- shaping --------------------------------------------------------- */

const entry = <T>(id: string, data: T) => ({ id, data });

/** One paragraph per line, which is how the Studio asks for them. */
const paragraphs = (text: string | null | undefined) =>
  (text ?? '').split('\n').map((p) => p.trim()).filter(Boolean);

/**
 * The Studio keeps exhibitions and publications flat -- one row, one
 * year, one entry -- because a flat array is what an editor can drag. The
 * page prints a year once per run, so they are grouped back here: a row
 * with no year continues the run above it.
 */
const byYear = (rows: { year?: string | null; entry?: Block[] }[] | null | undefined) => {
  const groups: { year: string; entries: string[] }[] = [];
  for (const row of rows ?? []) {
    const html = toHtml(row.entry);
    if (!html) continue;
    const year = row.year?.trim();
    if (year || groups.length === 0) groups.push({ year: year ?? '', entries: [html] });
    else groups[groups.length - 1].entries.push(html);
  }
  return groups;
};

/* --- the five readers ------------------------------------------------ */

export async function getSeries(options?: LoadOptions) {
  const rows = await load<z.input<typeof seriesSchema>[]>(SERIES, {}, options);
  return rows.map((row) => entry(row.slug, seriesSchema.parse(row)));
}

export async function getFrames(options?: LoadOptions) {
  const rows = await load<(z.input<typeof frameSchema> & { file: string })[]>(
    FRAMES,
    {},
    options,
  );
  return rows.map((row) => entry(row.id, frameSchema.parse({ ...row, ...size(row.file) })));
}

export async function getHome(options?: LoadOptions) {
  const raw = await load<{
    quotation: string;
    quotationSource: string | null;
    slides: { _type: string; caption?: string; file?: string | null; series?: string | null }[];
  }>(HOME, {}, options);

  const slides = raw.slides.map((slide, i) =>
    slide._type === 'quotationSlide'
      ? { n: i + 1, kind: 'quotation' as const }
      : {
          n: i + 1,
          kind: 'photograph' as const,
          caption: slide.caption ?? '',
          series: slide.series ?? null,
          file: slide.file ?? null,
          ...(size(slide.file ?? null) ?? { width: null, height: null }),
        },
  );

  return entry('home', homeSchema.parse({ ...raw, slides }));
}

export async function getAbout(options?: LoadOptions) {
  const raw = await load<{
    portraitFile: string | null;
    portraitCredit: string | null;
    bio: string;
    affiliations: { years?: string | null; entry?: Block[] }[];
    exhibitions: { year?: string | null; entry?: Block[] }[];
    publications: { year?: string | null; entry?: Block[] }[];
  }>(ABOUT, {}, options);

  const portraitSize = size(raw.portraitFile);

  return entry(
    'about',
    aboutSchema.parse({
      portrait:
        raw.portraitFile && portraitSize
          ? { file: raw.portraitFile, ...portraitSize, credit: raw.portraitCredit ?? null }
          : null,
      bio: paragraphs(raw.bio),
      affiliations: (raw.affiliations ?? []).map((a) => ({
        years: a.years ?? null,
        html: toHtml(a.entry),
      })),
      exhibitions: byYear(raw.exhibitions),
      publications: byYear(raw.publications),
    }),
  );
}

export async function getContact(options?: LoadOptions) {
  const raw = await load<z.input<typeof contactSchema>>(CONTACT, {}, options);
  return entry('contact', contactSchema.parse(raw));
}
