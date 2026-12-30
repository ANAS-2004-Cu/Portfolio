import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The CSP is added to the built page only: the dev server needs inline scripts.
const csp = {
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

// `vite build --mode preview` adds the look switcher and leaves the CSP to the preview host.
export default defineConfig(({ mode }) => ({
  base: './',
  plugins: mode === 'preview' ? [react()] : [react(), csp],
}));
