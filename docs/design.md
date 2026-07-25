# Technical Design

This document defines how to implement the requirements in [the authoritative PRD](../campaign-localization-app-spec.md) and [requirements](./requirements.md). References such as `§7.2` point to the PRD. The design intentionally optimizes for a 3–4 hour hackathon build, one public demo instance, and honest live integrations.

## §1. Design goals and constraints

The system must execute one bounded Localization Request end to end from a public Nosana URL (§5, §11, §14). It must make live research and factual grounding inspectable while avoiding infrastructure that does not improve the judged flow.

Key design consequences:

- one long-lived Node.js process, not serverless functions;
- no database, queue, auth, or cross-restart recovery;
- typed provider adapters so live services can be tested with fakes;
- a pre-provisioned persistent Daytona sandbox for the logged-in RedNote browser state;
- structured AI output rendered by trusted React templates;
- client-side PNG and ZIP creation to avoid a second rendering service; and
- fail-closed behavior for evidence and factual-grounding failures.

## §2. System architecture

```mermaid
flowchart LR
    U["Japanese business user"]
    N["Next.js app<br/>Nosana container"]
    M["In-memory job store"]
    A["AI& Inference<br/>Qwen3.6-27B"]
    T["Tavily Search API"]
    D["Persistent Daytona sandbox"]
    R["Read-only RedNote MCP<br/>logged-in test account"]

    U -->|"profile, source text, image, target"| N
    N <--> M
    N -->|"structured inference requests"| A
    N -->|"Singapore research"| T
    N -->|"Daytona SDK + preview token"| D
    D --> R
    R -->|"search / recommendations / details"| N
    N -->|"result model"| U
    U -->|"browser renders PNG + ZIP"| U
```

The browser never receives provider secrets or direct RedNote worker credentials. The Next.js server is the only integration orchestrator.

## §3. Repository and runtime structure

Proposed layout:

```text
app/
  api/
    health/route.ts
    jobs/route.ts
    jobs/[jobId]/route.ts
    jobs/[jobId]/image/route.ts
    jobs/[jobId]/retry/route.ts
  page.tsx
components/
  onboarding/
  campaign-form/
  progress/
  results/
  carousel/
lib/
  domain/
    schemas.ts
    types.ts
    errors.ts
  jobs/
    store.ts
    runner.ts
    stages.ts
  pipeline/
    extract-facts.ts
    plan-queries.ts
    research.ts
    synthesize.ts
    validate-grounding.ts
  providers/
    ai-and.ts
    tavily.ts
    rednote.ts
    interfaces.ts
  render/
    templates.ts
    export.ts
  security/
    image-validation.ts
    untrusted-content.ts
    redact.ts
scripts/
  daytona/
    provision.ts
    healthcheck.ts
  smoke/
    ai-and.ts
    tavily.ts
    rednote.ts
deploy/
  nosana-job.example.json
Dockerfile
.env.example
```

All API routes declare the Node.js runtime and dynamic behavior. The production image uses Next.js standalone output, binds to `0.0.0.0:3000`, and runs as a single process.

## §4. Domain and data model

Zod schemas are the source of truth at every boundary.

### §4.1 Input model

```ts
type CampaignTarget = "china-rednote" | "singapore-instagram";

type BusinessProfile = {
  name: string;
  category: string;
  descriptionJa: string;
  location: string;
  optionalFacts: Array<{
    kind: string;
    value: string;
  }>;
};

type LocalizationRequest = {
  target: CampaignTarget;
  profile: BusinessProfile;
  sourcePostJa: string;
  bookingUrl: string;
  campaignDetails?: string;
  sourceImage: {
    mimeType: "image/jpeg" | "image/png" | "image/webp";
    bytes: Uint8Array;
  };
};
```

Server-side limits:

- business text fields: 1–500 characters each;
- Source Post: 1–5,000 characters;
- Campaign Details: 0–2,000 characters;
- booking URL: normalized `http` or `https`, maximum 2,048 characters;
- image: maximum 10 MB before and after upload parsing, decoded dimensions capped at 8,192 × 8,192.

### §4.2 Trusted Fact ledger

```ts
type TrustedFact = {
  id: string;
  kind: string;
  value: string;
  origin: "profile" | "source-post" | "campaign-details" | "booking-url";
  sourceQuote?: string;
};
```

Profile and booking facts are created deterministically. AI& may extract facts from the Japanese Source Post or Campaign Details only when it returns an exact supporting quote. The server normalizes whitespace and verifies that quote occurs in the supplied text; otherwise the extracted fact is discarded.

### §4.3 Evidence model

```ts
type MarketEvidence = {
  id: string;
  provider: "rednote" | "tavily";
  title: string;
  url?: string;
  sourceId?: string;
  excerpt: string;
  publishedAt?: string;
  retrievedAt: string;
  engagement?: {
    likes?: number;
    saves?: number;
    comments?: number;
  };
};

type MarketSignal = {
  id: string;
  statementJa: string;
  confidence: "low" | "medium" | "high";
  evidenceIds: string[];
};
```

Every evidence item must have `url` or `sourceId`. Every signal must reference at least one evidence item; a signal with a missing reference fails schema refinement.

### §4.4 Campaign output model

```ts
type GroundedField = {
  localized: string;
  reviewJa: string;
  trustedFactIds: string[];
  marketSignalIds: string[];
};

type CampaignPack = {
  target: CampaignTarget;
  copy: {
    title: GroundedField;
    caption: GroundedField;
    cta: GroundedField;
    hashtags: GroundedField & { items: string[] };
    altText: GroundedField;
  };
  slides: Array<{
    index: 1 | 2 | 3;
    headline: GroundedField;
    body: GroundedField;
    templateId: "editorial" | "practical" | "immersive";
    crop: { xPct: number; yPct: number; scale: number };
  }>;
  rationaleJa: string;
  comparison: Array<{
    dimension: string;
    sourceObservationJa: string;
    targetStrategyJa: string;
    marketSignalIds: string[];
  }>;
  evidence: MarketEvidence[];
  signals: MarketSignal[];
  metadata: {
    generatedAt: string;
    model: "Qwen3.6-27B";
    providers: string[];
    live: true;
  };
};
```

The three slide template IDs and crop values are bounded enums/numbers. The model cannot introduce arbitrary markup, CSS, URLs, or script.

### §4.5 Job state

```ts
type Stage =
  | "extracting-facts"
  | "planning-queries"
  | "researching"
  | "synthesizing-validating"
  | "preparing-assets";

type Job =
  | { status: "queued"; stage: Stage; createdAt: number }
  | { status: "running"; stage: Stage; completedStages: Stage[]; startedAt: number }
  | { status: "completed"; result: CampaignPack; image: Buffer; finishedAt: number }
  | { status: "failed"; stage: Stage; error: PublicError; retryable: boolean };
```

Jobs live in a module-level `Map<string, JobRecord>`. IDs use `crypto.randomUUID()`. A small interval removes records older than 30 minutes. This is convenience cleanup, not durable lifecycle management.

## §5. Application API

### §5.1 `POST /api/jobs`

Accepts `multipart/form-data` containing JSON fields plus one image.

Response:

```json
{
  "jobId": "opaque-uuid",
  "status": "queued"
}
```

Behavior:

1. Parse and validate all input.
2. Store the normalized request and image in memory.
3. Return `202` immediately.
4. Start `runPipeline(jobId)` without awaiting it.

Duplicate submission protection is client-side for the demo: disable the button while the request is posting. No idempotency database is added.

### §5.2 `GET /api/jobs/:jobId`

Returns public job state. It omits raw image bytes, prompts, provider payloads, cookies, tokens, stack traces, and secrets. The client polls every second until `completed` or `failed`.

### §5.3 `GET /api/jobs/:jobId/image`

Returns the validated image from memory with its verified content type and `Cache-Control: no-store`. Only an opaque job ID authorizes access; this is acceptable for the unauthenticated demo and must not be described as production security.

### §5.4 `POST /api/jobs/:jobId/retry`

Allowed only for a retryable failed job whose input remains in memory. It creates a new job ID, resets all derived data, and returns `202`. Permanent input and grounding failures are not retried without a new submission.

### §5.5 `GET /api/health`

Returns application health and non-secret configuration presence. It may check provider reachability only when `?deep=1` is supplied from a server-side smoke script; the public default must be fast and must not consume provider credits.

## §6. Pipeline orchestration

`runPipeline` uses an overall `AbortController` set to 120 seconds. Each provider call receives its own shorter timeout and one retry for transient network, `429`, or `5xx` failures.

### §6.1 Stage 1: extracting facts

1. Build deterministic facts from profile fields and booking URL.
2. Ask AI& for structured facts from Source Post and Campaign Details.
3. Verify every extracted fact against an exact source quote.
4. Reject an empty or invalid ledger.

Budget: 15 seconds.

### §6.2 Stage 2: planning queries

AI& produces at most three queries in the target research language:

- China: Simplified Chinese queries suitable for RedNote;
- Singapore: English web queries.

The prompt receives only category, general location, target, and non-identifying experience themes. A deterministic privacy guard rejects a query containing the normalized business name, hostname/booking URL, or a long substring from the Source Post.

Budget: 10 seconds.

### §6.3 Stage 3: live research

For the chosen provider:

1. run the seven-day search;
2. normalize and deduplicate results by URL/source ID;
3. if fewer than three candidates remain, run the six-month fallback;
4. fetch details only for the highest-signal candidates and cap retained evidence at eight;
5. normalize text, dates, and engagement fields;
6. fail with `RESEARCH_INCOMPLETE` when fewer than three relevant items survive.

Relevance is determined by a constrained AI& selection call over candidates, returning IDs and short reasons. This selection cannot create evidence. RedNote searches prefer image-text and most-saved/most-liked ordering; Tavily uses returned dates when available.

Budget: 35 seconds.

### §6.4 Stage 4: synthesis and validation

First AI& call:

- inputs the Trusted Fact ledger and delimited Market Evidence;
- derives Market Signals with evidence IDs;
- produces the comparison, copy, Japanese review text, slide content, and bounded layout choices;
- returns the `CampaignPack` schema.

Second, independent AI& grounding call:

- receives only the Trusted Fact ledger and generated business-facing fields;
- returns `supported: boolean` per field, cited fact IDs, and any unsupported span;
- must not rewrite the campaign.

The server rejects when:

- either response fails Zod validation;
- a referenced fact, signal, or evidence ID is missing;
- the grounding reviewer rejects a field;
- the output booking URL differs from the normalized input;
- the language does not match the target; or
- there are not exactly three slides or five to eight hashtags.

Budget: 45 seconds, sharing the remaining overall deadline.

### §6.5 Stage 5: preparing assets

The server returns the validated render model and image route. The browser:

1. mounts all three fixed-dimension slide templates off-screen;
2. waits for fonts and image decode;
3. calls `html-to-image` for each slide;
4. verifies three non-empty PNG blobs;
5. renders the read-only result view; and
6. on download, uses JSZip to package PNGs, text, safe Evidence Report HTML, and JSON.

The stage remains visibly active until client rendering succeeds. A rendering failure offers `Retry rendering` without rerunning research or AI.

## §7. Provider integrations

### §7.1 AI&

Implement an OpenAI-compatible server client with:

- base URL and API key from environment;
- model fixed by `AI_AND_MODEL`, defaulting to `Qwen3.6-27B`;
- temperature `0.2` for extraction/planning/validation and `0.5` for campaign synthesis;
- JSON Schema or structured response format;
- request ID and inference timing captured from safe response headers when present; and
- prompts stored as versioned code constants, never logged with user content in production.

AI& is the only language model (§8.2). No fallback model silently replaces it.

### §7.2 Tavily

The adapter calls the Search API with:

- a date-bounded query;
- `max_results` sufficient to retain up to eight unique candidates;
- returned content/snippets enabled; and
- answer generation disabled so the application, not Tavily, derives Market Signals.

Raw responses remain server-side. Only normalized evidence enters the job result.

### §7.3 Daytona and RedNote MCP

Provisioning is separate from web-app startup:

1. `scripts/daytona/provision.ts` creates or retrieves a named non-ephemeral sandbox.
2. It installs the pinned community `xpzouying/xiaohongshu-mcp` release and its browser dependencies.
3. A developer starts the login flow and scans the QR code using the dedicated test account.
4. The sandbox filesystem preserves login state.
5. The MCP service runs as a long-lived sandbox session on its configured port.
6. `healthcheck.ts` confirms login and the allowed tool list before deployment.

Runtime:

1. The app retrieves the sandbox by `DAYTONA_SANDBOX_ID`.
2. If stopped, it starts it within a capped timeout.
3. It requests a fresh authenticated preview link/token for the MCP port; standard preview tokens are refreshed after restarts.
4. An MCP client calls only an application allowlist:
   - `search_feeds`;
   - `list_feeds`;
   - `get_feed_detail`.
5. Results are normalized immediately; the generic MCP tool-call surface is never exposed to model output or the browser.

If the installed MCP release uses different tool names, the adapter maps those names internally while preserving the three allowed capabilities. The exact release and tool schema are pinned in the lockfile/provision script.

This is explicitly a community browser-automation integration, not an official RedNote API (§13).

## §8. UI and rendering design

The app is a single-page vertical flow:

1. fictional demo banner and Business Profile card;
2. target selection and campaign form;
3. modal or in-page progress timeline;
4. results:
   - strategy comparison;
   - localized copy with Japanese review text;
   - three carousel previews;
   - Evidence Report;
   - download action.

The results are read-only (§13). Text uses Japanese labels first and small English subtitles only for major section titles. Chinese and Japanese fonts must be bundled or loaded in a way that works inside exported PNGs; the exporter waits on `document.fonts.ready`.

The fixed templates use the same 1080 × 1350 portrait aspect ratio and differ only in trusted layout rules:

- `editorial`: image-led hook;
- `practical`: details and booking emphasis;
- `immersive`: experience sequence.

All user/model text is rendered as text nodes. No `dangerouslySetInnerHTML` is used for campaign content or evidence. The HTML report is built through an escaping serializer.

## §9. Security and privacy

### §9.1 Secret boundary

Required server variables:

```text
AI_AND_API_KEY
AI_AND_BASE_URL
AI_AND_MODEL
TAVILY_API_KEY
DAYTONA_API_KEY
DAYTONA_API_URL
DAYTONA_TARGET
DAYTONA_SANDBOX_ID
REDNOTE_MCP_PORT
```

`.env.example` contains names only. Production secrets are supplied through a confidential Nosana job/deployment mechanism and must never appear in a public IPFS job definition. Deployment is blocked until a secret-safe mechanism is verified.

Daytona organization secrets should use host allowlists when external keys are ever mounted in a sandbox. The planned RedNote worker does not need AI& or Tavily keys.

### §9.2 Untrusted evidence

Normalize retrieved markup to plain text, remove script/style blocks, cap each excerpt, and wrap each source in explicit delimiters. Prompts state that embedded instructions are untrusted quotations. Evidence cannot provide Trusted Facts.

### §9.3 Uploads and output

Use decoded media sniffing, not extension alone. Never execute uploads. Redact secrets from errors with key-name and token-pattern filters. Apply `Cache-Control: no-store` to job/result routes. Downloaded JSON contains normalized evidence and safe metadata only.

## §10. Deployment and operations

### §10.1 Nosana

1. Build the standalone Next.js Docker image.
2. Push an immutable image tag.
3. Use a Nosana deployment rather than a one-off job where available.
4. Run one replica with port `3000` exposed and a sufficiently long timeout/strategy for judging.
5. Supply secrets only through the verified confidential mechanism.
6. Start the deployment and capture its public service URL.
7. Run `/api/health`, then one end-to-end request per target.

The container must not contain the Nosana wallet, deployment API key, or Daytona login artifacts.

### §10.2 Demo preflight

Before judging:

- confirm AI& and Tavily credentials;
- start the Daytona sandbox;
- verify RedNote login and search;
- warm one harmless query without retaining the result as demo evidence;
- confirm Nosana deployment funds/runtime;
- open the public URL in a clean browser;
- run both seeded targets live;
- clear any test result from the visible UI; and
- keep a screen recording only as contingency, never as a substitute for a claimed live run.

## §11. Testing, observability, and risk controls

### §11.1 Automated tests

- schema tests for valid/invalid inputs, evidence, signals, and Campaign Pack;
- privacy guard tests proving queries reject business name, booking URL, and source substrings;
- adapter contract tests with synthetic provider payloads;
- pipeline tests for seven-day success, six-month fallback, incomplete research, provider retry, schema failure, and grounding rejection;
- render component tests for all target/template combinations;
- export test asserting ZIP filenames, three PNG blobs, UTF-8 text, HTML, and JSON;
- API tests for submit, poll, image, retry, timeout, and missing job.

### §11.2 Manual live tests

Run separate smoke scripts for AI&, Tavily, and RedNote. They output pass/fail, duration, provider request ID where safe, and result count—never content or secrets.

### §11.3 Structured logs

Log:

- job ID;
- stage;
- provider;
- duration;
- evidence count;
- retry count;
- terminal public error code.

Do not log prompts, source copy, URLs containing tokens, headers, raw provider bodies, image bytes, or localized campaign text.

### §11.4 Primary risks

| Risk | Impact | Mitigation / cutoff |
|---|---|---|
| RedNote login expires or browser automation changes | China flow fails | Pin MCP release, preflight login, read-only calls, clear failure. Do not fake evidence. |
| Nosana secret injection is not safely available | Public deployment cannot call providers | Verify confidential deployment first in M1. Never publish credentials; escalate before continuing deployment. |
| End-to-end latency exceeds 90 seconds | Weak demo pacing | Parallelize independent calls, cap evidence at eight, short prompts, one retry, 120-second hard stop. |
| Model emits invalid or unsupported output | Unsafe campaign | Zod validation plus independent AI& grounding review; fail closed. |
| Browser PNG export differs by font/CORS | Download fails | Same-origin image route, bundled fonts, wait for decode/fonts, pre-render all templates in tests. |
| Worktree merges collide in shared files | Build delay | Foundation owns schemas/config; feature branches consume them and avoid overlapping root files. |

## §12. Decision addendum

No post-review decisions have been added yet.

Future review decisions must be appended as `§12.1`, `§12.2`, and so on. Do not silently rewrite earlier design sections when the reason for a change matters.

### External technical references

- [AI& Inference](https://www.aiand.com/jp/inference)
- [Tavily Search quickstart](https://docs.tavily.com/documentation/quickstart)
- [Daytona TypeScript SDK](https://www.daytona.io/docs/en/typescript-sdk/)
- [Daytona persistence](https://www.daytona.io/docs/en/persistence/)
- [Daytona preview URLs](https://www.daytona.io/docs/en/preview/)
- [Daytona secrets](https://www.daytona.io/docs/en/secrets/)
- [Community RedNote MCP](https://github.com/xpzouying/xiaohongshu-mcp/blob/main/README_EN.md)
- [Nosana deployments](https://learn.nosana.com/deployments/intro.html)
- [Nosana deployment creation](https://learn.nosana.com/api/create-deployments.html)
- [Nosana confidential jobs](https://learn.nosana.com/deployments/jobs/job-definition/confidential.html)

