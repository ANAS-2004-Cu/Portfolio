import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

// The CSP is added to the built page only: the dev server needs inline scripts.
const csp: Plugin = {
  name: 'csp',
  apply: 'build',
  transformIndexHtml: () => [{
    tag: 'meta',
    attrs: {
      'http-equiv': 'Content-Security-Policy',
      content: "default-src 'self'; style-src 'self' 'unsafe-inline'; base-uri 'none'; form-action 'none'; object-src 'none'",
    },
    injectTo: 'head-prepend',
  }],
};

export default defineConfig({ base: './', plugins: [react(), csp] });
