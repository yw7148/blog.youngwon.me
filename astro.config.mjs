// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// Node-only build configuration; the app tsconfig intentionally omits Node globals.
// @ts-expect-error process is available in the Node build runtime.
const assetBase = process.env.ASSET_RELEASE_BASE;

// https://astro.build/config
export default defineConfig({
  site: 'https://blog.youngwon.me',
  output: 'server',
  ...(assetBase ? { build: { assetsPrefix: assetBase } } : {}),
  adapter: vercel(),
  markdown: {
    syntaxHighlight: 'shiki',
    shikiConfig: {
      theme: 'github-dark',
    },
  },
});
