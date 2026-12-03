import { a as renderComponent, c as renderSlot, d as renderTemplate, f as maybeRenderHead, m as createRenderInstruction, p as renderHead, x as unescapeHTML, y as addAttribute } from "./server_Bdo_Mxnt.mjs";
import { n as createComponent, t as createAstro } from "./compiler_CpqRzOfA.mjs";
import { stegaClean } from "@sanity/client/stega";
// node_modules/astro/dist/runtime/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
var satoshi_metrics_default = {
	family: "Satoshi",
	weights: {
		"400": {
			"unitsPerEm": 1e3,
			"ascent": 1010,
			"descent": 240,
			"lineGap": 100,
			"capHeight": 716,
			"xHeight": 484,
			"bearings": {
				"A": [14, 13],
				"B": [87, 43],
				"C": [43, 38],
				"D": [87, 43],
				"E": [87, 59],
				"F": [87, 34],
				"G": [43, 56],
				"H": [87, 88],
				"I": [87, 87],
				"J": [20, 82],
				"K": [87, 22],
				"L": [87, 21],
				"M": [87, 87],
				"N": [87, 88],
				"O": [43, 44],
				"P": [87, 29],
				"Q": [43, 44],
				"R": [87, 46],
				"S": [35, 42],
				"T": [12, 12],
				"U": [82, 82],
				"V": [10, 10],
				"W": [15, 15],
				"X": [14, 11],
				"Y": [10, 10],
				"Z": [41, 39],
				"a": [47, 66],
				"b": [72, 38],
				"c": [38, 33],
				"d": [38, 72],
				"e": [38, 38],
				"f": [18, 18],
				"g": [39, 72],
				"h": [72, 66],
				"i": [55, 55],
				"j": [-57, 55],
				"k": [75, 10],
				"l": [75, 75],
				"m": [72, 67],
				"n": [72, 66],
				"o": [38, 38],
				"p": [72, 38],
				"q": [38, 72],
				"r": [72, 20],
				"s": [31, 42],
				"t": [18, 18],
				"u": [66, 72],
				"v": [9, 9],
				"w": [14, 14],
				"x": [10, 10],
				"y": [9, 9],
				"z": [39, 39],
				"0": [55, 55],
				"1": [35, 84],
				"2": [45, 45],
				"3": [39, 44],
				"4": [40, 57],
				"5": [54, 41],
				"6": [46, 46],
				"7": [9, 8],
				"8": [51, 51],
				"9": [46, 46],
				" ": [0, 0],
				".": [68, 68],
				",": [68, 68],
				":": [78, 78],
				";": [78, 78],
				"!": [73, 73],
				"?": [34, 34],
				"'": [45.6, 45.6],
				"\"": [45.6, 45.6],
				"(": [52, 0],
				")": [0, 52],
				"[": [52, 5],
				"]": [5, 52],
				"/": [0, 0],
				"&": [46, 13],
				"@": [42, 42],
				"#": [47, 47],
				"%": [48, 48],
				"+": [80, 80],
				"*": [29, 29],
				"=": [80, 80],
				"_": [60, 60],
				"|": [127, 127],
				"<": [80, 80],
				">": [80, 80],
				"$": [35, 42],
				"©": [40, 40],
				"–": [66, 66],
				"—": [66, 66],
				"‘": [61, 61],
				"’": [61, 61],
				"“": [61, 61],
				"”": [61, 61],
				"…": [68, 69],
				"×": [104, 104],
				"·": [51, 51]
			}
		},
		"500": {
			"unitsPerEm": 1e3,
			"ascent": 1010,
			"descent": 240,
			"lineGap": 100,
			"capHeight": 723,
			"xHeight": 489,
			"bearings": {
				"A": [12, 12],
				"B": [84, 39],
				"C": [41, 36],
				"D": [84, 41],
				"E": [84, 58],
				"F": [84, 35],
				"G": [41, 56],
				"H": [84, 84],
				"I": [84, 85],
				"J": [20, 79],
				"K": [84, 18],
				"L": [84, 22],
				"M": [84, 84],
				"N": [84, 84],
				"O": [41, 41],
				"P": [84, 27],
				"Q": [41, 41],
				"R": [84, 43],
				"S": [32, 39],
				"T": [14, 15],
				"U": [79, 79],
				"V": [10, 10],
				"W": [15, 15],
				"X": [16, 14],
				"Y": [10, 10],
				"Z": [36, 36],
				"a": [44, 62],
				"b": [68, 36],
				"c": [36, 31],
				"d": [36, 68],
				"e": [36, 36],
				"f": [16, 16],
				"g": [37, 68],
				"h": [68, 62],
				"i": [52, 54],
				"j": [-56, 53],
				"k": [70, 9],
				"l": [70, 70],
				"m": [68, 62],
				"n": [68, 62],
				"o": [36, 36],
				"p": [68, 36],
				"q": [36, 68],
				"r": [68, 20],
				"s": [28, 36],
				"t": [16, 16],
				"u": [62, 68],
				"v": [8, 7],
				"w": [13, 13],
				"x": [10, 10],
				"y": [8, 7],
				"z": [38, 38],
				"0": [49, 49],
				"1": [35, 83],
				"2": [43, 41],
				"3": [30, 37],
				"4": [34, 48],
				"5": [48, 36],
				"6": [41, 41],
				"7": [8, 7],
				"8": [47, 46],
				"9": [41, 41],
				" ": [0, 0],
				".": [66, 67],
				",": [66, 67],
				":": [76, 77],
				";": [76, 77],
				"!": [75, 76],
				"?": [33, 33],
				"'": [51.2, 51.2],
				"\"": [51.2, 51.2],
				"(": [48, 0],
				")": [0, 48],
				"[": [59, 5],
				"]": [5, 59],
				"/": [0, 0],
				"&": [46, 13],
				"@": [44, 44],
				"#": [44, 45],
				"%": [42, 41],
				"+": [80, 80],
				"*": [27, 27],
				"=": [80, 80],
				"_": [60, 60],
				"|": [124, 124],
				"<": [80, 80],
				">": [80, 80],
				"$": [32, 39],
				"©": [40, 40],
				"–": [67, 67],
				"—": [67, 68],
				"‘": [62, 62],
				"’": [62, 62],
				"“": [62, 62],
				"”": [62, 62],
				"…": [66, 66],
				"×": [99, 99],
				"·": [54, 55]
			}
		}
	}
};
// src/lib/ink.ts
var styles = {
	display: {
		size: 56,
		line: 56,
		weight: 400,
		tracking: -.03,
		caps: false,
		underline: 1
	},
	displayXs: {
		size: 36,
		line: 40,
		weight: 400,
		tracking: -.02,
		caps: false,
		underline: 1
	},
	label: {
		size: 14,
		line: 20,
		weight: 500,
		tracking: .16,
		caps: true,
		underline: 1
	},
	name: {
		size: 14,
		line: 20,
		weight: 500,
		tracking: .16,
		caps: true,
		underline: 1
	},
	ui: {
		size: 14,
		line: 20,
		weight: 400,
		tracking: 0,
		caps: false,
		underline: 1
	},
	caption: {
		size: 12,
		line: 16,
		weight: 400,
		tracking: 0,
		caps: false,
		underline: -1
	},
	title: {
		size: 28,
		line: 32,
		weight: 500,
		tracking: -.01,
		caps: false,
		underline: 2
	},
	quote: {
		size: 28,
		line: 32,
		weight: 400,
		tracking: -.01,
		caps: false,
		underline: 2
	},
	text: {
		size: 18,
		line: 28,
		weight: 400,
		tracking: 0,
		caps: false,
		underline: 1
	}
};
var weightMetrics = (weight) => satoshi_metrics_default.weights[String(weight)];
/** Distance from the top of the line box down to the baseline, in px. */
function baseline(name) {
	const { size, line, weight } = styles[name];
	const m = weightMetrics(weight);
	return (line - (m.ascent + m.descent) / m.unitsPerEm * size) / 2 + m.ascent / m.unitsPerEm * size;
}
/** Distance from the top of the line box down to the cap-top, in px. */
function capTop(name) {
	const { size, weight } = styles[name];
	const m = weightMetrics(weight);
	return baseline(name) - m.capHeight / m.unitsPerEm * size;
}
/**
* Strip Content Source Map encoding before measuring.
*
* In draft mode every string from Sanity carries invisible characters
* that tell the Presentation tool which field it came from. They are
* appended, so inkRight -- which measures the LAST character of a string
* -- would otherwise take the side bearing of an invisible glyph and put
* every right-aligned line and every underline in the wrong place. A
* no-op on the published build, where there is no encoding.
*/
var clean = (text) => stegaClean(text) ?? "";
/** [left side bearing, right side bearing] in font units. */
var bearing = (char, weight) => {
	const pair = weightMetrics(weight).bearings[char];
	return pair && pair.length === 2 ? [pair[0], pair[1]] : [0, 0];
};
/**
* Whole pixels of empty space before the first glyph's ink. Shift a
* left-aligned string left by this much and its ink starts on the margin.
*
* Truncated, not rounded: that is what the boards do (Contact's 0.60px and
* Projects' 0.59px are both 0 there), and it keeps the ink a hair inside
* the margin rather than a hair outside it.
*/
function inkLeft(text, name) {
	const style = styles[name];
	const first = (style.caps ? clean(text).toUpperCase() : clean(text)).trimStart()[0];
	if (!first) return 0;
	const upem = weightMetrics(style.weight).unitsPerEm;
	return Math.floor(bearing(first, style.weight)[0] / upem * style.size);
}
/**
* Whole pixels of empty space after the last glyph's ink, letter-spacing
* included -- tracking is added after every character, the last one too.
* Shift a right-aligned string right by this much to set it on the margin.
*/
function inkRight(text, name) {
	const style = styles[name];
	const trimmed = (style.caps ? clean(text).toUpperCase() : clean(text)).trimEnd();
	const last = trimmed[trimmed.length - 1];
	if (!last) return 0;
	const upem = weightMetrics(style.weight).unitsPerEm;
	const side = bearing(last, style.weight)[1] / upem * style.size;
	return Math.floor(side + style.tracking * style.size);
}
/**
* The `:root` custom properties the stylesheet reads for vertical ink
* alignment, emitted from the metrics above so the CSS and the TypeScript
* cannot drift apart. Swapping the typeface regenerates both.
*/
function inkTokens() {
	const lines = Object.keys(styles).filter((n) => n !== "displayXs").flatMap((name) => [
		`--cap-${name}: ${capTop(name).toFixed(3)}px;`,
		`--base-${name}: ${baseline(name).toFixed(3)}px;`,
		`--cap-int-${name}: ${Math.floor(capTop(name))}px;`
	]);
	lines.push(`--caption-drop: ${Math.ceil(baseline("ui") - baseline("caption"))}px;`);
	const xs = [
		`--cap-display: ${capTop("displayXs").toFixed(3)}px;`,
		`--base-display: ${baseline("displayXs").toFixed(3)}px;`,
		`--cap-int-display: ${Math.floor(capTop("displayXs"))}px;`
	].join("");
	return `:root{${lines.join("")}}@media (max-width:767px){:root{${xs}}}`;
}
/** The space under the baseline inside the line box, in px. */
function descent(name) {
	return styles[name].line - baseline(name);
}
/**
* The gap to set between two stacked boxes so that `gap` separates the
* first's baseline from the second's cap-top -- which is how the Designs 5
* boards space a list from the heading of the next section.
*/
function capGapAfterBaseline(from, to, gap) {
	return Math.ceil(gap - descent(from) - capTop(to));
}
/**
* The `top` for a line box so that the cap-top lands on `capTarget`.
*
* Rounded up, which is what the boards do: the 28/32 menu words want a
* cap-top at 64 / 112 / 160 and sit at 58 / 106 / 154, not 57 / 105 / 153.
* Rounding up puts the ink on or a fraction below the line it is aligned
* to, never above it -- the same way inkLeft truncates so the ink falls a
* fraction inside the margin, never outside.
*
* Reproduces the boards: 28/32 title on 64 -> 58, 18/28 text on 64 -> 56,
* 12/16 caption on 64 -> 60.
*/
function boxTopForCap(name, capTarget) {
	return Math.ceil(capTarget - capTop(name));
}
/**
* The `top` for a line box whose cap ink is centred in a box `height` tall.
* The header is 64 and both the name and the nav sit at 22 on the boards.
*/
function inkCentreTop(name, height) {
	const { size, weight } = styles[name];
	const m = weightMetrics(weight);
	const capHeight = m.capHeight / m.unitsPerEm * size;
	return boxTopForCap(name, height / 2 - capHeight / 2);
}
// src/components/Footer.astro
createAstro("http://localhost:4321");
var $$Footer = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Footer;
	const { variant = "page" } = Astro.props;
	const left = `© ${(/* @__PURE__ */ new Date()).getFullYear()} Penko Skumov`;
	const right = "Web design Dimitar Slavchev";
	const leftInk = inkLeft(left, "caption");
	const rightInk = inkRight(right, "caption");
	return renderTemplate`${maybeRenderHead($$result)}<footer${addAttribute([
		"site-footer",
		"page",
		"t-caption",
		`at-${variant}`
	], "class:list")} data-astro-cid-jo6i4kqk><div class="lines" data-astro-cid-jo6i4kqk><span${addAttribute(`margin-left: -${leftInk}px`, "style")} data-astro-cid-jo6i4kqk>${left}</span><span${addAttribute(`margin-right: -${rightInk}px`, "style")} data-astro-cid-jo6i4kqk>${right}</span></div></footer>`;
}, "/home/user/penko-skumov/src/components/Footer.astro", void 0);
// src/lib/nav.ts
/** Projects, About, Contact -- the three words in the header and the sheet. */
var nav = [
	{
		key: "projects",
		label: "Projects",
		href: "/projects/"
	},
	{
		key: "about",
		label: "About",
		href: "/about/"
	},
	{
		key: "contact",
		label: "Contact",
		href: "/contact/"
	}
];
// src/components/Header.astro
createAstro("http://localhost:4321");
var $$Header = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Header;
	const { current } = Astro.props;
	const NAME = "Penko Skumov";
	const CLOSE = "Close";
	const nameTop = inkCentreTop("name", 64);
	const navTop = inkCentreTop("ui", 64);
	const nameInk = {
		l: inkLeft(NAME, "name"),
		r: inkRight(NAME, "name")
	};
	const closeInk = {
		l: inkLeft(CLOSE, "ui"),
		r: inkRight(CLOSE, "ui")
	};
	const navItems = nav.map((item) => ({
		...item,
		ink: {
			l: inkLeft(item.label, "ui"),
			r: inkRight(item.label, "ui")
		}
	}));
	const navInkRight = navItems[navItems.length - 1].ink.r;
	const menuItems = nav.map((item, i) => ({
		...item,
		top: boxTopForCap("title", 64 + i * 48),
		ink: {
			l: inkLeft(item.label, "title"),
			r: inkRight(item.label, "title")
		}
	}));
	const underline = (l, r) => `--ul-l: ${l}px; --ul-r: ${r}px`;
	const nameStyle = `top: ${nameTop}px; left: calc(var(--margin) - ${nameInk.l}px); ${underline(nameInk.l, nameInk.r)}`;
	return renderTemplate`${maybeRenderHead($$result)}<header class="site-header" data-astro-cid-nen7h5rs><a class="u t-name name" href="/"${addAttribute(nameStyle, "style")} data-astro-cid-nen7h5rs>${NAME}</a><nav class="nav t-ui" aria-label="Main"${addAttribute(`top: ${navTop}px; right: calc(var(--margin) - ${navInkRight}px)`, "style")} data-astro-cid-nen7h5rs>${navItems.map((item) => renderTemplate`<a class="u"${addAttribute(item.href, "href")}${addAttribute(current === item.key ? "page" : void 0, "aria-current")}${addAttribute(underline(item.ink.l, item.ink.r), "style")} data-astro-cid-nen7h5rs>${item.label}</a>`)}</nav><button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="menu" data-astro-cid-nen7h5rs><i data-astro-cid-nen7h5rs></i><i data-astro-cid-nen7h5rs></i><i data-astro-cid-nen7h5rs></i></button></header><div class="sheet" id="menu" hidden data-astro-cid-nen7h5rs><a class="u t-name name" href="/"${addAttribute(nameStyle, "style")} tabindex="-1" data-astro-cid-nen7h5rs>${NAME}</a><button class="close" type="button" aria-label="Close menu" data-astro-cid-nen7h5rs><span class="u t-ui"${addAttribute(`top: ${navTop - 8}px; right: calc(var(--margin) - ${closeInk.r}px); ${underline(closeInk.l, closeInk.r)}`, "style")} data-astro-cid-nen7h5rs>${CLOSE}</span></button><nav class="sheet-nav" aria-label="Main" data-astro-cid-nen7h5rs>${menuItems.map((item, i) => renderTemplate`<a class="u t-title"${addAttribute(item.href, "href")}${addAttribute(current === item.key ? "page" : void 0, "aria-current")}${addAttribute(`--i: ${i}; top: ${item.top}px; left: calc(var(--margin) - ${item.ink.l}px); ${underline(item.ink.l, item.ink.r)}`, "style")} data-astro-cid-nen7h5rs>${item.label}</a>`)}</nav>${renderSlot($$result, $$slots["sheet-footer"])}</div>${renderScript($$result, "/home/user/penko-skumov/src/components/Header.astro?astro&type=script&index=0&lang.ts")}`;
}, "/home/user/penko-skumov/src/components/Header.astro", void 0);
// src/lib/grid.ts
/** Widest first, which is the order a `sizes` list has to be read in. */
var TIERS = [
	{
		name: "XL",
		from: 1680,
		columns: 12,
		margin: 56,
		gutter: 24
	},
	{
		name: "L",
		from: 1280,
		columns: 12,
		margin: 40,
		gutter: 20
	},
	{
		name: "M",
		from: 1024,
		columns: 12,
		margin: 32,
		gutter: 16
	},
	{
		name: "S",
		from: 768,
		columns: 8,
		margin: 28,
		gutter: 16
	},
	{
		name: "XS",
		from: null,
		columns: 4,
		margin: 20,
		gutter: 12
	}
];
/** Narrowest first, which is the order CSS min-width queries have to be in. */
var ascending = [...TIERS].reverse();
/**
* How wide a module of `span` columns is at this tier, as a CSS length.
* A module is n columns plus the n-1 gutters between them, and a column is
* what is left of the viewport once the two margins and every gutter are
* taken out.
*/
function moduleWidth(tier, span) {
	const columns = Math.min(span, tier.columns);
	const fixed = 2 * tier.margin + (tier.columns - 1) * tier.gutter;
	const share = columns / tier.columns;
	const gutters = (columns - 1) * tier.gutter;
	return `calc((100vw - ${fixed}px) * ${+share.toFixed(6)} + ${gutters}px)`;
}
/**
* The `sizes` attribute for a frame that occupies `span` columns.
*
* Never `100vw`: at the L tier a nine-column plate is 1015px of a 1440px
* window, so `100vw` would have the browser fetch a file 40% wider than
* the frame can ever display.
*
* `spans` overrides the span at named tiers, for the modules the handoff
* reduces on the way down -- the Home plate is 9 columns but 7 at S.
*/
function sizesFor(span, spans = {}) {
	const parts = [];
	for (const tier of TIERS) {
		const width = moduleWidth(tier, spans[tier.name] ?? span);
		parts.push(tier.from === null ? width : `(min-width: ${tier.from}px) ${width}`);
	}
	return parts.join(", ");
}
/**
* The widths to render each photograph at. Capped at the source's own
* width -- upscaling a 1600px scan to 3200 adds bytes and no detail.
* The handoff asks for 640 to 3200; once Penko supplies originals of
* 2560px and wider, the upper rungs start being used with no change here.
*/
var WIDTH_LADDER = [
	640,
	960,
	1280,
	1600,
	2048,
	2560,
	3200
];
function widthsFor(sourceWidth) {
	const widths = WIDTH_LADDER.filter((w) => w <= sourceWidth);
	if (!widths.includes(sourceWidth)) widths.push(sourceWidth);
	return widths;
}
/** The tier tokens, emitted so the CSS and the `sizes` above cannot drift. */
function gridTokens() {
	const vars = (t) => `--cols:${t.columns};--margin:${t.margin}px;--gutter:${t.gutter}px;--grid-template:repeat(${t.columns},1fr);`;
	const base = ascending[0];
	return `:root{${vars(base)}}` + ascending.slice(1).map((t) => `@media (min-width:${t.from}px){:root{${vars(t)}}}`).join("");
}
// src/lib/site.ts
/**
* Where this build thinks it lives, and whether it may be indexed.
*
* The site is deployed to a test URL before the real domain, so the
* origin comes from the environment rather than being written in:
* SITE_URL if set, else Netlify's own URL, else localhost.
*
* Indexing is opt-in. A test deploy that gets crawled competes with the
* real site for the same words, so nothing is indexable until someone
* sets INDEXABLE=true -- which is the switch to throw when the real
* domain is connected, not before.
*/
var env = Object.assign({
	"ASSETS_PREFIX": void 0,
	"BASE_URL": "/",
	"DEV": false,
	"MODE": "production",
	"PROD": true,
	"SITE": "http://localhost:4321",
	"SSR": true
}, { _: "/opt/node22/bin/npx" });
var origin = (env.SITE_URL ?? env.URL ?? "http://localhost:4321").replace(/\/$/, "");
var indexable = env.INDEXABLE === "true";
/** An absolute URL for canonical, Open Graph and the sitemap. */
var absolute = (path) => new URL(path, origin + "/").href;
var SITE_NAME = "Penko Skumov";
/**
* The opening sentence of a piece of content, for a meta description.
* Nothing is written here that is not already on the page; where the
* content has no prose, the caller falls back to the plain facts.
*/
function firstSentence(text, limit = 155) {
	if (!text) return void 0;
	const flat = text.replace(/\s+/g, " ").trim();
	if (!flat) return void 0;
	const end = flat.search(/[.!?](\s|$)/);
	const sentence = end > 0 ? flat.slice(0, end + 1) : flat;
	return sentence.length > limit ? sentence.slice(0, limit - 1).trimEnd() + "…" : sentence;
}
// src/layouts/Page.astro
createAstro("http://localhost:4321");
var $$Page = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Page;
	const { title, current, footer = true, header = true, description } = Astro.props;
	const documentTitle = footer ? `${stegaClean(title)} \u2014 Penko Skumov` : stegaClean(title);
	const metaDescription = description ? stegaClean(description) : void 0;
	const canonical = absolute(Astro.url.pathname);
	const share = absolute("/og.jpg");
	return renderTemplate`<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${documentTitle}</title>${metaDescription && renderTemplate`<meta name="description"${addAttribute(metaDescription, "content")}>`}<link rel="canonical"${addAttribute(canonical, "href")}>${!indexable && renderTemplate`<meta name="robots" content="noindex, nofollow">`}<meta property="og:type" content="website"><meta property="og:site_name"${addAttribute(SITE_NAME, "content")}><meta property="og:title"${addAttribute(documentTitle, "content")}>${metaDescription && renderTemplate`<meta property="og:description"${addAttribute(metaDescription, "content")}>`}<meta property="og:url"${addAttribute(canonical, "content")}><meta property="og:image"${addAttribute(share, "content")}><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/Satoshi-Regular.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/Satoshi-Medium.woff2" as="font" type="font/woff2" crossorigin><style>${unescapeHTML(gridTokens() + inkTokens())}</style>${renderHead($$result)}</head><body>${header && renderTemplate`${renderComponent($$result, "Header", $$Header, { "current": current }, { "sheet-footer": ($$result) => renderTemplate`${renderComponent($$result, "Footer", $$Footer, {
		"slot": "sheet-footer",
		"variant": "sheet"
	})}` })}`}<main class="site-main page">${renderSlot($$result, $$slots["default"])}</main>${footer && renderTemplate`${renderComponent($$result, "Footer", $$Footer, {})}`}</body></html>`;
}, "/home/user/penko-skumov/src/layouts/Page.astro", void 0);
export { baseline as a, capTop as c, inkRight as d, styles as f, widthsFor as i, descent as l, firstSentence as n, boxTopForCap as o, renderScript as p, sizesFor as r, capGapAfterBaseline as s, $$Page as t, inkLeft as u };
