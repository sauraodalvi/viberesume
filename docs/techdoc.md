Below is **your complete Technical Design Document (TDD)** in clean, detailed Markdown — optimized for **speed, cost = ₹0, fastest build**, MVP-friendly, and **NO database needed** unless you add user accounts later.

---

# 🧪 **Technical Design Document — AI Resume Reformatter (MVP)**

*Modular, Viral, Super-Fast to Build*

---

# 🔥 1. **Architecture Overview**

```
User → Frontend → Gemini API → Formatter Engine → Output (PDF / DOCX / Text)
```

### **Key Principles**

* ⚡ **Zero backend** (use serverless only if needed)
* 🗃 **NO database** (MVP is stateless)
* 🧩 Modular prompt templates
* 🎨 Beautiful output formats (light + dark)
* 🔄 Deterministic formatting
* 📦 Deploy in 24 hours using **Lovable**, **Windsurf**, or **v0.dev**

---

# 🔧 2. **Components Breakdown**

## **2.1 Frontend**

* **Tech** → Next.js (via Lovable or V0.dev) OR plain HTML+Tailwind
* **UI Library** → Shadcn UI (pre-styled components)
* **Design System** → Vercel Design / 21 UI / Aceternity UI
* **Uploader** → react-dropzone
* **Live Preview** → React-PDF or simple HTML preview

---

## **2.2 Backend (Optional, super light)**

Use **Cloudflare Workers** (free), or skip backend entirely.

### If skipped:

Frontend directly calls Gemini API → returns formatted resume → renders in preview → allows download.

---

## **2.3 PDF & DOCX Generator**

* **PDF export** → `html-to-pdf` via `puppeteer` (Cloudflare Worker-compatible templates)
* **DOCX export** → `docx` NPM package (pure JS)
* **Two themes**:

  * 🌞 Light Mode
  * 🌚 Dark Mode

User can toggle -> rerender -> download.

---

## **2.4 Prompt System**

Store prompts in `.ts` file — modular and easy to update.

```
prompts/
  cleanResume.ts
  restructure.ts
  atsOptimize.ts
  designTemplate.ts
```

---

# 🧠 3. **Data Flow**

```
Upload → Extract Text → Clean Text → AI Reformats → Apply Theme → Export
```

### STEP 1: Upload

* If PDF → extract via `pdfjs-dist`
* If DOCX → extract via `docx` parser
* If raw text → pass directly

### STEP 2: Clean & Reduce Noise

Simple JS cleanup → remove symbols, spacing, OCR noise.

### STEP 3: AI Reformat (Gemini)

Prompt includes:

* Section detection
* Bullet consistency
* Dates alignment
* ATS compliance
* Tone cleanup

### STEP 4: Theme Template

Apply HTML template:

* `.theme-light` CSS
* `.theme-dark` CSS

### STEP 5: Export

Use:

* `puppeteer` for PDF
* `docx` for Word

---

# 🖥️ 4. **Technical Requirements**

### **Frontend**

* Next.js
* TailwindCSS
* Shadcn UI
* Typescript

### **Backend**

*Not required for MVP*
But if you want:

* Cloudflare Worker
* Node 18 runtime

### **AI**

* Gemini Flash 2.0

### **File Processing**

* `pdfjs-dist`
* `docx`
* `html-to-pdf`

### **Export**

* `puppeteer-core`
* `docx`

---

# 📦 5. **API Structure**

No DB → minimal endpoints.

### `/api/format`

Input:

```json
{
  "raw_text": "...",
  "format": "ats | modern | minimal | design1 | design2",
  "theme": "light | dark"
}
```

Output:

```json
{
  "html": "<html>....</html>",
  "text": "cleaned markdown",
  "pdf_url": "/output/file.pdf"
}
```

---

# 💡 6. **Why No Database?**

### Because MVP only needs:

* Input → Output
* No login
* No history
* No storage

### Database needed only if:

* Save user resumes
* Save templates
* Versions
* User accounts

For now → **no DB = cheaper, faster, simpler**.

---

# 🎨 7. **UI/UX Structure**

### Pages:

1. **Home (Landing Page)**
2. **Resume Formatter**
3. **Theme Preview**
4. **Download Page**

### Components:

* Upload Box
* Textarea
* AI Processing Loader
* Theme Switch
* Preview Window
* Download Buttons

---

# 🚀 8. **Build Steps (Exact)**

### **DAY 1 – Foundation (2 hours)**

* Create project on v0.dev or Lovable
* Setup Tailwind + Shadcn
* Add file upload
* Add raw text textarea

### **DAY 1 – AI Integration (1 hour)**

* Add Gemini API call
* Add cleaning prompt
* Add formatting prompt

### **DAY 1 – Templates (1 hour)**

Create:

* `template-light.html`
* `template-dark.html`

Fill with minimal CSS from 21 UI or Aceternity.

### **DAY 1 – Preview (30 mins)**

* Render HTML inside iframe
* Theme toggle

### **DAY 1 – Export (1.5 hours)**

* Add PDF export using `puppeteer-core`
* Add DOCX export using `docx`

### **DAY 1 – Final polish (1 hour)**

* Add animations
* Add “Perfect” CTA
* Add micro copy that feels smooth

---

# 🔥 9. **Viral Features (Tech)**

(No effort, high payoff)

### 1. **Shareable Public Resume Link**

Generated resume can be shared → indexed → SEO boost.

### 2. **Resume Aesthetic Score (AI)**

People share screenshots.

### 4. **"Make this look like a FANG PM Resume"**

Trending → influencers will demo.

### 5. **Dark Mode + Glassmorphic Resume**

Very aesthetic → perfect for TikTok/Reels.


---

# 🏁 10. **Conclusion**

For MVP:

* **No DB**
* **No backend**
* **Single-page app**
* **Gemini-based formatting**
* **HTML template → PDF & DOCX**

Fastest → launch in **24 hours**.


