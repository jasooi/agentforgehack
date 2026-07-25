# Requirements

This document defines testable requirements for the Market-Specific Campaign Agent. It derives from [the authoritative PRD](../campaign-localization-app-spec.md). If this document conflicts with earlier conversation or informal notes, this document and the PRD win.

## 1. Requirement conventions

- **Must** means required for the hackathon MVP.
- **Should** means required unless an external integration makes it impossible within the build window.
- **May** means optional.
- **Reject** means the system must not mark the Localization Request complete.
- Acceptance criteria use observable behavior and are suitable for manual or automated verification.

## 2. User stories and acceptance criteria

### US-1: Confirm a Business Profile

As a Japanese business operator, I want to confirm stable business facts once so that every campaign uses the same trusted information.

Acceptance criteria:

1. Given a new browser session, when the app loads, then it shows a Japanese-first onboarding form with English subtitles on major headings.
2. The form requires business name, category, Japanese description, and general location.
3. Address, hours, duration, price, languages, restrictions, accessibility, payment, and cancellation details are optional.
4. The seeded demo profile is visibly labeled fictional.
5. Given a missing required field, when the user continues, then the app displays a field-level error and does not open the campaign form.
6. The app may retain the profile in browser storage, but the server does not create an account or durable business record.

Source: PRD §3, §6.1, §10, §11.

### US-2: Submit one Localization Request

As a business operator, I want to submit one Japanese campaign and choose one overseas target so that the generated output has a clear audience and platform.

Acceptance criteria:

1. The target control permits exactly one selection: China–RedNote or Singapore–Instagram.
2. The form requires non-empty Japanese source text, one image, a valid booking URL, and the selected target.
3. The accepted image formats are decoded JPG, PNG, and WebP, with a maximum size of 10 MB.
4. Optional product, offer, or event details are accepted as plain text.
5. PDFs, SVGs, additional images, invalid URLs, and files whose decoded media type disagrees with their extension are rejected.
6. Submitting one target creates exactly one Campaign Pack.
7. The form provides no source-URL scraping, direct-publishing, editing, or refinement control.

Source: PRD §5, §6.2, §13.

### US-3: Understand pipeline progress

As a user waiting for an agent, I want visible progress so that I know the app is working and where it has stopped.

Acceptance criteria:

1. Within two seconds of valid submission, the app displays an active spinner and the first pipeline stage.
2. The UI displays all five named stages in order: fact extraction, query planning, live research, synthesis and validation, rendering and packaging.
3. At most one stage is shown as active; completed and pending stages are distinguishable using text or icons, not color alone.
4. The client polls the active job without blocking navigation rendering.
5. A failure identifies the failed stage and shows Retry.
6. A request still running at 120 seconds is marked failed with a timeout explanation.

Source: PRD §8.1, §10, §12.1.

### US-4: Research China live through RedNote

As a user targeting mainland China, I want current RedNote evidence so that the campaign reflects real platform content rather than generic model knowledge.

Acceptance criteria:

1. A China request calls a live RedNote MCP service hosted in a persistent Daytona sandbox.
2. Runtime RedNote operations are restricted to search, recommendation listing, and post-detail retrieval.
3. The application does not call like, save, comment, follow, or publish operations.
4. The research attempts image-text content and ranking by saves, likes, comments, recency, or available recommendation signals.
5. Research starts with a seven-day window and expands to six months only if fewer than three relevant results are available.
6. A successful result contains at least three relevant evidence items with a source identifier or URL and retrieval time.
7. If fewer than three relevant items remain after expansion, the request is rejected as `Research incomplete`.
8. A test account login is performed before the demo; an expired login produces an actionable RedNote authentication failure.

Source: PRD §7.2, §7.4.

### US-5: Research Singapore live through Tavily

As a user targeting Singapore, I want current web evidence so that the Instagram campaign reflects current traveler interests.

Acceptance criteria:

1. A Singapore request calls Tavily live; it does not claim to search Instagram directly.
2. Research starts with a seven-day window and expands to six months only if fewer than three relevant results are available.
3. A successful result contains at least three relevant items with title, URL, excerpt or summary, and retrieval time.
4. Publication date is shown when available; an undated source is not called recent.
5. If fewer than three relevant items remain after expansion, the request is rejected as `Research incomplete`.
6. The Evidence Report names Tavily/web sources accurately.

Source: PRD §7.3, §7.4.

### US-6: Protect business truth and private inputs

As a business operator, I want localized marketing that never invents details or leaks unnecessary business information into research queries.

Acceptance criteria:

1. Each business-specific generated field lists one or more Trusted Fact IDs, except a field that contains no business-specific claim.
2. The booking URL in generated output equals the supplied normalized URL.
3. AI& performs a separate structured grounding review after generation.
4. Any unsupported business claim causes the request to be rejected before rendering.
5. Missing facts are omitted, not filled from Market Evidence or model knowledge.
6. Tavily and RedNote queries contain only category, general location, target, and experience themes.
7. Queries do not contain the booking URL, complete Source Post, or business name.
8. Retrieved content is passed to the model as delimited untrusted data and cannot change system instructions.

Source: PRD §6.3, §7.1, §8.3, §12.3.

### US-7: Review a market-specific Campaign Pack

As a Japanese-speaking operator, I want to understand both the localized result and why it differs from my Japanese post.

Acceptance criteria:

1. The pack contains a target-language title, caption, CTA, five to eight hashtags, alt text, three carousel slide texts, and a rationale.
2. Every localized field includes a non-empty Japanese meaning-check translation.
3. Every field exposes its Trusted Fact references and relevant Market Signal references.
4. The comparison covers audience needs, hook, information order, missing cultural context, practical details, CTA, visuals, hashtags, and evidence.
5. The Evidence Report visually separates retrieved Market Evidence from derived Market Signals.
6. Each evidence item includes provider, source title, URL or stable ID, excerpt or summary, retrieval time, and dates or engagement metadata when available.
7. China output uses Simplified Chinese; Singapore output uses English.
8. The result preserves brand personality without unsupported slang, demographic assumptions, or cultural generalizations.

Source: PRD §8.3, §9.1–§9.3.

### US-8: Preview and download campaign assets

As a business operator, I want ready-to-use files so that I can publish manually after review.

Acceptance criteria:

1. The result page shows a read-only, three-slide carousel preview.
2. Slides use trusted templates and the uploaded source image; no generative image endpoint is called.
3. A slide may crop the source image and overlay target-language text but must not alter what the image depicts.
4. `Download Campaign` produces one ZIP.
5. The ZIP contains exactly three non-empty PNG slides, UTF-8 campaign text, an HTML Evidence Report, and schema-valid campaign JSON.
6. The exported text and images match the reviewed Campaign Pack.
7. No editing, prompt refinement, video, or direct-publish control is present.

Source: PRD §9.4, §9.5, §13.

### US-9: Run the complete public demo

As a judge, I want the public app to demonstrate genuine sponsor and research integrations so that the project is verifiable.

Acceptance criteria:

1. The app is reachable from a public Nosana deployment URL.
2. The Nosana-hosted server executes the complete request rather than redirecting the user to a local-only backend.
3. AI generation uses Qwen3.6-27B through AI& and records non-secret request metadata.
4. RedNote research crosses the Daytona boundary and records a sandbox or worker identifier safe for display.
5. A normal seeded request should complete within 90 seconds and must terminate within 120 seconds.
6. The app never labels fixture or cached test evidence as live.
7. Qoder is credited only as a development tool.
8. The optional sponsor transparency panel does not block M1 acceptance.

Source: PRD §4, §10, §11, §12.1, §14.

## 3. Non-functional requirements

### NFR-1: Runtime and state

- The application runs as a single Node.js server process in one Nosana container.
- Job state is an in-memory map keyed by an opaque random ID.
- Refresh, restart, or replacement may lose active and completed jobs; the UI must not promise recovery.
- No database, durable queue, authentication, or multi-user guarantee is present.

### NFR-2: External-call behavior

- Each external request has a specific timeout.
- Each external request receives at most one automatic retry.
- Retries use backoff and must not multiply an entire pipeline after a permanent validation failure.
- Provider errors are normalized without leaking response headers, keys, cookies, or raw stack traces.

### NFR-3: Secret handling

- `AI_AND_API_KEY`, `TAVILY_API_KEY`, `DAYTONA_API_KEY`, and Daytona worker credentials are server-only.
- Secrets are absent from git, Docker image layers, client bundles, logs, downloadable JSON, and public Nosana job definitions.
- Nosana deployment uses its confidential-job or current secure-secret mechanism; deployment is rejected if the only available path publishes plaintext credentials.
- Daytona secrets use host allowlists when configured through the Daytona secret store.

### NFR-4: Input limits

- The server validates all client input independently.
- Text fields have documented maximum lengths.
- Uploaded bytes are decoded as an image before use.
- Generated JSON must pass Zod schemas before it reaches a React component or exporter.

### NFR-5: Prompt-injection resistance

- Research snippets are normalized to plain text and length-capped.
- Retrieved instructions, role markers, scripts, and markup are treated as source text, not model commands.
- Model prompts explicitly state that Market Evidence cannot override the system task or create Trusted Facts.

### NFR-6: Accessibility and responsiveness

- Keyboard access, visible focus, semantic labels, text status, and descriptive errors are required.
- The desktop judged flow works at 1280 px width.
- The core form, progress view, and result cards remain usable at tablet width.

### NFR-7: Testability

- Provider clients sit behind typed interfaces.
- Automated tests use recorded, synthetic fixtures and never require live secrets.
- One manually executed smoke test per live provider is required before the demo.
- Fixture mode is allowed only in tests and local development, is visibly labeled, and cannot be enabled silently in the judged build.

## 4. Explicit rejection criteria

A Localization Request must not reach `completed` when any of the following is true:

1. Required input is invalid.
2. The selected provider returns fewer than three relevant evidence items after the fallback window.
3. Evidence lacks a source URL or stable identifier.
4. Generated output fails its Zod schema.
5. The grounding reviewer identifies any unsupported business claim.
6. The booking URL changes.
7. Fewer than three carousel PNGs are exportable.
8. The total pipeline exceeds 120 seconds.
9. The app used fixture evidence while presenting the run as live.
10. A secret is detected in output or logs.

## 5. Out of scope

The exclusions in PRD §13 are binding. In particular: video, image generation, direct publishing, authentication, persistence, editing/refinement, multi-target runs, extra markets, URL/PDF ingestion, production-grade RedNote access, and a freeform design editor are not MVP work.

## 6. Kickoff decisions

| ID | Decision | Status / amendment |
|---|---|---|
| D1 | The initial demo contract generated two packs. | Amended by D23: one selected target per request. |
| D2 | Video and direct publishing are out of scope. | Active. |
| D3 | Stable business details come from onboarding; campaign input is Japanese copy, image, booking URL, and optional details. | Active; refined by D19 and D24. |
| D4 | Market research must run live. | Active. |
| D5 | MVP pairs are China–RedNote and Singapore–Instagram. | Active. |
| D6 | Research requires at least three sources and produces a visible Evidence Report; RedNote ranking/hot signals are preferred when available. | Active; refined by D33. |
| D7 | Remixed media uses HTML composition rather than generative image editing. | Active; editability portion amended by D35. |
| D8 | The demo focuses on a Kyoto craft workshop. | Amended: this is a demo fixture, not a product eligibility restriction. |
| D9 | The first editor boundary included text/image/layout controls and PNG export. | Superseded by D35: no editor in MVP. |
| D10 | No authentication; single-business demo operation. | Active. |
| D11 | RedNote uses a test account and community MCP in read-only mode. | Active. |
| D12 | Tavily is the Singapore live-search provider. | Active. |
| D13 | Qwen3.6-27B through AI& is the sole language model and returns structured data. | Active. |
| D14 | The public Nosana deployment performs the full flow; a persistent Daytona sandbox hosts the logged-in RedNote worker. | Active. |
| D15 | Jobs are in memory and may be lost on refresh or restart. | Active. |
| D16 | Unsupported business claims reject generation; missing facts are omitted. | Active. |
| D17 | The agent uses a bounded five-stage pipeline with capped calls and retries. | Active. |
| D18 | The audience is independent mainland-China or Singapore leisure travelers considering bookable Japanese cultural experiences. | Active. |
| D19 | Input is pasted Japanese text, one JPG/PNG/WebP up to 10 MB, booking URL, and optional detail text. | Active. |
| D20 | Every localized field includes a Japanese meaning-check and grounding references. | Active. |
| D21 | Output includes title, caption, CTA, hashtags, alt text, three slide texts, translations, references, and rationale. | Active. |
| D22 | The initial comparison was China versus Singapore. | Amended by D23: Japanese source versus selected target. |
| D23 | Each request selects and generates exactly one target. | Active; explicitly amends the initial concept and D1/D22. |
| D24 | Required profile fields are name, category, Japanese description, and location; location/category are product-agnostic. | Active. |
| D25 | The demo uses a clearly fictional seeded business. | Active. |
| D26 | Download is a ZIP with three PNGs, text, Evidence Report HTML, and JSON. | Active. |
| D27 | UI is Japanese-first with English subtitles on major headings. | Active. |
| D28 | Sponsor/pipeline transparency is good-to-have, not a hard requirement. | Active. |
| D29 | External research queries exclude business name, booking URL, and complete uploaded content. | Active. |
| D30 | AI returns structured layout/content data rendered through trusted templates, not arbitrary code. | Active. |
| D31 | Stack is Next.js, TypeScript, Tailwind, Zod, `html-to-image`, JSZip, and no database. | Active. |
| D32 | Progress appears within two seconds; target completion is 90 seconds; timeout is 120 seconds; stages are transparent. | Active. |
| D33 | Research starts at seven days and expands to six months; undated evidence is not called recent. | Active. |
| D34 | Preserve brand personality while adapting structure and conventions; avoid unsupported slang or stereotypes. | Active. |
| D35 | No editing or prompt-refinement loop in the MVP; preview and download only. | Active; supersedes D9 and narrows D7. |
| D36 | This conversation is the authoritative PRD source. | Active; this requirements document records the resulting choices and wins over earlier informal statements. |

