import {HomeIcon} from '@sanity/icons/Home'
import {ImageIcon} from '@sanity/icons/Image'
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
          icon: ImageIcon,
          description:
            'Either a photograph from a series, or one that lives only here -- seven of the thirteen do.',
          fields: [
            defineField({
              name: 'caption',
              description: 'What is set under it: "Sunny Beach, Bulgaria, 2020".',
              type: 'string',
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'frame',
              description: 'The photograph, where it belongs to a series.',
              type: 'reference',
              to: [{type: 'frame'}],
            }),
            defineField({
              name: 'image',
              description: 'The photograph, where it belongs to no series and lives only on the Home.',
              type: 'image',
              options: {hotspot: false},
            }),
            defineField({
              name: 'legacyFile',
              title: 'Legacy file name',
              description: 'What it is called on the old site. The bridge until the original is uploaded.',
              type: 'string',
              readOnly: true,
              hidden: ({value}) => value === undefined,
            }),
            defineField({
              name: 'series',
              description: 'The series link set beside the caption, where there is one.',
              type: 'reference',
              to: [{type: 'series'}],
            }),
          ],
          validation: (rule) =>
            rule.custom((slide?: {frame?: unknown; image?: unknown; legacyFile?: unknown}) =>
              slide?.frame || slide?.image || slide?.legacyFile
                ? true
                : 'Name a photograph: either one from a series, or upload one.',
            ),
          preview: {
            select: {
              caption: 'caption',
              media: 'image',
              frameMedia: 'frame.image',
              series: 'series.title',
            },
            prepare: ({caption, media, frameMedia, series}) => ({
              title: caption,
              subtitle: series,
              media: media ?? frameMedia,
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
