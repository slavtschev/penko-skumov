import type { APIRoute } from 'astro';
import { perspectiveCookieName } from '@sanity/preview-url-secret/constants';

/**
 * The way out.
 *
 * Both variants of the cookie are expired by hand: a partitioned cookie
 * is only cleared by an expiring cookie carrying the same attribute, and
 * cookies.delete() would send one Set-Cookie header, not two.
 */
export const GET: APIRoute = async () => {
  const expired = [`${perspectiveCookieName}=`, 'Path=/', 'Secure', 'SameSite=None', 'Max-Age=0'];

  const headers = new Headers();
  headers.append('Set-Cookie', expired.join('; '));
  headers.append('Set-Cookie', [...expired, 'Partitioned'].join('; '));
  headers.set('Location', '/');

  return new Response(null, { status: 307, headers });
};
