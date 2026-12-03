import React from "react";
import { CheckCircle2, Circle, Clock, Lock, PlayCircle } from "lucide-react";

export default function LessonSidebar({ lessons, activeLesson, onSelect, modules = [], capstoneByModule = {} }) {
  return (
    <div
      className="w-72 flex-shrink-0 flex flex-col border-r overflow-y-auto"
      style={{ background: "rgba(255,255,255,0.015)", borderColor: "rgba(255,255,255,0.06)" }}
    >
      <div className="px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#a78bfa" }}>
          Course Content
        </p>
        <p className="text-sm font-bold text-white mt-0.5" style={{ fontFamily: "'Poppins', sans-serif" }}>
          {lessons.length} Lessons · {modules.length} Capstones
        </p>
      </div>

      <div className="flex-1 py-2">
        {modules.map((mod) => {
          const modLessons = lessons.filter((l) => l.moduleKey === mod.moduleKey);
          const cap = capstoneByModule[mod.moduleKey];
          return (
            <div key={mod.moduleKey} className="mb-2">
              <p className="px-4 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#64748b" }}>
                {mod.moduleTitle}
              </p>
              {modLessons.map((lesson, i) => {
                const isActive = lesson.id === activeLesson?.id;
                const locked = Boolean(lesson.locked);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => !locked && onSelect(lesson)}
                    disabled={locked}
                    className="w-full text-left px-4 py-3 flex items-start gap-3 transition-all duration-200 relative disabled:cursor-not-allowed"
                    style={{
                      background: isActive ? "rgba(124,58,237,0.12)" : "transparent",
                      borderLeft: isActive ? "2px solid #7c3aed" : "2px solid transparent",
                      opacity: locked ? 0.55 : 1,
                    }}
                  >
                    <div className="mt-0.5 flex-shrink-0">
                      {lesson.completed ? (
                        <CheckCircle2 className="w-4 h-4" style={{ color: "#34d399" }} />
                      ) : locked ? (
                        <Lock className="w-4 h-4" style={{ color: "#475569" }} />
                      ) : isActive ? (
                        <PlayCircle className="w-4 h-4" style={{ color: "#a78bfa" }} />
                      ) : (
                        <Circle className="w-4 h-4" style={{ color: "#1e293b" }} />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs mb-0.5" style={{ color: "#334155" }}>
                        Lesson {i + 1}
                      </p>
                      <p
                        className="text-sm font-medium leading-snug"
                        style={{
                          color: isActive ? "#e2e8f0" : lesson.completed ? "#64748b" : "#475569",
                          fontFamily: "'Inter', sans-serif",
                        }}
                      >
                        {lesson.title}
                      </p>
                      <span className="flex items-center gap-1 mt-1 text-xs" style={{ color: "#1e293b" }}>
                        <Clock className="w-3 h-3" />
                        {lesson.duration}
                        {lesson.quizPassed ? " · Quiz passed" : ""}
                      </span>
                    </div>
                  </button>
                );
              })}
              <div className="px-4 py-2 text-[11px]" style={{ color: "#94a3b8" }}>
                Capstone:{" "}
                {cap?.status === "approved"
                  ? `Approved (${cap.totalPct}%)`
                  : cap?.status === "pending"
                    ? "Submitted · pending review"
                    : cap?.status === "rejected"
                      ? `Rejected (${cap.totalPct ?? "—"}%)`
                      : "Not submitted"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
