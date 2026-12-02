import {EnvelopeIcon} from '@sanity/icons/Envelope'
import {HomeIcon} from '@sanity/icons/Home'
import {UserIcon} from '@sanity/icons/User'
import {visionTool} from '@sanity/vision'
import {defineConfig, defineSingleton} from 'sanity'
import {structureTool} from 'sanity/structure'

import {schemaTypes} from './src/schemaTypes'
import {structure} from './src/structure'

export default defineConfig({
  name: 'default',
  title: 'Penko Skumov',

  projectId: 'xyyvo3kw',
  dataset: 'production',

  plugins: [structureTool({structure}), visionTool()],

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
