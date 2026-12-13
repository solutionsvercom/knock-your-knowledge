import React, { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { adminApi } from "@/api/adminApi";
import { Search } from "lucide-react";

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

export default function AdminTrackingPage() {
  const [q, setQ] = useState("");
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-tracking"],
    queryFn: () => adminApi.tracking(),
    refetchInterval: 15000,
  });

  const sessions = data?.sessions || [];
  const events = data?.events || [];
  const purchases = data?.purchases || [];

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

  if (isLoading) return <p className="text-slate-400 text-sm">Loading visitor CRM…</p>;
  if (error) return <p className="text-red-400 text-sm">{error.message}</p>;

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
          {filteredPurchases.length === 0 ? <p className="p-5 text-xs text-slate-500">No purchases recorded yet.</p> : null}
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
          {filteredSessions.length === 0 ? <p className="p-5 text-xs text-slate-500">No visitor sessions yet. Open the public site to start collecting paths.</p> : null}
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
              {events.slice(0, 80).map((row) => (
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
