# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary users are internal VS Code AI product managers, engineering leads, and developer relations staff. They review public developer feedback to identify experience themes, verify evidence, and decide what to investigate next.

## Product Purpose

The VS Code AI Feedback Dashboard organizes a small, bounded sample of public community feedback into an explorable product signal. Success means a team member can see the data coverage, identify a feedback theme, understand why it was classified, and open the original post to verify it.

## Positioning

The dashboard joins feedback from separately collected community sources with transparent, evidence-linked AI sentiment classification. Public post counts are treated as sample signals, not telemetry or a representation of all VS Code users.

## Operating Context

A separate search agent uses permitted CLIs to collect public GitHub and Stack Overflow feedback and returns a normalized batch file. The dashboard reads that file. On first page load, missing sentiment labels are classified through OpenRouter using `openai/gpt-6.1-sol`; results are saved back to the local JSON batch so refreshes reuse them.

## Capabilities and Constraints

- V1 accepts at most 15 records from the most recent 30 days.
- The supported sources are GitHub and Stack Overflow. Reddit is not in this demo.
- Sentiment labels: `positive`, `negative`, `mixed`, `neutral`, `unclear`; feature, feedback type, and barrier severity remain separate dimensions.
- Every classification includes short evidence and confidence. Model output is schema-validated; malformed or unavailable model output is shown as needing review rather than treated as success.
- The server keeps the OpenRouter key private. The browser never receives it.
- No user survey, community API polling, synthetic records, author profiles, or claims about user-wide adoption/satisfaction.
- Product name is a working label: VS Code AI Feedback Dashboard.

## Brand Commitments

Follow the repository's `DESIGN.md` and existing Nuxt, Tailwind, and shadcn-vue conventions. No separate product logo or additional brand asset has been provided.

## Evidence on Hand

- Confirmed product scope: `docs/prd/changes/CR-001_vscode-ai-feedback-dashboard.md`.
- Community search handoff contract: `docs/specs/vscode-ai-feedback-search-brief.md` and `docs/specs/vscode-ai-feedback-data-handoff.md`.
- OpenRouter model guide: user-provided attachment for `openai/gpt-6.1-sol`.
- The current source of truth is `vscode-ai-feedback-batch.json`, containing 15 GitHub records from the supplied CLI handoff; Stack Overflow is marked `not_run`.

## Product Principles

1. Keep each product conclusion linked to source evidence.
2. Show sample coverage and uncertainty before interpreting counts.
3. Separate sentiment from feedback type and task impact.
4. Preserve human review when the model is uncertain or malformed.
