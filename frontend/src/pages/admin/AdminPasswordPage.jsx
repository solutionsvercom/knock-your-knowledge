import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api } from "@/api/apiClient";
import { useAuth } from "@/lib/AuthContext";
import { Eye, EyeOff, KeyRound } from "lucide-react";

const OPTIONS = [
  { id: "password", label: "Change password", hint: "Keep the same Gmail and set a new password." },
  { id: "email", label: "Change Gmail", hint: "Keep the same password and update the login email." },
  { id: "both", label: "Change both", hint: "Update the Gmail and the password together." },
];

function PasswordField({ label, value, onChange, autoComplete, visible, onToggle }) {
  return (
    <label className="block">
      <span className="text-xs text-slate-400">{label}</span>
      <span className="relative mt-1.5 block">
        <input
          type={visible ? "text" : "password"}
          value={value}
          onChange={onChange}
          autoComplete={autoComplete}
          className="w-full h-11 px-3 pr-11 rounded-xl text-sm text-white outline-none"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
        />
        <button
          type="button"
          onClick={onToggle}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg text-slate-400"
          aria-label={visible ? "Hide password" : "Show password"}
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </span>
    </label>
  );
}

export default function AdminPasswordPage() {
  const { user, checkAppState } = useAuth();
  const [option, setOption] = useState("password");
  const [email, setEmail] = useState(() => user?.email || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [ok, setOk] = useState("");

  const changingEmail = option === "email" || option === "both";
  const changingPassword = option === "password" || option === "both";

  useEffect(() => {
    if (user?.email) setEmail(user.email);
  }, [user?.email]);

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setOk("");

    const nextEmail = changingEmail ? email.trim().toLowerCase() : String(user?.email || "").trim().toLowerCase();
    if (changingEmail && !nextEmail.includes("@")) {
      setError("Enter a valid Gmail / email address.");
      return;
    }
    if (changingEmail && nextEmail === String(user?.email || "").toLowerCase()) {
      setError("Enter a different Gmail to change the login email.");
      return;
    }
    if (changingPassword && newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    if (changingPassword && newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }
    if (changingPassword && newPassword === currentPassword) {
      setError("Choose a new password that is different from the current password.");
      return;
    }

    setLoading(true);
    try {
      await api.auth.changePassword({
        currentPassword,
        email: changingEmail ? nextEmail : undefined,
        newPassword: changingPassword ? newPassword : undefined,
      });
      await checkAppState();
      const parts = [];
      if (changingEmail) parts.push("Gmail");
      if (changingPassword) parts.push("password");
      setOk(`${parts.join(" and ")} updated. Use these details next time you sign in at /admin/login.`);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err?.message || "Could not update login details.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg space-y-6">
      <div>
        <h1 className="text-2xl font-black text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Change password
        </h1>
        <p className="text-sm mt-0.5 text-slate-500">
          Current login: <span className="text-slate-300">{user?.email || "admin"}</span>
        </p>
      </div>

      <div className="grid gap-2">
        {OPTIONS.map((item) => {
          const active = option === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setOption(item.id);
                setError("");
                setOk("");
              }}
              className="text-left rounded-xl px-4 py-3"
              style={{
                background: active ? "rgba(167,139,250,0.12)" : "rgba(255,255,255,0.03)",
                border: active ? "1px solid rgba(167,139,250,0.35)" : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <p className="text-sm font-semibold text-white">{item.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{item.hint}</p>
            </button>
          );
        })}
      </div>

      <form
        onSubmit={onSubmit}
        className="rounded-2xl p-6 space-y-4"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        {changingEmail ? (
          <label className="block">
            <span className="text-xs text-slate-400">New Gmail / email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              placeholder="you@gmail.com"
              className="mt-1.5 w-full h-11 px-3 rounded-xl text-sm text-white outline-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)" }}
            />
          </label>
        ) : null}

        <PasswordField
          label="Current password"
          value={currentPassword}
          onChange={(e) => setCurrentPassword(e.target.value)}
          autoComplete="current-password"
          visible={showCurrent}
          onToggle={() => setShowCurrent((v) => !v)}
        />

        {changingPassword ? (
          <>
            <PasswordField
              label="New password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              autoComplete="new-password"
              visible={showNew}
              onToggle={() => setShowNew((v) => !v)}
            />
            <PasswordField
              label="Confirm new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              autoComplete="new-password"
              visible={showConfirm}
              onToggle={() => setShowConfirm((v) => !v)}
            />
            <p className="text-xs text-slate-500">New password must be at least 6 characters.</p>
          </>
        ) : null}

        {error ? (
          <p className="text-sm text-red-300 border border-red-900/40 bg-red-950/30 rounded-md p-3">{error}</p>
        ) : null}
        {ok ? (
          <p className="text-sm text-emerald-300 border border-emerald-900/40 bg-emerald-950/30 rounded-md p-3">{ok}</p>
        ) : null}

        <button
          type="submit"
          disabled={loading || !currentPassword || (changingEmail && !email.trim()) || (changingPassword && !newPassword)}
          className="inline-flex items-center gap-2 h-11 px-4 rounded-xl text-sm font-semibold text-white disabled:opacity-50"
          style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
        >
          <KeyRound className="w-4 h-4" />
          {loading ? "Saving…" : OPTIONS.find((item) => item.id === option)?.label}
        </button>
      </form>

      <p className="text-xs text-slate-500">
        Forgot the current password? Use{" "}
        <Link to="/login" className="text-violet-300 hover:underline">
          Forgot password
        </Link>{" "}
        on the student login page, then sign in again at /admin/login.
      </p>
    </div>
  );
}
