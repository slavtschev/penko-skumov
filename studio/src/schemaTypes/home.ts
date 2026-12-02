import {HomeIcon} from '@sanity/icons/Home'
import {defineArrayMember, defineField, defineType} from 'sanity'

/**
 * The Home: a quotation and the edit -- thirteen slides in a fixed order,
 * never shuffled, one of which is the quotation itself.
 *
 * A photograph slide is a reference to a frame and nothing else: its
 * caption is the frame's place and year, so there is one place to correct
 * it and the slideshow cannot disagree with the series page.
 */
export const home = defineType({
  name: 'home',
  type: 'document',
  icon: HomeIcon,
  fields: [
    defineField({
      name: 'quotation',
      description: 'Shown whole, as its own slide, and again on About.',
      type: 'text',
      rows: 8,
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'quotationSource',
      title: 'Quotation source',
      description: 'Who said it. Empty means it reads as Penko’s own words.',
      type: 'string',
    }),
    defineField({
      name: 'slides',
      description: 'The edit, in order. Drag to rearrange.',
      type: 'array',
      of: [
        defineArrayMember({
          name: 'photographSlide',
          title: 'Photograph',
          type: 'object',
          icon: HomeIcon,
          fields: [
            defineField({
              name: 'frame',
              type: 'reference',
              to: [{type: 'frame'}],
              validation: (rule) => rule.required(),
            }),
          ],
          preview: {
            select: {
              media: 'frame.image',
              place: 'frame.place',
              year: 'frame.year',
              series: 'frame.series.title',
              order: 'frame.order',
            },
            prepare: ({media, place, year, series, order}) => ({
              media,
              title: [place, year].filter(Boolean).join(', ') || `${series} ${order}`,
              subtitle: series,
            }),
          },
        }),
        defineArrayMember({
          name: 'quotationSlide',
          title: 'The quotation',
          type: 'object',
          fields: [
            defineField({
              name: 'note',
              type: 'string',
              readOnly: true,
              initialValue: 'The quotation above, held for 36 seconds.',
            }),
          ],
          preview: {prepare: () => ({title: 'The quotation'})},
        }),
      ],
      validation: (rule) => rule.required().min(1),
    }),
  ],
  preview: {prepare: () => ({title: 'Home'})},
})
