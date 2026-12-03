import React, { useMemo, useState } from "react";
import { X, CheckCircle2, AlertCircle } from "lucide-react";
import { buildLessonQuiz, scoreQuizAnswers } from "@/data/courseQuizzes";

const PASS_PCT = 80;

export default function LessonQuizModal({
  open,
  lesson,
  courseSlug,
  onClose,
  onSubmitScore,
  submitting,
  quizAttempts = 0,
  quizPdfUnlocked = false,
}) {
  const questions = useMemo(() => {
    if (!lesson) return [];
    return buildLessonQuiz({
      courseSlug,
      lessonKey: lesson.key || lesson.id,
      lessonTitle: lesson.title,
      moduleTitle: lesson.module_title,
    });
  }, [lesson, courseSlug]);

  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  if (!open || !lesson) return null;

  const allAnswered = questions.every((q) => answers[q.id] !== undefined);

  const handleSubmit = async () => {
    const scored = scoreQuizAnswers(questions, answers);
    setResult(scored);
    await onSubmitScore?.(scored);
  };

  const passed = result && result.scorePct >= PASS_PCT;

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-4" style={{ background: "rgba(2,8,23,0.75)" }}>
      <div
        className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl"
        style={{ background: "#0b1224", border: "1px solid rgba(167,139,250,0.25)" }}
      >
        <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#a78bfa" }}>
              Lesson quiz · pass {PASS_PCT}%
            </p>
            <h3 className="text-base font-bold text-white">{lesson.title}</h3>
          </div>
          <button type="button" onClick={onClose} className="p-2 rounded-lg" style={{ color: "#94a3b8" }}>
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-5 space-y-5">
          {questions.map((q, i) => (
            <div key={q.id} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}>
              <p className="text-sm font-semibold text-white mb-3">
                {i + 1}. {q.question}
              </p>
              <div className="space-y-2">
                {q.options.map((opt, oi) => (
                  <label
                    key={`${q.id}-${oi}`}
                    className="flex items-start gap-2 text-sm cursor-pointer rounded-lg px-3 py-2"
                    style={{
                      background: Number(answers[q.id]) === oi ? "rgba(124,58,237,0.15)" : "transparent",
                      color: "#cbd5e1",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <input
                      type="radio"
                      name={q.id}
                      className="mt-1"
                      checked={Number(answers[q.id]) === oi}
                      disabled={Boolean(result)}
                      onChange={() => setAnswers((prev) => ({ ...prev, [q.id]: oi }))}
                    />
                    <span>{opt}</span>
                  </label>
                ))}
              </div>
            </div>
          ))}

          {result ? (
            <div
              className="rounded-xl p-4 flex items-start gap-3"
              style={{
                background: passed ? "rgba(52,211,153,0.1)" : "rgba(248,113,113,0.1)",
                border: `1px solid ${passed ? "rgba(52,211,153,0.3)" : "rgba(248,113,113,0.3)"}`,
              }}
            >
              {passed ? (
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: "#34d399" }} />
              ) : (
                <AlertCircle className="w-5 h-5 flex-shrink-0" style={{ color: "#f87171" }} />
              )}
              <div>
                <p className="text-sm font-semibold text-white">
                  Score {result.scorePct}% ({result.correct}/{result.total})
                </p>
                <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>
                  {passed
                    ? "Passed — next video unlocked."
                    : quizPdfUnlocked || quizAttempts + 1 >= 3
                      ? `Need ${PASS_PCT}% to unlock the next video. Quiz PDF is now available under the video for your next attempt.`
                      : `Need ${PASS_PCT}% to unlock the next video. After 3 failed attempts, a Quiz PDF unlocks under the video.`}
                </p>
              </div>
            </div>
          ) : null}

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-sm"
              style={{ color: "#94a3b8", border: "1px solid rgba(255,255,255,0.1)" }}
            >
              Close
            </button>
            {!result ? (
              <button
                type="button"
                disabled={!allAnswered || submitting}
                onClick={handleSubmit}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white disabled:opacity-50"
                style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
              >
                {submitting ? "Saving…" : "Submit quiz"}
              </button>
            ) : !passed ? (
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setAnswers({});
                }}
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white"
                style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
              >
                Retry quiz
              </button>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
