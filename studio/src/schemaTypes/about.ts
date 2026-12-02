import {UserIcon} from '@sanity/icons/User'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * About: the portrait, the biography, the quotation, and the three lists.
 *
 * Exhibitions and publications are kept flat -- one row, one year, one
 * entry -- rather than nested by year, because a flat array is what an
 * editor can actually drag. The page prints a year once per run of the
 * same year, and the loader groups them back on the way out.
 */
export const about = defineType({
  name: 'about',
  type: 'document',
  icon: UserIcon,
  groups: [
    {name: 'top', title: 'Portrait and text', default: true},
    {name: 'lists', title: 'The lists'},
  ],
  fields: [
    defineField({
      name: 'portrait',
      group: 'top',
      type: 'image',
      options: {hotspot: false},
    }),
    defineField({
      name: 'portraitLegacyFile',
      group: 'top',
      title: 'Portrait, legacy file name',
      description: 'What it is called on the old site. The bridge until the original is uploaded above.',
      type: 'string',
      readOnly: true,
      hidden: ({value}) => value === undefined,
    }),
    defineField({
      name: 'portraitCredit',
      group: 'top',
      title: 'Portrait credit',
      description: 'Who took it. Not shown anywhere yet; Penko has to say.',
      type: 'string',
    }),
    defineField({
      name: 'bio',
      group: 'top',
      title: 'Biography',
      description: 'One paragraph per line.',
      type: 'text',
      rows: 12,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'affiliations',
      group: 'lists',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'affiliation',
          fields: [
            defineField({
              name: 'years',
              description: '"1999 – 2013", or "2019 –" where it still runs.',
              type: 'string',
            }),
            defineField({
              name: 'entry',
              type: 'restrictedText',
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {years: 'years', entry: 'entry'},
            prepare: ({years, entry}) => ({
              title: entry?.[0]?.children?.map((c: {text?: string}) => c.text).join('') ?? '',
              subtitle: years,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'exhibitions',
      group: 'lists',
      title: 'Exhibitions and awards',
      description: 'Oldest first. Leave the year empty to carry the one above down.',
      type: 'array',
      of: [{type: 'datedEntry'}],
    }),
    defineField({
      name: 'publications',
      group: 'lists',
      description: 'Oldest first. Leave the year empty to carry the one above down.',
      type: 'array',
      of: [{type: 'datedEntry'}],
    }),
  ],
  preview: {prepare: () => ({title: 'About'})},
})

/** A year and a line, which is every row of the two long lists. */
export const datedEntry = defineType({
  name: 'datedEntry',
  type: 'object',
  fields: [
    defineField({
      name: 'year',
      description: 'Empty repeats the year above, which is how the page sets a run.',
      type: 'string',
    }),
    defineField({
      name: 'entry',
      type: 'restrictedText',
      validation: (rule) => rule.required(),
    }),
  ],
  preview: {
    select: {year: 'year', entry: 'entry'},
    prepare: ({year, entry}) => ({
      title: entry?.[0]?.children?.map((c: {text?: string}) => c.text).join('') ?? '',
      subtitle: year || '—',
    }),
  },
})
