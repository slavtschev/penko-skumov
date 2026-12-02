import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {projectId: 'xyyvo3kw', dataset: 'production'},
  /* penkoskumov.sanity.studio, once someone runs `npx sanity deploy` */
  studioHost: 'penkoskumov',

  vite: (config) => ({
    ...config,
    resolve: {
      ...config.resolve,
      /*
        Off, because the Studio sits inside the Astro project and the
        bundler would otherwise walk up, find the site's tsconfig.json
        and try to resolve its `extends: astro/tsconfigs/strict` -- which
        only works if the site's own node_modules happen to be installed.
        On a fresh clone where only studio/ was installed, the build dies
        with "Tsconfig not found astro/tsconfigs/strict". The Studio uses
        no path aliases, so there is nothing to lose.
      */
      tsconfigPaths: false,
    },
  }),
})
