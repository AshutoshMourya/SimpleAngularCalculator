
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://AshutoshMourya.github.io/calculator-app/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/calculator-app"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 516, hash: 'a83669991cd2ea6d6e35f5348dbe483594ac5026a15c3eb70605eca4143d798d', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 932, hash: '21fe25ad3d892d1ca75b2f6e6ff7ec1a88b3ddbdb1ff105b06339fe8dfa1f39d', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 3710, hash: 'cef44914187a31bdc0d2fbbaf285b9fed3b8048cc524cbc11d996fcef083d9b5', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-VGSOAUO2.css': {size: 442, hash: 'GXcf4/da39s', text: () => import('./assets-chunks/styles-VGSOAUO2_css.mjs').then(m => m.default)}
  },
};
