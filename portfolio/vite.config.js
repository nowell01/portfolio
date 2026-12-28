import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const page = (path) => fileURLToPath(new URL(path, import.meta.url));

/*
  The page entry script renders the whole page, so it carries
  blocking="render": the browser holds the first paint (and the incoming
  view-transition snapshot) until it has run. Vite drops the attribute when
  it rewrites the tag for the build; this puts it back.
*/
const renderBlockingEntry = {
  name: 'render-blocking-entry',
  transformIndexHtml: {
    order: 'post',
    handler: (html) =>
      html.replace(/<script type="module" crossorigin src="([^"]+)"><\/script>/, (tag) =>
        tag.replace('></script>', ' blocking="render"></script>'),
      ),
  },
};

/*
  A multi-page build: every project has its own HTML page, so each one is a
  real URL that a static host (Vercel) serves as-is, with no router and no
  rewrite rules. Pages are linked with plain <a> tags and animated with
  cross-document view transitions.
*/
export default defineConfig({
  plugins: [react(), renderBlockingEntry],
  css: {
    modules: {
      localsConvention: 'camelCaseOnly',
    },
  },
  build: {
    rolldownOptions: {
      input: {
        home: page('./index.html'),
        cryptoscan: page('./projects/cryptoscan/index.html'),
        todo: page('./projects/todo-app/index.html'),
        snow: page('./projects/snow-removal/index.html'),
        music: page('./projects/mvc-music/index.html'),
      },
    },
  },
});
