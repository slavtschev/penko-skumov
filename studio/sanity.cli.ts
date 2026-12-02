import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'xyyvo3kw', dataset: 'production'},
  /* penkoskumov.sanity.studio, once someone runs `npx sanity deploy` */
  studioHost: 'penkoskumov',
})
