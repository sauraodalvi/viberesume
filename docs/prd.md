Here is a **deeply detailed, production-grade PRD** written fully in **Markdown**, ready for Cursor, Windsurf, Lovable, or any documentation system.

This is **not MVP-level** — this is *real startup PRD level*, covering scope, flows, architecture, user stories, templates, AI behaviors, SEO, metrics, constraints, variants, and edge cases.

---

# 📄 **AI Resume Builder — Product Requirements Document (PRD)**

*Version 1.0 — Markdown Format*
*Prepared for engineering + design + AI agents*

---

# 1. **Product Summary**

## 1.1 **Product Name**

**VibeResume** *(placeholder)*

## 1.2 **Tagline**

*“Upload. Improve. Download. A perfect resume in minutes.”*

## 1.3 **Description**

VibeResume is an AI-powered resume rewriting tool that takes an uploaded resume (PDF/DOCX) or raw text and transforms it into a clean, modern, ATS-friendly resume with a perfect layout. Users can improve each section with AI, preview the output in light or dark templates, and download a flawless PDF.

The product emphasizes **speed**, **simplicity**, **design aesthetics**, and **virality**.

---

# 2. **Goals**

## 2.1 **Primary Goals**

* Provide a **super-fast** way to rewrite/upgrade resumes with AI.
* Allow users to upload any resume format and get clean structured text.
* Offer **beautiful resume templates** (light + dark).
* Generate **pixel-perfect PDFs**.
* Provide **AI actions**: Improve, Rewrite, Condense, Expand, Roast.
* Enable **shareable public resume links**.
* Provide **viral features** like Before→After view, Vibe Score.

## 2.2 **Secondary Goals**

* Auto-generate SEO-friendly public pages.
* Build virality via influencer-ready features.
* Reduce user friction to nearly zero.

---

# 3. **Non-Goals**

* Multiple templates (only 2 for MVP).
* Full ATS scoring via ML (later).
* Account system with payment (later).
* DOCX final exports (PDF only for MVP).
* Advanced layout editing (too slow for MVP).

---

# 4. **Target Users**

## 4.1 **Primary**

* Job seekers (students, freshers, PMs, engineers)
* Users whose resumes look outdated or poorly formatted
* People applying for internships globally

## 4.2 **Secondary**

* Influencers creating resume content
* Career coaches
* Recruiting agencies

---

# 5. **User Personas**

### Persona A — *Aaditya, Fresh Graduate*

* Has a messy resume in PDF
* Wants clean formatting quickly
* Wants ATS-friendly content

### Persona B — *Rhea, Mid-level PM*

* Wants a strong PM-style resume
* Needs quantification and structure
* Wants modern aesthetic (dark mode)

### Persona C — *Content Creator / Influencer*

* Wants funny tools (roast mode)
* Loves before→after transformations

---

# 6. **User Pain Points**

* Hard to format resumes properly
* Hard to quantify achievements
* Boring resume templates
* Resume builders are slow or expensive
* Difficult to edit and re-edit

---

# 7. **User Journey**

```
Landing → Upload Resume OR Start Fresh
          ↓
 Extract + Structure → AI Improvements
          ↓
   Template Selection → Preview
          ↓
          Export PDF → Share Link
```

---

# 8. **Detailed Requirements**

---

# 8.1 **Functional Requirements**

### **FR-1: File Upload**

* Accept PDF, DOCX, and TXT files.
* Extract content using:

  * `pdf.js` for PDF
  * `mammoth.js` for DOCX
* Show extracted text in structured sections.

### **FR-2: Manual Text Input**

* Provide a large text editor.
* Autofill resume sections as user types.

---

### **FR-3: AI Editing Engine**

Each section has the following AI actions:

#### 3.1 Improve

Rewrite with stronger tone, better verbs, quantification.

#### 3.2 Expand

Add depth, measurable metrics.

#### 3.3 Condense

Shorten but retain impact.

#### 3.4 Rewrite

Produce a new version in a desired style:

* PM
* Engineering
* Leadership
* Minimalist
* ATS-optimized

#### 3.5 Roast Mode (Viral)

* Provide humorous roast
* Provide corrected version below

#### 3.6 Full Resume Rewrite

Rewrite entire resume into polished format.

---

### **FR-4: Structure Mapping**

Automatically detect or ask user to fill:

* Name
* Title
* Summary
* Work Experience
* Education
* Skills
* Achievements / Projects
* Certifications (optional)

---

### **FR-5: Template Engine**

#### 5.1 Supported Templates

* **Light Resume Template**
* **Dark Resume Template**

Both must have:

* Proper margins
* Clean typography
* ATS-friendly spacing
* Modern layout (Inter or Jakarta Sans)

#### 5.2 Live Preview

* Real-time rendering as user edits.

---

### **FR-6: PDF Export**

* Convert preview HTML to PDF.
* Use `html2pdf.js` for MVP.
* Output must:

  * Match the visual preview
  * Use embedded fonts
  * Have consistent spacing

---

### **FR-7: Shareable Link**

* Public URL for final resume preview.
* Includes SEO metadata.
* Auto-generated slug:
  `/r/[name]-[randomID]`

---

### **FR-8: Before → After View**

* Split screen or swipe interface.
* Original uploaded content vs rewritten content.

---

### **FR-9: Vibe Score**

AI generates a score:

* Clarity
* Impact
* Leadership
* ATS match
* Overall vibe

Shown as a gamified card.

---

### **FR-10: SEO Page Auto-generation**

For every resume:

* Title: “Resume of {Name}, {Job Role}”
* Meta description
* Keywords
* OpenGraph preview
* Structured JSON-LD

---

# 8.2 **Non-Functional Requirements**

### **NFR-1: Performance**

* File extraction < 3 seconds
* AI responses < 2 seconds (Gemini Flash)

### **NFR-2: Usability**

* Should work without login
* One-click actions
* Minimal scrolling

### **NFR-3: Reliability**

* Template preview must never break visually

### **NFR-4: SEO**

* Auto-sitemap
* Server-side rendering for public resume pages

### **NFR-5: Design**

* Consistent light/dark themes
* Modern, minimal, polished

---

# 9. **Acceptance Criteria**

### Uploading Resume

* [x] PDF loads and text is extracted
* [x] DOCX loads and text is extracted
* [x] Errors shown for corrupted files

### AI Actions

* [x] Improve rewrites properly
* [x] Expand adds details
* [x] Condense reduces fluff
* [x] Roast mode works with humor + corrected version
* [x] Full rewrite output stays structured

### Templates

* [x] Text maps correctly to template
* [x] Preview matches PDF exactly

### PDF Export

* [x] Font embedding works
* [x] Margins correct
* [x] Alignments consistent

### SEO

* [x] Resume pages indexed
* [x] Metadata generated

---

# 10. **Architecture**

## Frontend

* Next.js (App Router)
* Tailwind CSS
* shadcn/ui
* Zustand

## AI

* Google Gemini 1.5 Flash
* REST calls

## PDF Export

* html2pdf.js (client side)
* Later upgrade: Puppeteer (server-side)

## File Extraction

* pdf.js
* mammoth.js

## Deployment

* Vercel

## Public Storage (Optional)

* Supabase Bucket for shareable PDFs

---

# 11. **Data Model (MVP)**

Only for shareable resumes:

```
Resume {
  id: string
  name: string
  title: string
  summary: string
  experience: Array<Experience>
  education: Array<Education>
  skills: Array<string>
  achievements: Array<string>
  template: "light" | "dark"
  createdAt: timestamp
}
```

---

# 12. **Risks & Mitigation**

### Risk 1: PDF formatting breaking

→ Use fixed template CSS grid + px-based spacing.

### Risk 2: AI rewriting too verbose

→ Use strict prompts with max token limits.

### Risk 3: SEO spam

→ Rate-limit public page creation.

### Risk 4: Uploaded files with images

→ Extract only text; ignore images.

---

# 13. **Metrics (Success KPIs)**

### Retention Metrics

* % users who download PDF
* % who use AI rewrite more than once

### Acquisition Metrics

* Organic traffic to SEO pages
* Social shares of Before/After
* Public resume page visits

### Virality Metrics

* # of roasts generated
* # of share link opens

---

# 14. **Appendix: AI Prompts (Production-Grade)**

### Improve

```
Rewrite this resume content to be stronger, more quantified, and more action-driven.  
Keep 3–6 bullet points maximum.  
Avoid generic statements.  
Return only the improved content.
---
{{text}}
```

### Condense

```
Condense this resume content to crisp, high-impact resume bullets.  
Remove fluff. Keep measurable achievements.
---
{{text}}
```

### Expand

```
Expand this resume section with more clarity, metrics, and context.  
Keep it professional and resume-ready.
---
{{text}}
```

### Full Resume Rewrite

```
Rewrite the full resume into clean, modern, ATS-optimized sections.  
Return sections: Summary, Experience, Education, Skills, Achievements.  
---
{{fullText}}
```

### Roast Mode

```
Roast this resume humorously but constructively.  
Then rewrite the same content professionally.  
---
{{text}}
```

---

# 15. **Appendix: Template Structures**

## Light Template

* White background
* Black/gray text
* Blue accents

## Dark Template

* Deep slate background
* White text
* Teal accents

Layout:

```
Left column:
 - Name
 - Title
 - Summary

Right column:
 - Experience
 - Education
 - Skills
 - Achievements
```


