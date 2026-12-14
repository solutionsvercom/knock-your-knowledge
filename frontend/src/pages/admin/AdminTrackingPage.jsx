import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { adminApi } from "@/api/adminApi";
import { CalendarDays, Search } from "lucide-react";

const PRESETS = [
  { id: "all", label: "All dates" },
  { id: "today", label: "Today" },
  { id: "yesterday", label: "Yesterday" },
  { id: "7d", label: "Last 7 days" },
  { id: "30d", label: "Last 30 days" },
  { id: "month", label: "This month" },
  { id: "custom", label: "Custom dates" },
];

function formatInr(n) {
  return `₹${Number(n || 0).toLocaleString("en-IN")}`;
}

function formatDate(d) {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" });
}

function typeLabel(type) {
  if (type === "bundle") return "Bundle";
  if (type === "internship") return "Internship";
  if (type === "course") return "Course";
  return type || "—";
}

function ymd(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function rangeForPreset(preset) {
  const today = new Date();
  if (preset === "today") {
    const day = ymd(today);
    return { from: day, to: day };
  }
  if (preset === "yesterday") {
    const day = new Date(today);
    day.setDate(day.getDate() - 1);
    const value = ymd(day);
    return { from: value, to: value };
  }
  if (preset === "7d") {
    const start = new Date(today);
    start.setDate(start.getDate() - 6);
    return { from: ymd(start), to: ymd(today) };
  }
  if (preset === "30d") {
    const start = new Date(today);
    start.setDate(start.getDate() - 29);
    return { from: ymd(start), to: ymd(today) };
  }
  if (preset === "month") {
    const start = new Date(today.getFullYear(), today.getMonth(), 1);
    return { from: ymd(start), to: ymd(today) };
  }
  return { from: "", to: "" };
}

export default function AdminTrackingPage() {
  const [q, setQ] = useState("");
  const [preset, setPreset] = useState("all");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [applied, setApplied] = useState({ from: "", to: "" });

  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-tracking", applied.from, applied.to],
    queryFn: () => adminApi.tracking(applied),
    refetchInterval: 15000,
  });

  const sessions = data?.sessions || [];
  const events = data?.events || [];
  const purchases = data?.purchases || [];
  const dateActive = Boolean(applied.from || applied.to);

  const applyPreset = (id) => {
    setPreset(id);
    if (id === "custom") return;
    const range = rangeForPreset(id);
    setFrom(range.from);
    setTo(range.to);
    setApplied(range);
  };

  const applyCustom = () => {
    setPreset("custom");
    setApplied({ from, to });
  };

  const filteredSessions = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return sessions;
    return sessions.filter((row) =>
      [row.visitorId, row.sessionId, row.userEmail, row.userName, row.trafficSource, row.fbclid, row.utmCampaign, ...(row.paths || [])]
        .join(" ")
        .toLowerCase()
        .includes(s)
    );
  }, [sessions, q]);

  const filteredPurchases = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return purchases;
    return purchases.filter((row) =>
      [row.studentName, row.studentEmail, row.itemTitle, row.itemType, row.trafficSource, row.fbclid, row.utmCampaign]
        .join(" ")
        .toLowerCase()
        .includes(s)
    );
  }, [purchases, q]);

  const filteredEvents = useMemo(() => {
    const s = q.trim().toLowerCase();
    const rows = s
      ? events.filter((row) =>
          [row.event, row.itemType, row.itemTitle, row.path, row.trafficSource, row.userEmail]
            .join(" ")
            .toLowerCase()
            .includes(s)
        )
      : events;
    return rows.slice(0, 80);
  }, [events, q]);

  if (isLoading) return <p className="text-slate-400 text-sm">Loading visitor CRM…</p>;
  if (error) return <p className="text-red-400 text-sm">{error.message}</p>;

  const emptyLabel = dateActive ? "No records in this date range." : null;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-white" style={{ fontFamily: "'Poppins', sans-serif" }}>
          Visitor CRM
        </h1>
        <p className="text-sm mt-0.5 text-slate-500">
          Page paths, Meta click IDs, UTM sources, and course / bundle / internship purchases
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Stat label="Visitor sessions" value={data?.sessionCount ?? sessions.length} />
        <Stat label="Tracked events" value={data?.eventCount ?? events.length} />
        <Stat label="Purchases" value={purchases.length} />
        <Stat label="Paid revenue" value={formatInr(data?.purchaseTotal)} />
      </div>

      <section
        className="rounded-2xl p-4 space-y-3"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="flex items-center gap-2 text-sm text-white font-semibold">
          <CalendarDays className="w-4 h-4 text-violet-300" />
          Date filter
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((item) => {
            const active = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => applyPreset(item.id)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                style={{
                  background: active ? "rgba(167,139,250,0.16)" : "rgba(255,255,255,0.04)",
                  color: active ? "#c4b5fd" : "#94a3b8",
                  border: active ? "1px solid rgba(167,139,250,0.35)" : "1px solid rgba(255,255,255,0.08)",
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>
        <div className="flex flex-wrap items-end gap-3">
          <label className="block">
            <span className="text-xs text-slate-500">From</span>
            <input
              type="date"
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setPreset("custom");
              }}
              className="mt-1 block h-10 px-3 rounded-xl text-sm text-white outline-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", colorScheme: "dark" }}
            />
          </label>
          <label className="block">
            <span className="text-xs text-slate-500">To</span>
            <input
              type="date"
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setPreset("custom");
              }}
              className="mt-1 block h-10 px-3 rounded-xl text-sm text-white outline-none"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", colorScheme: "dark" }}
            />
          </label>
          <button
            type="button"
            onClick={applyCustom}
            className="h-10 px-4 rounded-xl text-sm font-semibold text-white"
            style={{ background: "linear-gradient(135deg, #7c3aed, #4f46e5)" }}
          >
            Apply dates
          </button>
        </div>
        <p className="text-xs text-slate-500">
          {dateActive
            ? `Showing ${applied.from || "the start"} to ${applied.to || "today"}.`
            : "Showing every recorded date."}
        </p>
      </section>

      <div className="relative max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search visitor, page, ad click, student…"
          className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm text-white outline-none"
          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
        />
      </div>

      <section
        className="rounded-2xl overflow-hidden"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="px-5 py-3 border-b border-white/5">
          <h2 className="text-sm font-bold text-white">Purchases</h2>
          <p className="text-xs text-slate-500 mt-0.5">Course, bundle, and internship payments with traffic source</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[980px]">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-white/5">
                <th className="px-5 py-3 font-medium">Student</th>
                <th className="px-3 py-3 font-medium">Type</th>
                <th className="px-3 py-3 font-medium">Item</th>
                <th className="px-3 py-3 font-medium">Price</th>
                <th className="px-3 py-3 font-medium">Date</th>
                <th className="px-5 py-3 font-medium">Traffic source</th>
              </tr>
            </thead>
            <tbody>
              {filteredPurchases.map((row) => (
                <tr key={row.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                  <td className="px-5 py-3">
                    <p className="text-white">{row.studentName || "—"}</p>
                    <p className="text-xs text-slate-500">{row.studentEmail || "—"}</p>
                  </td>
                  <td className="px-3 py-3 text-violet-300 text-xs font-semibold uppercase">{typeLabel(row.itemType)}</td>
                  <td className="px-3 py-3 text-slate-300">{row.itemTitle || "—"}</td>
                  <td className="px-3 py-3 text-emerald-400 font-semibold">{formatInr(row.amountPaid)}</td>
                  <td className="px-3 py-3 text-slate-500 text-xs">{formatDate(row.createdAt)}</td>
                  <td className="px-5 py-3 text-xs text-slate-400">
                    <p>{row.trafficSource || "direct"}</p>
                    {row.fbclid ? <p className="text-slate-600 truncate max-w-[220px]">fbclid {row.fbclid}</p> : null}
                    {row.utmCampaign ? <p className="text-slate-600">{row.utmCampaign}</p> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredPurchases.length === 0 ? (
            <p className="p-5 text-xs text-slate-500">{emptyLabel || "No purchases recorded yet."}</p>
          ) : null}
        </div>
      </section>

      <section
        className="rounded-2xl overflow-hidden"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="px-5 py-3 border-b border-white/5">
          <h2 className="text-sm font-bold text-white">Visitors and page paths</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[980px]">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-white/5">
                <th className="px-5 py-3 font-medium">Visitor</th>
                <th className="px-3 py-3 font-medium">Source</th>
                <th className="px-3 py-3 font-medium">Pages visited</th>
                <th className="px-3 py-3 font-medium">Last page</th>
                <th className="px-5 py-3 font-medium">Updated</th>
              </tr>
            </thead>
            <tbody>
              {filteredSessions.map((row) => (
                <tr key={row.sessionId} className="border-b border-white/5 hover:bg-white/[0.02] align-top">
                  <td className="px-5 py-3">
                    <p className="text-white">{row.userName || row.userEmail || "Anonymous visitor"}</p>
                    <p className="text-[10px] text-slate-600 font-mono">{row.sessionId}</p>
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-400">
                    <p>{row.trafficSource || "direct"}</p>
                    {row.fbclid ? <p className="text-slate-600 truncate max-w-[180px]">fbclid {row.fbclid}</p> : null}
                    {row.utmSource ? <p className="text-slate-600">{[row.utmSource, row.utmMedium, row.utmCampaign].filter(Boolean).join(" / ")}</p> : null}
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-400 max-w-[320px]">
                    {(row.paths || []).join(" → ") || "—"}
                  </td>
                  <td className="px-3 py-3 text-xs text-slate-300">{row.lastPath || "—"}</td>
                  <td className="px-5 py-3 text-xs text-slate-500">{formatDate(row.updatedAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredSessions.length === 0 ? (
            <p className="p-5 text-xs text-slate-500">
              {emptyLabel || "No visitor sessions yet. Open the public site to start collecting paths."}
            </p>
          ) : null}
        </div>
      </section>

      <section
        className="rounded-2xl overflow-hidden"
        style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.07)" }}
      >
        <div className="px-5 py-3 border-b border-white/5">
          <h2 className="text-sm font-bold text-white">Recent events</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm min-w-[900px]">
            <thead>
              <tr className="text-xs text-slate-500 border-b border-white/5">
                <th className="px-5 py-3 font-medium">Event</th>
                <th className="px-3 py-3 font-medium">Type</th>
                <th className="px-3 py-3 font-medium">Item / page</th>
                <th className="px-3 py-3 font-medium">Source</th>
                <th className="px-5 py-3 font-medium">Time</th>
              </tr>
            </thead>
            <tbody>
              {filteredEvents.map((row) => (
                <tr key={row.id} className="border-b border-white/5">
                  <td className="px-5 py-3 text-violet-300 text-xs font-semibold">{row.event}</td>
                  <td className="px-3 py-3 text-xs text-slate-400">{typeLabel(row.itemType)}</td>
                  <td className="px-3 py-3 text-xs text-slate-300">{row.itemTitle || row.path || "—"}</td>
                  <td className="px-3 py-3 text-xs text-slate-500">{row.trafficSource || "direct"}</td>
                  <td className="px-5 py-3 text-xs text-slate-500">{formatDate(row.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredEvents.length === 0 ? (
            <p className="p-5 text-xs text-slate-500">{emptyLabel || "No events recorded yet."}</p>
          ) : null}
        </div>
      </section>
    </div>
  );
}

function Stat({ label, value }) {
  return (
    <div
      className="rounded-2xl p-4"
      style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)" }}
    >
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-2xl font-black text-white">{value}</p>
    </div>
  );
}
