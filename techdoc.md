🧪 Technical Design Document (TDD) — AI Resume Reformatter MVP

Built for viral reach, roasting humor, zero backend, zero cost.

🔥 1. Architecture Overview
User → Frontend → Gemini API → Formatter Engine → Live Preview → PDF Export

Principles

⚡ Single Page App (SPA) just like Lovable Quickstart

📁 Input supports: PDF, DOCX, Raw text

🧠 Gemini Flash handles all rewriting + section detection

🎨 ONE beautiful resume export theme (Light mode only) for MVP

📄 Output only PDF (no DOCX in MVP)

🗄 No Database

🧩 Modular prompt system

🚀 Deploy in 1 day using Lovable, Windsurf, or V0.dev

🧱 2. Component Breakdown
2.1 Frontend

Tech Stack

Next.js (Lovable / V0.dev auto-generated)

TailwindCSS

Shadcn UI

Typescript

React-PDF OR iframe HTML preview

Key Interactions

Upload: PDF / DOCX / Raw Text

Edit text (optional)

AI Chat on the left (Lovable-style)

Live resume preview on the right

Export as PDF

2.2 AI Layer (Gemini)

Uses only one endpoint from frontend:

Tasks:

Extract structure (Experience, Skills, Projects…)

Fix formatting, grammar

Standardize bullets, spacing, section order

Improve clarity

Keep it ATS-optimized

Maintain user’s original meaning

Prompts live inside:

/prompts
  - cleaning.ts
  - restructure.ts
  - roastStyle.ts
  - atsOptimize.ts
  - finalFormat.ts

2.3 File Processing Engine

PDF text extraction → pdfjs-dist

DOCX text extraction → docx parser

Raw text → direct

After AI returns the cleaned content → inject into HTML template.

2.4 Export Engine (PDF only)

Use:

puppeteer-core OR html-to-image + jsPDF

Compatible with Cloudflare Workers or client-side only

Export uses the final HTML resume markup.

🔄 3. Data Flow (Simple & Clean)
Upload → Extract Text → Clean → AI → HTML Template → PDF Download

STEP 1 — Upload

Parse file → extract text

Push to left side panel text editor

STEP 2 — User presses “Make it Sexy”

The left side chat sends all text → Gemini.

STEP 3 — AI returns structured blocks:

Experience

Skills

Summary

Achievements

Projects

STEP 4 — HTML Template applied

Your branded Light Theme resume template.

STEP 5 — User downloads PDF

(DOCX comes later, not needed for MVP)

🎨 4. UI/UX (Lovable Style)

Your MVP screen is ONE PAGE.

Split 50/50 layout:

Left Side — Chat + Text Editor

“Upload PDF / DOCX / Paste text”

Chat-like conversation with roasting vibe

Quick buttons:

Improve Clarity

Reduce Cringe

Make ATS Friendly

Add Impact Words

Make Me Sound Like a Google PM

AI answers appear in fun roasting tone

Right Side — Live Resume Preview

Shows reformatted resume in clean Light theme

Updates on every AI action

“Download PDF” button always visible

📄 5. API Structure

No backend → direct call:

/api/format (client-side to Gemini)

Input:

{
  "text": "...",
  "action": "clean | improve | restructure | roast",
  "template": "default"
}


Output:

{
  "html": "<html> ... resume ... </html>"
}

🧰 6. Tech Requirements
Frontend

Next.js (Lovable/V0)

TailwindCSS

Shadcn UI

Typescript

PDF Export

puppeteer-core
or

html-to-image + jsPDF (zero backend)

AI

Gemini Flash 2.0

Parsing

pdfjs-dist

docx

No Database

Not needed until you add:

user login

versioning

cloud storage

resume history
None needed for MVP.

🚀 7. Complete Build Steps (Fastest Possible)
Hour 1 — Setup

Create Next.js project using Lovable/V0

Install Tailwind + Shadcn

Create 2-column layout

Hour 2 — File Upload + Text Extract

Add uploader component

PDF → text extract

DOCX → text extract

Display text on left

Hour 3 — Chat UI (Lovable Clone)

Chat bubbles

Preset buttons

API call wrapper to Gemini

Hour 4 — AI Cleaning & Restructure

Add all prompts

When user submits → send to Gemini

Hour 5 — Resume HTML Template

Create /templates/default.html

Clean 21-style resume markup

Hour 6 — Preview Renderer

Use dangerouslySetInnerHTML OR iframe to show resume

Hour 7 — PDF Export

Add puppeteer-core OR client-side html → PDF

Hour 8 — Viral Hooks + Polish

“Resume Roast Score”

“Influencer mode”

SEO-powered funny texts

Loading animations

CTA buttons

🔥 8. Viral Features (Built-in Tech Hooks)
1️⃣ Resume Roast Mode

AI roasts your resume → people share on reels.

2️⃣ “Make my resume look like a Google PM”

Influencers LOVE doing this on camera.

3️⃣ One-click “✨ Before vs After ✨” share image

Massively viral.

4️⃣ Public share link (Static HTML hosted)

Even without DB → generate a temporary share link.

5️⃣ AI Resume Score

Gamified → perfect for TikTok.

🏁 9. Conclusion

Your MVP is:

⚡ One-page app

🎨 One resume theme (Light only)

📄 PDF only

🧠 Gemini-powered rewriting

🔥 Viral built-in roasting

🗃 No database

🚀 Buildable in under 12 hours

💰 Cost: ₹0

Everything is modular, clean, fast.