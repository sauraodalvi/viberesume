export type Action = "improve" | "rewrite" | "metrics" | "ats" | "roast";

import { improvePrompt } from "@/prompts/improve";
import { rewritePrompt } from "@/prompts/rewrite";
import { metricsPrompt } from "@/prompts/metrics";
import { atsPrompt } from "@/prompts/ats";
import { roastPrompt } from "@/prompts/roast";

function promptFor(action: Action, content: string) {
  switch (action) {
    case "improve":
      return improvePrompt(content);
    case "rewrite":
      return rewritePrompt(content);
    case "metrics":
      return metricsPrompt(content);
    case "ats":
      return atsPrompt(content);
    case "roast":
      return roastPrompt(content);
  }
}

export async function callGemini(action: Action, content: string, apiKey: string): Promise<string> {
  const prompt = promptFor(action, content);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const body = {
    contents: [
      {
        role: "user",
        parts: [{ text: prompt }],
      },
    ],
  };

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini error: ${res.status} ${errText}`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error("No text returned from Gemini");
  return text as string;
}