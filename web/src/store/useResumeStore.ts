"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type ResumeState = {
  apiKey: string;
  resumeText: string;
  beforeText?: string;
  afterText?: string;
  setApiKey: (key: string) => void;
  setResumeText: (text: string) => void;
  setBeforeAfter: (before?: string, after?: string) => void;
  reset: () => void;
};

export const useResumeStore = create<ResumeState>()(
  persist(
    (set) => ({
      apiKey: "",
      resumeText: "",
      beforeText: undefined,
      afterText: undefined,
      setApiKey: (key) => set({ apiKey: key }),
      setResumeText: (text) => set({ resumeText: text }),
      setBeforeAfter: (before, after) => set({ beforeText: before, afterText: after }),
      reset: () => set({ apiKey: "", resumeText: "", beforeText: undefined, afterText: undefined }),
    }),
    { name: "resume-store" }
  )
);