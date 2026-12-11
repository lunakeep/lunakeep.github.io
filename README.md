# Luna Keep

Independent product website: https://lunakeep.github.io/

- Home: `/`
- Privacy policy: `/privacy/`
- Support: `/support/`
- Contact: `/contact/`
- Beta sign-up: `/beta/`
- Release notes and known issues: `/releases/`

English pages are at `/`, `/privacy/`, and `/support/`; Traditional Chinese pages are at `/zh/`, `/zh/privacy/`, and `/zh/support/`. Each page contains one language. Browser language detection runs on English entry routes; manual language selection is remembered locally. Direct `/zh/` links stay Chinese. Legacy `#zh` links redirect to the equivalent Chinese page. Styles, icons, and images are stored in this repository; no assets are loaded from the studio website.

## Local development

This is a plain HTML/CSS site with no package dependencies or build step. From this directory run:

```sh
python3 -m http.server 3001 --bind 0.0.0.0
```

Check both language versions, language switching, legacy `#zh` links, stylesheet, and icons.

Run routing tests with Node.js 18 or later:

```sh
node --test tests/language.test.cjs
```

## GitHub Pages

Enable GitHub Pages for `lunakeep/lunakeep.github.io` using **Deploy from a branch**, branch `main`, folder `/ (root)`. The `.nojekyll` file enables direct static publishing at `https://lunakeep.github.io/`.

Publish this site before deploying the studio redirects. The studio links and legacy redirects target `https://lunakeep.github.io/`.

## Website decisions

See [ADR 0001](docs/adr/0001-website-marketing-and-macaron.md) for the marketing candidate list, accepted six-card scope, Macaron color tokens, and app image provenance. Deferred ideas require a separate decision.

Language routing, fallback behavior, and SEO decisions are recorded in [ADR 0002](docs/adr/0002-separate-language-pages.md).

The concise six-card lineup (native iOS craftsmanship, essentials-only calm UX, and Macaron SVG vignettes) is recorded in [ADR 0003](docs/adr/0003-concise-feature-cards-and-vignettes.md).

Current LH gallery screenshot sources and cache-safe asset mapping are documented in [ADR 0004](docs/adr/0004-current-lh-gallery-captures.md).

The Support page Apple Health permissions guide and its three inline HTML/SVG visual diagrams are recorded in [ADR 0005](docs/adr/0005-support-health-access-guide.md).

The Support FAQ disclosure layout and separate Apple Health guide routes (`/support/health-access/` and `/zh/support/health-access/`) are recorded in [ADR 0006](docs/adr/0006-support-faq-and-separate-health-guide.md).

The self-contained beta sign-up page (`/beta/`, `/zh/beta/`), its survey questions and consent wording are recorded in [ADR 0008](docs/adr/0008-beta-signup-landing.md).

Release notes and known issues (`/releases/`, `/zh/releases/`) are described in [ADR 0009](docs/adr/0009-release-notes-and-known-issues.md).
