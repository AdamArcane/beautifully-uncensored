import { defineConfig } from 'astro/config';
import site from './src/_data/site.json' with { type: 'json' };

export default defineConfig({
  site: site.url,
  outDir: './_site',
  trailingSlash: 'always',
});
