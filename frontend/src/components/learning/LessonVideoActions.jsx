import React from "react";
import { FileText, HelpCircle, Download, Lock } from "lucide-react";

/** PDF guide + Attempt quiz buttons shown directly under a course video. */
export default function LessonVideoActions({
  hasGuide,
  quizPdfUrl = "",
  quizLabel = "Attempt quiz",
  locked = false,
  lockedHint = "Enroll to unlock",
  onOpenGuide,
  onOpenQuiz,
  onLockedClick,
  className = "",
}) {
  if (locked) {
    return (
      <div className={`flex flex-wrap gap-3 ${className}`}>
        <button
          type="button"
          onClick={onLockedClick}
          className="inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "#94a3b8",
          }}
        >
          <Lock className="w-4 h-4" />
          {lockedHint}
        </button>
      </div>
    );
  }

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
      {quizPdfUrl ? (
        <a
          href={quizPdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 min-h-11 px-4 py-2.5 rounded-xl text-sm font-semibold"
          style={{
            background: "rgba(251,191,36,0.1)",
            border: "1px solid rgba(251,191,36,0.35)",
            color: "#fbbf24",
          }}
        >
          <Download className="w-4 h-4" />
          Quiz PDF
        </a>
      ) : null}
    </div>
  );
}
