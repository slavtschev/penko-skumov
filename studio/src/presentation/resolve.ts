import {defineLocations} from 'sanity/presentation'
import type {PresentationPluginOptions} from 'sanity/presentation'

/**
 * Where each document shows up on the site.
 *
 * The Presentation tool uses this twice: to point the iframe at the right
 * page when an editor selects a document, and to put a "used on" badge on
 * the document itself. The paths here have to match the real routes in
 * src/pages/ -- see URLs and redirects in CLAUDE.md.
 */
export const resolve: PresentationPluginOptions['resolve'] = {
  locations: {
    series: defineLocations({
      select: {title: 'title', slug: 'slug.current'},
      resolve: (doc) => ({
        locations: [
          {title: doc?.title || 'Untitled', href: `/projects/${doc?.slug}/`},
          {title: 'Projects', href: '/projects/'},
        ],
      }),
    }),

    /* A photograph is its own page in the viewer, and it may also be the
       series' cover on Projects or a slide on the Home. Only the viewer
       is addressable from the frame alone. */
    frame: defineLocations({
      select: {order: 'order', series: 'series.title', slug: 'series.slug.current'},
      resolve: (doc) =>
        doc?.slug && doc?.order
          ? {
              locations: [
                {
                  title: `${doc.series} ${String(doc.order).padStart(2, '0')}`,
                  href: `/projects/${doc.slug}/${doc.order}/`,
                },
                {title: doc.series || 'The series', href: `/projects/${doc.slug}/`},
              ],
            }
          : {locations: []},
    }),

    home: defineLocations({
      select: {},
      resolve: () => ({locations: [{title: 'Home', href: '/'}]}),
    }),

    about: defineLocations({
      select: {},
      resolve: () => ({locations: [{title: 'About', href: '/about/'}]}),
    }),

    contact: defineLocations({
      select: {},
      resolve: () => ({locations: [{title: 'Contact', href: '/contact/'}]}),
    }),
  },
}
