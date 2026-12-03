import { d as renderTemplate, x as unescapeHTML } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { a as getFrames, s as getSeries } from "./Frame_C7mTZ3eB.mjs";
// src/lib/pages.ts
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
async function seriesIndex(options) {
	const series = await getSeries(options);
	const frames = await getFrames(options);
	return {
		series,
		frames,
		withFrames: series.filter((s) => frames.some((f) => f.data.series === s.data.slug))
	};
}
var own = (frames, slug) => frames.filter((f) => f.data.series === slug).sort((a, b) => a.data.order - b.data.order).map((f) => f.data);
/** A series page: its own frames, and the way on to the next series. */
async function seriesProps(slug, options) {
	const { withFrames, frames } = await seriesIndex(options);
	const i = withFrames.findIndex((s) => s.data.slug === slug);
	if (i === -1) return null;
	return {
		series: withFrames[i].data,
		frames: own(frames, slug),
		next: withFrames[(i + 1) % withFrames.length].data
	};
}
/** A viewer page: one photograph, and its neighbours. There is no wrap. */
async function viewerProps(slug, n, options) {
	const entry = (await getSeries(options)).find((s) => s.data.slug === slug);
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
		next: index < frames.length - 1 ? frames[index + 1] : null
	};
}
// src/components/Speculate.astro
createAstro("http://localhost:4321");
var $$Speculate = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Speculate;
	const { match } = Astro.props;
	return renderTemplate`<script type="speculationrules">${unescapeHTML(JSON.stringify({ prerender: [{
		where: { href_matches: match },
		eagerness: "moderate"
	}] }))}<\/script>`;
}, "/home/user/penko-skumov/src/components/Speculate.astro", void 0);
export { viewerProps as i, seriesIndex as n, seriesProps as r, $$Speculate as t };
