"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useResumeStore } from "@/store/useResumeStore";
import { handleFileInput } from "@/utils/extractors";

export default function Home() {
  const router = useRouter();
  const { apiKey, setApiKey, resumeText, setResumeText } = useResumeStore();
  const [localKey, setLocalKey] = useState(apiKey);
  const [localText, setLocalText] = useState(resumeText);

  const canContinue = localKey.trim().length > 0 && localText.trim().length > 0;

  const onContinue = () => {
    setApiKey(localKey.trim());
    setResumeText(localText.trim());
    router.push("/studio");
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <div className="max-w-3xl mx-auto py-10 px-6">
        <h1 className="text-2xl font-semibold mb-2">AI Resume Glow-Up — Quick Start</h1>
        <p className="text-sm text-gray-600 mb-6">Enter your Gemini API key, upload or paste your resume, then continue.</p>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-1">Gemini API Key</label>
            <input
              type="password"
              placeholder="AIza..."
              value={localKey}
              onChange={(e) => setLocalKey(e.target.value)}
              className="w-full border border-gray-300 rounded-lg p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <p className="text-xs text-gray-500 mt-1">Stored locally only.</p>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Upload PDF / DOCX / TXT</label>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-white">
              <input
                type="file"
                accept=".pdf,.docx,.txt"
                onChange={(e) => handleFileInput(e, (t) => setLocalText(t))}
              />
              <p className="text-xs text-gray-500 mt-2">PDF parsing coming soon. DOCX/TXT supported now.</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Or Paste Raw Text</label>
            <textarea
              value={localText}
              onChange={(e) => setLocalText(e.target.value)}
              placeholder="Paste your resume here..."
              className="w-full border border-gray-300 rounded-lg p-3 text-sm h-48"
            />
          </div>

          <div className="flex justify-end">
            <button
              disabled={!canContinue}
              onClick={onContinue}
              className={`px-4 py-2 rounded-lg text-white font-medium ${canContinue ? "bg-indigo-600 hover:bg-indigo-500" : "bg-gray-300 cursor-not-allowed"}`}
            >
              Enter Glow-Up Studio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
