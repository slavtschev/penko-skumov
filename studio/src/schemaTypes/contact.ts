import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {defineArrayMember, defineField, defineType} from 'sanity'

/** Contact: the wall of prints, the sentence, and the four ways to write. */
export const contact = defineType({
  name: 'contact',
  type: 'document',
  icon: EnvelopeIcon,
  fields: [
    defineField({name: 'title', type: 'string', validation: (rule) => rule.required()}),
    defineField({
      name: 'sentence',
      description: 'The line under the title.',
      type: 'text',
      rows: 3,
    }),
    defineField({name: 'email', type: 'string', validation: (rule) => rule.email()}),
    defineField({
      name: 'phone',
      description: 'As dialled, for the link: +359898958807.',
      type: 'string',
    }),
    defineField({
      name: 'phoneDisplay',
      title: 'Phone, as written',
      description: 'As it is set on the page: +359 89 8958807.',
      type: 'string',
    }),
    defineField({name: 'instagram', type: 'url'}),
    defineField({name: 'facebook', type: 'url'}),
    defineField({
      name: 'prints',
      description: 'The framed prints on the wall, in the order they come round.',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'print',
          fields: [
            defineField({
              name: 'frame',
              type: 'reference',
              to: [{type: 'frame'}],
              validation: (rule) => rule.required(),
            }),
            defineField({
              name: 'size',
              description: 'The printed size: "45 × 30 cm".',
              type: 'string',
            }),
            defineField({
              name: 'sizeConfirmed',
              title: 'Size confirmed',
              description: 'Off while the size is still the placeholder the board drew.',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: {
              media: 'frame.image',
              series: 'frame.series.title',
              size: 'size',
              confirmed: 'sizeConfirmed',
            },
            prepare: ({media, series, size, confirmed}) => ({
              media,
              title: series,
              subtitle: [size, confirmed ? null : 'placeholder'].filter(Boolean).join(' · '),
            }),
          },
        }),
      ],
    }),
  ],
  preview: {prepare: () => ({title: 'Contact'})},
})
