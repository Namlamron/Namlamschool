# NAM Network — school business pitch demo

A static, interactive product demonstration for a university entrepreneurship presentation. It models a creator-economy network where creators, creative professionals, students, universities, and sponsors can discover one another without NAM taking a commission from creative work.

All people, opportunities, campaigns, prices, portfolio entries, statistics, institutional pages, and relationships shown in the demo are fictional, illustrative, or explicitly marked as replaceable unless reviewed and replaced with approved information.

## Run locally

Requirements: Node.js 22 or newer.

```powershell
cd S:\Coding\NamlamCode\Namlamschool
npm install --legacy-peer-deps
npm run dev
```

Open the local URL printed by Vite. Use **Enter live demo** on the homepage to begin the presentation.

## Verify and build

```powershell
npm test
npm run lint
npm run build
```

The production files are written to `dist/`.

## GitHub Pages deployment

The app uses hash routing and Vite's relative asset base, so it works in a repository subpath without custom rewrite rules.

1. Push this directory as the root of a GitHub repository.
2. In GitHub, open **Settings → Pages** and select **GitHub Actions** as the source.
3. Push the `main` branch. The included `.github/workflows/deploy-pages.yml` workflow runs the test suite, builds the site, uploads `dist/`, and deploys it.
4. You can also run the workflow manually from the repository's **Actions** tab.

An equivalent manual deployment can publish the contents of `dist/` to a `gh-pages` branch. Do not publish `src/`, `node_modules/`, or local demo storage.

## Cloudflare Pages alternative

- Build command: `npm run build`
- Output directory: `dist`
- Node version: `22`

No environment variables, APIs, authentication providers, databases, or payment services are required.

## Presentation flow

1. Start on the homepage and choose **Enter live demo**.
2. Open the account switcher at the bottom of the sidebar and choose **Monarch — Creator account**.
3. Open **Creators → Monarch**.
4. View Monarch's short-form editor opportunity.
5. Open **Find talent → Rich Benz** and review the three clearly labeled replacement portfolio slots.
6. Send a collaboration inquiry; it persists in **Messages**.
7. Switch to **Avery Chen — University student**.
8. Open **Student network** and **Creative challenges** to show the emerging-talent pathway.
9. Open **Sponsorships** and **Membership**.
10. Use **Reset demo** in the sidebar before the next presentation.

## Replace demonstration content

Most content is centralized in [`src/data/demoData.ts`](src/data/demoData.ts):

- `professionals` controls talent profiles and portfolios.
- `creators` controls creator biographies, platforms, teams, and preferences.
- `opportunities` controls paid projects and labeled collaborations.
- `challenges` controls standardized and creator-specific practice briefs.
- `campaigns` controls fictional sponsorship examples.
- `roleLabels` controls the four account-switcher identities.

Replace placeholders only with approved material. Do not add real portfolio claims, creator statistics, university endorsements, client relationships, sponsorships, or social links without verification and permission.

For real images or videos, place optimized files under `public/assets/` and add an optional asset path to the relevant data type in `src/types.ts`. Keep large source recordings outside the Git repository; publish only compressed presentation media.

## Architecture

- `src/domain/` — pure filters and demo-state transitions.
- `src/state/` — localStorage persistence and React context.
- `src/data/` — replaceable typed demonstration content.
- `src/components/` — navigation shell and reusable interface elements.
- `src/pages/` — public pitch and platform product views.
- `src/domain/demo.test.ts` — filter and persistent-state behavior tests.

The state boundary can later be replaced by API queries and mutations without rewriting the presentation components.
