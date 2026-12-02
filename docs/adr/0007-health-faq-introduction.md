# 0007. Add a helpful introduction before the Health guide link

- Status: Accepted
- Date: 2026-12-02 (Australia/Brisbane)
- Decision maker: Whitney, in the Support copy conversation
- Amends ADR 0006's link-only answer requirement.

## Context and decision

Whitney found the missing-Health-data answer too abrupt when it contained only a link. Add a short English and Traditional Chinese explanation before the existing guide link: missing data may be caused by unavailable iOS Health read permissions; start with Luna Keep's Settings > Health access, and previously disabled permissions can be re-enabled in the Health app.

Use qualified language rather than claiming permissions are definitely the cause, or that the app can determine whether iOS read switches are enabled. Keep the complete guide on its standalone language pages, the FAQ collapsed by default, and the existing link after the explanation. Other answers, the guide diagrams, privacy policy, styling and language routing are outside this copy change.

## Consequences

The first answer now offers a useful starting point before asking the visitor to follow a link. It supersedes the link-only wording in ADR 0006 without moving the detailed guide back into Support.
