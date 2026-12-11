# 0009. Publish release notes and known issues

- Status: Accepted
- Date: 2026-12-11 (Australia/Brisbane)
- Decision maker: Whitney

## Context and decision

Users need one place to see what changed in each version and which problems are already known. `/releases/` and `/zh/releases/` are regular site pages: they use the shared header, language routing and `style.css`. They are linked from every footer (except the self-contained beta pages, ADR 0008) and from the Support page's closing lines.

The page lists **App Store releases only**, newest first, with the newest marked "Latest". TestFlight builds are not listed. 1.1.0 is the launch version, and its card only says that Luna Keep is now on the App Store. From 1.1.1 on, each card lists only changes users will clearly notice, grouped as New, Improved and Fixed. Each card has an anchor such as `#v1.1.1` that App Store "What's New" text can link to.

Known issues come first, because people usually arrive with a problem. Each gives the symptom in user terms, a workaround and the affected version, and has its own anchor. An issue is removed once its fix ships, and the fix is listed under that version's Fixed group.

Copy is drafted from the app repository's history and open bug issues, rewritten without internal or engineering detail, and Whitney approves every item. Security weaknesses and privacy-policy questions are fixed or decided privately, not listed as known issues.

## Release workflow

- Each App Store version has a branch `release/<version>` and a **draft PR**. Its card uses the date placeholder `YYYY-MM-DD`. The next version's branch is stacked on the previous one until that one ships.
- `release/1.1.0` also carries the Release Notes page itself, the footer links and the Support entry, so nothing about releases goes live before launch.
- Other site changes go to `main` as usual. Release branches are rebased onto `main` before merging.
- When a version is live on the App Store, Whitney gives the release date. The date is filled in on both language pages, the branch is rebased, and the PR is marked ready and merged. GitHub Pages deploys from `main`. Whitney may also merge the PR directly once the date is set.
- A release PR must never be merged while `YYYY-MM-DD` remains on either page.
- This repository is public, so unreleased notes on release branches are visible on GitHub.

## Consequences

Release notes can be prepared while a version is in review and published in one step on release day. The cost is keeping stacked branches rebased when `main` changes.
