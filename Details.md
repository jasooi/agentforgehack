# Japan Craft Campaign Localizer — Frontend Build Details

## Overview

A complete frontend application for helping traditional craft workshop providers and small vendors across Japan localize Japanese promotional campaigns for overseas visitors. Built as a premium AI SaaS interface with Japanese minimalist aesthetics.

## Tech Stack

- **Next.js 15** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **shadcn/ui** (card, input, textarea, badge, accordion, avatar, progress, tabs, separator, button)
- **Framer Motion** (animations)
- **Lucide React** (icons)

## Design System

- **Background:** #FAF8F4 (warm off-white)
- **Cards:** White
- **Primary text:** #1F2937
- **Accent:** #A52A2A (crimson)
- **Borders:** Light gray
- **Corners:** Rounded (xl)
- **Style:** Generous whitespace, subtle borders, Japanese minimal design inspired by Linear/Vercel/Notion/Stripe

## Pages Built

### 1. Landing Page (`/`)
- Hero section with headline, subheadline, CTA buttons, and animated dashboard mockup
- Three feature cards (Market Research, Localization, Campaign Pack) with icons
- Horizontal workflow diagram showing the AI agent pipeline (Source Post → Research → Localization → Visual → Fact Check → Campaign Pack)
- Footer

### 2. Dashboard (`/dashboard`)
- Top navigation bar
- Business Profile card (Sakura Indigo Workshop mock data with category, hours, location, booking URL)
- Recent Campaigns section with status badges and dates
- Activity sidebar with timeline of previous AI jobs
- "New Campaign" button linking to creator

### 3. Campaign Creator (`/campaign/new`)
- Two-column layout
- Left: Source Post — image upload placeholder, Japanese text area with character count
- Right: Campaign Target selection cards (China–RedNote, Singapore–Instagram), Campaign Details (booking URL, offer, event), Generate button
- Navigates to processing page on submit

### 4. Processing Page (`/campaign/processing`)
- Animated view showing 5 AI agents working autonomously
- Each agent displayed as a card with status badge (Running/Completed/Waiting), progress bar, and recent log messages
- Sequential card appearance animations via Framer Motion
- Bottom timeline showing step progress (Market Evidence → Localization → Visual → Fact Check → Campaign Pack)
- Auto-redirects to review page after 8 seconds; manual "Skip to Review" button also available

### 5. Campaign Review (`/campaign/review`)
- Two-column layout
- Left: Campaign Visual carousel with 3 placeholder images, navigation controls, download button
- Right: Localized Caption (Chinese text), hashtags as chips, CTA button preview
- Evidence Report as expandable accordion with source, timestamp, confidence badge, and market signal chips (Verified, Live Retrieved, High Confidence)
- Download Campaign Pack button

## Component Architecture

All components are modular and reusable:

| Component | Location |
|---|---|
| Navbar | `components/layout/Navbar.tsx` |
| HeroSection, FeatureCards, WorkflowDiagram | `components/landing/LandingSections.tsx` |
| BusinessProfileCard, CampaignCard, ActivityTimeline | `components/dashboard/DashboardComponents.tsx` |
| AgentCard, StatusBadge, AgentTimeline | `components/campaign/AgentComponents.tsx` |
| VisualCarousel, CampaignPackCard, EvidenceAccordion | `components/campaign/ReviewComponents.tsx` |

## Mock Data

All data is mocked in `lib/mock/data.ts` — no backend calls or API routes:
- Business profile (Sakura Indigo Workshop)
- Recent campaigns (3 entries)
- Campaign targets (China–RedNote, Singapore–Instagram)
- AI agent statuses (5 agents with logs)
- Timeline steps (5 stages)
- Localized caption (Chinese)
- Evidence report (4 items with sources)
- Campaign images (3 Unsplash placeholders)
- Activity timeline (4 entries)

## Responsive Design

- **Desktop:** Dashboard grid layouts, side-by-side panels
- **Tablet:** Stacked panels
- **Mobile:** Single-column workflow, no horizontal scrolling

## Animations (Framer Motion)

- Cards fading in on page load
- Sequential agent card appearances on processing page
- Progress bar animations on landing page mockup
- Timeline step transitions
- Hover effects on cards and buttons
- Page entrance animations (fade + slide)

## Navigation

All pages are linked via the Navbar and in-page buttons:
- Logo → Landing (`/`)
- Dashboard → `/dashboard`
- Campaigns → `/campaign/new`
- New Campaign button → `/campaign/new`
- Generate Campaign → `/campaign/processing`
- Auto-redirect → `/campaign/review`
- Back to Dashboard → `/dashboard`
