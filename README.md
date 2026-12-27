# Rich product listing

Interview practice project using Next.js App Router, React, strict TypeScript, MUI and Tailwind CSS. See [SPEC.md](SPEC.md) for acceptance criteria.

## Local setup

Use Node.js 22 and npm. Run `npm ci`, then `npm run dev`. Open the [catalog](http://localhost:3000) or the [light design system](http://localhost:3000/design-system). No credentials are required.

## Checks

- Run `npx playwright install chromium` once, then `npm test`. Playwright starts Next.js on port 3197 and supplies catalog fixtures for repeatable browser checks.
- Run `npm run test:live` with internet access to check the real catalog and first image.
- Run `npm run typecheck` and `npm run build` before the demo. Use `npm start` to serve the production build.

## Demo and architecture

Select a category and clear it with **All categories**. The listing owns selection and resets the visible batch on change. The product service validates and deduplicates the catalog. Hooks handle requests, column measurement and scroll observation.

Change `afterRow` in [richGrid.config.ts](src/config/richGrid.config.ts) from 2 to 3. At desktop width, scroll until the promotion appears after product 12. Switch to mobile and it follows product 6. Run `ROW_THREE=1 npm test -- -g 'third row'` to check this configuration. Restore 2 for the default tests.

Grid composition counts complete rows of visible products. To add a block, define its props in the rich content type, register its component in the rich registry and add a config entry with a unique ID. Grid rendering stays unchanged.

## AI workflow and limitations

OpenAI Codex and Matt Pocock’s skills supported requirements interviews, specification, architecture and test-driven development. Playwright checks exercise the UI and API boundary.

The small Fake Store API catalog loads in one request and displays in batches of eight. Larger catalogs would benefit from server pagination. Product images depend on the external service. Prices assume USD. Add to Cart is a visual placeholder. Automated browser coverage uses Chromium.
