# 0004. Recapture the LH gallery with the current Cycle tab

- Status: Accepted
- Date: 2026-12-02 (Australia/Brisbane)
- Decision maker: Whitney, in the website task conversation
- Website issue: https://github.com/lunakeep/lunakeep.github.io/issues/4
- Capture issue: https://github.com/ios-ci-apps/CycleCompanion/issues/489
- Amends ADR 0001's LH screenshot provenance; other feature, copy, icon and palette decisions stay unchanged.

## Context

The LH screenshots sourced from `shots-454` predated the Cycle Hub. Their native tab bar still displayed Chart / 圖表 even though the current app uses Cycle / 週期. Whitney requested real new English and Traditional Chinese captures, not a relabeled or edited image.

## Decision

Replace only the four LH gallery previews (English/Traditional Chinese × Light/Dark) with original simulator screenshots from production app revision `48d8064f38a80fd99c96e4cef84835593f167eeb`, the main tip when capture work began. Retain the full images, including the native tab bar. Do not crop, recolor or synthesize UI labels. Keep the site's existing copy, SVG vignettes, six-card count, language routing, cycle screenshots and App icon unchanged.

The temporary capture harness opens the Cycle tab and actual LH gallery using fake Health, sample-cycle and sample-strip fixtures. It asserts Cycle / 週期 exists, Chart / 圖表 does not exist, and eight sample strips are present before attaching each screenshot. No personal Health records are captured and no App Store Connect upload is run.

## Provenance and verification

- Capture workflow revision: `b03e2995d14b545b7582de2805e072a381025fd2` (temporary harness/workflow only; production app code matches the app revision above).
- Capture run: https://github.com/ios-ci-apps/CycleCompanion/actions/runs/46775397566
- Immutable source tag: `website-lh-46775397566`.
- Published source/asset mapping, PNG dimensions and SHA-256 hashes: [`lh-provenance-46775397566.json`](../../assets/screenshots/lh-provenance-46775397566.json).
- The four UI captures must pass on the Mac runner. Inspect all four images to confirm native Cycle / 週期 labels and readable gallery rows. Check website loading in both languages and appearances.

Use content-hashed image filenames in both `<picture>` sources so cached old images cannot keep the obsolete navigation visible. Remove the superseded LH asset files; preserve ADR 0001's original source history. Future screenshot refreshes should verify both screen content and surrounding navigation, not just whether a feature exists.

## Consequences

The capture-only app branch is non-mergeable and must have its temporary commits reverted after retrieval. The website can publish the resulting image assets independently of app releases. No production app changes, full website redesign or additional marketing claims are part of this fix.
