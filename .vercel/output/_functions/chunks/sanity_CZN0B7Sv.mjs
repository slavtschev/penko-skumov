import { createClient } from "@sanity/client";
var client = createClient({
	projectId: "xyyvo3kw",
	dataset: "production",
	apiVersion: "2026-03-01",
	useCdn: false
});
async function load(query, params = {}, options = {}) {
	const drafts = Boolean(options.perspective && options.perspective !== "published");
	return client.fetch(query, params, {
		perspective: options.perspective ?? "published",
		stega: drafts,
		...drafts && options.token ? { token: options.token } : {}
	});
}
export { load as n, client as t };
