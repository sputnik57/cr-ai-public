# ContentResonance.ai — Public Code Sample

This repo is a small, deliberately limited excerpt from **ContentResonance.ai**,
a production AI content-intelligence SaaS for practitioners and small
businesses (therapists, coaches, realtors, consultants). It exists as a
work sample, not a release of the product itself.

## What's actually in this repo

Two real landing pages, running code, no mocks:

- `/landing/practitioners` — main acquisition page
- `/landing/realtors` — vertical-specific landing page

Both are plain Next.js App Router pages with no external dependencies
(no database calls, no API calls, no auth) — they're exactly what ships
in production, copied as-is. `npm install && npm run dev` runs them
locally with nothing else to configure.

Internal links on these pages (try-it demos, login) point to the live
production app at contentresonance.ai, since the AI pipeline they connect
to isn't part of this repo (see below).

## What's deliberately not in this repo, and why

The interesting parts of this product — the parts that would actually be
worth showing — aren't safe to publish, for reasons that are about the
business, not about hiding anything embarrassing:

- **The AI content pipeline** (audience-profile derivation, voice analysis,
  copy generation) runs through n8n workflows that encode actual
  prompt-engineering work, not boilerplate API calls. That's the product's
  real differentiation, so it stays private the same way a SaaS company's
  source-of-truth algorithm would.
- **The research dashboard** (social listening, business signal scanning via
  Google Places, Census demographic integration, lead scoring) is wired
  directly into a production Supabase instance with row-level security,
  real client data, and billing logic. There's no version of "make it
  public" here that doesn't mean exposing live infrastructure or faking a
  non-functional shell — neither is worth doing.

Screenshots of these systems are below.

## Stack

Next.js (App Router) · TypeScript · React · Tailwind CSS 4 · Supabase
(Postgres + RLS) · n8n (workflow orchestration) · Vercel

---

## Platform screenshots

### Content wizard — Step 1: Audience & voice setup

Brand identity, voice profile selection, and audience description feed the
AI resonance-profile builder.

![Wizard Step 1 — audience input](docs/screenshots/01-wizard-audience-profile-input.png)

---

### Content wizard — Step 1 output: Resonance profile

The AI derives a structured cultural profile of the audience — how they
communicate, what builds their trust, where they are emotionally right now,
what content resonates vs. what to avoid.

![Resonance profile output](docs/screenshots/02-wizard-resonance-profile-output.png)

---

### Content wizard — Step 2: Message brief

Campaign/series name, key message, post type, CTA, target platforms (LinkedIn,
Bluesky, Instagram, etc.), and post format (single image, carousel, thread,
document post).

![Message brief](docs/screenshots/03-wizard-message-brief.png)

---

### Content wizard — Step 3: AI-generated copy

Platform-native posts generated against the audience resonance profile and
the practitioner's voice profile. Editable inline before approval.

![Generated copy](docs/screenshots/04-wizard-generated-copy.png)

---

### Content wizard — Step 4: AI image prompts

Platform-specific image prompts generated from the copy — different framing,
composition, and subject direction for LinkedIn vs. Bluesky. Multiple image
models available (FLUX 2, etc.). Upload your own image or generate.

![Image prompt generation](docs/screenshots/05-wizard-image-prompt.png)

---

### Content wizard — Step 5: Post preview and scheduling

Final preview with AI-generated images paired with approved copy, per
platform. Direct publish or scheduled posting to connected OAuth accounts
(LinkedIn, Bluesky, Instagram, Facebook).

![Post preview and scheduling](docs/screenshots/06-wizard-post-preview-scheduling.png)

---

### Research dashboard — Outreach tab

Google Maps integration with business signal scanning via Google Places API.
Businesses scored by content-marketing opportunity (no website, no social
presence, active reviews). Census demographic data (income, home value,
education, ethnic composition) loaded per neighborhood ZIP. Profession filter
pills for mixed-scan neighborhoods.

![Outreach — business map and scoring](docs/screenshots/07-research-outreach-map.png)

---

### Research dashboard — Listening tab

Multi-source real-time social listening across Reddit, YouTube Comments, X,
Bluesky, Instagram, Facebook, and Google Trends — all via Apify scraper
workers. Results saved per query for downstream analysis.

![Listening tab — multi-source social listening](docs/screenshots/08-research-listening.png)

---

### Research dashboard — Trending tab

Google Trends national breakout list filtered by category. Tracked terms
monitored for "Breakout" flag on a configurable schedule. Trend-jacking
workflow: pick a source article, pick a cr.ai brand angle, generate a
culturally-grounded draft post.

![Trending tab — trend-jacking workflow](docs/screenshots/09-research-trending.png)

---

## Architecture notes

The production app is a single Next.js codebase serving:
- A marketing/landing layer (this repo's slice)
- A `/try/*` lead-magnet layer — short, no-account-required AI demos that
  write to a `leads` table and call n8n webhooks for the actual generation
- An authenticated app layer — billing (Stripe), content wizard, multi-platform
  OAuth publishing, and the research dashboard

State management is Zustand on the client; API routes use `@supabase/ssr`
for cookie-based session handling server-side. The AI pipeline runs through
n8n, with Anthropic Claude as the primary model. Business signal scanning
uses the Google Places API; demographic data comes from the US Census API.
Social listening scraper workers run via Apify.
