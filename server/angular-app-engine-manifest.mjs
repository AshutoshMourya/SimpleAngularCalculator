
export default {
  basePath: 'https://AshutoshMourya.github.io/calculator-app',
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};
