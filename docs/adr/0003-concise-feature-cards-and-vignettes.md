# 0003. Concise six feature cards, native/calm selling points, and Macaron vignettes

- Status: Accepted
- Date: 2026-12-01 (Australia/Brisbane)
- Decision maker: Whitney, in the website design review conversation
- Amends [ADR 0001](0001-website-marketing-and-macaron.md) (keeps six cards per language and Macaron Palette 1; updates card lineup, copy length, and adds inline SVG vignettes).

## Context

After shipping the refreshed Macaron homepage ([ADR 0001](0001-website-marketing-and-macaron.md)) and separate English / Traditional Chinese routes ([ADR 0002](0002-separate-language-pages.md)), Whitney reviewed the six homepage feature cards and identified three issues:

1. **Positioning:** Mainstream cycle trackers often feel cluttered, non-native, and aggressive with subscription upsells. Highlighting Luna Keep's clean native iOS craftsmanship and calm, essentials-only experience (no overwhelming feeds or pop-ups pushing subscriptions) is a stronger differentiator than featuring secondary utilities (*Plain-language summaries* and *Personal cycle record PDF*).
2. **Text density:** Most feature cards wrapped to 6–10 lines on desktop; only *Private by design, no subscriptions* was concise enough to scan quickly. Every card description should stay within 5 lines (targeting 2–4 lines).
3. **Visual balance:** Text-only cards created a heavy wall of copy. Adding a lightweight visual to each card breaks up text density and reinforces the Macaron visual identity.

## Decision

1. **Keep exactly six feature cards per language**, leading with the two experience differentiators and removing *Plain-language summaries* and *Personal cycle record PDF* from the homepage grid (those capabilities remain in the app for users to discover):
   1. **Clean, native iPhone design** / **原生 iOS 質感，介面純淨** — built natively for `iOS 26+` (forward-compatible with iOS 27+) with Light & Dark Macaron styling.
   2. **Just what matters, zero noise** / **只留重要資訊，不打擾、不推銷** — cycle essentials at a glance with no overwhelming feeds, clutter, or pop-ups pushing subscriptions.
   3. **Your cycle in one clear chart** / **一張圖，看懂你的週期** — Apple Watch wrist temperature *or* basal thermometer readings alongside LH results and period days in one interactive chart.
   4. **Compare LH strips, privately** / **私密對齊，比較排卵試紙** — alignment-guided capture/import and vertical T/C comparison; ratios noted as visual references; photos kept private in the app and out of Photos.
   5. **Apple Health & encrypted backups** / **Apple「健康」與加密備份** — qualified to supported entries writing back to Apple Health (closing ADR 0001 candidate 14 for homepage copy), plus optional passphrase-encrypted backups to iCloud Drive or Files.
   6. **Private by design, no subscriptions** / **無帳號、無廣告、免訂閱** — retained verbatim as the brevity benchmark.
2. **Concise copy standard:** Keep every homepage feature card description within 5 lines (2–4 lines at desktop 2-column width) in both English and Traditional Chinese, while preserving all non-medical, non-contraception, single-temperature-source, and visual-reference LH guardrails from ADR 0001.
3. **Language-neutral Macaron SVG vignettes (Option B):** Add an 84px inline SVG vignette header to each card using Macaron Palette 1 semantic CSS variables (`--rose`, `--apricot`, `--lavender`, `--surface`, `--accent-soft`, `--border` — strictly zero green), adapting automatically to Light, Dark, and `prefers-contrast: more` modes. Keep vignettes minimal and purely graphic (centered calm summary card without extra pop-up box on Card 2; centered shield-lock emblem without redundant text chips on Card 6).
4. **Asset cache-busting:** Update the `?v=<sha256-12>` query string on `/assets/style.css` across all six static HTML pages.

## Alternatives and consequences

- **Option A (44px pastel icon badges)** was reviewed alongside Option B; Whitney chose Option B (mini vignettes) with simplified graphics for Cards 2 and 6 for stronger visual warmth and clarity.
- Technical rules (such as published 3-over-6 cover-line mechanics and logged-result vs photo-ratio estimation details) are omitted from the concise homepage cards and remain documented in the app's in-context disclosures and support pages.
- Because all six inline SVG vignettes are language-neutral and CSS-variable-driven, both English and Traditional Chinese homepages share identical SVG markup with zero extra image requests.
