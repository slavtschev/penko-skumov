/**
 * Portable Text to the restricted HTML the About page renders.
 *
 * The design has no rich text: the only formatting anywhere on the site
 * is an anchor inside an About entry. The Studio's `restrictedText` type
 * allows exactly that and nothing else, and this turns it back into the
 * `<a href>`-only HTML the page has always been given, so the page does
 * not change. Anything that is not a link is escaped.
 */
interface Span {
  _type: string;
  _key?: string;
  text?: string;
  marks?: string[];
}
interface MarkDef {
  _key: string;
  _type: string;
  href?: string;
}
export interface Block {
  _type: string;
  children?: Span[];
  markDefs?: MarkDef[];
}

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function toHtml(blocks: Block[] | null | undefined): string {
  if (!blocks?.length) return '';

  return blocks
    .filter((block) => block._type === 'block')
    .map((block) => {
      const links = new Map((block.markDefs ?? []).map((d) => [d._key, d]));

      return (block.children ?? [])
        .map((span) => {
          const text = escape(span.text ?? '');
          const mark = (span.marks ?? []).find((m) => links.has(m));
          const href = mark ? links.get(mark)?.href : undefined;
          return href ? `<a class="ul" href="${escape(href)}">${text}</a>` : text;
        })
        .join('');
    })
    .join(' ');
}
