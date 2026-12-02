import type {StructureResolver} from 'sanity/structure'

/**
 * What Penko sees down the left of the Studio.
 *
 * The three pages that exist once each come first and open straight into
 * their document; then the series and the photographs. Nothing else: the
 * design, the grid and the slideshow's timing are not content.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Penko Skumov')
    .items([
      S.listItem().singleton('home'),
      S.listItem().singleton('about'),
      S.listItem().singleton('contact'),
      S.divider(),
      S.documentTypeListItem('series').title('Series'),
      S.documentTypeListItem('frame').title('Photographs'),
      S.divider(),
      S.listItem()
        .title('Photographs with no alt text')
        .child(
          S.documentList()
            .title('No alt text')
            .filter('_type == "frame" && !defined(alt)')
            .defaultOrdering([
              {field: 'series.title', direction: 'asc'},
              {field: 'order', direction: 'asc'},
            ]),
        ),
      S.listItem()
        .title('Photographs with no place or year')
        .child(
          S.documentList()
            .title('No place or year')
            .filter('_type == "frame" && (!defined(place) || !defined(year))')
            .defaultOrdering([
              {field: 'series.title', direction: 'asc'},
              {field: 'order', direction: 'asc'},
            ]),
        ),
    ])
