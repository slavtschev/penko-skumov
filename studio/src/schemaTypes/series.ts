import {StackIcon} from '@sanity/icons/Stack'
import {defineField, defineType} from 'sanity'

/**
 * A series: Days at Sea, Vertical Summer, and the nine others.
 *
 * A field the site has no answer for stays empty rather than invented --
 * that is the import's rule and it holds here. Several series have never
 * had an epigraph or a statement, and the pages are built to carry that.
 */
export const series = defineType({
  name: 'series',
  type: 'document',
  icon: StackIcon,
  groups: [
    {name: 'name', title: 'Name', default: true},
    {name: 'text', title: 'Text'},
    {name: 'site', title: 'Site'},
  ],
  fields: [
    defineField({
      name: 'title',
      group: 'name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      group: 'name',
      description: 'Its address: /projects/<slug>/. Changing it breaks existing links.',
      type: 'slug',
      options: {source: 'title', maxLength: 96},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'years',
      group: 'name',
      description:
        'As it is set on the page: "2018 – 2020" with an en dash, and an open range ends in one: "2018 –".',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'group',
      group: 'site',
      description: 'Which of the two lists on Projects it belongs to.',
      type: 'string',
      options: {
        list: [
          {title: 'Projects', value: 'projects'},
          {title: 'Archive', value: 'archive'},
        ],
        layout: 'radio',
      },
      initialValue: 'projects',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      group: 'site',
      description: 'Its place in that list, counting from 1.',
      type: 'number',
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: 'place',
      group: 'name',
      description: 'Where the series was photographed: "Pomorie, Bulgaria".',
      type: 'string',
    }),
    defineField({
      name: 'epigraph',
      group: 'text',
      description: 'The quotation above the statement, set grey. Leave empty if there is none.',
      type: 'text',
      rows: 3,
    }),
    defineField({
      name: 'epigraphSource',
      group: 'text',
      title: 'Epigraph source',
      description: 'Who said it: "T. S. Eliot, The Dry Salvages".',
      type: 'string',
    }),
    defineField({
      name: 'statement',
      group: 'text',
      description: 'Penko on the series. One paragraph per line; a blank line between them is not needed.',
      type: 'text',
      rows: 10,
    }),
    defineField({
      name: 'cover',
      group: 'site',
      description: 'The photograph the Projects list shows when the pointer is on this row.',
      type: 'reference',
      to: [{type: 'frame'}],
      options: {
        filter: ({document}) => ({
          filter: 'series._ref == $id',
          params: {id: (document._id as string).replace(/^drafts\./, '')},
        }),
      },
    }),
    defineField({
      name: 'legacyPage',
      group: 'site',
      title: 'Legacy page',
      description:
        'The .html this series lived at on the old site, so the redirect can be written. Leave it alone.',
      type: 'string',
      readOnly: true,
      hidden: ({value}) => value === undefined,
    }),
  ],
  orderings: [
    {
      title: 'The Projects list',
      name: 'siteOrder',
      by: [
        {field: 'group', direction: 'asc'},
        {field: 'order', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {title: 'title', years: 'years', group: 'group', media: 'cover.image'},
    prepare: ({title, years, group, media}) => ({
      title,
      subtitle: [years, group === 'archive' ? 'Archive' : null].filter(Boolean).join(' · '),
      media,
    }),
  },
})
