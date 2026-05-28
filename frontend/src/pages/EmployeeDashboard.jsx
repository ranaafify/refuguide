import { useState, useEffect, useCallback } from "react";
import { getRequestsByEmployee, updateTranslatorRequest, createNotification } from "../api";

const STATUS_STYLE = {
  Pending: { bg: "#fef9c3", color: "#854d0e" },
  Confirmed: { bg: "#dcfce7", color: "#166534" },
  Completed: { bg: "#dbeafe", color: "#1e40af" },
  Cancelled: { bg: "#fee2e2", color: "#991b1b" },
};

function StatusBadge({ status }) {
  const s = STATUS_STYLE[status] || { bg: "#f1f5f9", color: "#475569" };
  return (
    <span style={{ background: s.bg, color: s.color, padding: "3px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 }}>
      {status}
    </span>
  );
}

function RequestCard({ req, onAccept, onReject, updating }) {
  const date = req.appointment_date
    ? new Date(req.appointment_date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })
    : "—";

  const isPending = req.status === "Pending";

  return (
    <div style={{ background: "#fff", borderRadius: "14px", padding: "22px 24px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #e9edf2", display: "flex", flexDirection: "column", gap: "14px" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
        <div>
          <div style={{ fontWeight: 700, fontSize: "16px", color: "#1e293b" }}>{req.full_name}</div>
          {req.phone_number && <div style={{ color: "#64748b", fontSize: "13px", marginTop: "2px" }}>{req.phone_number}</div>}
        </div>
        <StatusBadge status={req.status} />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        <InfoRow icon="📅" label="Date" value={date} />
        <InfoRow icon="📍" label="Location" value={req.appointment_location} />
      </div>

      {req.notes && (
        <div style={{ background: "#f8fafc", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", color: "#475569", borderLeft: "3px solid #e2e8f0" }}>
          <span style={{ fontWeight: 600, color: "#1e293b" }}>Notes: </span>{req.notes}
        </div>
      )}

      {isPending && (
        <div style={{ display: "flex", gap: "10px", marginTop: "4px" }}>
          <button
            onClick={() => onAccept(req.request_id)}
            disabled={updating === req.request_id}
            style={{ flex: 1, padding: "9px", background: updating === req.request_id ? "#d1fae5" : "#16a34a", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: updating === req.request_id ? "not-allowed" : "pointer", transition: "background 0.2s" }}
            onMouseEnter={e => { if (updating !== req.request_id) e.currentTarget.style.background = "#15803d"; }}
            onMouseLeave={e => { if (updating !== req.request_id) e.currentTarget.style.background = "#16a34a"; }}
          >
            {updating === req.request_id ? "Saving…" : "✓ Accept"}
          </button>
          <button
            onClick={() => onReject(req.request_id)}
            disabled={updating === req.request_id}
            style={{ flex: 1, padding: "9px", background: updating === req.request_id ? "#fee2e2" : "#dc2626", color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: updating === req.request_id ? "not-allowed" : "pointer", transition: "background 0.2s" }}
            onMouseEnter={e => { if (updating !== req.request_id) e.currentTarget.style.background = "#b91c1c"; }}
            onMouseLeave={e => { if (updating !== req.request_id) e.currentTarget.style.background = "#dc2626"; }}
          >
            {updating === req.request_id ? "Saving…" : "✕ Reject"}
          </button>
        </div>
      )}
    </div>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-start", gap: "7px" }}>
      <span style={{ fontSize: "14px", marginTop: "1px" }}>{icon}</span>
      <div>
        <div style={{ fontSize: "11px", color: "#94a3b8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</div>
        <div style={{ fontSize: "13px", color: "#334155", fontWeight: 500 }}>{value || "—"}</div>
      </div>
    </div>
  );
}

export default function EmployeeDashboard({ employeeUser, onEmployeeLogout }) {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [updating, setUpdating] = useState(null);

  const employeeId = employeeUser?.user_id;
  const displayName = employeeUser?.profile?.first_name
    ? `${employeeUser.profile.first_name} ${employeeUser.profile.last_name || ""}`.trim()
    : employeeUser?.email?.split("@")[0] || "Employee";

  const load = useCallback(async () => {
    if (!employeeId) return;
    setLoading(true);
    setError("");
    try {
      const res = await getRequestsByEmployee(employeeId);
      setRequests(res.data || []);
    } catch (ex) {
      setError(ex.message);
    } finally {
      setLoading(false);
    }
  }, [employeeId]);

  useEffect(() => { load(); }, [load]);

  const handleAccept = async (id) => {
    setUpdating(id);
    try {
      const res = await updateTranslatorRequest(id, { status: "Confirmed" });
      console.log("[accept] res:", JSON.stringify(res));
      setRequests(prev => prev.map(r => r.request_id === id ? res.data : r));
      const userId = res.data?.user_id;
      console.log("[accept] user_id to notify:", userId);
      if (userId) {
        const n = await createNotification({
          user_id: userId,
          message: "🌐 Your language specialist request has been accepted. A specialist will assist you at your appointment.",
        });
        console.log("[accept] notification created:", JSON.stringify(n));
      } else {
        console.log("[accept] skipped notification — no user_id");
      }
    } catch (ex) {
      console.error("[accept] error:", ex);
      alert("Failed to accept: " + ex.message);
    } finally {
      setUpdating(null);
    }
  };

  const handleReject = async (id) => {
    setUpdating(id);
    try {
      const res = await updateTranslatorRequest(id, { status: "Cancelled" });
      setRequests(prev => prev.map(r => r.request_id === id ? res.data : r));
      if (res.data?.user_id) {
        await createNotification({
          user_id: res.data.user_id,
          message: "❌ Your language specialist request has been cancelled.",
        }).catch(() => {});
      }
    } catch (ex) {
      alert("Failed to reject: " + ex.message);
    } finally {
      setUpdating(null);
    }
  };

  const counts = {
    all: requests.length,
    Pending: requests.filter(r => r.status === "Pending").length,
    Confirmed: requests.filter(r => r.status === "Confirmed").length,
    Completed: requests.filter(r => r.status === "Completed").length,
    Cancelled: requests.filter(r => r.status === "Cancelled").length,
  };

  const filtered = filter === "all" ? requests : requests.filter(r => r.status === filter);

  const FILTERS = [
    { key: "all", label: "All", color: "#6366f1" },
    { key: "Pending", label: "Pending", color: "#d97706" },
    { key: "Confirmed", label: "Confirmed", color: "#16a34a" },
    { key: "Completed", label: "Completed", color: "#2563eb" },
    { key: "Cancelled", label: "Cancelled", color: "#dc2626" },
  ];

  const STATS = [
    { label: "Total", value: counts.all, icon: "📋", color: "#6366f1", bg: "#eef2ff" },
    { label: "Pending", value: counts.Pending, icon: "⏳", color: "#d97706", bg: "#fffbeb" },
    { label: "Confirmed", value: counts.Confirmed, icon: "✅", color: "#16a34a", bg: "#f0fdf4" },
    { label: "Completed", value: counts.Completed, icon: "🏁", color: "#2563eb", bg: "#eff6ff" },
    { label: "Cancelled", value: counts.Cancelled, icon: "❌", color: "#dc2626", bg: "#fef2f2" },
  ];

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter',system-ui,sans-serif", background: "#f0f2f7" }}>

      {/* Sidebar */}
      <aside style={{ width: "220px", flexShrink: 0, background: "#1a3a5c", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px 20px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "22px" }}>🌐</span>
            <div>
              <span style={{ color: "#fff", fontWeight: 700, fontSize: "15px", display: "block" }}>RefuGuide</span>
              <span style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>Employee Dashboard</span>
            </div>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "14px 10px" }}>
          <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "10px 12px 6px" }}>
            My Requests
          </div>
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 12px", borderRadius: "8px", border: "none", cursor: "pointer", width: "100%", fontSize: "14px", fontWeight: filter === f.key ? 600 : 400, background: filter === f.key ? "rgba(255,255,255,0.10)" : "transparent", color: filter === f.key ? "#fff" : "rgba(255,255,255,0.55)", textAlign: "left", marginBottom: "2px" }}
            >
              <span>{f.label}</span>
              <span style={{ background: filter === f.key ? f.color : "rgba(255,255,255,0.08)", color: filter === f.key ? "#fff" : "rgba(255,255,255,0.4)", borderRadius: "10px", fontSize: "11px", padding: "1px 8px", fontWeight: 700 }}>
                {counts[f.key]}
              </span>
            </button>
          ))}
        </nav>

        <div style={{ padding: "14px 12px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#8eb9e7", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2b4b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ color: "#fff", fontSize: "13px", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{displayName}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>Translator</div>
            </div>
          </div>
          <button
            onClick={onEmployeeLogout}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "9px 12px", background: "rgba(239,68,68,0.10)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.18)", borderRadius: "8px", fontSize: "13px", cursor: "pointer", fontWeight: 500 }}
          >
            → Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* Header */}
        <div style={{ background: "#fff", borderBottom: "1px solid #e9edf2", padding: "18px 28px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div>
            <h1 style={{ margin: 0, fontSize: "20px", fontWeight: 700, color: "#1e293b" }}>Translation Requests</h1>
            <p style={{ margin: "2px 0 0", fontSize: "13px", color: "#64748b" }}>
              {loading ? "Loading…" : `${filtered.length} request${filtered.length !== 1 ? "s" : ""}${filter !== "all" ? ` · ${filter}` : ""}`}
            </p>
          </div>
          <button
            onClick={load}
            style={{ padding: "8px 14px", background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer" }}
            title="Refresh"
          >
            ↻
          </button>
        </div>

        <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>

          {/* Stats row */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "16px", marginBottom: "28px" }}>
            {STATS.map(s => (
              <div key={s.label} style={{ background: "#fff", borderRadius: "12px", padding: "18px 20px", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #e9edf2" }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "10px" }}>
                  <div style={{ width: "38px", height: "38px", borderRadius: "10px", background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "18px" }}>{s.icon}</div>
                </div>
                <div style={{ fontSize: "26px", fontWeight: 800, color: "#1e293b" }}>{s.value}</div>
                <div style={{ fontSize: "12px", color: "#64748b", fontWeight: 500, marginTop: "2px" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Content */}
          {error && (
            <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "10px", padding: "14px 18px", marginBottom: "20px", fontSize: "13px" }}>
              {error}
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: "center", color: "#94a3b8", padding: "60px", fontSize: "15px" }}>Loading requests…</div>
          ) : filtered.length === 0 ? (
            <div style={{ textAlign: "center", color: "#94a3b8", padding: "60px" }}>
              <div style={{ fontSize: "48px", marginBottom: "16px" }}></div>
              <div style={{ fontSize: "16px", fontWeight: 600, color: "#64748b" }}>No {filter === "all" ? "" : filter.toLowerCase() + " "}requests</div>
              <div style={{ fontSize: "13px", marginTop: "6px" }}>
                {filter === "all" ? "You have no translator requests yet." : `No ${filter.toLowerCase()} requests at the moment.`}
              </div>
            </div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: "18px" }}>
              {filtered.map(req => (
                <RequestCard
                  key={req.request_id}
                  req={req}
                  onAccept={handleAccept}
                  onReject={handleReject}
                  updating={updating}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
