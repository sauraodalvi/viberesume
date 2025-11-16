"use client";
import type { ChangeEvent } from "react";
import mammoth from "mammoth";
// PDF.js: use legacy build and CDN worker to avoid bundling worker complexities
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import * as pdfjsLib from "pdfjs-dist/legacy/build/pdf";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
pdfjsLib.GlobalWorkerOptions.workerSrc =
  "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

export async function extractTextFromFile(file: File): Promise<string> {
  const ext = file.name.toLowerCase();
  if (ext.endsWith(".txt")) {
    const text = await file.text();
    return text;
  }
  if (ext.endsWith(".docx")) {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value || "";
  }
  if (ext.endsWith(".pdf")) {
    const arrayBuffer = await file.arrayBuffer();
    const typedArray = new Uint8Array(arrayBuffer);
    const pdf = await pdfjsLib.getDocument({ data: typedArray }).promise;
    let fullText = "";
    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
      // eslint-disable-next-line no-await-in-loop
      const page = await pdf.getPage(pageNum);
      // eslint-disable-next-line no-await-in-loop
      const content = await page.getTextContent();
      const pageText = content.items.map((item: any) => item.str).join(" ");
      fullText += pageText + "\n";
    }
    return fullText.trim();
  }
  return "[Unsupported file type. Please upload .pdf, .docx, or .txt]";
}

export async function handleFileInput(e: ChangeEvent<HTMLInputElement>, onText: (text: string) => void) {
  const file = e.target.files?.[0];
  if (!file) return;
  const text = await extractTextFromFile(file);
  onText(text);
}