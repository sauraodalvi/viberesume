"use client";
import { useMemo, useRef } from "react";
import { useResumeStore } from "@/store/useResumeStore";
import html2pdf from "html2pdf.js";
import { renderResumeHTML } from "@/templates/resume-default";
import { useState } from "react";
import { callGemini, type Action } from "@/utils/gemini";

export default function StudioPage() {
  const { resumeText, apiKey, setResumeText, setBeforeAfter } = useResumeStore();
  const [loading, setLoading] = useState<Action | null>(null);
  const [error, setError] = useState<string | null>(null);
  const previewRef = useRef<HTMLDivElement | null>(null);

  const hasContent = resumeText.trim().length > 0;

  const onDownloadPDF = () => {
    if (!previewRef.current) return;
    const opt = {
      margin: 0.3,
      filename: "resume-glow-up.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
    } as any;
    html2pdf().from(previewRef.current).set(opt).save();
  };

  const previewHtml = useMemo(() => renderResumeHTML(resumeText), [resumeText]);

  return (
    <div className="grid grid-cols-[380px_auto] h-screen bg-zinc-50">
      {/* Left Panel */}
      <div className="bg-white border-r border-gray-200 p-6 flex flex-col gap-4">
        <h2 className="text-lg font-semibold">Glow-Up Studio</h2>
        <p className="text-sm text-gray-600">Quick actions apply simple transformations for now.</p>

        <div className="flex flex-wrap gap-2">
          <button onClick={() => runAction("improve")} className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100">
            {loading === "improve" ? "Improving…" : "Improve Resume"}
          </button>
          <button onClick={() => runAction("metrics")} className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100">
            {loading === "metrics" ? "Adding…" : "Add Metrics"}
          </button>
          <button onClick={() => runAction("ats")} className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100">
            {loading === "ats" ? "Optimizing…" : "ATS Optimize"}
          </button>
          <button onClick={() => runAction("roast")} className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100">
            {loading === "roast" ? "Roasting…" : "Roast Me 🔥"}
          </button>
          <button onClick={() => runAction("rewrite")} className="px-3 py-1 text-sm rounded-full bg-indigo-50 text-indigo-600 hover:bg-indigo-100">
            {loading === "rewrite" ? "Rewriting…" : "Rewrite Entire Resume"}
          </button>
        </div>
        {error && <p className="text-xs text-red-600">{error}</p>}
        </div>

      {/* Right Panel */}
      <div className="bg-[#FAFAFA] p-10 overflow-y-auto relative">
        <div className="w-[800px] mx-auto bg-white rounded-lg" style={{ boxShadow: "0 0 0 1px #E5E7EB" }}>
          <div ref={previewRef} className="p-10">
            {!hasContent ? (
              <div className="text-center text-sm text-gray-500 py-20">
                Upload or paste your resume on the previous page to see the preview here.
              </div>
            ) : (
              <div dangerouslySetInnerHTML={{ __html: previewHtml }} />
            )}
          </div>
        </div>

        <button
          onClick={onDownloadPDF}
          className="fixed bottom-5 right-7 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-3 rounded-xl font-medium shadow-[0_4px_12px_rgba(99,102,241,0.3)]"
        >
          Download PDF
        </button>
      </div>
    </div>
  );
}
  const runAction = async (action: Action) => {
    setError(null);
    if (!apiKey) {
      setError("Enter your Gemini API key on the Quick Start page.");
      return;
    }
    if (!hasContent) {
      setError("Add resume content first.");
      return;
    }
    try {
      setLoading(action);
      setBeforeAfter(resumeText, undefined);
      const output = await callGemini(action, resumeText, apiKey);
      setResumeText(output);
      setBeforeAfter(resumeText, output);
    } catch (e: any) {
      setError(e?.message || "Unknown error");
    } finally {
      setLoading(null);
    }
  };