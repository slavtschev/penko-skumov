import type { APIRoute } from 'astro';
import { validatePreviewUrl } from '@sanity/preview-url-secret';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';
import { client } from '../lib/sanity';

/**
 * The way into draft mode.
 *
 * The Presentation tool calls this with a one-time secret it stored in
 * the dataset; validatePreviewUrl checks it against the dataset, so an
 * arbitrary visitor cannot turn drafts on by guessing the URL. Only then
 * does the cookie get set, and only then does a page fetch drafts.
 */
export const GET: APIRoute = async ({ request, cookies, redirect }) => {
  const token = process.env.SANITY_API_READ_TOKEN;
  if (!token) {
    return new Response('Preview is not configured: no SANITY_API_READ_TOKEN', { status: 500 });
  }

  const { isValid, redirectTo = '/', studioPreviewPerspective } = await validatePreviewUrl(
    client.withConfig({ token }),
    request.url,
  );

  if (!isValid) return new Response('Invalid preview secret', { status: 401 });

  /* Safari drops a third-party cookie that is not partitioned, and in
     the Presentation tool this route is loaded in a cross-site iframe.
     A top-level request stays unpartitioned so the disable route can
     still clear it. */
  const partitioned =
    request.headers.get('sec-fetch-dest') === 'iframe' &&
    request.headers.get('sec-fetch-site') === 'cross-site';

  cookies.set(perspectiveCookieName, studioPreviewPerspective ?? 'drafts', {
    httpOnly: false,
    sameSite: 'none',
    secure: true,
    path: '/',
    partitioned,
  });

  return redirect(redirectTo, 307);
};
