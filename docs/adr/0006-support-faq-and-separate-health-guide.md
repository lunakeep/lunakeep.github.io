# 0006. Collapsible Support FAQ and a separate Apple Health guide

- Status: Accepted (the link-only answer is amended by [ADR 0007](0007-health-faq-introduction.md))
- Date: 2026-12-02 (Australia/Brisbane)
- Decision maker: Whitney, in the Support layout conversation
- Issue: https://github.com/lunakeep/lunakeep.github.io/issues/5
- Amends ADR 0005's guide placement; privacy-policy content and the guide's copy/visuals remain unchanged.

## Context

Support's questions and answers ran together, and the full Apple Health permissions guide made the page long and hard to scan. Whitney supplied a reference FAQ with compact collapsed question rows. Whitney then clarified that the content to keep on its own page is **Managing Apple Health permissions & missing data**, not the existing privacy policy. Its Support answer should provide only a link.

## Decision

1. Use native HTML `<details>` / `<summary>` rows on `/support/` and `/zh/support/`. Keep the seven questions, with a visible question, chevron, separator and answer below it when opened. Start with all answers collapsed. Each question can open independently so visitors can compare answers.
2. Replace the missing-Health-data answer with just a localized link to the complete guide:
   - English: `/support/health-access/`
   - Traditional Chinese: `/zh/support/health-access/`
3. Move the complete existing guide, including all three HTML/inline-SVG diagrams, into those two pages. Preserve its words and original visuals; use an H1 for its standalone page heading. Add localized navigation back to Support and language selection for the corresponding guide page.
4. Preserve every other FAQ answer and the privacy-policy body. Privacy stays on `/privacy/` and `/zh/privacy/`; the Health guide is a separate document and must not be mislabeled as the privacy policy.
5. Add the guide routes to the existing language map. Use canonical and reciprocal language-alternate metadata, with content-versioned shared asset URLs across all eight pages.
6. Keep old `/support/#health-access` and `/zh/support/#health-access` links working with a small Support-only script that replaces them with the same-language guide URL, preserving query/fragment information. Other direct FAQ anchors reveal their native disclosure. Without JavaScript, the FAQ controls and real links work normally; legacy cross-page anchor migration requires JavaScript.
7. Keep Macaron colors and the original Health visual stylesheet. Append only FAQ layout rules, including a visible keyboard focus ring, native keyboard interaction, comfortable touch targets and wrapping at small widths. No animation or JavaScript is needed for ordinary disclosure toggles.

## Validation

Check collapsed/open/collapse states with mouse and keyboard, no-JavaScript operation, links to both standalone guides, language switching, browser language detection, legacy anchor migration, and direct FAQ anchors. Check both appearances on phone and desktop, no horizontal overflow, and that all three guide figures remain intact. Compare the moved guide words/SVG/figure markup and all other FAQ answers to the previous commit. Verify the privacy bodies are unchanged, routing tests pass, and shared asset cache versions match file hashes.

## Alternatives and consequences

- Nesting the whole guide inside the first answer was rejected by Whitney's clarification; the answer should be a link only.
- Moving the privacy policy was not requested. Its existing page and meaning stay unchanged.
- A custom accordion with click handlers would add unnecessary state and accessibility work. Native disclosures keep content accessible and work with JavaScript disabled.
- Guide updates now happen in two dedicated language pages. Keep navigation, language routes and source decisions synchronized when adding future Support documents.
