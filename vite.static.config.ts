import { cpSync, existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';

const path = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// files from public/ the static site needs; the rest of public/ belongs to Laravel
const assets = [
    'images',
    'cv.pdf',
    'favicon.svg',
    'favicon.ico',
    'apple-touch-icon.png',
    'og-image.png',
    'robots.txt',
];

// written by scripts/static-data.mjs; empty contact and no activity when it is missing
const siteFile = path('./resources/data/site.json');
const site = existsSync(siteFile)
    ? readFileSync(siteFile, 'utf8')
    : JSON.stringify({
          contact: { whatsapp: null, email: null },
          contributions: null,
      });

// Builds the home page as a plain static site into dist/, no PHP needed.
// Run `npm run build:static` (it writes the data file first).
export default defineConfig({
    root: path('./resources/static'),
    publicDir: false,
    define: { __SITE__: site },
    resolve: {
        alias: { '@': path('./resources/js') },
    },
    build: {
        outDir: path('./dist'),
        emptyOutDir: true,
    },
    plugins: [
        react(),
        babel({ presets: [reactCompilerPreset()] }),
        tailwindcss(),
        {
            name: 'copy-public-assets',
            closeBundle() {
                cpSync(
                    path('./resources/static/_headers'),
                    path('./dist/_headers'),
                );
                for (const a of assets) {
                    cpSync(path(`./public/${a}`), path(`./dist/${a}`), {
                        recursive: true,
                    });
                }
            },
        },
    ],
});
