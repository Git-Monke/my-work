// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import cloudflare from '@astrojs/cloudflare';
import pagefind from "astro-pagefind";

export default defineConfig({
 markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
  },
  output: "static",
  adapter: cloudflare(),
  integrations: [pagefind({
    build: { format: 'directory' },
    dev: { serve: true }
  })],
});
