import { getFrames, getSeries } from './content';
import type { LoadOptions } from './sanity';

/**
 * What a series page and a viewer page need, assembled once.
 *
 * Both routes are built two ways. The production build is static, so
 * getStaticPaths enumerates every page and hands it its props. The
 * preview deployment renders on demand, where getStaticPaths does not
 * run at all and the only thing a page has is its URL -- so it calls
 * the same function with the parameters and the draft perspective.
 *
 * These live here rather than in the page files because Astro hoists
 * getStaticPaths into its own module context, where a const declared in
 * the frontmatter is not in scope. An import is.
 */

export async function seriesIndex(options?: LoadOptions) {
  const series = await getSeries(options);
  const frames = await getFrames(options);
  const withFrames = series.filter((s) => frames.some((f) => f.data.series === s.data.slug));
  return { series, frames, withFrames };
}

const own = (frames: Awaited<ReturnType<typeof getFrames>>, slug: string) =>
  frames
    .filter((f) => f.data.series === slug)
    .sort((a, b) => a.data.order - b.data.order)
    .map((f) => f.data);

/** A series page: its own frames, and the way on to the next series. */
export async function seriesProps(slug: string, options?: LoadOptions) {
  const { withFrames, frames } = await seriesIndex(options);
  const i = withFrames.findIndex((s) => s.data.slug === slug);
  if (i === -1) return null;

  return {
    series: withFrames[i].data,
    frames: own(frames, slug),
    /* the way on: the next series that has frames, wrapping round */
    next: withFrames[(i + 1) % withFrames.length].data,
  };
}

/** A viewer page: one photograph, and its neighbours. There is no wrap. */
export async function viewerProps(slug: string, n: number, options?: LoadOptions) {
  const series = await getSeries(options);
  const entry = series.find((s) => s.data.slug === slug);
  if (!entry) return null;

  const frames = own(await getFrames(options), slug);
  const index = frames.findIndex((f) => f.order === n);
  if (index === -1) return null;

  return {
    series: entry.data,
    frame: frames[index],
    index,
    count: frames.length,
    previous: index > 0 ? frames[index - 1] : null,
    next: index < frames.length - 1 ? frames[index + 1] : null,
  };
}
