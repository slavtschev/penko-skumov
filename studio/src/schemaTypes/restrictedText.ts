import {defineArrayMember, defineType} from 'sanity'

/**
 * A line of text that may carry a link, and nothing else.
 *
 * The design has no rich text: no bold, no italic, no headings, no lists.
 * The only formatting anywhere on the site is the anchor inside an About
 * entry -- "Co-founder of [photo group Naos]" -- which the page renders
 * as restricted HTML. So this is Portable Text with every decorator and
 * style removed and one annotation left standing.
 *
 * The Astro loader turns it back into the same `<a href>`-only HTML the
 * pages already expect, so nothing downstream changes.
 */
export const restrictedText = defineType({
  name: 'restrictedText',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
      styles: [{title: 'Normal', value: 'normal'}],
      lists: [],
      marks: {
        decorators: [],
        annotations: [
          {
            name: 'link',
            type: 'object',
            fields: [
              {
                name: 'href',
                type: 'url',
                validation: (rule) =>
                  rule.required().uri({scheme: ['http', 'https', 'mailto']}),
              },
            ],
          },
        ],
      },
    }),
  ],
})
