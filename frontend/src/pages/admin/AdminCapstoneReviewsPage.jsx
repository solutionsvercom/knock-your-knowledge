import React, { useMemo, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminApi } from "@/api/adminApi";
import { ExternalLink, Trophy } from "lucide-react";

const EMPTY_MARKS = { content: 80, originality: 80, graphics: 80, feedback: "" };

export default function AdminCapstoneReviewsPage() {
  const qc = useQueryClient();
  const [statusFilter, setStatusFilter] = useState("pending");
  const [marksById, setMarksById] = useState({});

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["admin-capstones", statusFilter],
    queryFn: () => adminApi.capstones.list(statusFilter === "all" ? "" : statusFilter),
  });

  const rows = data?.capstones || [];
  const passPct = data?.passPct ?? 80;

  const ranked = useMemo(() => {
    return [...rows].sort((a, b) => {
      const ta = Number(a.totalPct);
      const tb = Number(b.totalPct);
      if (Number.isFinite(tb) && Number.isFinite(ta) && tb !== ta) return tb - ta;
      return 0;
    });
  }, [rows]);

  const save = useMutation({
    mutationFn: ({ id, body }) => adminApi.capstones.review(id, body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-capstones"] });
    },
  });

  const setMark = (id, key, value) => {
    setMarksById((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || EMPTY_MARKS), [key]: value },
    }));
  };

  const marksFor = (row) =>
    marksById[row.id] || {
      content: row.scores?.content ?? EMPTY_MARKS.content,
      originality: row.scores?.originality ?? EMPTY_MARKS.originality,
      graphics: row.scores?.graphics ?? EMPTY_MARKS.graphics,
      feedback: row.feedback || "",
    };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
            Capstone Reviews
          </h1>
          <p className="text-sm mt-1" style={{ color: "#64748b" }}>
            Mark each PDF on content, originality, and graphics (0–100). Average ≥ {passPct}% approves the
            capstone. Ranked by score. Max upload size for students: 500KB.
          </p>
        </div>
        <div className="flex gap-2">
          {["pending", "approved", "rejected", "all"].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatusFilter(s)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold capitalize"
              style={{
                background: statusFilter === s ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)",
                color: statusFilter === s ? "#c4b5fd" : "#94a3b8",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? <p className="text-sm text-slate-500">Loading submissions…</p> : null}
      {isError ? (
        <div className="text-sm" style={{ color: "#f87171" }}>
          {error?.message || "Failed to load"}{" "}
          <button type="button" className="underline" onClick={() => refetch()}>
            Retry
          </button>
        </div>
      ) : null}

      <div className="space-y-4">
        {ranked.map((row, index) => {
          const marks = marksFor(row);
          const previewAvg = Math.round(
            (Number(marks.content) + Number(marks.originality) + Number(marks.graphics)) / 3
          );
          return (
            <div
              key={row.id}
              className="rounded-2xl p-5"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest mb-1" style={{ color: "#a78bfa" }}>
                    Rank #{index + 1} · {row.status}
                    {row.totalPct != null ? ` · ${row.totalPct}%` : ""}
                  </p>
                  <h2 className="text-base font-bold text-white">
                    {row.studentName || "Student"} · {row.studentEmail}
                  </h2>
                  <p className="text-sm mt-1" style={{ color: "#94a3b8" }}>
                    {row.courseTitle || row.courseId} · {row.moduleTitle || row.moduleKey}
                  </p>
                  <p className="text-xs mt-1" style={{ color: "#64748b" }}>
                    {row.fileName || "capstone.pdf"} · {Math.round((row.fileSizeBytes || 0) / 1024)}KB ·{" "}
                    {row.submittedAt ? new Date(row.submittedAt).toLocaleString() : ""}
                  </p>
                </div>
                <a
                  href={row.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold"
                  style={{ color: "#93c5fd" }}
                >
                  Open PDF <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="grid sm:grid-cols-3 gap-3 mb-3">
                {[
                  ["content", "Content"],
                  ["originality", "Originality of idea"],
                  ["graphics", "Graphics / code / images"],
                ].map(([key, label]) => (
                  <label key={key} className="text-xs" style={{ color: "#94a3b8" }}>
                    {label}
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={marks[key]}
                      onChange={(e) => setMark(row.id, key, e.target.value)}
                      className="mt-1 w-full h-10 rounded-lg px-3 text-sm text-white outline-none"
                      style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                    />
                  </label>
                ))}
              </div>

              <label className="block text-xs mb-3" style={{ color: "#94a3b8" }}>
                Feedback to student
                <textarea
                  rows={2}
                  value={marks.feedback}
                  onChange={(e) => setMark(row.id, "feedback", e.target.value)}
                  className="mt-1 w-full rounded-lg px-3 py-2 text-sm text-white outline-none"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)" }}
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm" style={{ color: "#cbd5e1" }}>
                  <Trophy className="w-4 h-4 inline mr-1" style={{ color: "#fbbf24" }} />
                  Preview average: <strong>{previewAvg}%</strong>{" "}
                  {previewAvg >= passPct ? "(will approve)" : "(will reject)"}
                </p>
                <button
                  type="button"
                  disabled={save.isPending}
                  onClick={() =>
                    save.mutate({
                      id: row.id,
                      body: {
                        content: Number(marks.content),
                        originality: Number(marks.originality),
                        graphics: Number(marks.graphics),
                        feedback: marks.feedback,
                        reviewedBy: "admin",
                      },
                    })
                  }
                  className="px-4 py-2 rounded-xl text-sm font-semibold text-white disabled:opacity-50"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
                >
                  Save marks
                </button>
              </div>
            </div>
          );
        })}
        {!isLoading && ranked.length === 0 ? (
          <p className="text-sm" style={{ color: "#64748b" }}>
            No capstone submissions in this filter.
          </p>
        ) : null}
      </div>
    </div>
  );
}
