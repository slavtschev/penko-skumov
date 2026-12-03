import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, d as renderTemplate, f as maybeRenderHead, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { a as getFrames, i as getContact, n as draftOptions, s as getSeries, t as $$Frame } from "./Frame_C7mTZ3eB.mjs";
import { p as renderScript, t as $$Page, u as inkLeft } from "./Page_D5h9KODF.mjs";
// src/pages/contact.astro
var contact_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Contact,
	file: () => $$file,
	url: () => $$url
});
createAstro("http://localhost:4321");
var $$Contact = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Contact;
	const draft = draftOptions(Astro.cookies);
	const contact = (await getContact(draft)).data;
	const seriesEntries = await getSeries(draft);
	const frames = await getFrames(draft);
	const prints = contact.prints.map((print, i) => {
		const frame = frames.find((f) => f.id === print.frame)?.data;
		const series = frame ? seriesEntries.find((s) => s.data.slug === frame.series) : void 0;
		return {
			...print,
			n: i + 1,
			title: series?.data.title ?? "",
			href: series ? `/projects/${series.data.slug}/` : "/projects/",
			caption: [frame?.place ?? series?.data.place, frame?.year ?? series?.data.years].filter(Boolean).join(", "),
			frame,
			portrait: frame ? frame.width < frame.height : false
		};
	});
	prints[0];
	const rows = [
		{
			label: "Email",
			value: contact.email,
			href: contact.email ? `mailto:${contact.email}` : null
		},
		{
			label: "Instagram",
			value: contact.instagram ? `@${contact.instagram.replace(/\/$/, "").split("/").pop()}` : null,
			href: contact.instagram
		},
		{
			label: "Facebook",
			value: "Penko Skumov",
			href: contact.facebook
		},
		{
			label: "Phone",
			value: contact.phoneDisplay,
			href: contact.phone ? `tel:${contact.phone}` : null
		}
	].filter((r) => r.value && r.href);
	const titleInk = inkLeft(contact.title, "display");
	const titleInkXs = inkLeft(contact.title, "displayXs");
	const sentenceInk = contact.sentence ? inkLeft(contact.sentence, "text") : 0;
	return renderTemplate`${renderComponent($$result, "Page", $$Page, {
		"title": contact.title,
		"current": "contact",
		"description": contact.sentence ?? void 0,
		"data-astro-cid-6bfsojfh": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid" data-astro-cid-6bfsojfh><section class="wallside span-8 start-1" aria-label="Fine art prints" data-astro-cid-6bfsojfh><div class="wall" data-astro-cid-6bfsojfh>${prints.map((print, i) => print.frame ? renderTemplate`<figure class="print slide"${addAttribute(i, "data-slide")}${addAttribute(print.portrait ? "" : void 0, "data-portrait")} hidden data-astro-cid-6bfsojfh><a class="fr"${addAttribute(print.href, "href")}${addAttribute(`${print.caption}, ${print.title}`, "aria-label")} data-astro-cid-6bfsojfh><span class="mat" data-astro-cid-6bfsojfh><span class="ph" data-astro-cid-6bfsojfh>${renderComponent($$result, "Frame", $$Frame, {
		"file": print.frame.file,
		"width": print.frame.width,
		"height": print.frame.height,
		"alt": null,
		"span": 4,
		"priority": i === 0,
		"data-astro-cid-6bfsojfh": true
	})}</span></span></a><figcaption class="plaque t-caption" data-astro-cid-6bfsojfh><span class="size" data-astro-cid-6bfsojfh><span class="made" data-astro-cid-6bfsojfh>Fine art print, </span>${print.size}</span><span class="count" data-astro-cid-6bfsojfh>${`${String(print.n).padStart(2, "0")} / ${String(prints.length).padStart(2, "0")}`}</span></figcaption></figure>` : null)}<div class="progress" data-astro-cid-6bfsojfh></div></div><div class="wallcap t-caption" data-astro-cid-6bfsojfh>${prints.map((print, i) => renderTemplate`<span class="where"${addAttribute(i, "data-where")}${addAttribute(i !== 0, "hidden")} data-astro-cid-6bfsojfh>${print.caption}</span>`)}${prints.map((print, i) => renderTemplate`<a class="u what"${addAttribute(print.href, "href")}${addAttribute(i, "data-what")}${addAttribute(i !== 0, "hidden")} data-astro-cid-6bfsojfh>${print.title}</a>`)}</div></section><section class="details subgrid span-4 start-9" data-astro-cid-6bfsojfh><h1 class="t-display ink-top"${addAttribute(`--ink-l: ${titleInk}px; --ink-l-xs: ${titleInkXs}px`, "style")} data-astro-cid-6bfsojfh>${contact.title}</h1>${contact.sentence && renderTemplate`<p class="t-text sentence"${addAttribute(`margin-left: -${sentenceInk}px`, "style")} data-astro-cid-6bfsojfh>${contact.sentence}</p>`}<dl class="rows" data-astro-cid-6bfsojfh>${rows.map((r) => renderTemplate`<div class="row" data-astro-cid-6bfsojfh><dt class="t-caption label" data-astro-cid-6bfsojfh>${r.label}</dt><dd class="value" data-astro-cid-6bfsojfh><a class="u t-ui"${addAttribute(r.href, "href")}${addAttribute(`margin-left: -${inkLeft(r.value, "ui")}px; --ul-l: ${inkLeft(r.value, "ui")}px`, "style")} data-astro-cid-6bfsojfh>${r.value}</a></dd></div>`)}</dl></section></div>` })}${renderScript($$result, "/home/user/penko-skumov/src/pages/contact.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/penko-skumov/src/pages/contact.astro", void 0);
var $$file = "/home/user/penko-skumov/src/pages/contact.astro";
var $$url = "/contact/";
// \0virtual:astro:page:src/pages/contact@_@astro
var page = () => contact_exports;
export { page };
