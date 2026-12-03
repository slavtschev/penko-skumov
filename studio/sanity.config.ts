import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'
import {UserIcon} from '@sanity/icons/User'
import {visionTool} from '@sanity/vision'
import {defineConfig, defineSingleton} from 'sanity'
import {presentationTool} from 'sanity/presentation'
import {structureTool} from 'sanity/structure'

import {schemaTypes} from './src/schemaTypes'
import {resolve} from './src/presentation/resolve'
import {structure} from './src/structure'

export default defineConfig({
  name: 'default',
  title: 'Penko Skumov',

  projectId: 'xyyvo3kw',
  dataset: 'production',

  plugins: [
    structureTool({structure}),
    /* The site in an iframe beside the content, with click-to-edit.
       The preview URL is the site's own address: localhost while both
       are running here, the deployed one in a deployed Studio. */
    presentationTool({
      resolve,
      previewUrl: {
        initial: process.env.SANITY_STUDIO_PREVIEW_URL || 'http://localhost:4321',
        /* the site is trailingSlash: 'always', so the route is too */
        previewMode: {enable: '/api/draft-mode/enable/'},
      },
    }),
    visionTool(),
  ],

  schema: {types: schemaTypes},

  document: {
    /* The three pages that exist once each. Registering them here keeps
       them out of the create menu, so there can only ever be one. */
    singletons: [
      defineSingleton({documentId: 'home', schemaType: 'home', title: 'Home', icon: HomeIcon}),
      defineSingleton({documentId: 'about', schemaType: 'about', title: 'About', icon: UserIcon}),
      defineSingleton({
        documentId: 'contact',
        schemaType: 'contact',
        title: 'Contact',
        icon: EnvelopeIcon,
      }),
    ],
  },
})
