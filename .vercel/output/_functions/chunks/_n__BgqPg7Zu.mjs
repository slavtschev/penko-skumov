import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, d as renderTemplate, f as maybeRenderHead, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { i as viewerProps, n as seriesIndex, t as $$Speculate } from "./Speculate_D524FgoU.mjs";
import { n as draftOptions, t as $$Frame } from "./Frame_C7mTZ3eB.mjs";
import { a as baseline, d as inkRight, p as renderScript, t as $$Page, u as inkLeft } from "./Page_D5h9KODF.mjs";
// src/pages/projects/[series]/[n].astro
var _n__exports = /* @__PURE__ */ __exportAll({
	default: () => $$N,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("http://localhost:4321");
var getStaticPaths = (async () => {
	const { series, frames } = await seriesIndex();
	return Promise.all(frames.map(async (f) => ({
		params: {
			series: f.data.series,
			n: String(f.data.order)
		},
		props: await viewerProps(f.data.series, f.data.order)
	}))).then((paths) => paths.filter((p) => p.props && series.length > 0));
});
var $$N = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$N;
	const props = Astro.props.series ? Astro.props : await viewerProps(Astro.params.series, Number(Astro.params.n), draftOptions(Astro.cookies));
	if (!props) return new Response(null, { status: 404 });
	const { series, frame, index, count, previous, next } = props;
	const pad = (n) => String(n).padStart(2, "0");
	const counter = `${pad(index + 1)} / ${pad(count)}`;
	const place = frame.place ?? series.place;
	const year = frame.year ?? series.years;
	const caption = place ? [place, year].filter(Boolean).join(", ") : `${series.title}, ${year}`;
	const showSeriesLink = Boolean(place);
	const href = (n) => `/projects/${series.slug}/${n}/`;
	const seriesHref = `/projects/${series.slug}/`;
	const counterTop = Math.ceil(22 + baseline("ui") - baseline("caption"));
	Math.ceil(baseline("ui") - baseline("caption"));
	const ink = {
		counter: inkLeft(counter, "caption"),
		caption: inkLeft(caption, "caption"),
		title: inkLeft(series.title, "caption"),
		close: inkRight("Close", "ui"),
		next: inkRight("Next", "ui")
	};
	return renderTemplate`${renderComponent($$result, "Page", $$Page, {
		"title": `${series.title} ${counter}`,
		"header": false,
		"footer": false,
		"description": `${caption}. Photograph ${index + 1} of ${count} from ${series.title}.`
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="viewer"${addAttribute(previous ? href(previous.order) : void 0, "data-previous")}${addAttribute(next ? href(next.order) : void 0, "data-next")}${addAttribute(seriesHref, "data-close")}><h1 class="visually-hidden">${series.title}, photograph ${index + 1} of ${count}</h1><p class="t-caption counter"${addAttribute(`top: ${counterTop}px; left: calc(var(--margin) - ${ink.counter}px)`, "style")}>${counter}</p><a class="u t-ui viewer-close"${addAttribute(seriesHref, "href")}${addAttribute(`right: calc(var(--margin) - ${ink.close}px); --ul-r: ${ink.close}px`, "style")}>Close</a><div class="stage"${addAttribute(`--plate-ratio: ${+(frame.width / frame.height).toFixed(6)}`, "style")}>${next ? renderTemplate`<a class="plate"${addAttribute(href(next.order), "href")} data-astro-prefetch aria-label="Next photograph">${renderComponent($$result, "Frame", $$Frame, {
		"file": frame.file,
		"width": frame.width,
		"height": frame.height,
		"alt": frame.alt ?? caption,
		"span": 12,
		"priority": true
	})}</a>` : renderTemplate`<div class="plate">${renderComponent($$result, "Frame", $$Frame, {
		"file": frame.file,
		"width": frame.width,
		"height": frame.height,
		"alt": frame.alt ?? caption,
		"span": 12,
		"priority": true
	})}</div>`}</div><div${addAttribute([
		"bottom",
		"grid",
		showSeriesLink && "has-link"
	], "class:list")}><p class="t-caption caption span-2 start-1"${addAttribute(`margin-left: -${ink.caption}px`, "style")}>${caption}</p>${showSeriesLink && renderTemplate`<a class="u t-caption series-link span-4 start-3"${addAttribute(seriesHref, "href")}${addAttribute(`--ul-l: ${ink.title}px; margin-left: -${ink.title}px`, "style")}>${series.title}</a>`}<nav class="controls t-ui span-4 start-9" aria-label="Photograph"${addAttribute(`margin-right: -${ink.next}px`, "style")}>${previous ? renderTemplate`<a class="u"${addAttribute(href(previous.order), "href")} rel="prev" data-astro-prefetch>Previous</a>` : renderTemplate`<span class="off">Previous</span>`}${next ? renderTemplate`<a class="u"${addAttribute(href(next.order), "href")} rel="next" data-astro-prefetch>Next</a>` : renderTemplate`<span class="off">Next</span>`}</nav></div></div>${previous && renderTemplate`<link rel="prefetch"${addAttribute(href(previous.order), "href")}>`}${next && renderTemplate`<link rel="prefetch"${addAttribute(href(next.order), "href")}>`}${renderComponent($$result, "Speculate", $$Speculate, { "match": "/projects/*" })}` })}${renderScript($$result, "/home/user/penko-skumov/src/pages/projects/[series]/[n].astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/penko-skumov/src/pages/projects/[series]/[n].astro", void 0);
var $$file = "/home/user/penko-skumov/src/pages/projects/[series]/[n].astro";
var $$url = "/projects/[series]/[n]/";
// \0virtual:astro:page:src/pages/projects/[series]/[n]@_@astro
var page = () => _n__exports;
export { page };
