import React, { useState } from "react";
import { FileUp, Lock, CheckCircle2, Clock3 } from "lucide-react";
import { api } from "@/api/apiClient";

const MAX_BYTES = 500 * 1024;

export default function CapstoneUpload({
  module,
  courseId,
  courseSlug,
  courseTitle,
  unlocked,
  existing,
  onSubmitted,
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!module) return null;

  const status = existing?.status;

  const onFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    setError("");
    if (!file) return;
    if (file.type !== "application/pdf" && !String(file.name).toLowerCase().endsWith(".pdf")) {
      setError("Only PDF files are accepted.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("No PDF above 500KB will be entertained.");
      return;
    }
    if (!unlocked) {
      setError("Pass all four lesson quizzes in this module first.");
      return;
    }
    setBusy(true);
    try {
      const sign = await api.learning.signCapstone({
        courseId,
        moduleKey: module.moduleKey,
      });
      const body = new FormData();
      body.append("file", file);
      body.append("api_key", sign.apiKey);
      body.append("timestamp", String(sign.timestamp));
      body.append("signature", sign.signature);
      if (sign.folder) body.append("folder", sign.folder);
      if (sign.publicId) body.append("public_id", sign.publicId);
      const uploadRes = await fetch(
        `https://api.cloudinary.com/v1_1/${sign.cloudName}/raw/upload`,
        { method: "POST", body }
      );
      const uploaded = await uploadRes.json().catch(() => ({}));
      if (!uploadRes.ok) {
        throw new Error(uploaded?.error?.message || "Cloudinary upload failed.");
      }
      await api.learning.submitCapstone({
        courseId,
        courseSlug,
        courseTitle,
        moduleKey: module.moduleKey,
        moduleTitle: module.moduleTitle,
        moduleOrder: module.moduleOrder,
        pdfUrl: uploaded.secure_url || uploaded.url,
        pdfPublicId: uploaded.public_id || sign.publicId,
        fileName: file.name,
        fileSizeBytes: file.size,
      });
      onSubmitted?.();
    } catch (err) {
      setError(err?.message || "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div
      className="rounded-2xl p-5"
      style={{
        background: "rgba(251,191,36,0.06)",
        border: "1px solid rgba(251,191,36,0.22)",
      }}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest" style={{ color: "#fbbf24" }}>
            Module capstone
          </p>
          <h3 className="text-sm font-bold text-white">{module.moduleTitle} · Project PDF</h3>
          <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>
            Submit one PDF (max 500KB). Teachers mark content, originality, and graphics. Average ≥ 80% to pass.
          </p>
        </div>
        {!unlocked ? <Lock className="w-4 h-4" style={{ color: "#64748b" }} /> : null}
        {status === "approved" ? <CheckCircle2 className="w-4 h-4" style={{ color: "#34d399" }} /> : null}
        {status === "pending" ? <Clock3 className="w-4 h-4" style={{ color: "#fbbf24" }} /> : null}
      </div>

      {existing?.pdfUrl ? (
        <p className="text-xs mb-3" style={{ color: "#cbd5e1" }}>
          Submitted:{" "}
          <a href={existing.pdfUrl} target="_blank" rel="noopener noreferrer" className="underline" style={{ color: "#a78bfa" }}>
            {existing.fileName || "View PDF"}
          </a>
          {existing.totalPct != null ? ` · Score ${existing.totalPct}% (${existing.status})` : ` · ${existing.status}`}
          {existing.feedback ? ` · Feedback: ${existing.feedback}` : ""}
        </p>
      ) : null}

      {error ? (
        <p className="text-xs mb-3" style={{ color: "#f87171" }}>
          {error}
        </p>
      ) : null}

      <label
        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white cursor-pointer ${
          !unlocked || busy ? "opacity-50 pointer-events-none" : ""
        }`}
        style={{ background: "linear-gradient(135deg, #b45309, #7c3aed)" }}
      >
        <FileUp className="w-4 h-4" />
        {busy ? "Uploading…" : existing ? "Replace PDF (≤500KB)" : "Upload capstone PDF (≤500KB)"}
        <input type="file" accept="application/pdf,.pdf" className="hidden" onChange={onFile} disabled={!unlocked || busy} />
      </label>
    </div>
  );
}
