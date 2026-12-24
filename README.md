# maxrobertscounseling.com

The website for Max Roberts Counseling. It's a single-page static site built with [Astro](https://astro.build) and edited through [Pages CMS](https://pagescms.org).

## Editing content (for Max)

All of the site's words, plus the headshot, live in one file: `src/content/home.md`. Max edits it at [app.pagescms.org](https://app.pagescms.org), signing in with his work email. Saving there commits to this repo, and the site rebuilds automatically once hosting is set up.

## Development

```sh
npm install
npm run dev      # local dev server at http://localhost:4321
npm run build    # typecheck + build to dist/
npm test         # build, serve, and run Playwright tests (desktop + mobile)
```

## Layout

- `src/content/home.md` holds all page content: frontmatter fields, with the markdown body as "About me".
- `src/content/home-schema.ts` validates that content at build time.
- `.pages.yml` defines the Pages CMS editing form. It must stay in sync with the schema, which `tests/cms-config.test.ts` enforces.
- `src/pages/index.astro` and `src/styles/global.css` are the page itself.
- `src/assets/images/` is where headshots uploaded through the CMS land.

## Deployment

Every push to `main` runs the tests and, if they pass, deploys to GitHub Pages (`.github/workflows/deploy.yml`). A failing edit never reaches the live site. DNS lives at Squarespace Domains under Max's Google Workspace account. `docs/dns-setup.md` has the records and the step-by-step instructions for Max.
