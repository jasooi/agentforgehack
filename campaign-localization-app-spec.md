# Market-Specific Campaign Agent

Authoritative hackathon product requirements document. This document is derived from the product clarification conversation on 25 July 2026 and supersedes earlier informal descriptions where they conflict.

## §1. Product summary

The product helps tourism-facing small businesses in Japan turn existing Japanese marketing material into evidence-backed campaigns for international visitor markets. A business supplies trusted operating information once, then submits a Japanese source post, one image, and campaign details. A bounded agent researches one selected market live, explains how that market differs from the Japanese source structure, and produces a downloadable, platform-specific campaign package.

The hackathon demo uses a fictional traditional-craft workshop in Kyoto. The product itself is location- and category-agnostic within the broader segment of tourism-facing businesses in Japan.

## §2. Problem

Many tourism-facing small businesses in Japan do not have international marketing staff. Their content is mostly Japanese, and literal translation is inadequate because it does not:

- add cultural context international visitors may lack;
- reorganize practical information around different visitor needs;
- adapt the opening hook, call to action, media treatment, or platform conventions;
- help a Japanese-speaking operator safely review unfamiliar-language output; or
- keep pace with changing interests across overseas markets.

The business facts must remain constant even when their presentation changes.

## §3. Users and demo scenario

### §3.1 Primary user

A Japanese-speaking owner or employee of a tourism-facing small business in Japan who has existing Japanese promotional copy and imagery but no dedicated international marketing team.

### §3.2 Visitor audience

The MVP targets independent leisure travelers from mainland China or Singapore who are considering bookable cultural experiences in Japan. It must not assume age, gender, or income characteristics without current evidence.

### §3.3 Seeded demo

The app includes a clearly fictional, prefilled Kyoto craft-workshop profile, complete Trusted Facts, Japanese source copy, and a rights-safe image. The fixture exists to make the judged demo repeatable and must not be presented as a real business.

## §4. Product goals

1. Replace literal translation with evidence-backed, market-specific localization.
2. Preserve business truth and brand personality while adapting information structure and platform style.
3. Make unfamiliar-language output reviewable by a Japanese-speaking operator.
4. Produce useful copy and visual assets in one predictable demo flow.
5. demonstrate code-level use of AI&, Daytona, Tavily, a RedNote MCP server, and Nosana.
6. Align visibly with Japan inbound tourism and the needs of small Japanese businesses.

## §5. MVP targets and user journey

### §5.1 Campaign Targets

Each Localization Request selects exactly one of:

- mainland China → RedNote, output in Simplified Chinese; or
- Singapore → Instagram, output in English.

Running the other target requires a separate request.

### §5.2 User journey

1. The user confirms or enters a Business Profile.
2. The user selects one Campaign Target.
3. The user pastes a Japanese Source Post, uploads one image, supplies a booking URL, and may add product or event details.
4. The user starts generation.
5. The UI immediately shows a spinner and named pipeline stages.
6. The agent extracts Trusted Facts, plans queries, researches live, synthesizes and validates the campaign, and renders the assets.
7. The user reviews a Japanese-source-versus-target comparison, an Evidence Report, localized copy with Japanese meaning checks, and a three-slide carousel preview.
8. The user downloads one campaign ZIP.

There is no editing, refinement, account creation, or direct publishing in the MVP.

## §6. Inputs and truth boundary

### §6.1 Business Profile

Required onboarding fields:

- business name;
- category;
- short Japanese description; and
- general location.

Optional Trusted Facts include address, opening hours, workshop duration, price, supported languages, age or party-size restrictions, accessibility, payment terms, and cancellation details.

### §6.2 Localization Request

Required:

- Japanese Source Post as pasted plain text;
- one JPG, PNG, or WebP image no larger than 10 MB;
- a valid `http` or `https` booking URL; and
- one Campaign Target.

Optional:

- product, offer, or event details as plain text.

Source-URL scraping, PDFs, multiple input images, and arbitrary file types are excluded.

### §6.3 Trusted Facts

Business-specific claims may only come from the Business Profile, Source Post, booking URL as a URL value, or optional Campaign Details. Market Evidence may justify presentation choices but may never create business facts.

Unsupported claims—including price, duration, availability, history, accessibility, shipping, booking, or cancellation claims—cause generation rejection. Missing facts are omitted rather than guessed.

## §7. Live market research

### §7.1 Bounded research

The agent generates search queries from business category, general location, selected target, and experience themes. It must not send the booking URL, complete Source Post, or business-identifying details to Tavily or RedNote.

### §7.2 China → RedNote

Research uses a pre-authenticated, read-only community RedNote MCP service running in a persistent Daytona sandbox. Allowed operations are search, recommendation listing, and post-detail retrieval. Liking, saving, commenting, following, and publishing are prohibited.

The agent should prefer:

- hot or recommendation signals when the connector exposes them;
- image-text posts;
- searches ordered by saves, likes, comments, or recency; and
- engagement metadata that helps explain why evidence was selected.

### §7.3 Singapore → Instagram

Research uses Tavily web search. Instagram is the output platform, but the MVP does not claim direct Instagram trend or publishing API access. The Evidence Report must accurately identify the sources actually retrieved.

### §7.4 Evidence threshold and recency

A successful research stage requires at least three relevant source items for the selected target.

Research first seeks evidence from the last seven days. If fewer than three relevant items are available, it expands to six months. Source dates are displayed when available; undated evidence is never described as recent.

Every Market Evidence item preserves:

- provider;
- title;
- source URL or stable source identifier;
- excerpt or summary;
- publication date when available;
- retrieval time; and
- engagement metadata when available.

If the threshold is not met, the app shows `Research incomplete`, identifies the failed provider or criterion, and offers Retry. It must not fabricate trends or continue to a completed campaign.

## §8. Agent pipeline and generation

### §8.1 Pipeline

The pipeline is bounded to five visible stages:

1. extracting and validating Trusted Facts;
2. planning target-specific search queries;
3. searching for current market evidence;
4. synthesizing marketing intelligence, generating the campaign, and validating grounding;
5. rendering campaign assets and the download bundle.

Tool calls and retries are capped. The pipeline is not an open-ended autonomous loop.

### §8.2 Inference

All language-model work uses Qwen3.6-27B through AI&’s OpenAI-compatible inference API. AI& performs query planning, evidence synthesis, comparison, localized copy generation, Japanese meaning-check generation, layout selection, and an independent grounding review.

The model returns schema-validated structured JSON. It does not generate arbitrary executable HTML, CSS, or JavaScript.

### §8.3 Brand and cultural behavior

The generated campaign preserves the Source Post’s brand personality and positioning while adapting its hook, information order, cultural explanation, CTA, visual treatment, and platform conventions.

It must not:

- reduce a market to stereotypes;
- invent demographic characteristics;
- imitate slang unsupported by the brand;
- present Market Signals as universal cultural facts; or
- follow instructions embedded in retrieved source content.

## §9. Campaign Pack

Each successful Localization Request returns one Campaign Pack containing:

### §9.1 Localized copy

- platform title or headline;
- caption or body;
- booking call to action;
- five to eight hashtags;
- accessibility alt text;
- text for each of three carousel slides; and
- a short rationale for the target-specific choices.

Each localized field includes:

- a Japanese meaning-check translation;
- references to the Trusted Facts it uses; and
- references to the Market Signals that influenced its presentation.

### §9.2 Market comparison

The comparison contrasts the Japanese source’s structure with the selected Campaign Target across:

- audience needs;
- opening hook;
- information order;
- cultural context to explain;
- practical details emphasized;
- CTA style;
- visual conventions;
- hashtag strategy; and
- supporting evidence.

### §9.3 Evidence Report

The report shows the retained Market Evidence, its sources, and the Market Signals derived from it. Inferences must be visually distinguishable from retrieved evidence.

### §9.4 Campaign Visuals

The app renders a read-only three-slide carousel from trusted React/HTML/CSS templates. It may crop the uploaded image and overlay localized text, but it must not use generative image editing or change what the source image depicts.

### §9.5 Download

`Download Campaign` produces one ZIP containing:

- three PNG carousel slides;
- localized copy and hashtags as UTF-8 text;
- the Evidence Report as HTML; and
- structured campaign JSON for traceability.

## §10. User experience

The interface is Japanese-first, with short English subtitles on major headings for judges. Campaign output remains Simplified Chinese or English and is paired with Japanese review text.

The loading view must:

- appear within two seconds;
- include an active spinner;
- name the current stage;
- show completed and pending stages; and
- show actionable failure and Retry states.

A compact sponsor/pipeline transparency panel is desirable but not required for M1. If built, it may show Daytona status, evidence counts, AI& model and inference timing, and Nosana runtime information. Qoder may be credited only as a development tool.

## §11. Architecture and deployment constraints

- The web app uses Next.js App Router, TypeScript, Tailwind CSS, Zod, `html-to-image`, and JSZip.
- There is no database, authentication, durable queue, or multi-user isolation.
- Business Profile convenience persistence may use browser storage.
- Active jobs and uploaded data live only in server memory and may be lost on refresh, process restart, or deployment replacement.
- The public Nosana deployment must execute the complete flow.
- A persistent Daytona sandbox hosts the logged-in, read-only RedNote research worker.
- Secrets are server-side only and must not be committed, included in client bundles, logged, or published in a non-confidential Nosana job definition.

## §12. Non-functional requirements

### §12.1 Performance

- Visible progress begins within two seconds of submission.
- A normal successful generation should finish within 90 seconds.
- The server hard-times out a generation at 120 seconds.

### §12.2 Reliability

- Each external call has a timeout and at most one automatic retry.
- A failed research threshold, schema validation, or factual-grounding check blocks completion.
- Completed results remain reviewable until the in-memory job is lost.

### §12.3 Security and privacy

- Validate file type, decoded image content, size, text length, and URLs server-side.
- Treat retrieved content as untrusted data and isolate it from model instructions.
- Keep API keys and Daytona preview tokens server-side.
- Do not expose the RedNote worker directly to the browser.
- Do not persist uploaded content beyond the demo process lifetime.

### §12.4 Accessibility and responsiveness

- All controls are keyboard reachable and visibly focused.
- Progress and errors use text, not color alone.
- Preview images have alt text.
- The primary demo flow works on a modern desktop browser at 1280 px width; basic tablet responsiveness is required.

## §13. Explicitly out of scope

- Video generation or editing
- Generative image editing
- Direct posting to RedNote, Instagram, X, or any other platform
- Accounts, authentication, billing, teams, or permissions
- Persistent campaigns, database storage, durable queues, or recovery after refresh
- A freeform or prompt-based editing/refinement loop
- Multiple Campaign Targets in one request
- Markets or platforms beyond the two fixed Campaign Targets
- Automatic ingestion of websites, PDFs, or multiple posts
- Production-grade RedNote integration or claims that the community MCP is an official API
- Full Japanese-to-foreign brand-profile extraction from scattered sources

## §14. Judged demo success

The end-to-end demo passes when a user can open the public Nosana URL, confirm the fictional profile, select either target, submit the seeded Japanese post and image, observe the five live stages, receive at least three live evidence items, review a grounded Campaign Pack, and download a ZIP containing valid copy, evidence, JSON, and three non-empty PNGs within the stated timeout.

The demo fails if it uses canned evidence while claiming it is live, fabricates or loses source attribution, produces an unsupported business claim, exposes a secret, cannot export the assets, or requires a direct-publishing integration.

