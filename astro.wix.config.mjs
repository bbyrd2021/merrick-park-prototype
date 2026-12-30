// Separate server target for the future Wix-managed project. Never loaded by npm run dev/build.
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import wix from '@wix/astro';
import wixPages from '@wix/astro-pages';
import wixHostingAdapter from '@wix/astro-wix-hosting-adapter';
import cacheWix from '@wix/astro-wix-hosting-adapter/cache';

export default defineConfig({
  output: 'server',
  trailingSlash: 'never',
  redirects: { '/index.html': '/', '/leadership.html': '/leadership' },
  adapter: wixHostingAdapter(),
  cache: { provider: cacheWix() },
  integrations: [
    wix({ htmlEmbeds: { skipStaticSeoTagsOnItemPages: true } }),
    wixPages(),
    react(),
  ],
  image: { domains: ['static.wixstatic.com'] },
  devToolbar: { enabled: false },
});
