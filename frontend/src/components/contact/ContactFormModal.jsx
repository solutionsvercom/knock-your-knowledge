import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { INTERNSHIP_OPTIONS, submitContactLead } from "@/api/contactApi";
import { trackLead } from "@/lib/analytics";
import { Loader2, CheckCircle2, Mail, Phone, GraduationCap, User } from "lucide-react";

const empty = { name: "", email: "", phone: "", internshipInterest: "" };

export default function ContactFormModal({ open, onOpenChange, defaults }) {
  const [form, setForm] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const heading = defaults?.heading || "Get Started";
  const description =
    defaults?.description ||
    "Share your details and the internship you are interested in. We will contact you soon.";
  const source = defaults?.source || "get-started";

  useEffect(() => {
    if (!open) return;
    setForm({
      name: "",
      email: "",
      phone: "",
      internshipInterest: defaults?.internshipInterest || "",
    });
    setError("");
    setDone(false);
    setSubmitting(false);
  }, [open, defaults]);

  const handleOpenChange = (next) => {
    onOpenChange(next);
  };

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!String(form.name || "").trim()) {
      setError("Please enter your name.");
      return;
    }
    if (!form.internshipInterest) {
      setError("Please select an internship program.");
      return;
    }
    setError("");
    setSubmitting(true);
    try {
      await submitContactLead({
        name: form.name,
        email: form.email,
        phone: form.phone,
        internshipInterest: form.internshipInterest,
        source,
      });
      trackLead({
        name: form.name,
        email: form.email,
        phone: form.phone,
        internshipInterest: form.internshipInterest,
        source,
      });
      setDone(true);
    } catch (err) {
      setError(err?.message || "Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        className="sm:max-w-md border text-white"
        style={{
          background: "#0b1224",
          borderColor: "rgba(167,139,250,0.25)",
        }}
      >
        <DialogHeader>
          <DialogTitle className="text-xl font-black text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
            {heading}
          </DialogTitle>
          <DialogDescription style={{ color: "#64748b" }}>{description}</DialogDescription>
        </DialogHeader>

        {done ? (
          <div className="py-6 text-center">
            <CheckCircle2 className="w-12 h-12 mx-auto mb-3" style={{ color: "#34d399" }} />
            <p className="text-white font-semibold mb-1">Thank you!</p>
            <p className="text-sm mb-6" style={{ color: "#64748b" }}>
              Your application was saved. Our team will reach out shortly.
            </p>
            <button
              type="button"
              onClick={() => handleOpenChange(false)}
              className="w-full h-11 rounded-xl text-sm font-semibold text-white"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
            >
              Close
            </button>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4 pt-1">
            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5" style={{ color: "#a78bfa" }}>
                <User className="w-3.5 h-3.5" /> Name
              </label>
              <input
                required
                type="text"
                name="name"
                autoComplete="name"
                value={form.name}
                onChange={onChange}
                placeholder="Your full name"
                className="w-full h-11 px-3 rounded-xl text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#e2e8f0",
                }}
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5" style={{ color: "#a78bfa" }}>
                <Phone className="w-3.5 h-3.5" /> Phone number
              </label>
              <input
                required
                type="tel"
                name="phone"
                autoComplete="tel"
                value={form.phone}
                onChange={onChange}
                placeholder="10-digit mobile number"
                className="w-full h-11 px-3 rounded-xl text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#e2e8f0",
                }}
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5" style={{ color: "#a78bfa" }}>
                <Mail className="w-3.5 h-3.5" /> Mail ID
              </label>
              <input
                required
                type="email"
                name="email"
                autoComplete="email"
                value={form.email}
                onChange={onChange}
                placeholder="you@example.com"
                className="w-full h-11 px-3 rounded-xl text-sm outline-none"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  color: "#e2e8f0",
                }}
              />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider mb-1.5 flex items-center gap-1.5" style={{ color: "#a78bfa" }}>
                <GraduationCap className="w-3.5 h-3.5" /> Internship course enrolled
              </p>
              <div className="grid grid-cols-1 gap-2">
                {INTERNSHIP_OPTIONS.map((opt) => {
                  const selected = form.internshipInterest === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setForm((prev) => ({ ...prev, internshipInterest: opt }))}
                      className="w-full min-h-11 px-3 rounded-xl text-sm text-left font-medium"
                      style={{
                        background: selected ? "rgba(167,139,250,0.18)" : "rgba(255,255,255,0.04)",
                        border: selected ? "1px solid rgba(167,139,250,0.45)" : "1px solid rgba(255,255,255,0.1)",
                        color: selected ? "#e2e8f0" : "#94a3b8",
                        WebkitTapHighlightColor: "transparent",
                      }}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            {error ? (
              <div className="text-sm rounded-lg px-3 py-2" style={{ background: "rgba(248,113,113,0.1)", color: "#fca5a5", border: "1px solid rgba(248,113,113,0.25)" }}>
                {error}
              </div>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="w-full h-11 rounded-xl text-sm font-semibold text-white inline-flex items-center justify-center gap-2 disabled:opacity-60"
              style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
            >
              {submitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" /> Submitting…
                </>
              ) : (
                "Submit application"
              )}
            </button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
