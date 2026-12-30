# Merrick Park Baptist Church

The homepage and leadership page run locally in Astro. The default build uses the church content in this repository. It requires no Wix login, site ID or environment file.

## Local preview

Use the Node version in `.nvmrc` (22.21.1). With nvm installed, run these commands from the repository root.

```sh
nvm use
npm ci --ignore-scripts
npm run dev
```

Open [the homepage](http://127.0.0.1:4321/) or [the leadership team](http://127.0.0.1:4321/leadership.html). Astro prints the actual port if 4321 is busy. To stop a background server, run `npx astro dev stop`.

- `npm run check` checks Astro and TypeScript.
- `npm test` builds into `dist/` and checks page discovery, adapter imports, links, assets, ministry groups and portraits.
- `npm run preview` serves the static output after a build.

## Where content lives

| File | Content |
| --- | --- |
| `src/data/church.ts` | Worship time, address, directions and contact links |
| `src/data/events.ts` | Upcoming events with ISO dates including a time zone. The list stays empty until a date is confirmed. |
| `src/data/leaders.ts` | Pastor, elders, ministers and portrait paths |
| `src/data/ministries.ts` | Ministry groups, descriptions, references and the Ministerial Staff link |
| `src/components/` | Page sections, shared navigation and footer |
| `public/assets/` | Photography, type and styles |

The history photo still uses the public image URL from the original site. The Spotify preview also needs internet access. The email form only displays a preview message. Local builds show the sample verse.

## Wix Headless

`astro.config.mjs` uses the official `@wix/astro-pages` package to generate [a local page list](http://127.0.0.1:4321/_wix/pages.json) from the two Astro routes. The package reads the local files. There is no CMS connection or deployment.

`astro.wix.config.mjs` is the separate server configuration for Wix-managed hosting. It includes the Wix Astro integration, page discovery, hosting adapter, cache and React. The Cloudflare dependency is pinned to the version in the Wix template for compatibility with Astro 7.3. The tests load the configuration without starting the Wix runtime.

When the church authorizes the connection, use the intended Wix project's migration configuration and environment, enable the server configuration in that project, and map approved CMS fields to the types in `src/data/`. Confirm the preview, editor permissions, page URLs, sharing metadata and indexing settings before any domain change. Keep project credentials out of Git.

## GitHub Pages

The automatic publishing workflow runs on pushes to `main`. To check the Pages paths locally, run `MPBC_BASE_PATH=/merrick-park-prototype/ npm test`. The workflow runs `scripts/build_site.py` after the static build to insert the ESV passage if a key is configured. Only the post-build step receives the key.

React Bits licensing is in [REACT-BITS-LICENSE.md](public/REACT-BITS-LICENSE.md). Church images and branding remain their respective owners' property.
