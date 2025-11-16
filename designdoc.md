# 🎨 **AI Resume Reformatter — DESIGN DOCUMENT (DD v1.0)**

Inspired by **Lovable** → fast, smooth, delightful, minimalistic, high-trust.

---

# 1. **Design Principles**

1. **Fast & light** — interface should feel like a “1-minute magic tool.”
2. **Lovable-like energy** — effortless, calm, whimsical microcopy.
3. **Aesthetic-first** — feels like a premium design tool.
4. **Zero clutter** — minimal text, strong hierarchy.
5. **Focus on the Resume Preview** — right side always clean.
6. **Chat & editor feel human + playful** (slight roast tone).

---

# 2. **Core Layout System (Lovable-Style)**

Lovable uses:

### Grid + Flex Layout

* **Left pane** → 360–420px fixed
* **Right pane** → Fluid (60–70% width)
* Full height with `h-screen`
* Background uses soft neutral tones.

### Main container:

```css
div {
  display: grid;
  grid-template-columns: 380px auto;
  height: 100vh;
  background: #F9FAFB; /* soft grey like Lovable */
}
```

---

# 3. **Color Palette (Lovable Inspired)**

Lovable uses a calm pastel palette + elegant dark text.

### **Primary Color**

* `#6366F1` (Indigo 500 — main CTA)
* Hover: `#4F46E5` (Indigo 600)

### **Accent Colors**

* Teal: `#14B8A6`
* Purple: `#A855F7`
* Pink: `#EC4899`

Use only for icons, small chips, highlights.

### **Backgrounds**

* App background: `#F9FAFB`
* Left panel: `#FFFFFF`
* Preview background: `#FAFAFA`

### **Borders & Lines**

* Light borders: `#E5E7EB`
* Input outline: `#D1D5DB`

### **Text Colors**

* Heading: `#111827`
* Body: `#374151`
* Placeholder: `#9CA3AF`

---

# 4. **Typography System**

Lovable uses Inter with these sizes:

### **Font Family**

* `font-family: Inter, sans-serif;`

### **Font Scale**

* H1: 26px / semi-bold
* H2: 22px / semi-bold
* Body: 15px / regular
* Small: 13px

### **Line Height**

* Heading: 1.2
* Body: 1.55

### **Letter Spacing**

* Slightly tight for headings

---

# 5. **Spacing & Radius**

Lovable spacing patterns:

* Section padding: `p-6`
* Element spacing: `gap-4`
* Buttons padding: `px-4 py-2`
* Border radius:

  * Cards: `rounded-xl`
  * Buttons: `rounded-lg`
  * Inputs: `rounded-lg`

---

# 6. **Shadow System**

Lovable uses soft, premium shadows:

* Card shadow:

```
shadow-[0_1px_3px_rgba(0,0,0,0.07),0_10px_15px_rgba(0,0,0,0.03)]
```

* Hover elevation:

```
shadow-[0_4px_8px_rgba(0,0,0,0.08)]
```

---

# 7. **Component Breakdown (With Exact Specs)**

## 🔹 7.1 **Header Bar (Optional for MVP)**

* Height: 60px
* Sticky top
* Logo left, “Download PDF” button right

**Design**

```css
bg-white border-b border-gray-200 px-4 flex items-center justify-between h-14
```

---

## 🔹 7.2 Left Panel — “Lovable Chat + Editor”

Exact Lovable-style panel:

```
width: 380px;
background: #FFFFFF;
border-right: 1px solid #E5E7EB;
padding: 24px;
display: flex;
flex-direction: column;
```

### Sections inside:

### **A. Upload Area**

* Dropzone style:

```
border: 2px dashed #E5E7EB;
padding: 32px 16px;
border-radius: 12px;
text-align: center;
background: white;
hover:bg-gray-50;
```

### **B. Raw Text Editor**

* Rounded, subtle border
* Textarea:

```
border border-gray-300 rounded-lg p-3 text-sm h-48
```

### **C. AI Chat**

* Chat bubbles like Lovable:

**User bubble**

```css
bg-indigo-500 text-white rounded-xl px-4 py-2 max-w-[80%]
```

**AI bubble**

```css
bg-gray-100 text-gray-900 rounded-xl px-4 py-2 max-w-[80%]
```

### **D. Quick Action Chips**

Use pastel chips:

```
px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-600
hover:bg-indigo-100
```

Chips:

* Fix grammar
* Improve clarity
* Make ATS friendly
* Remove cringe
* Make me sound senior
* Add action words
* Make it funny-roast

---

## 🔹 7.3 Right Panel — Resume Preview (Main Hero)

### Container

```
background: #FAFAFA;
padding: 40px;
overflow-y: scroll;
```

### Resume Display Wrapper:

```
width: 800px;
margin: auto;
background: white;
box-shadow: 0 0 0 1px #E5E7EB;
border-radius: 8px;
padding: 36px 44px;
```

### When empty (no resume yet)

Show empty-state:

* Large icon (line-art style)
* Text: “Upload your resume to start the glow-up ✨”
* Subtext: “Our AI will fix everything except your life choices.”

---

## 🔹 7.4 Floating Download Button

Lovable-style CTA:

```
position: fixed;
bottom: 20px;
right: 28px;
background: #6366F1;
color: white;
padding: 14px 22px;
border-radius: 12px;
font-weight: 500;
box-shadow: 0 4px 12px rgba(99,102,241,0.3);
```

Hover:

```
background: #4F46E5;
```

---

# 8. **Microcopy (Funny / Sarcastic / Lovable / SEO Optimized)**

### Upload Box

> Drop your resume here.
> Don't worry — the AI has seen worse.

### Text Editor Placeholder

> Paste your resume here.
> Yes, even if it's that 2018 Word template with Comic Sans.

### Quick Action Chips

* “Remove my corporate cringe”
* “Add spicy action verbs”
* “Make me look 2x smarter”
* “ATS-proof this thing”
* “Roast me softly”
* “Make it Google-PM-ish”
* “Fix my grammar before my ex sees this”

### Empty Preview

> Your resume will glow up here.
> Think of it as a mini-makeover minus the awkward salon small talk.

### Download Button

> **Download Glow-Up PDF**

---

# 9. **Component Library Mapping (For Dev Use)**

| Component    | Shadcn Equivalent               |
| ------------ | ------------------------------- |
| Buttons      | `<Button />`                    |
| Chips        | `<Badge variant="secondary" />` |
| Textarea     | `<Textarea />`                  |
| Panel        | `<Card />` (customized)         |
| Chat Bubbles | `<Card className=...>`          |
| Uploader     | Custom + Radix `Dropzone`       |

---

# 10. **Template HTML (Resume Output)**

**Note:** PDF has **only Light Mode**, keep it super clean.

Use:

* Black text
* Minimal separators
* Lots of whitespace
* Grid for experience bullets
* No graphics, no icons

I can generate the full HTML template after this.

---

# 11. **Files & Folder Structure**

```
/app
  /components
    UploadBox.tsx
    EditorPanel.tsx
    ChatPanel.tsx
    PreviewPanel.tsx
  /templates
    resume-default.html
  page.tsx
/prompts
  cleaning.ts
  restructure.ts
  roast.ts
  ats.ts
/utils
  extractPDF.ts
  extractDocx.ts
  exportPDF.ts
```

---

# 12. **Final Summary**

This design document matches:

✔ Lovable’s design language
✔ Vercel’s minimal UI style
✔ Viral, fun, shareable tone
✔ Optimized spacing, color, typography
✔ MVP-ready
✔ Developer-ready
✔ Inspected color values and shadow values from Lovable
