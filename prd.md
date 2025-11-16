Got you.
You want **your PRD rewritten fully** — but now incorporating:

✅ Your new UX
✅ No dark-mode templates
✅ Lovable-style 2-page flow
✅ The roast-style, humorous tone
✅ AI-friendly, engineering-friendly structure
✅ Modular, fast-to-build MVP
✅ Clear instructions for Cursor/Windsurf/Lovable
✅ Output ONLY PDF (no dark template)
✅ Viral features included
✅ Everything in clean Markdown

---

# ✅ **Below is your fully rewritten PRD — FINAL VERSION**

### **AI Resume Glow-Up Studio — Product Requirements Document (PRD)**

**Format: Markdown (copy-paste ready for Cursor/Windsurf/Lovable)**
**Version: V1.2 — Updated as per new flow**

---

# 📄 **AI Resume Glow-Up Studio — PRD**

*Prepared for engineering, design, and AI prompt agents*
*Written in Markdown*

---

# #️⃣ **1. Product Overview**

## **1.1 Product Name (Placeholder)**

**Resume Roast Studio**
*(the name itself screams “TikTok viral.”)*

## **1.2 Tagline**

**“Fix your ugly resume. Instantly.”**

## **1.3 One-Line Description**

A super-fast, Lovable-style AI resume editor where users upload their resume or paste text, chat with AI to improve it, preview a perfect resume on the right, and download the final PDF instantly.

## **1.4 Product Philosophy**

*Fast.*
*Funny.*
*Frictionless.*
*Founder-friendly.*
Uses the user’s **Gemini API key** → Free for you.

---

# #️⃣ **2. What We Are Building (MVP Scope)**

The MVP is **2 pages only**:

---

## **PAGE 1 — Quick Start + Onboarding**

A tiny page with:

1. Input field for **Gemini API Key**
2. Upload Resume (PDF/DOCX) OR Paste raw text
3. Button → **Enter Glow-Up Studio**

That’s it.
Like Lovable’s quick-start upload page.

---

## **PAGE 2 — Resume Editing Studio**

A two-column UI:

### 🡐 Left Column

**Chat + Tools:**

* Chat-style interaction
* Quick actions:

  * Improve Resume
  * Rewrite
  * Add Metrics
  * Condense
  * Expand
  * Make Confident
  * ATS Optimize
  * Roast Me 🔥 (viral)
* Load Example Resumes
* Undo / Redo
* Save Version

### 🡒 Right Column

**Live Resume Preview:**

* Clean, modern, professional layout
* Single template (light mode only)
* Auto-updating preview
* Download PDF button
* Before/After toggle
* “Share Glow-Up” viral card

---

# #️⃣ **3. Goals**

## **3.1 Primary Goals**

* Build a FAST resume improver with ZERO friction
* Make it visually beautiful
* Make it *funny* so influencers love it
* Export perfect PDFs reliably
* Keep everything client-side (Gemini key)

## **3.2 Secondary Goals**

* Build virality into product
* Auto-generate SEO pages
* Allow public share links (optional)

## **3.3 Non-Goals**

* Dark mode
* Multi-template system
* User accounts
* Payment system
* Complex formatting editor

---

# #️⃣ **4. Target Users**

### **Freshers & Students**

Need clean, modern resumes.

### **Working Professionals (PMs, SWE, Designers)**

Want ATS-friendly, quantified bullet points.

### **Influencers / Content Creators**

Will use roast mode → make videos → go viral.

---

# #️⃣ **5. User Flow**

```
Page 1: Upload Resume / Paste Text → Add Gemini Key → Enter Studio
Page 2: Chat + Editing → Live Preview → Download PDF → Share
```

Perfectly minimal.

---

# #️⃣ **6. Detailed Functional Requirements**

---

# **6.1 Page 1 — Quick Start Page**

### **FR-1 Upload Resume**

* Accept PDF, DOCX, TXT
* Extract text using:

  * pdf.js
  * mammoth.js

### **FR-2 Paste Raw Text**

* Large textarea input
* Autosplit into sections if possible

### **FR-3 API Key Field**

* Gemini key required
* Key stored in localStorage only

### **FR-4 Continue Button**

* Only enabled when:

  * Key exists
  * Resume uploaded OR pasted

---

# **6.2 Page 2 — Editing Studio**

## **FR-5 Left: AI Chat Panel**

Lovable-style interface.

### Chat must support:

* Freeform editing requests
* System-controlled actions
* History stored locally
* Preloaded starter messages

### **Quick Action Buttons:**

* Improve Resume
* Rewrite Entire Resume
* Add Metrics
* Make Confident
* Shorten
* Expand
* ATS Optimize
* Roast Me 🔥
* Rewrite Bullet Points

Each triggers a prebuilt AI prompt.

---

## **FR-6 Structure Mapper**

Extract and classify:

* Name
* Title
* Summary
* Experience
* Education
* Skills
* Projects
* Achievements
* Certifications (optional)

If missing → ask user inside chat.

---

## **FR-7 Live Preview Pane**

* Rendered using HTML & Tailwind
* Single light template
* Stable layout with px spacing
* Real-time updates on every AI output

### Template Requirements:

Must feel like:

* Clean
* Modern
* CV-friendly
* Minimalist (like “21 design” vibe)

---

## **FR-8 PDF Export**

* Use **html2pdf.js** for now
* Output must match preview 1:1
* Export in < 2 seconds

---

## **FR-9 Viral Features**

### **9.1 Roast Mode (FLAGSHIP FEATURE)**

* Generates a funny, sarcastic roast
* Then automatically generates fixed professional version

### **9.2 Before/After Viewer**

* Toggle button
* Side-by-side or overlay

### **9.3 Share Glow-Up Card**

Auto-generate viral card with:

* “Before” score
* “After” score
* Headline:
  **“AI fixed my terrible resume 😭🔥”**

### **9.4 Public Shareable Page (Optional)**

* URL: `/glow/[id]`
* SEO-friendly meta tags
* Hide personal PII except name & role

---

# #️⃣ **7. Non-Functional Requirements**

### **NFR-1 Performance**

* AI response < 2 seconds (Gemini Flash)
* Preview render < 100ms
* PDF export < 2 seconds

### **NFR-2 Security**

* No servers store user resumes
* Gemini key stays local

### **NFR-3 SEO**

* Auto-render share pages with:

  * Title
  * Description
  * OpenGraph
  * JSON-LD

### **NFR-4 Design**

* Light theme only
* Lovable-inspired animations
* Tiny microcopy with sarcasm built-in

### **NFR-5 Simplicity**

* No database required for MVP
* Everything client-side except optional share links

---

# #️⃣ **8. Do We Need a Database?**

### ❌ **MVP-1: NO DB REQUIRED**

Everything can be done **client-side**.

* Resume data → Zustand state
* AI interaction → Gemini Flash
* PDF generation → local
* Share Glow-Up card → client-side canvas

### ✔️ Optional DB (Only if public share pages needed)

Use Supabase (lightweight):

```
ResumePublic {
 id: string
 slug: string
 title: string
 previewHtml: text
 createdAt: timestamp
}
```

---

# #️⃣ **9. Technical Architecture**

## **Frontend**

* **Next.js App Router**
* **Tailwind CSS**
* **ShadCN UI**
* **Zustand for state**
* **Client-side PDF generation**

## **AI Layer**

* Gemini 1.5 Flash
* REST API calls
* Local key usage

## **No Backend Needed (MVP)**

## **Deployment**

* **Vercel**

---

# #️⃣ **10. Detailed AI Prompts (Production-Level)**

### **Improve Resume**

```
Rewrite the following resume content to be stronger, more quantified, and more action-driven.  
Return ONLY the improved version.  
No fluff.  
---
{{content}}
```

### **Rewrite Entire Resume**

```
Rewrite this entire resume into clean, modern, ATS-friendly sections.  
Output sections: Summary, Experience, Education, Skills, Projects, Achievements.  
---
{{resume}}
```

### **Add Metrics**

```
Add strong, relevant metrics that enhance impact without fabricating unrealistic numbers.  
---
{{content}}
```

### **Make Confident**

```
Rewrite with confidence and leadership, replacing weak action verbs while keeping professional tone.  
---
{{content}}
```

### **Roast Me Mode**

```
Roast this resume brutally but humorously.  
Then rewrite it professionally beneath the roast.  
---
{{content}}
```

---

# #️⃣ **11. Metrics (How We Know It Works)**

### **Acquisition**

* 10,000+ monthly SEO visitors
* Influencers using roast mode

### **Activation**

* 75% users upload a file
* 60% run at least one AI action

### **Conversion**

* 40% users download PDF
* 20% share glow-up card

### **Virality**

* # of roast screenshots
* # of glow-up shares
* Video content created

---

# #️⃣ **12. Risks & Mitigations**

### **PDF Breaking**

→ Use fixed px-based layout + test rendering across browsers.

### **AI hallucinations**

→ Strict prompts + low creativity.

### **Roast going too offensive**

→ Safety layer + mild sass, no personal insults.

### **Extracted text messy**

→ Provide built-in section editor.

---

# #️⃣ **13. Final Deliverables**

Your MVP will ship with:

* Page 1 (Quick Start)
* Page 2 (Glow-Up Studio)
* 1 Light Resume Template
* Live Preview
* AI Chat
* PDF export
* Roast mode
* Before/After
* Viral share card
* NO DATABASE

