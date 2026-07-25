# Implementation Tickets

These tickets expand [tasks.md](./tasks.md). IDs map one-to-one to task IDs. “Files likely involved” describes ownership boundaries, not a requirement to create every listed file.

## Build order and critical path

```mermaid
flowchart LR
    A["T-1.01 Scaffold"] --> B["T-1.02 Schemas"]
    A --> C["T-1.03 AI& / Tavily gate"]
    A --> D["T-1.04 Daytona / RedNote gate"]
    A --> E["T-1.05 Nosana gate"]
    B --> F["T-2.02 Job API"]
    B --> G["T-2.03–05 Providers"]
    C --> G
    D --> G
    G --> H["T-2.06 Synthesis"]
    F --> I["T-2.10 Integration"]
    H --> I
    B --> J["T-2.01 / 07 / 08 UI"]
    J --> K["T-2.09 Export"]
    K --> I
    E --> L["T-3.02 Nosana deploy"]
    I --> M["T-3.01 Container"]
    M --> L
    L --> N["T-3.03 Live preflight"]
```

Critical path: T-1.01 → T-1.02 plus all three external gates → T-2.03/04/05 → T-2.06 → T-2.10 → T-3.01 → T-3.02 → T-3.03.

Merge order:

1. Merge foundation scaffold and schemas.
2. Rebase UI, RedNote, and deployment worktrees onto that contract.
3. Merge provider adapters.
4. Merge UI/export.
5. Integrate in foundation.
6. Merge deployment artifacts last.

If an external gate fails, do not disguise it with fixtures. Continue fixture-backed development in parallel only while the owner resolves the gate; the judged build remains blocked until the live gate passes.

## M1 tickets

### T-1.01 — Scaffold the application

**Goal:** Establish one stable project/tooling contract before worktrees diverge.

**Files likely involved:** `package.json`, `pnpm-lock.yaml`, `next.config.ts`, `tsconfig.json`, `postcss.config.*`, `app/`, `lib/`, `components/`, `tests/`, `.env.example`, `.gitignore`.

**Dependencies:** None.

**Acceptance criteria:** Next.js production/dev commands exist; Tailwind works; Vitest or equivalent runs; lint and typecheck scripts pass; `.env.example` has names only.

**Tests to add/run:** Empty smoke test; `pnpm test`; `pnpm lint`; `pnpm typecheck`; `pnpm build`.

**Risk:** Parallel branches modifying root config and lockfile.

**Complexity:** S.

### T-1.02 — Freeze domain schemas and provider interfaces

**Goal:** Give every worktree stable, executable contracts.

**Files likely involved:** `lib/domain/schemas.ts`, `lib/domain/types.ts`, `lib/domain/errors.ts`, `lib/providers/interfaces.ts`, `tests/domain/schemas.test.ts`, `tests/fixtures/`.

**Dependencies:** T-1.01.

**Acceptance criteria:** Schemas cover request, facts, evidence, signals, campaign, and job state; cross-reference refinements reject unknown IDs; exactly three slides and five-to-eight hashtags are enforced.

**Tests to add/run:** Valid fixture for each target; invalid URL/image metadata; missing evidence/fact references; wrong target language metadata; wrong slide/hashtag counts.

**Risk:** Later schema churn causes worktree conflicts.

**Complexity:** M.

### T-1.03 — Prove AI& and Tavily connectivity

**Goal:** Verify credentials, endpoint shapes, structured output, and search results before building around assumptions.

**Files likely involved:** `scripts/smoke/ai-and.ts`, `scripts/smoke/tavily.ts`, `lib/providers/ai-and.ts`, `lib/providers/tavily.ts`.

**Dependencies:** T-1.01; environment credentials.

**Acceptance criteria:** AI& returns schema-valid JSON from Qwen3.6-27B; Tavily returns at least one result; scripts print only provider, duration, safe request ID, and count.

**Tests to add/run:** Run both live scripts; unit-test redaction of authorization headers and key-like strings.

**Risk:** Model identifier/base URL differs from public documentation; free search key not yet issued.

**Complexity:** S.

### T-1.04 — Prove Daytona-hosted RedNote search

**Goal:** Establish the riskiest live dependency and preserve a test-account login.

**Files likely involved:** `scripts/daytona/provision.ts`, `scripts/daytona/healthcheck.ts`, `scripts/smoke/rednote.ts`, `lib/providers/rednote.ts`.

**Dependencies:** T-1.01; Daytona key; RedNote test account; QR scan.

**Acceptance criteria:** Persistent sandbox is named and recorded outside source secrets; pinned MCP starts; login succeeds; authenticated preview access works; one read-only search normalizes at least one source.

**Tests to add/run:** Live login health check; allowed-tool listing; read-only search; unit test rejecting mutation tool names.

**Risk:** Browser automation, CAPTCHA, QR expiry, platform changes, or Daytona desktop limitations.

**Complexity:** L.

### T-1.05 — Prove a secret-safe Nosana web deployment

**Goal:** Verify public hosting and credential confidentiality before the final hour.

**Files likely involved:** `Dockerfile`, `.dockerignore`, `deploy/nosana-job.example.json`, `scripts/smoke/nosana.ts`, deployment notes.

**Dependencies:** T-1.01; Nosana access/credits; container registry.

**Acceptance criteria:** Public URL serves port 3000; harmless confidential value reaches the process but is absent from source, image history/config, public job JSON/IPFS, logs, and HTTP response.

**Tests to add/run:** Container build/run; public health request; inspect committed files, image config/history, job definition, and logs.

**Risk:** Current Nosana deployment path may lack an acceptable secret injection mechanism.

**Complexity:** L.

## M2 tickets

### T-2.01 — Build onboarding and submission UI

**Goal:** Capture one valid Localization Request with a fast seeded demo path.

**Files likely involved:** `app/page.tsx`, `components/onboarding/*`, `components/campaign-form/*`, `lib/client/profile-storage.ts`.

**Dependencies:** T-1.01, T-1.02.

**Acceptance criteria:** Fictional fixture is labeled; profile and target are single-select/validated; image preview works; submit sends multipart data once; no editor/refinement/publish controls appear.

**Tests to add/run:** Component tests for required fields, target selection, valid/invalid URL, file type/size, disabled duplicate submit, and fixture label.

**Risk:** Client validation diverges from server schema.

**Complexity:** M.

### T-2.02 — Build in-memory job API and progress state

**Goal:** Provide a predictable asynchronous contract without a database.

**Files likely involved:** `app/api/jobs/route.ts`, `app/api/jobs/[jobId]/route.ts`, `app/api/jobs/[jobId]/image/route.ts`, `app/api/jobs/[jobId]/retry/route.ts`, `lib/jobs/store.ts`, `lib/jobs/stages.ts`.

**Dependencies:** T-1.02.

**Acceptance criteria:** Valid submit returns `202`; poll omits private data; image is same-origin/no-store; retry creates a new ID; old jobs expire; 120-second timeout is terminal.

**Tests to add/run:** API tests for invalid/valid multipart, stage order, missing ID, retryable/permanent failure, image response, cleanup, and timeout with fake timers.

**Risk:** Next development hot reload creates multiple module stores; production must remain one process.

**Complexity:** M.

### T-2.03 — Implement AI& fact extraction and query planning

**Goal:** Build a minimal trusted ledger and privacy-safe target queries.

**Files likely involved:** `lib/pipeline/extract-facts.ts`, `lib/pipeline/plan-queries.ts`, `lib/providers/ai-and.ts`, `lib/security/query-privacy.ts`, `lib/prompts/*`.

**Dependencies:** T-1.02, T-1.03.

**Acceptance criteria:** Deterministic facts are retained; extracted text facts require exact quotes; at most three target-language queries pass the privacy guard; invalid model JSON fails closed.

**Tests to add/run:** Quote normalization; fabricated quote rejection; business-name/URL/source-substring query rejection; China/Singapore query fixtures; structured-output error.

**Risk:** Japanese whitespace/punctuation normalization causes false quote rejection.

**Complexity:** M.

### T-2.04 — Implement Tavily research

**Goal:** Produce honest, normalized Singapore evidence with bounded recency fallback.

**Files likely involved:** `lib/providers/tavily.ts`, `lib/pipeline/research.ts`, `lib/security/untrusted-content.ts`, `tests/providers/tavily.test.ts`.

**Dependencies:** T-1.02, T-1.03, T-2.03 query contract.

**Acceptance criteria:** Seven-day search runs first; six-month fallback is conditional; duplicates collapse; undated sources remain undated; three-item threshold is enforced.

**Tests to add/run:** Recent success; fallback; duplicate URLs; missing dates; `429` retry; timeout; insufficient results; HTML/script stripping.

**Risk:** Search result dates/content are incomplete or noisy.

**Complexity:** M.

### T-2.05 — Implement RedNote research

**Goal:** Produce read-only, ranked China evidence through the Daytona boundary.

**Files likely involved:** `lib/providers/rednote.ts`, `lib/providers/daytona.ts`, `lib/pipeline/research.ts`, `tests/providers/rednote.test.ts`.

**Dependencies:** T-1.02, T-1.04, T-2.03 query contract.

**Acceptance criteria:** Adapter refreshes preview auth after sandbox start; invokes only search/recommendation/detail; requests image-text and ranking filters; normalizes source IDs, dates, and engagement; enforces threshold.

**Tests to add/run:** Tool allowlist; tool-name mapping; stopped sandbox start; token refresh; ranking parameters; duplicate source IDs; expired login; insufficient results; live smoke.

**Risk:** Community MCP schema or session behavior changes.

**Complexity:** L.

### T-2.06 — Implement synthesis and grounding rejection

**Goal:** Turn evidence and facts into one fully referenced Campaign Pack without unsupported claims.

**Files likely involved:** `lib/pipeline/synthesize.ts`, `lib/pipeline/validate-grounding.ts`, `lib/prompts/synthesize.ts`, `lib/prompts/grounding.ts`, `tests/pipeline/synthesis.test.ts`.

**Dependencies:** T-2.03, T-2.04, T-2.05.

**Acceptance criteria:** Output validates; every signal and field reference resolves; Japanese review text exists; independent reviewer can reject without rewriting; booking URL is unchanged.

**Tests to add/run:** Both target fixtures; missing references; invalid language metadata; changed URL; unsupported price/history/accessibility; malformed JSON; prompt-injection source text.

**Risk:** A second model review adds latency and is not a mathematical guarantee of truth.

**Complexity:** L.

### T-2.07 — Build transparent progress UI

**Goal:** Make agent activity legible from submission through terminal state.

**Files likely involved:** `components/progress/PipelineProgress.tsx`, `components/progress/FailureState.tsx`, `lib/client/use-job.ts`.

**Dependencies:** T-1.02; may use a fake job API before T-2.02 merges.

**Acceptance criteria:** Spinner appears immediately; five stages render; one stage is active; polling stops terminally; timeout and Retry are accessible and specific.

**Tests to add/run:** Fake job sequences; stage text; one-active invariant; polling cleanup; retry; screen-reader status announcements.

**Risk:** Browser state and server stage names diverge.

**Complexity:** S.

### T-2.08 — Build review results

**Goal:** Present the result in a way a Japanese operator and judge can audit.

**Files likely involved:** `components/results/Comparison.tsx`, `components/results/LocalizedCopy.tsx`, `components/results/EvidenceReport.tsx`, `components/carousel/CarouselPreview.tsx`.

**Dependencies:** T-1.02; use fixtures until T-2.06.

**Acceptance criteria:** All required output appears; Japanese meaning checks sit beside localized fields; evidence and signals are visually distinct; links/IDs and timestamps render accurately.

**Tests to add/run:** Snapshot/DOM tests for both targets, dated/undated sources, engagement present/absent, long Chinese/English text, and source links.

**Risk:** Dense evidence output overwhelms the demo.

**Complexity:** M.

### T-2.09 — Build carousel rendering and ZIP export

**Goal:** Reliably turn the read-only render model into the promised campaign bundle.

**Files likely involved:** `components/carousel/templates/*`, `lib/render/templates.ts`, `lib/render/export.ts`, `tests/render/export.test.ts`.

**Dependencies:** T-2.08; T-1.02 schemas.

**Acceptance criteria:** Three 1080×1350 slides render from trusted templates; same-origin image and fonts load; PNG blobs are non-empty; ZIP filenames/content are deterministic and safe.

**Tests to add/run:** All three templates and both scripts; long-text overflow; image decode failure; fonts-ready wait; ZIP manifest; safe HTML escaping; JSON revalidation.

**Risk:** `html-to-image` font/CORS behavior differs in production browsers.

**Complexity:** L.

### T-2.10 — Wire the bounded pipeline

**Goal:** Integrate every M2 component into one fail-closed request.

**Files likely involved:** `lib/jobs/runner.ts`, `lib/pipeline/index.ts`, API handlers, `app/page.tsx`, integration tests.

**Dependencies:** T-2.02–T-2.09.

**Acceptance criteria:** Correct provider is chosen; five stages are ordered; per-call and overall aborts work; one transient retry is allowed; rendering completes client-side; public errors are redacted.

**Tests to add/run:** End-to-end synthetic China/Singapore runs; research incomplete; provider retry; schema failure; grounding failure; render retry; 120-second timeout; secret redaction.

**Risk:** Integration discovers incompatible contracts late.

**Complexity:** L.

## M3 tickets

### T-3.01 — Containerize the complete app

**Goal:** Reproduce the judged runtime locally as a production container.

**Files likely involved:** `Dockerfile`, `.dockerignore`, `next.config.ts`, container smoke scripts.

**Dependencies:** T-2.10.

**Acceptance criteria:** Multi-stage image contains standalone app only; runs non-development server on `0.0.0.0:3000`; health and synthetic end-to-end flow pass.

**Tests to add/run:** `docker build`; local container health; submit/poll/image flow; browser export against container; image history secret scan.

**Risk:** Native/browser dependencies or fonts missing from minimal image.

**Complexity:** M.

### T-3.02 — Deploy to Nosana

**Goal:** Publish the complete app through one secure Nosana deployment.

**Files likely involved:** `deploy/nosana-job.example.json`, deployment script/notes, immutable image reference.

**Dependencies:** T-1.05, T-3.01.

**Acceptance criteria:** One running replica exposes port 3000; required secrets are confidential; public health passes; deployment URL and immutable image tag are recorded.

**Tests to add/run:** Deployment status; public health; secret inspection; external reachability to AI&, Tavily, and Daytona; restart behavior disclosure.

**Risk:** Market scheduling, credits, container pull, outbound networking, or secret injection.

**Complexity:** M.

### T-3.03 — Run live provider and end-to-end preflight

**Goal:** Verify the exact judged path with current sessions and public networking.

**Files likely involved:** `scripts/smoke/*`, manual checklist, no product changes unless a defect is found.

**Dependencies:** T-3.02; current RedNote login.

**Acceptance criteria:** Both live targets produce ≥3 sources, grounded output, three PNGs, and valid ZIPs from the public URL under 120 seconds.

**Tests to add/run:** AI& smoke; Tavily smoke; RedNote/Daytona smoke; China E2E; Singapore E2E; inspect logs for secrets.

**Risk:** Transient provider/platform latency immediately before judging.

**Complexity:** M.

### T-3.04 — Apply accessibility and demo polish

**Goal:** Remove friction without changing scope or architecture.

**Files likely involved:** page/components/styles, seeded fixture, accessibility checklist.

**Dependencies:** M2; may run in parallel with T-3.01.

**Acceptance criteria:** Japanese-first flow, English subtitles, focus states, labels, keyboard flow, tablet usability, fictional banner, and honest provider wording pass review.

**Tests to add/run:** Keyboard-only pass; automated accessibility scan if available; 1280 px and tablet viewport screenshots; long-content visual check.

**Risk:** Cosmetic work delays deployment.

**Complexity:** S.

### T-3.05 — Add optional sponsor transparency

**Goal:** Make runtime integrations obvious without coupling core behavior to the panel.

**Files likely involved:** `components/results/PipelineMetadata.tsx`, safe metadata serializers.

**Dependencies:** T-3.03; skip if the core is not already green.

**Acceptance criteria:** Panel shows provider/model/count/timing/worker/runtime metadata only; no raw payload or secret; removing it does not affect generation/export.

**Tests to add/run:** Metadata allowlist; secret-pattern redaction; hidden/absent optional state.

**Risk:** Accidentally exposing request identifiers or tokens.

**Complexity:** S.

### T-3.06 — Rehearse the 90-second judging path

**Goal:** Turn the working product into a concise, criterion-aligned demonstration.

**Files likely involved:** `docs/demo-script.md` or presenter notes.

**Dependencies:** T-3.03.

**Acceptance criteria:** Script covers Japan/culture fit, real problem, live evidence, non-literal adaptation, trusted facts, Japanese review, sponsor code paths, and download; rehearsal stays within target.

**Tests to add/run:** Timed rehearsal; fresh-browser run; one failure/retry narration; verify every spoken integration claim against the UI/code.

**Risk:** Overexplaining architecture before showing value.

**Complexity:** S.

