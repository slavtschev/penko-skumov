import {ImageIcon} from '@sanity/icons/Image'
import {defineField, defineType} from 'sanity'

/**
 * One photograph.
 *
 * Frames are documents rather than an array inside the series, because
 * the Home edit and a series' cover both point at individual frames and
 * you cannot reference an item inside an array.
 *
 * `order` is the frame's place in its series AND its address: the viewer
 * lives at /projects/<series>/<order>/. Reordering therefore changes
 * URLs. That is already true of the build today, and the handoff has not
 * settled whether a frame should carry its own slug instead -- until it
 * does, the number is typed rather than dragged.
 */
export const frame = defineType({
  name: 'frame',
  type: 'document',
  icon: ImageIcon,
  fields: [
    defineField({
      name: 'series',
      type: 'reference',
      to: [{type: 'series'}],
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      description: 'Its place in the series, and the number in its URL.',
      type: 'number',
      validation: (rule) => rule.required().integer().positive(),
    }),
    defineField({
      name: 'image',
      type: 'image',
      description:
        'The photograph itself. Never cropped: the site derives the frame from its own proportions.',
      options: {hotspot: false},
    }),
    defineField({
      name: 'legacyFile',
      title: 'Legacy file name',
      description:
        'What this photograph is called on the old site. The bridge until the original is uploaded above; leave it alone.',
      type: 'string',
      readOnly: true,
      hidden: ({value}) => value === undefined,
    }),
    defineField({
      name: 'place',
      description: 'Where it was taken: "Pomorie, Bulgaria". Shown in the caption.',
      type: 'string',
    }),
    defineField({
      name: 'year',
      description: 'The year it was taken: "2019". Shown in the caption.',
      type: 'string',
    }),
    defineField({
      name: 'alt',
      title: 'Alternative text',
      description:
        'Short and literal: what someone who cannot see it would need. Not a title, not a caption.',
      type: 'string',
      validation: (rule) => rule.max(125).warning('Keep it to a sentence.'),
    }),
  ],
  orderings: [
    {
      title: 'Series, then order',
      name: 'seriesOrder',
      by: [
        {field: 'series.title', direction: 'asc'},
        {field: 'order', direction: 'asc'},
      ],
    },
  ],
  preview: {
    select: {
      media: 'image',
      order: 'order',
      series: 'series.title',
      place: 'place',
      year: 'year',
      alt: 'alt',
      legacyFile: 'legacyFile',
    },
    prepare({media, order, series, place, year, alt, legacyFile}) {
      const caption = [place, year].filter(Boolean).join(', ')
      return {
        media,
        title: `${String(order ?? '?').padStart(2, '0')} · ${caption || legacyFile || 'No place or year yet'}`,
        subtitle: [series, alt ? null : 'no alt text'].filter(Boolean).join(' — '),
      }
    },
  },
})
