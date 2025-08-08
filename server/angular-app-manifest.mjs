
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/calculator/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/calculator"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 480, hash: '4794de7057fdd043d21a2783ee1846257d1883175d693c8698b3937101ba13eb', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 896, hash: '5021e1fa0c97d1b0016a7baa962f07b83da5c8f0e89d74eb40406195539e02e2', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 3674, hash: '0d338c37ac0f8faf1cde4f47021ed4ca09b9454f97b6baf9f635c128a7c50e64', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-VGSOAUO2.css': {size: 442, hash: 'GXcf4/da39s', text: () => import('./assets-chunks/styles-VGSOAUO2_css.mjs').then(m => m.default)}
  },
};
