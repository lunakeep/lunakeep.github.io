# 0008. Add a self-contained beta sign-up page

- Status: Accepted
- Date: 2026-12-11 (Australia/Brisbane)
- Decision maker: Whitney

## Context and decision

The website doubles as a market-validation landing page. Its call to action is "Join the beta". Visitors apply through a form instead of a public TestFlight link, so each tester is invited by email from App Store Connect and the link cannot be passed around. The answers also show how people track their cycle today, which feeds product decisions.

The beta flow is kept separate from the existing pages. The only way in is a one-line underlined link under the hero meta line on `/` and `/zh/`. `/beta/` and `/zh/beta/` have their own header (brand and language switch only), footer, privacy notes, `assets/beta.css` and `assets/beta.js`. They reuse only the existing `style.css` (unchanged) and do not use `language.js`, the Contact form code or the privacy policy page. To remove the beta flow later, delete those files and that homepage link.

Submissions go to Web3Forms with English field labels on both language pages, so every email reads the same. Only the email is required. The optional questions cover: Apple Account email if different, name, iPhone class, Apple Watch, app language, tracking goal (including "prefer not to say"), current method, apps used (Meiyou, Dayima, Flo, Clue, Premom or other), what people log, pain points, features of interest, expected use and free notes. No personal health data is requested.

Consent uses separate, unticked boxes: iOS 26+ confirmation (required), TestFlight invitation and beta emails (required), and product news such as the App Store launch (optional, unsubscribe any time).

## Consequences

Interest and user habits can be measured before launch without a server. Submissions arrive as emails, so analysing many responses means copying them into a spreadsheet or moving to a form service with exports. Anyone who opts in to product news must be offered an unsubscribe option in every email.
