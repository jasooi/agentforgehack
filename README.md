# Visitor Campaign Localization

An agent that turns a Kyoto craft business's trusted Japanese post into a
market-native RedNote or Instagram **Campaign Pack** — localized copy + a
platform visual + a market rationale + an evidence report — **without ever
distorting a single business fact.**

---

## The pitch

**One-liner (for judges):**
> A Kyoto craft workshop has a beautiful Japanese post but can't reach Chinese
> or Singaporean travelers. Our agent researches — live — what actually makes
> *that* audience save a post on *that* platform, then rewrites the business's
> own post to match, and a second agent guarantees it never invents a price,
> a claim, or a fake "500-year tradition." You get publish-ready RedNote and
> Instagram packs with the evidence behind every choice.

**Why it's an agent, not a translator (say this out loud):**
Three things a chatbot can't do, and we do:
1. **It researches the live market.** It doesn't translate words — it searches
   what's trending for that audience/platform *right now*, judges whether the
   results are good enough, and re-searches when they're thin. That decide →
   act → observe loop is the agent.
2. **It's grounded.** A separate auditor agent (on a different model) checks
   every claim against the business's Trusted Facts and sends it back to be
   rewritten if anything drifts. That's the trust unlock a real business needs.
3. **It shows its work.** The Evidence Report means the owner sees *why* the
   agent said "lead with the hands-on hook for RedNote."

**Team-formation pitch (3 sentences, for 11:30):**
> "I'm building an agent that localizes a Kyoto business's promo post into
> market-native RedNote and Instagram campaigns — but the twist is it does live
> market research per audience and a second agent fact-checks it against the
> business's real data so it never hallucinates a price or a claim. It's a real
> agent swarm — research loop + localizer + grounding auditor — on Qwen, GMI,
> Daytona. I've got the agent backend scaffolded; I need a frontend dev and
> someone on visuals."

**Why it wins on the rubric:**
- **Theme** — food/craft/fashion tourism in Kyoto, dead center of the theme.
- **Innovation** — "live market research + grounded, auditable localization"
  is not a thing generic translators do.
- **Real problem** — inbound businesses genuinely can't produce per-market
  social content, and fear AI making things up. We solve both.
- **Sponsors** — Qwen (reasoning + VL), GMI (independent auditor), Daytona
  (sandboxed code), optionally ai& ("stays in Japan") + Nosana. Honest, code-level.

---

## Architecture (the agent swarm)

```
  Business Profile + Source Post + Campaign Details + Campaign Target
                              │
                              ▼
        ┌─────────────────────────────────────────┐
        │  AGENT 1: Research   (Qwen reasoning)     │  ← tools: market_search, fetch_url
        │  loop: search → judge → re-search →       │     the real agentic loop
        │  derive Market Signals + Evidence Report  │
        └─────────────────────────────────────────┘
                              │  signals + evidence
                              ▼
        ┌─────────────────────────────────────────┐
        │  AGENT 2: Localize   (Qwen)               │  ← grounded to Trusted Facts only
        │  → LocalizedCopy + CampaignVisual spec    │
        └─────────────────────────────────────────┘
                              │  draft
                              ▼
        ┌─────────────────────────────────────────┐
        │  AGENT 3: Guardian   (GMI — diff model)   │  ← independent grounding audit
        │  passed? ─ no ─► send issues back to #2 ──┘     (2nd agentic loop)
        │  yes ▼
        └─────────────────────────────────────────┘
                              ▼
                        Campaign Pack
     (copy + visual spec + rationale + evidence report + grounding verdict)
```

Everything lives in `src/`. `src/lib/agent-loop.ts` (~90 lines) is the entire
"framework" — no ADK, no LangChain. Cap iterations, dispatch tools, done.

---

## What YOU build (agents) vs. FE

| You (agents / backend)                          | FE teammate                                  |
| ----------------------------------------------- | -------------------------------------------- |
| `src/lib/*`, `src/agents/*`                     | onboarding form (Business Profile)           |
| `POST /api/localize` (already stubbed)          | upload Source Post + pick Campaign Target    |
| streaming step events (optional, big demo win)  | render Campaign Pack + Evidence Report        |
| Guardian pass/fail loop                         | render Campaign Visual (text/layout over the real image, per aspect ratio) |

**The visual, pragmatically:** the *agent* outputs a visual **spec** (headline,
subhead, focusHint, aspect ratio) — it never generates or invents image
pixels. FE renders that spec as text/layout over the **real** source image
(canvas / Satori / `sharp`). Optionally Qwen-VL reads the source image to fill
`focusHint`, and optionally Daytona runs the compositing code (`src/lib/sandbox.ts`).
This keeps your side deterministic and demo-safe.

---

## Build plan (agent side, ~3.5h window)

**Phase 0 — running skeleton (first 30 min)**
- `npm install`, copy `.env.example` → `.env`, drop in the Qwen key.
- `npm run agent:smoke` → you get a full Campaign Pack out of the terminal
  using mock search. **Green pipeline before anything else.** This is your
  safety net; from here everything is an upgrade, not a prerequisite.

**Phase 1 — make the research loop real (next ~60 min)**
- Wire `TAVILY_API_KEY` (or any web search) in `src/lib/tools.ts`.
- Tune the research system prompt so RedNote queries go out in Chinese and it
  actually re-searches on thin results — watch the `[step]` logs and confirm
  you see ≥2 searches with a changed query. That visible loop *is* the demo.

**Phase 2 — grounding that visibly catches lies (next ~45 min)**
- Feed the localizer a Trusted Fact set, then manually add a fake fact to your
  test copy and confirm the Guardian catches it and the re-localize fixes it.
- This is your "wow, it won't hallucinate" moment. Make it reproducible.

**Phase 3 — second target + polish (next ~45 min)**
- Run `singapore-instagram` end to end; confirm different signals → different copy.
- Add the Qwen-VL `focusHint` read if time (nice, not required).
- Add Daytona sandbox compositing if time (nice, not required).

**Phase 4 — freeze + demo prep (last ~30 min)**
- Pick ONE business, ONE image, and the exact two targets you'll show live.
- Script the run. Cap tool iterations low. Pre-run once so nothing is cold.
- If live search is flaky on stage, flip back to mock — the pack still lands.

**Golden rule:** you already have a working pipeline after Phase 0. Never break
it for a feature. Each phase is independently shippable.

---

## Sponsor map (all code-level, all honest)

| Sponsor  | Where it's used                                          | File                       |
| -------- | -------------------------------------------------------- | -------------------------- |
| Qwen     | research reasoning + localization (+ VL reads the image) | `llm.ts`, all agents       |
| GMI      | the guardian runs on a *different* model → independence  | `guardian-agent.ts`        |
| Daytona  | agent-authored compositing code runs in a sandbox        | `sandbox.ts`               |
| ai&      | swap in as "runs in Japan" inference for JP-side data     | `llm.ts` (aiand provider)  |
| Nosana   | (optional) host a local model for one agent              | add as another provider    |

You don't need all six. Qwen + GMI + Daytona is three real, code-level
integrations with almost no extra work — add ai& for four.

---

## Run it

```bash
npm install
cp .env.example .env      # add DASHSCOPE_API_KEY at minimum
npm run agent:smoke       # full pipeline in the terminal (mock search OK)
npm run dev               # Next.js; FE hits POST /api/localize
```

### Live "watch it think" demo (optional, high impact)
Make a streaming variant of the route: pass an `onStep` that writes each event
to a `ReadableStream` (SSE), and have FE render the steps as they arrive —
searches firing, the guardian catching an issue, the re-localize. The `onStep`
hook is already threaded through every agent for exactly this.
