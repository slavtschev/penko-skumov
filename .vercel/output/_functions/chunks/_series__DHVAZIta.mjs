import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, d as renderTemplate, f as maybeRenderHead, t as defineStyleVars, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { n as seriesIndex, r as seriesProps, t as $$Speculate } from "./Speculate_D524FgoU.mjs";
import { n as draftOptions, t as $$Frame } from "./Frame_C7mTZ3eB.mjs";
import { c as capTop, d as inkRight, f as styles, l as descent, n as firstSentence, o as boxTopForCap, p as renderScript, t as $$Page, u as inkLeft } from "./Page_D5h9KODF.mjs";
// src/pages/projects/[series].astro
var _series__exports = /* @__PURE__ */ __exportAll({
	default: () => $$Series,
	file: () => $$file,
	getStaticPaths: () => getStaticPaths,
	url: () => $$url
});
createAstro("http://localhost:4321");
var getStaticPaths = (async () => {
	const { withFrames } = await seriesIndex();
	return Promise.all(withFrames.map(async (entry) => ({
		params: { series: entry.data.slug },
		props: await seriesProps(entry.data.slug)
	})));
});
var $$Series = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Series;
	const props = Astro.props.series ? Astro.props : await seriesProps(Astro.params.series, draftOptions(Astro.cookies));
	if (!props) return new Response(null, { status: 404 });
	const { series, frames, next } = props;
	const portrait = frames[0].width < frames[0].height;
	const span = portrait ? 3 : 4;
	const perRow = portrait ? 4 : 3;
	const paragraphs = series.statement ? series.statement.split("\n").filter(Boolean) : [];
	const hasText = Boolean(series.epigraph || paragraphs.length);
	const opensWithQuote = /^[“‘"']/.test(series.epigraph ?? "");
	const epigraphInk = series.epigraph && !opensWithQuote ? inkLeft(series.epigraph, "text") : 0;
	const yearsGap = (tier) => {
		const face = tier === "L" ? "display" : "displayXs";
		const titleBottom = 64 - Math.floor(capTop(face)) + styles[face].line;
		return boxTopForCap("caption", 64 + (tier === "L" ? 64 : 46)) - titleBottom;
	};
	const framesGap = Math.floor(80 - descent("text"));
	const framesGapXs = 52;
	const framesGapBare = Math.floor(80 - descent("caption"));
	const titleInk = inkLeft(series.title, "display");
	const titleInkXs = inkLeft(series.title, "displayXs");
	const NEXT = "Next";
	const nextInk = {
		l: inkLeft(next.title, "title"),
		r: inkRight(next.title, "title")
	};
	const description = firstSentence(series.statement) ?? `${series.title}, ${series.years}. Photographs by Penko Skumov.`;
	const BACK = "Back to Projects";
	const backInk = inkLeft(BACK, "caption");
	const $$definedVars = defineStyleVars([{
		yearsGap: `${yearsGap("L")}px`,
		yearsGapXs: `${yearsGap("XS")}px`,
		framesGap: `${framesGap}px`,
		framesGapXs: `${framesGapXs}px`,
		framesGapBare: `${framesGapBare}px`,
		titleInk: `${titleInk}px`,
		titleInkXs: `${titleInkXs}px`
	}]);
	return renderTemplate`${renderComponent($$result, "Page", $$Page, {
		"title": series.title,
		"current": "projects",
		"description": description,
		"data-astro-cid-t45tosfq": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid head"${addAttribute($$definedVars, "style")} data-astro-cid-t45tosfq><div class="name span-4 start-1"${addAttribute($$definedVars, "style")} data-astro-cid-t45tosfq><h1 class="t-display ink-top"${addAttribute(`${`--ink-l: ${titleInk}px; --ink-l-xs: ${titleInkXs}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${series.title}</h1><p class="t-caption years"${addAttribute(`${`margin-left: -${inkLeft(series.years, "caption")}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${series.years}</p></div>${hasText && renderTemplate`<div class="text ink-top span-4 start-5"${addAttribute($$definedVars, "style")} data-astro-cid-t45tosfq>${series.epigraph && renderTemplate`<p class="t-text epigraph"${addAttribute(`${`margin-left: -${epigraphInk}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${series.epigraph}</p>`}${series.epigraphSource && renderTemplate`<p class="t-caption attribution"${addAttribute(`${`margin-left: -${inkLeft(series.epigraphSource, "caption")}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${series.epigraphSource}</p>`}${paragraphs.length > 0 && renderTemplate`<div class="statement"${addAttribute($$definedVars, "style")} data-astro-cid-t45tosfq>${paragraphs.map((text) => renderTemplate`<p class="t-text"${addAttribute($$definedVars, "style")} data-astro-cid-t45tosfq>${text}</p>`)}</div>`}</div>`}</div><div class="grid frames"${addAttribute(`${`--series-ratio: ${+(frames[0].width / frames[0].height).toFixed(6)}`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${frames.map((frame, i) => renderTemplate`<a${addAttribute(["cell", `span-${span}`], "class:list")}${addAttribute(`/projects/${series.slug}/${frame.order}/`, "href")} data-astro-prefetch${addAttribute(`Photograph ${frame.order} of ${frames.length}`, "aria-label")}${addAttribute(`${`--i: ${i % perRow}`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${renderComponent($$result, "Frame", $$Frame, {
		"file": frame.file,
		"width": frame.width,
		"height": frame.height,
		"alt": frame.alt,
		"span": span,
		"column": i % perRow,
		"priority": i < perRow,
		"data-astro-cid-t45tosfq": true
	})}</a>`)}<div${addAttribute(["wayon", `span-${span}`], "class:list")}${addAttribute($$definedVars, "style")} data-astro-cid-t45tosfq><div class="wayon-box"${addAttribute($$definedVars, "style")} data-astro-cid-t45tosfq><p class="t-label ink-top next-label"${addAttribute(`${`margin-left: -${inkLeft(NEXT, "label")}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${NEXT}</p><a class="u t-title next-title"${addAttribute(`/projects/${next.slug}/`, "href")}${addAttribute(`${`margin-left: -${nextInk.l}px; --ul-l: ${nextInk.l}px; --ul-r: ${nextInk.r}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${next.title}</a><p class="t-caption next-years"${addAttribute(`${`margin-left: -${inkLeft(next.years, "caption")}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${next.years}</p><a class="u t-caption back" href="/projects/"${addAttribute(`${`margin-left: -${backInk}px; --ul-l: ${backInk}px`}; ${$$definedVars}`, "style")} data-astro-cid-t45tosfq>${BACK}</a></div></div></div>${renderComponent($$result, "Speculate", $$Speculate, {
		"match": "/projects/*",
		"data-astro-cid-t45tosfq": true
	})}` })}${renderScript($$result, "/home/user/penko-skumov/src/pages/projects/[series].astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/penko-skumov/src/pages/projects/[series].astro", void 0);
var $$file = "/home/user/penko-skumov/src/pages/projects/[series].astro";
var $$url = "/projects/[series]/";
// \0virtual:astro:page:src/pages/projects/[series]@_@astro
var page = () => _series__exports;
export { page };
