import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, d as renderTemplate, f as maybeRenderHead, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { a as getFrames, n as draftOptions, s as getSeries, t as $$Frame } from "./Frame_C7mTZ3eB.mjs";
import { d as inkRight, o as boxTopForCap, p as renderScript, t as $$Page, u as inkLeft } from "./Page_D5h9KODF.mjs";
// src/pages/projects.astro
var projects_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Projects,
	file: () => $$file,
	url: () => $$url
});
createAstro("http://localhost:4321");
var $$Projects = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Projects;
	const draft = draftOptions(Astro.cookies);
	const series = await getSeries(draft);
	const frames = await getFrames(draft);
	const withCover = series.map((entry) => {
		const cover = entry.data.cover ? frames.find((f) => f.id === entry.data.cover) : void 0;
		return {
			...entry.data,
			href: `/projects/${entry.data.slug}/`,
			titleInk: inkLeft(entry.data.title, "title"),
			titleInkRight: inkRight(entry.data.title, "title"),
			yearInk: inkLeft(entry.data.years, "caption"),
			cover: cover?.data,
			captionText: [entry.data.place, entry.data.years].filter(Boolean).join(", ")
		};
	});
	const projects = withCover.filter((s) => s.group === "projects");
	const archive = withCover.filter((s) => s.group === "archive");
	boxTopForCap("caption", 64);
	const labelInk = (text) => inkLeft(text, "caption");
	const previewSpan = (cover) => cover && cover.width < cover.height ? 2 : 4;
	const previewable = withCover.filter((s) => s.cover);
	const description = `${projects.length} projects and ${archive.length} from the archive, photographed by Penko Skumov.`;
	return renderTemplate`${renderComponent($$result, "Page", $$Page, {
		"title": "Projects",
		"current": "projects",
		"description": description,
		"data-astro-cid-3rkrlumz": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<h1 class="visually-hidden" data-astro-cid-3rkrlumz>Projects</h1><div class="index grid" data-astro-cid-3rkrlumz><section class="list subgrid span-4 start-1" data-astro-cid-3rkrlumz><h2 class="t-caption ink-top label"${addAttribute(`margin-left: -${labelInk("Projects")}px`, "style")} data-astro-cid-3rkrlumz>Projects</h2><ul class="rows" data-astro-cid-3rkrlumz>${projects.map((s) => renderTemplate`<li class="row"${addAttribute(s.slug, "data-series")} data-astro-cid-3rkrlumz><span class="t-caption year"${addAttribute(`margin-left: -${s.yearInk}px`, "style")} data-astro-cid-3rkrlumz>${s.years}</span>${s.cover ? renderTemplate`<a class="u t-title title"${addAttribute(s.href, "href")}${addAttribute(`margin-left: -${s.titleInk}px; --ul-l: ${s.titleInk}px; --ul-r: ${s.titleInkRight}px`, "style")} data-astro-cid-3rkrlumz>${s.title}</a>` : renderTemplate`<span class="t-title title"${addAttribute(`margin-left: -${s.titleInk}px`, "style")} data-astro-cid-3rkrlumz>${s.title}</span>`}</li>`)}</ul></section><section class="list subgrid span-4 start-5" data-astro-cid-3rkrlumz><h2 class="t-caption ink-top label"${addAttribute(`margin-left: -${labelInk("Archive")}px`, "style")} data-astro-cid-3rkrlumz>Archive</h2><ul class="rows" data-astro-cid-3rkrlumz>${archive.map((s) => renderTemplate`<li class="row"${addAttribute(s.slug, "data-series")} data-astro-cid-3rkrlumz><span class="t-caption year"${addAttribute(`margin-left: -${s.yearInk}px`, "style")} data-astro-cid-3rkrlumz>${s.years}</span>${s.cover ? renderTemplate`<a class="u t-title title"${addAttribute(s.href, "href")}${addAttribute(`margin-left: -${s.titleInk}px; --ul-l: ${s.titleInk}px; --ul-r: ${s.titleInkRight}px`, "style")} data-astro-cid-3rkrlumz>${s.title}</a>` : renderTemplate`<span class="t-title title"${addAttribute(`margin-left: -${s.titleInk}px`, "style")} data-astro-cid-3rkrlumz>${s.title}</span>`}</li>`)}</ul></section><div class="previews span-4 start-9" aria-hidden="true" data-astro-cid-3rkrlumz>${previewable.map((s, i) => renderTemplate`<figure class="preview"${addAttribute(s.slug, "data-preview")}${addAttribute(i === 0 ? "" : void 0, "data-first")} data-astro-cid-3rkrlumz><div${addAttribute(`plate plate-${previewSpan(s.cover)}`, "class")} data-astro-cid-3rkrlumz>${renderComponent($$result, "Frame", $$Frame, {
		"file": s.cover.file,
		"width": s.cover.width,
		"height": s.cover.height,
		"alt": null,
		"span": previewSpan(s.cover),
		"spans": { S: previewSpan(s.cover) },
		"data-astro-cid-3rkrlumz": true
	})}</div><figcaption class="t-caption caption" data-astro-cid-3rkrlumz><span class="where" data-astro-cid-3rkrlumz>${s.captionText}</span><span class="what" data-astro-cid-3rkrlumz>${s.title}</span></figcaption></figure>`)}</div></div>` })}${renderScript($$result, "/home/user/penko-skumov/src/pages/projects.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/penko-skumov/src/pages/projects.astro", void 0);
var $$file = "/home/user/penko-skumov/src/pages/projects.astro";
var $$url = "/projects/";
// \0virtual:astro:page:src/pages/projects@_@astro
var page = () => projects_exports;
export { page };
