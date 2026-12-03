import { stegaClean } from '@sanity/client/stega';

/**
 * A string with the editing metadata taken out.
 *
 * In draft mode every string from Sanity carries about 1,200 invisible
 * characters that tell the Studio which field it came from; that is what
 * makes click-to-edit work, and it belongs in text a reader sees. It does
 * not belong anywhere the string stops being prose:
 *
 *   - an attribute (alt, aria-label, title), which cannot be clicked to
 *     edit in the first place, and which a screen reader will read;
 *   - a URL (mailto:, tel:, an href), where the characters travel into
 *     the mail client or the dialler;
 *   - a measurement -- see ink.ts, which reads the first and last
 *     character of a string to place it on the page.
 *
 * Outside draft mode it returns the string unchanged, so it is safe to
 * use everywhere and costs nothing in the static build.
 */
export const plain = <T extends string | null | undefined>(value: T): T =>
  (value ? (stegaClean(value) as T) : value);
