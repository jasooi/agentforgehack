# API Specification: Localize Campaign Endpoint (`POST /api/localize`)

This document defines the request/response interface and frontend integration guide for the Campaign Localization API (`POST /api/localize`).

---

## 1. Endpoint Overview

* **URL:** `/api/localize`
* **HTTP Method:** `POST`
* **Content-Type:** `application/json`
* **Server Runtime:** Node.js (Max Duration: 120s)
* **Client Timeout Recommendation:** Set fetch/axios timeouts to 120 seconds. (Generation involves multi-agent research, localization, and fact-checking steps, typically completing in 20–60 seconds).

---

## 2. Request Payload Schema

### Endpoint Request
```http
POST /api/localize
Content-Type: application/json
```

### Example JSON Payload
```json
{
  "target": "singapore-instagram",
  "business": {
    "name": "Kotani Kiln",
    "category": "Kiyomizu-yaki pottery workshop",
    "location": "Higashiyama, Kyoto",
    "hours": "10:00 - 17:00 (Sat/Sun)",
    "trustedFacts": [
      "90-minute experience",
      "Finished piece fired and shipped to customer",
      "No wheel required (hand-building)",
      "English-speaking instructor available"
    ]
  },
  "sourceCopyJa": "京都東山の小谷窯で清水焼の陶芸体験。初心者歓迎、手ひねりで湯呑みや碗を作れます。作品は焼成後発送。週末開催、英語対応可。",
  "bookingUrl": "https://example.com/book/kotani"
}
```

### Request Fields Table

| Field | Type | Required | Description |
| :--- | :--- | :---: | :--- |
| `target` | `string` | **Yes** | Campaign Target. Enum: `"china-rednote"` or `"singapore-instagram"` |
| `business.name` | `string` | **Yes** | Business name (e.g. `"Kotani Kiln"`) |
| `business.category` | `string` | **Yes** | Business category (e.g. `"Kiyomizu-yaki pottery workshop"`) |
| `business.location` | `string` | **Yes** | Business general location (e.g. `"Higashiyama, Kyoto"`) |
| `business.hours` | `string` | Optional | Operating hours |
| `business.trustedFacts` | `string[]` | Optional | List of confirmed business facts (prices, policies, duration) |
| `sourceCopyJa` | `string` | **Yes** | Original Japanese promotional text |
| `bookingUrl` | `string` | **Yes** | Valid booking link |
| `imageUrl` | `string` | Optional | Image URL or base64 data URI for **Qwen-VL** vision analysis |
| `imageUrls` | `string[]` | Optional | Array of Image URLs or base64 data URIs for **Qwen-VL** vision analysis |

---

## 3. Real-Time Streaming (SSE) Events

By default, `POST /api/localize` streams real-time status updates via **Server-Sent Events (`text/event-stream`)** as the agent swarm progresses.

### Event Format (`data: <json>`)

#### Step Progress Event (`type: "step"`)
Emitted as each agent starts, runs tools, or finishes a phase:
```json
data: {
  "type": "step",
  "phase": "research" | "localize" | "guardian",
  "agent": "Agent 1: Research Agent (Qwen)",
  "status": "start" | "tool_call" | "done",
  "message": "Searching live market: \"Kyoto pottery class Instagram Singapore\"",
  "attempt": 1
}
```

#### Final Result Event (`type: "result"`)
Emitted once all 3 agents successfully complete and fact-check:
```json
data: {
  "type": "result",
  "ok": true,
  "pack": { ...CampaignPack }
}
```

#### Error Event (`type: "error"`)
```json
data: {
  "type": "error",
  "ok": false,
  "error": "Error description message"
}
```

> **Note:** If a client specifies `Accept: application/json` header, the endpoint returns standard synchronous JSON instead of SSE streaming.

---

## 3. Response Schema & Examples

### Success Response (`200 OK`)

```json
{
  "ok": true,
  "pack": {
    "target": "singapore-instagram",
    "copy": {
      "title": "Create Your Own Pottery Masterpiece in Kyoto",
      "body": "Discover the joy of hand-building Kiyomizu-yaki pottery at Kotani Kiln in Higashiyama, Kyoto. Perfect for beginners, our 90-minute experience lets you create a tea cup or bowl without needing a wheel. Your masterpiece will be fired and shipped to you. Join us on weekends with an English-speaking instructor. 🏯✨",
      "hashtags": [
        "#KyotoCrafts",
        "#PotteryMaking",
        "#KiyomizuYaki",
        "#HandsOnExperience",
        "#TravelJapan",
        "#KyotoCulture",
        "#DIYArt",
        "#CraftWorkshop",
        "#CulturalExperience",
        "#VisitKyoto"
      ],
      "callToAction": "Book your pottery experience now: https://example.com/book/kotani"
    },
    "visuals": [
      {
        "aspectRatio": "1:1",
        "headline": "Create Your Own Pottery Masterpiece",
        "subhead": "90-Minute Hand-Building Experience in Higashiyama, Kyoto",
        "overlayLang": "English (Singapore)",
        "focusHint": "A hands-on workshop where you can craft a unique piece of Kiyomizu-yaki pottery."
      }
    ],
    "rationale": "The caption and visual focus on the hands-on, creative aspect of the experience, which is highly engaging for this audience. Practical details like the duration, location, and booking link are included, making it easy for users to plan their visit.",
    "evidenceReport": {
      "target": "singapore-instagram",
      "evidence": [
        {
          "title": "[instagram] Kyoto craft experiences that get saved",
          "url": "https://example.com/mock-1",
          "snippet": "Posts that lead with a hands-on 'you make it yourself' hook plus a short clip of the finished piece get saved most. Price transparency and English/Chinese-friendly booking are repeatedly praised in comments.",
          "retrieved_at": "2026-07-25T04:15:14.858Z"
        },
        {
          "title": "[instagram] What \"Kyoto pottery class Instagram Singapore\" audiences engage with",
          "url": "https://example.com/mock-2",
          "snippet": "Saveable logistics checklists (how to book, nearest station, how long it takes) and aesthetic close-ups outperform generic scenery. Diary-style first-person captions drive more comments than ad copy.",
          "retrieved_at": "2026-07-25T04:15:14.858Z"
        }
      ],
      "signals": [
        {
          "claim": "Hands-on experiences with visible outcomes are highly engaging for this audience on Instagram.",
          "evidenceUrls": [
            "https://example.com/mock-1"
          ]
        },
        {
          "claim": "Content providing practical information such as booking details, location, and duration is well-received and frequently saved by the audience.",
          "evidenceUrls": [
            "https://example.com/mock-2"
          ]
        }
      ]
    },
    "groundingVerdict": {
      "passed": true,
      "issues": []
    }
  }
}
```

### Error Response (`400 Bad Request` or `500 Internal Server Error`)

```json
{
  "ok": false,
  "error": "Error description message explaining validation or execution failure"
}
```

---

## 4. Frontend TypeScript Interfaces

Copy and paste these interfaces directly into your FE codebase:

```typescript
export type CampaignTarget = "china-rednote" | "singapore-instagram";

export interface BusinessProfilePayload {
  name: string;
  category: string;
  location: string;
  hours?: string;
  trustedFacts?: string[];
}

export interface LocalizeApiRequest {
  target: CampaignTarget;
  business: BusinessProfilePayload;
  sourceCopyJa: string;
  bookingUrl: string;
  imageUrl?: string;
  imageUrls?: string[];
}

export interface LocalizedCopy {
  title: string;
  body: string;
  hashtags: string[];
  callToAction: string;
}

export interface CampaignVisualSpec {
  aspectRatio: "1:1" | "3:4" | string;
  headline: string;
  subhead?: string;
  overlayLang: string;
  focusHint: string;
}

export interface MarketEvidence {
  title?: string;
  url: string;
  snippet: string;
  retrieved_at: string;
}

export interface MarketSignal {
  claim: string;
  evidenceUrls: string[];
}

export interface EvidenceReport {
  target: CampaignTarget;
  evidence: MarketEvidence[];
  signals: MarketSignal[];
}

export interface GroundingVerdict {
  passed: boolean;
  issues: string[];
}

export interface CampaignPack {
  target: CampaignTarget;
  copy: LocalizedCopy;
  visuals: CampaignVisualSpec[];
  rationale: string;
  evidenceReport: EvidenceReport;
  groundingVerdict: GroundingVerdict;
}

export interface LocalizeApiResponse {
  ok: boolean;
  pack?: CampaignPack;
  error?: string;
}
```

---

## 5. Frontend UI Implementation Notes

1. **Copy Component (`pack.copy`):**
   * **Title & Caption:** Render inside editable or copyable text cards with "Copy to Clipboard" buttons.
   * **Hashtags:** Display as tag chips (`#KyotoCrafts`, `#PotteryMaking`, etc.).
   * **CTA:** Callout block showing the formatted booking link.

2. **Visual Overlay Overlay Component (`pack.visuals[0]`):**
   * Do **not** generate new image pixels via AI endpoints.
   * Render `headline` and `subhead` as stylish CSS text overlays over the user's uploaded source image.
   * Set container aspect ratios according to `aspectRatio`:
     * `"1:1"` for Instagram square layout.
     * `"3:4"` for RedNote vertical card layout.

3. **Evidence & Research Drawer (`pack.evidenceReport`):**
   * Display `signals` as bulleted insights explaining *why* the copy was tailored for this target.
   * Hyperlink each `evidenceUrl` to its source item in the `evidence` list to show live proof.

4. **Fact-Checking Badge (`pack.groundingVerdict`):**
   * If `passed === true`, display a **"Fact-Checked & Grounded"** badge.
   * If `passed === false`, display warnings listed in `issues`.

---

## 6. Image Generation Endpoint (`POST /api/generate-image`)

Use this endpoint to generate a new AI promotional poster image based on `pack.visuals[0]` after loading campaign pack results.

### Endpoint Request
```http
POST /api/generate-image
Content-Type: application/json
```

### Request Body
```json
{
  "headline": "Create Your Own Pottery Masterpiece",
  "subhead": "90-Minute Hand-Building Experience in Higashiyama, Kyoto",
  "focusHint": "A hands-on workshop where you can craft a unique piece of Kiyomizu-yaki pottery.",
  "aspectRatio": "1:1",
  "target": "singapore-instagram"
}
```

### Success Response (`200 OK`)
```json
{
  "ok": true,
  "imageUrl": "https://..."
}
```

