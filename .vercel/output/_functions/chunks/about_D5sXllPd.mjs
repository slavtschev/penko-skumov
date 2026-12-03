import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, d as renderTemplate, f as maybeRenderHead, t as defineStyleVars, x as unescapeHTML, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { n as draftOptions, o as getHome, r as getAbout, t as $$Frame } from "./Frame_C7mTZ3eB.mjs";
import { c as capTop, l as descent, n as firstSentence, s as capGapAfterBaseline, t as $$Page, u as inkLeft } from "./Page_D5h9KODF.mjs";
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
createAstro("http://localhost:4321");
var $$About = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$About;
	const draft = draftOptions(Astro.cookies);
	const about = (await getAbout(draft)).data;
	const quotation = (await getHome(draft)).data.quotation;
	const TITLE = "About";
	const sections = [
		{
			label: "Affiliations",
			rows: about.affiliations.map((a) => ({
				year: a.years,
				html: a.html
			}))
		},
		{
			label: "Exhibitions and awards",
			rows: []
		},
		{
			label: "Publications",
			rows: []
		}
	];
	const rowsOf = (groups) => groups.flatMap((g) => g.entries.map((html, i) => ({
		year: i === 0 ? g.year : "",
		html
	})));
	sections[1].rows = rowsOf(about.exhibitions);
	sections[2].rows = rowsOf(about.publications);
	const quoteGap = Math.ceil(168 - capTop("quote"));
	const titleGapXs = 85;
	const bandGapFirst = capGapAfterBaseline("quote", "ui", 144);
	const bandGap = capGapAfterBaseline("ui", "ui", 114);
	const bandGapFirstXs = capGapAfterBaseline("text", "label", 98);
	const bandGapXs = capGapAfterBaseline("ui", "label", 98);
	const $$definedVars = defineStyleVars([{
		quoteGap: `${quoteGap}px`,
		titleGapXs: `${titleGapXs}px`,
		bandGapFirst: `${bandGapFirst}px`,
		bandGap: `${bandGap}px`,
		bandGapFirstXs: `${bandGapFirstXs}px`,
		bandGapXs: `${bandGapXs}px`,
		textDescent: `${descent("text").toFixed(3)}px`
	}]);
	return renderTemplate`${renderComponent($$result, "Page", $$Page, {
		"title": TITLE,
		"current": "about",
		"description": firstSentence(about.bio[0] ?? null),
		"data-astro-cid-ta2fbyqs": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid head"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs><div class="portrait span-4 start-1"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs>${about.portrait && renderTemplate`${renderComponent($$result, "Frame", $$Frame, {
		"file": about.portrait.file,
		"width": about.portrait.width,
		"height": about.portrait.height,
		"alt": "Penko Skumov",
		"span": 4,
		"priority": true,
		"data-astro-cid-ta2fbyqs": true
	})}`}</div><div class="intro span-4 start-5"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs><h1 class="t-display ink-top"${addAttribute(`${`--ink-l: ${inkLeft(TITLE, "display")}px; --ink-l-xs: ${inkLeft(TITLE, "displayXs")}px`}; ${$$definedVars}`, "style")} data-astro-cid-ta2fbyqs>${TITLE}</h1><div class="bio"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs>${about.bio.map((p) => renderTemplate`<p class="t-text"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs>${p}</p>`)}</div></div></div><div class="grid"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs><blockquote class="quotation t-quote span-7 start-5"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs>${quotation}</blockquote></div>${sections.map((section) => renderTemplate`<section class="band grid"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs><h2 class="t-label label span-4 start-1"${addAttribute(`${`margin-left: -${inkLeft(section.label, "label")}px`}; ${$$definedVars}`, "style")} data-astro-cid-ta2fbyqs>${section.label}</h2><dl class="pairs subgrid span-8 start-5"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs>${section.rows.map((row) => renderTemplate`<div class="pair"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs><dt class="t-caption year"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs>${row.year}</dt><dd class="t-ui entry"${addAttribute($$definedVars, "style")} data-astro-cid-ta2fbyqs>${unescapeHTML(row.html)}</dd></div>`)}</dl></section>`)}` })}`;
}, "/home/user/penko-skumov/src/pages/about.astro", void 0);
var $$file = "/home/user/penko-skumov/src/pages/about.astro";
var $$url = "/about/";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };
