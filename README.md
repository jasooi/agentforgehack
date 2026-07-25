# Visitor Campaign Localization Swarm 🚀

An autonomous multi-agent swarm that transforms Japanese craft & cultural experience posts into market-native **RedNote (小红书)** or **Instagram** campaign packages — featuring localized copywriting, Qwen-VL multi-image vision analysis, grounded fact-auditing, live web market research, and high-resolution AI poster generation.

---


## Production
Link: https://agentforgehack-d466qo8jn-jaskanwal-singhs-projects.vercel.app 

## 🌟 Key Features

1. **📸 Multi-Image Vision Analysis (Qwen-VL):**
   * Automatically ingests uploaded photos or web image URLs.
   * Extracts visual facts (e.g. seasonal Nerikiri Japanese sweets, tea ceremony utensils, traditional attire, hands-on craft details) and appends them to `trustedFacts` to ground AI copy and poster generation.

2. **🔍 Live Market Research & Signals (Tavily Search):**
   * Autonomous research loop that queries live social trends for target platforms (RedNote Chinese travelers, Singaporean Instagram users).
   * Generates verifiable **Market Signals & Evidence Reports**.

3. **🛡️ Fact-Grounded Auditor (Guardian Agent):**
   * Independent auditor checks every claim, price, or historical detail against the business's `trustedFacts` (combining text inputs + Qwen-VL extracted visual facts).
   * Automatically flags and triggers re-localization if any hallucination occurs.

4. **🎨 High-Res AI Promotional Poster Generator:**
   * Automatically or manually generates commercial marketing posters powered by Wanx / DALL-E image generation based on localized visual specs.

5. **⚡ Live Agent Swarm Stream (SSE):**
   * Real-time Server-Sent Events stream showing every agent step (`[Vision]`, `[Research]`, `[Localize]`, `[Guardian]`) live in the UI.

---

## 🏗️ Architecture

```
  Business Profile + Source Post + Source Images + Target Channel
                               │
                               ▼
        ┌─────────────────────────────────────────┐
        │  AGENT 1: Vision (Qwen-VL)               │  ← Analyzes image uploads/URLs,
        │  Extracts visual facts → trustedFacts   │     extracts verified visual details
        └─────────────────────────────────────────┘
                               │
                               ▼
        ┌─────────────────────────────────────────┐
        │  AGENT 2: Research (Qwen Reasoning)     │  ← Live Tavily web search,
        │  Derives Market Signals & Evidence      │     discovers current platform trends
        └─────────────────────────────────────────┘
                               │
                               ▼
        ┌─────────────────────────────────────────┐
        │  AGENT 3: Localizer (Qwen)               │  ← Drafts market-native caption, CTA,
        │  Grounded strictly to trustedFacts      │     hashtags, & visual poster spec
        └─────────────────────────────────────────┘
                               │
                               ▼
        ┌─────────────────────────────────────────┐
        │  AGENT 4: Guardian (Independent Auditor)│  ← Fact-checks draft against text +
        │  Grounding check → Pass / Reject        │     visual facts. Triggers rewrite if drift
        └─────────────────────────────────────────┘
                               │
                               ▼
        ┌─────────────────────────────────────────┐
        │  AI Poster Generator (Wanx / DALL-E)    │  ← Synthesizes localized campaign
        │  /api/generate-image                    │     promotional poster image
        └─────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack & Integrations

* **Framework:** Next.js 15 (App Router), React, TypeScript
* **Models & APIs:**
  * **Qwen-VL (`qwen-vl-max`):** Multi-image vision understanding
  * **Qwen Reasoning (`qwen-max` / `qwen-plus`):** Research & localization agents
  * **GMI Provider:** Independent auditor model for Guardian agent
  * **Wanx / DALL-E:** Commercial AI image generation
  * **Tavily:** Real-time web search for market signals
* **Styling:** Vanilla CSS with custom glassmorphism, glowing hero cards, and reactive toast notifications.

---

## 🚀 Quick Start

### 1. Installation

```bash
npm install
```

### 2. Environment Setup

Create `.env` based on `.env.example`:

```env
DASHSCOPE_API_KEY=your_dashscope_key
TAVILY_API_KEY=your_tavily_key
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🖥️ UI Workflow

1. **Enter Business Profile & Input Text:** Set business name, category, location, and trusted facts.
2. **Upload Visuals:** Upload multiple image files or paste image URLs.
3. **Run Agent Swarm:** Click **🚀 Generate Campaign Pack** to watch live SSE agent streaming.
4. **View Launchpad Deliverables:**
   * **📱 Localized Copy:** Copy title, caption, CTA, and hashtags with 1 click.
   * **🎨 AI Campaign Poster:** View source image analysis alongside the generated high-resolution AI poster, with a manual **`🎨 Generate / Refresh AI Campaign Poster`** CTA button.
   * **📊 Swarm Rationale:** Inspect live market evidence and auditor verdicts.
