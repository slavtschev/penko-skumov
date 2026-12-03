import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, d as renderTemplate, f as maybeRenderHead, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { a as getFrames, n as draftOptions, o as getHome, s as getSeries, t as $$Frame } from "./Frame_C7mTZ3eB.mjs";
import { d as inkRight, p as renderScript, t as $$Page, u as inkLeft } from "./Page_D5h9KODF.mjs";
// src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
createAstro("http://localhost:4321");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const draft = draftOptions(Astro.cookies);
	const home = (await getHome(draft)).data;
	const seriesEntries = await getSeries(draft);
	const frames = await getFrames(draft);
	const seriesOf = (slug) => slug ? seriesEntries.find((s) => s.data.slug === slug)?.data : void 0;
	const taken = /* @__PURE__ */ new Map();
	const slides = home.slides.map((slide) => {
		if (slide.kind === "quotation") return {
			...slide,
			series: void 0,
			width: null,
			height: null,
			portrait: false,
			standIn: false
		};
		const series = seriesOf(slide.series);
		let frame = slide.file ? frames.find((f) => f.data.file === slide.file)?.data : void 0;
		let standIn = false;
		if (!frame && slide.series) {
			const own = frames.filter((f) => f.data.series === slide.series).sort((a, b) => a.data.order - b.data.order).map((f) => f.data);
			const used = taken.get(slide.series) ?? 0;
			frame = own[used % own.length];
			taken.set(slide.series, used + 1);
			standIn = true;
		}
		const width = slide.width ?? frame?.width ?? null;
		const height = slide.height ?? frame?.height ?? null;
		return {
			...slide,
			file: slide.file ?? frame?.file ?? null,
			series,
			width,
			height,
			portrait: Boolean(width && height && height > width),
			standIn
		};
	});
	const count = slides.length;
	const CONTROLS = ["Previous", "Next"];
	const navInkRight = inkRight("Next", "ui");
	return renderTemplate`${renderComponent($$result, "Page", $$Page, {
		"title": "Penko Skumov",
		"footer": false,
		"description": "Photographs by Penko Skumov.",
		"data-astro-cid-lcdefpme": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="visually-hidden" data-astro-cid-lcdefpme>Penko Skumov</h1><div class="show"${addAttribute(count, "data-count")} data-astro-cid-lcdefpme><div class="stage" data-astro-cid-lcdefpme>${slides.map((slide, i) => slide.kind === "quotation" ? renderTemplate`<blockquote class="slide quote"${addAttribute(i, "data-slide")} hidden data-astro-cid-lcdefpme><p data-astro-cid-lcdefpme>${home.quotation}</p></blockquote>` : renderTemplate`<div${addAttribute([
		"slide",
		"plate",
		slide.portrait && "portrait"
	], "class:list")}${addAttribute(i, "data-slide")} hidden${addAttribute(`--plate-ratio: ${+(slide.width / slide.height).toFixed(6)}`, "style")} data-astro-cid-lcdefpme>${renderComponent($$result, "Frame", $$Frame, {
		"file": slide.file,
		"width": slide.width,
		"height": slide.height,
		"alt": slide.caption,
		"span": slide.portrait ? 4 : 9,
		"priority": i === 0,
		"data-astro-cid-lcdefpme": true
	})}</div>`)}</div><div class="line grid" data-astro-cid-lcdefpme>${slides.map((slide, i) => renderTemplate`<p class="t-caption caption span-2 start-1"${addAttribute(i, "data-caption")}${addAttribute(i !== 0, "hidden")} data-astro-cid-lcdefpme>${slide.kind === "quotation" ? "" : slide.caption}</p>`)}${slides.map((slide, i) => slide.kind !== "quotation" && slide.series ? renderTemplate`<a class="u t-caption series-link span-4 start-3"${addAttribute(`/projects/${slide.series.slug}/`, "href")}${addAttribute(i, "data-link")}${addAttribute(i !== 0, "hidden")}${addAttribute(`--ul-l: ${inkLeft(slide.series.title, "caption")}px; margin-left: -${inkLeft(slide.series.title, "caption")}px`, "style")} data-astro-cid-lcdefpme>${slide.series.title}</a>` : null)}<nav class="controls t-ui span-3 start-10" aria-label="Slideshow"${addAttribute(`margin-right: -${navInkRight}px`, "style")} data-astro-cid-lcdefpme>${CONTROLS.map((label) => renderTemplate`<button type="button" class="u control"${addAttribute(label.toLowerCase(), "data-control")} data-astro-cid-lcdefpme>${label}</button>`)}</nav></div></div>` })}${renderScript($$result, "/home/user/penko-skumov/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/penko-skumov/src/pages/index.astro", void 0);
var $$file = "/home/user/penko-skumov/src/pages/index.astro";
// \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
export { page };
