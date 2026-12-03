import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { a as renderComponent, d as renderTemplate, f as maybeRenderHead, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent } from "./compiler_CpqRzOfA.mjs";
import { t as $$Page, u as inkLeft } from "./Page_D5h9KODF.mjs";
// src/pages/404.astro
var _404_exports = /* @__PURE__ */ __exportAll({
	default: () => $$404,
	file: () => $$file,
	url: () => $$url
});
var $$404 = createComponent(($$result, $$props, $$slots) => {
	const TITLE = "Page not found";
	const SENTENCE = "The page you are looking for doesn’t exist or has been moved";
	const links = [{
		label: "Home",
		href: "/"
	}, {
		label: "Projects",
		href: "/projects/"
	}].map((l) => ({
		...l,
		ink: inkLeft(l.label, "ui")
	}));
	const titleInk = inkLeft(TITLE, "display");
	const titleInkXs = inkLeft(TITLE, "displayXs");
	const sentenceInk = inkLeft(SENTENCE, "text");
	return renderTemplate`${renderComponent($$result, "Page", $$Page, {
		"title": TITLE,
		"footer": true,
		"description": SENTENCE,
		"data-astro-cid-ibpinaeu": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="grid" data-astro-cid-ibpinaeu><h1 class="t-display ink-top span-4 start-1"${addAttribute(`--ink-l: ${titleInk}px; --ink-l-xs: ${titleInkXs}px`, "style")} data-astro-cid-ibpinaeu>${TITLE}</h1><div class="aside span-4 start-5" data-astro-cid-ibpinaeu><p class="t-text"${addAttribute(`margin-left: -${sentenceInk}px`, "style")} data-astro-cid-ibpinaeu>${SENTENCE}</p><ul class="links t-ui" data-astro-cid-ibpinaeu>${links.map((l) => renderTemplate`<li data-astro-cid-ibpinaeu><a class="u"${addAttribute(l.href, "href")}${addAttribute(`margin-left: -${l.ink}px; --ul-l: ${l.ink}px`, "style")} data-astro-cid-ibpinaeu>${l.label}</a></li>`)}</ul></div></div>` })}`;
}, "/home/user/penko-skumov/src/pages/404.astro", void 0);
var $$file = "/home/user/penko-skumov/src/pages/404.astro";
var $$url = "/404/";
// \0virtual:astro:page:src/pages/404@_@astro
var page = () => _404_exports;
export { page };
