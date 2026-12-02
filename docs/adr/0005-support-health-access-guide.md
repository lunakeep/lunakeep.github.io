# 0005. Support Apple Health permissions guide and inline visual diagrams

- Status: Accepted (guide placement amended by [ADR 0006](0006-support-faq-and-separate-health-guide.md))
- Date: 2026-12-01 (Australia/Brisbane)
- Decision maker: Whitney, in the website design review conversation
- Related: [ADR 0001](0001-website-marketing-and-macaron.md) (Macaron Palette 1), [ADR 0002](0002-separate-language-pages.md) (separate English and Traditional Chinese pages), CycleCompanion ADR 0115 (official manual Health recovery paths), ADR 0118 (v1 scope without pregnancy mode), ADR 0140 (general cycle positioning), and ADR 0015 (Traditional Chinese style).

## Context

Users whose charts look empty or whose logs cannot save to Apple Health need a clear, visual explanation of iOS HealthKit's authorization model—specifically:

1. How to re-trigger the system prompt for permissions that have never been asked yet (`Settings › Health access` › `Request Health access`).
2. Why previously denied permissions cannot be re-prompted by any app and must be toggled manually in the Apple Health app (`Summary › Profile › Privacy › Apps › Luna Keep`) or `Settings › Privacy & Security › Health › Luna Keep`.
3. Why iOS hides Read authorization status from apps (so `No request needed` / `Asked` does not guarantee Read switches are on), while Write status is accurately visible.
4. Why optional permissions (such as individual cycle symptoms) are requested only when used.

The previous Support FAQ entry gave only a single outdated path (`Settings > Health > Data Access & Devices > Luna Keep`) with no visual guidance.

## Decision

1. **Add a dedicated `#health-access` guide section** to both `/support/` and `/zh/support/` (keeping each page single-language per ADR 0002), linked directly from the first Common Question so visitors can jump straight to the troubleshooting steps without losing quick-scan FAQ answers at the top.
2. **Embed three pure HTML/inline-SVG visual diagrams** in both languages with zero external image requests, automatic Light (`Cream Macaron`) and Dark (`Velvet Dusk`) adaptation, `prefers-contrast: more` border support, and responsive mobile stacking (`@media (max-width: 640px)`):
   - **Visual 1:** In-app `Settings › Health access` mockup card (`heroGradient` subcard, rose heart badge, full-width primary CTA pill, and auto-refresh caption).
   - **Visual 2:** Apple Health 3-step micro-screens (3 columns desktop / 1 column mobile) depicting Summary profile ring, Privacy › Apps › Luna Keep highlight, and iOS Health green toggles (`Wrist Temp`, `Menstrual Flow`, `Basal Temp`), plus a rounded subtle callout for the official alternative path (`Settings › Privacy & Security › Health › Luna Keep`).
   - **Visual 3:** 2-column Write vs. Read privacy comparison (lavender/rose/apricot status pills on the left; `heroGradient` card with apricot `Kept private by iOS` tag and Read-switch check reminder on the right).
3. **Preserve all marketing and privacy guardrails:**
   - General cycle-understanding positioning with zero conception / `TTC` / `備孕` wording (ADR 0140).
   - v1 scope without pregnancy mode mentions (optional permissions reference cycle symptoms only, ADR 0118).
   - Official manual iOS paths only, with zero unsupported URL schemes (ADR 0115).
   - Accurate privacy phrasing (`no accounts or servers` / `免帳號、無伺服器`) with zero `100%`, `不上雲`, `絕不上傳`, or `our servers` claims.
   - Full-width Traditional Chinese punctuation and standard terms (`手腕溫度`, `基礎體溫`, `經血流量`, `健康`, `設定`, `隱私權與安全性`, ADR 0015).
4. **Asset cache-busting:** Update `/assets/style.css?v=<sha256-12>` across all six static HTML pages.

## Alternatives and consequences

- **Using static raster screenshots** was rejected in favor of pure HTML/inline-SVG diagrams so both English and Traditional Chinese versions stay crisp at all DPIs, adapt seamlessly to Light/Dark and Increased Contrast, and add zero extra image downloads.
- Both `/support/index.html` and `/zh/support/index.html` must be updated together whenever Apple Health navigation paths or in-app Health access labels change.
