import { defineConfig, type Plugin } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const base = '/BeautyStudio/';

function githubPagesPaths(): Plugin {
  return {
    name: 'github-pages-paths',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('/src/') || !id.endsWith('.ts')) return null;

      const basePath = base.slice(0, -1);
      let transformed = code.replaceAll(
        'window.location.pathname',
        `window.location.pathname.replace(/^${basePath}(?=\\/|$)/, '') || '/'`
      );

      // Prefix URLs emitted by the page templates and public-directory assets.
      transformed = transformed
        .replace(/(href=["'])\/(?!\/)/g, `$1${base}`)
        .replace(/(src=["'])\/images\//g, `$1${base}images/`)
        .replace(/(["'`])\/images\//g, `$1${base}images/`)
        .replace(/window\.location\.assign\((["'])\/(?!\/)/g, `window.location.assign($1${base}`);

      return transformed === code ? null : transformed;
    },
    generateBundle(_options, bundle) {
      const index = bundle['index.html'];
      if (index?.type === 'asset') {
        this.emitFile({
          type: 'asset',
          fileName: '404.html',
          source: index.source,
        });
      }
    },
  };
}

export default defineConfig({
  base,
  root: resolve(__dirname, 'src'),
  publicDir: resolve(__dirname, 'public'),
  plugins: [githubPagesPaths()],
  build: {
    outDir: resolve(__dirname, 'dist'),
    emptyOutDir: true,
    minify: 'esbuild',
    cssCodeSplit: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'src/index.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: true,
    headers: {
      'Cache-Control': 'no-cache',
    },
  },
  css: {
    postcss: resolve(__dirname, 'postcss.config.js'),
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
});
