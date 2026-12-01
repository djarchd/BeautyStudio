import { defineConfig, type Plugin } from 'vite';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const base = '/BeautyStudio/';
const basePath = base.slice(0, -1);

function githubPagesPaths(): Plugin {
  return {
    name: 'github-pages-paths',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('/src/') || !id.endsWith('.ts')) return null;

      // Runtime route checks need the path relative to the project deployment base.
      // Parentheses preserve the original expression's precedence at each use site.
      const normalizedPathname =
        `(window.location.pathname === '${basePath}' ? '/' : ` +
        `window.location.pathname.startsWith('${base}') ` +
        `? window.location.pathname.slice('${basePath}'.length) ` +
        ': window.location.pathname)';
      let transformed = code.replaceAll('window.location.pathname', normalizedPathname);

      // These URLs are data inside runtime-generated HTML, so Vite cannot rewrite
      // them as it does HTML entry-point, CSS-import, and JS-entry URLs.
      transformed = transformed
        .replace(/(href=["'])\/(?!\/)/g, `$1${base}`)
        .replace(/(src=["'])\/images\//g, `$1${base}images/`)
        .replace(/(["'`])\/images\//g, `$1${base}images/`)
        .replace(/window\.location\.assign\((["'])\/(?!\/)/g, `window.location.assign($1${base}`)
        .replace(/(href:\s*["'])\/(?!\/)/g, `$1${base}`);

      return transformed === code ? null : transformed;
    },
    renderChunk(code) {
      // Interpolated nav/legal links are created at runtime and may still start
      // at the origin root. Keep them within the GitHub Pages project path.
      const navigationFix = `\n;document.addEventListener('click',event=>{const link=event.target instanceof Element?event.target.closest('a[href]'):null;if(!link)return;const url=new URL(link.href,window.location.href);if(url.origin!==window.location.origin||url.pathname.startsWith('${base}'))return;if(!url.pathname.startsWith('/'))return;event.preventDefault();window.location.assign('${base}'.replace(/\\/$/,'')+url.pathname+url.search+url.hash)},true);\n`;
      return { code: code + navigationFix, map: null };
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
