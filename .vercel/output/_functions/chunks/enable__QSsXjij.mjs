import { t as __exportAll } from "./rolldown-runtime_D8jQpDG7.mjs";
import { t as client } from "./sanity_CZN0B7Sv.mjs";
import { perspectiveCookieName } from "@sanity/preview-url-secret/constants";
import { validatePreviewUrl } from "@sanity/preview-url-secret";
// src/preview/enable.ts
var enable_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
/**
* The way into draft mode.
*
* The Presentation tool calls this with a one-time secret it stored in
* the dataset; validatePreviewUrl checks it against the dataset, so an
* arbitrary visitor cannot turn drafts on by guessing the URL. Only then
* does the cookie get set, and only then does a page fetch drafts.
*/
var GET = async ({ request, cookies, redirect }) => {
	const token = process.env.SANITY_API_READ_TOKEN;
	if (!token) return new Response("Preview is not configured: no SANITY_API_READ_TOKEN", { status: 500 });
	const { isValid, redirectTo = "/", studioPreviewPerspective } = await validatePreviewUrl(client.withConfig({ token }), request.url);
	if (!isValid) return new Response("Invalid preview secret", { status: 401 });
	const partitioned = request.headers.get("sec-fetch-dest") === "iframe" && request.headers.get("sec-fetch-site") === "cross-site";
	cookies.set(perspectiveCookieName, studioPreviewPerspective ?? "drafts", {
		httpOnly: false,
		sameSite: "none",
		secure: true,
		path: "/",
		partitioned
	});
	return redirect(redirectTo, 307);
};
// \0virtual:astro:page:src/preview/enable@_@ts
var page = () => enable_exports;
export { page };
