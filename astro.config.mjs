import { defineConfig } from 'astro/config';
import wixPages from '@wix/astro-pages';

// Local dev and the Pages build work without any Wix project, login or CLI.
export default defineConfig({
  base: process.env.MPBC_BASE_PATH || '/',
  output: 'static',
  // This integration reads the local Astro files and generates /_wix/pages.json.
  integrations: [wixPages()],
  build: { format: 'file' },
  devToolbar: { enabled: false },
});
