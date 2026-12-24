# max-website

Single-page Astro 7 site for Max Roberts Counseling (Max is an LICSW in Norwell, MA). Content is edited by a non-coder through Pages CMS; see README.md for the layout.

## Invariants

- `.pages.yml` fields must match `src/content/home-schema.ts` exactly (names, required/optional, lists, select values). If you add a content field, add it to both. `tests/cms-config.test.ts` enforces this.
- No contact forms. Prospective clients volunteer health details, and form backends usually lack a HIPAA BAA. Contact is email and phone only, by the owner's decision.
- The crisis notice in the footer is hardcoded on purpose. Don't make it CMS-editable.
- The domain's DNS is managed through Max's Google Workspace (Squarespace Domains) and carries Gmail MX records. When deploying, add web records only. Never move nameservers.

## Gotchas

- Astro 7 auto-backgrounds `astro preview` / `astro dev` when it detects an AI agent. The Playwright webServer uses `--ignore-lock` to force the foreground. Stop stray servers with `npx astro preview stop`.
- Run `npm test` bare (no pipes). It always builds fresh (`reuseExistingServer: false`) and serves on port 4322, so it can run while the dev server is on 4321.
