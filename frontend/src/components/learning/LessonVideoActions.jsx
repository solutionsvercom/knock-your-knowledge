import React from "react";
import { FileText, HelpCircle } from "lucide-react";

/** PDF guide + Attempt quiz buttons shown directly under a course video. */
export default function LessonVideoActions({
  hasGuide,
  quizLabel = "Attempt quiz",
  onOpenGuide,
  onOpenQuiz,
  className = "",
}) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      <button
        type="button"
        onClick={onOpenGuide}
        className="inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-xl text-sm font-semibold"
        style={{
          background: hasGuide ? "rgba(96,165,250,0.12)" : "rgba(255,255,255,0.04)",
          border: "1px solid rgba(96,165,250,0.35)",
          color: hasGuide ? "#93c5fd" : "#94a3b8",
        }}
      >
        <FileText className="w-4 h-4" />
        {hasGuide ? "Video PDF guide" : "PDF guide coming soon"}
      </button>
      <button
        type="button"
        onClick={onOpenQuiz}
        className="inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-xl text-sm font-semibold text-white"
        style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
      >
        <HelpCircle className="w-4 h-4" />
        {quizLabel}
      </button>
    </div>
  );
}
