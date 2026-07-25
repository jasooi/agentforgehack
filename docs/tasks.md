# Milestone Tasks

This breakdown implements [requirements](./requirements.md) and [design](./design.md) within a 3–4 hour hackathon window. The sequencing rule is strict: no M2 or M3 work may pull effort forward at the expense of M1’s integration-gate deadline.

## Worktree plan

Use four branches/worktrees after T-1.01 establishes the shared scaffold:

| Track | Suggested branch | Ownership |
|---|---|---|
| Foundation/orchestration | `codex/foundation` | schemas, job API/store, pipeline runner, provider interfaces |
| Product UI/export | `codex/ui-export` | page/components, progress, results, templates, browser export |
| RedNote/Daytona | `codex/rednote-daytona` | RedNote adapter, MCP mapping, provisioning and health scripts |
| Deployment/verification | `codex/deploy-nosana` | Dockerfile, Nosana definition, smoke scripts, deployment notes |

The foundation track owns root dependency/config files. Other tracks request dependency additions or commit only their isolated source until the foundation lockfile is merged.

## M1 — Integration gates and shared contract

Target: first 45–60 minutes.

M1 proves that every risky external boundary is real and that parallel work can proceed against stable types. Stop feature work and fix a failed gate before spending time on polish.

### T-1.01 — Scaffold the application

Create the Next.js/TypeScript/Tailwind project, test runner, lint/typecheck scripts, environment template, and initial directory structure.

Acceptance signal: `pnpm test`, `pnpm lint`, and `pnpm typecheck` run successfully on an empty application.

### T-1.02 — Freeze domain schemas and provider interfaces

Implement Zod schemas for inputs, facts, evidence, signals, output, and job state; define typed AI&, Search, and RedNote interfaces.

Acceptance signal: schema tests accept one complete fixture per target and reject missing evidence references, wrong slide counts, and invalid files/URLs.

### T-1.03 — Prove AI& and Tavily connectivity

Add non-secret smoke scripts that call AI& structured output and Tavily search using environment credentials.

Acceptance signal: both scripts return pass, safe request timing, and a schema-valid/result-count summary without printing content or keys.

### T-1.04 — Prove Daytona-hosted RedNote search

Provision or reuse a persistent Daytona sandbox, install the pinned community MCP, perform QR login with the test account, and run one read-only search through the application adapter.

Acceptance signal: a smoke script reaches the sandbox via an authenticated Daytona preview link and returns at least one normalized RedNote evidence item.

### T-1.05 — Prove a secret-safe Nosana web deployment

Deploy a minimal container that exposes port 3000 and reads a harmless confidential test value without placing it in the public job definition, image, logs, or response.

Acceptance signal: the public Nosana URL answers `/api/health`, and inspection of git, image configuration, logs, and public job definition reveals no test secret.

### M1 dependencies

- T-1.01 precedes every code task.
- T-1.02 depends on T-1.01 and must merge before parallel feature work integrates.
- T-1.03, T-1.04, and T-1.05 may run in parallel after T-1.01.
- M2 does not start until T-1.03–T-1.05 pass or an honest blocking decision is recorded.

## M2 — Complete end-to-end MVP

Target: next 100–120 minutes.

M2 produces a complete, testable campaign from either target. Required safety and export behavior are part of the core, not polish.

### T-2.01 — Build onboarding and submission UI

Implement the fictional profile, required/optional fields, single target selection, Japanese post input, image/URL validation, and submit behavior.

Acceptance signal: the seeded request posts valid multipart input, while invalid required fields, URL, format, or size remain blocked with Japanese errors.

### T-2.02 — Build in-memory job API and progress state

Implement submit, poll, image, retry, cleanup, public errors, stage transitions, and the 120-second overall timeout.

Acceptance signal: an API test observes ordered stage changes, completed/failed terminal states, retry semantics, and missing-job behavior.

### T-2.03 — Implement AI& fact extraction and query planning

Create versioned structured prompts, exact-quote fact verification, target-language query planning, and the deterministic query privacy guard.

Acceptance signal: fixtures produce a valid fact ledger and at most three queries; tests reject the business name, booking URL, and long source substrings.

### T-2.04 — Implement Tavily research

Add date-window search, normalization, deduplication, seven-day-to-six-month fallback, and evidence-threshold errors.

Acceptance signal: contract tests cover recent success, fallback success, incomplete research, timeout, retry, and undated evidence labeling.

### T-2.05 — Implement RedNote research

Map the three allowed capabilities, apply image-text/ranking filters, normalize engagement, deduplicate, enforce recency fallback, and deny mutation tools.

Acceptance signal: adapter tests prove only allowed tools can execute and a live smoke run returns normalized evidence through Daytona.

### T-2.06 — Implement synthesis and grounding rejection

Generate Market Signals, comparison, copy, Japanese review text, slide data, and references; run the independent AI& grounding review.

Acceptance signal: a supported fixture returns a valid Campaign Pack; injected unsupported price/history/accessibility claims reject completion.

### T-2.07 — Build transparent progress UI

Implement spinner, five-stage timeline, elapsed state, timeout/failure messages, and Retry.

Acceptance signal: progress appears within two seconds, exposes exactly one active stage, and communicates failure without relying on color.

### T-2.08 — Build review results

Render source-versus-target comparison, localized copy, Japanese meaning checks, references, Evidence Report, and read-only carousel.

Acceptance signal: both target fixtures render all required fields and clearly separate evidence from derived signals.

### T-2.09 — Build carousel rendering and ZIP export

Create three safe 1080×1350 templates, same-origin image handling, font/image readiness, PNG generation, safe Evidence Report HTML, text/JSON files, and JSZip download.

Acceptance signal: the exported ZIP has three non-empty PNGs plus valid UTF-8 text, HTML, and schema-valid JSON matching the reviewed pack.

### T-2.10 — Wire the bounded pipeline

Connect stages, provider selection, per-call timeouts, one retry, abort propagation, error normalization, redacted logs, and client-side render completion.

Acceptance signal: automated end-to-end tests complete both fixture targets and fail closed for research, schema, grounding, rendering, and overall-timeout cases.

### M2 dependencies

- T-2.01 and T-2.07 depend on T-1.02 and can proceed in the UI worktree.
- T-2.02 depends on T-1.02.
- T-2.03 depends on T-1.02 and T-1.03.
- T-2.04 depends on T-1.02 and T-1.03.
- T-2.05 depends on T-1.02 and T-1.04.
- T-2.06 depends on T-2.03–T-2.05.
- T-2.08 depends on T-1.02 and may use fixtures before T-2.06 completes.
- T-2.09 depends on T-2.08.
- T-2.10 depends on T-2.02–T-2.09 and is the M2 integration point.

## M3 — Deploy, verify, and polish

Target: final 45–60 minutes.

M3 may improve presentation only after the complete M2 flow passes. If time compresses, ship correctness and a plain interface.

### T-3.01 — Containerize the complete app

Build and locally run the standalone production image with health, upload, polling, image, and export paths verified.

Acceptance signal: the production container completes both synthetic fixture flows with no development server dependency.

### T-3.02 — Deploy to Nosana

Publish the immutable image, create/start one confidential deployment, expose port 3000, and configure the required server secrets.

Acceptance signal: the public Nosana URL passes health and keeps every secret absent from public artifacts and logs.

### T-3.03 — Run live provider and end-to-end preflight

Run AI&, Tavily, RedNote/Daytona, then one public request for each target.

Acceptance signal: both targets return at least three live evidence items, grounded output, three rendered slides, and a valid ZIP under the 120-second limit.

### T-3.04 — Apply accessibility and demo polish

Check Japanese-first labels, English subtitles, keyboard flow, focus, tablet layout, fictional-business labeling, source links, and clear provider/error wording.

Acceptance signal: a clean-browser manual checklist passes without a keyboard trap, unlabeled input, ambiguous live/fixture state, or clipped primary content.

### T-3.05 — Add optional sponsor transparency

If and only if T-3.03 passes, show safe provider names, evidence counts, model, timing, Daytona worker status, and Nosana runtime.

Acceptance signal: the panel contains no secret or raw provider payload and can be removed without affecting the core flow.

### T-3.06 — Rehearse the 90-second judging path

Prepare a concise script covering the problem, live evidence, source-versus-target adaptation, Japanese review, sponsor integration, and download.

Acceptance signal: one uninterrupted rehearsal reaches the result/download explanation in 90 seconds, excluding unavoidable generation wait narration.

### M3 dependencies

- T-3.01 depends on M2 completion.
- T-3.02 depends on T-1.05 and T-3.01.
- T-3.03 depends on T-3.02 and current Daytona login.
- T-3.04 may run alongside T-3.01 but may not delay T-3.02.
- T-3.05 depends on T-3.03 and is optional.
- T-3.06 depends on T-3.03.

