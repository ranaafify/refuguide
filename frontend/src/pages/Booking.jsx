import { useState, useEffect } from "react";
import { createBooking, getUserBookings, getAvailableSlots, bookSlot } from "../api";

const STATUS_STYLE = {
  Pending: { bg: "#fef3c7", color: "#92400e" },
  Confirmed: { bg: "#d1fae5", color: "#065f46" },
  Cancelled: { bg: "#fee2e2", color: "#991b1b" },
  Completed: { bg: "#ede9fe", color: "#5b21b6" },
};

function getTodayString() {
  return new Date().toISOString().split("T")[0];
}

export default function Booking({ user, navigate, t, onBookingCreated }) {
  const userId = user?.user_id || user?._id;
  const [form, setForm] = useState({ booking_date: "", purpose: "", notes: "", slot_id: "" });
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");
  const [myBookings, setMyBookings] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);

  const PURPOSES = [
    { value: t.purposeInit, label: "🆕 " + t.purposeInit },
    { value: t.purposeRenewal, label: "🔄 " + t.purposeRenewal },
    { value: t.purposeFamily, label: "👨‍👩‍👧 " + t.purposeFamily },
    { value: t.purposeResettlement, label: "✈️ " + t.purposeResettlement },
    { value: t.purposeDocCollection, label: "📄 " + t.purposeDocCollection },
    { value: t.purposeStatus, label: "🔍 " + t.purposeStatus },
    { value: t.purposeOther, label: "💬 " + t.purposeOther },
  ];

  useEffect(() => {
    if (!userId) { setLoadingHistory(false); return; }
    getUserBookings(userId)
      .then(res => setMyBookings(res.data || []))
      .catch(() => setMyBookings([]))
      .finally(() => setLoadingHistory(false));
  }, [userId]);


  useEffect(() => {
    if (!form.booking_date) { setSlots([]); return; }
    setSlotsLoading(true);
    setForm(p => ({ ...p, slot_id: "" }));
    getAvailableSlots(form.booking_date)
      .then(res => setSlots(res.data || []))
      .catch(() => setSlots([]))
      .finally(() => setSlotsLoading(false));
  }, [form.booking_date]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userId) { navigate("login"); return; }
    if (!form.slot_id) { setError("Please select an available time slot."); return; }
    const purposeFull = form.notes ? `${form.purpose} — ${form.notes}` : form.purpose;
    const selectedSlot = slots.find(s => s.slot_id === form.slot_id);
    onBookingCreated({ booking_date: form.booking_date, purpose: purposeFull, slot_id: form.slot_id, slot_time: selectedSlot?.slot_time || null });
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "100px", paddingBottom: "60px" }}>
      <div style={{ maxWidth: "820px", margin: "0 auto", padding: "0 24px" }}>

        {/* Page header */}
        <div style={{ marginBottom: "36px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "8px" }}>
            <span style={{ fontSize: "36px" }}>📅</span>
            <h1 style={{ fontSize: "28px", fontWeight: 700, color: "#1a3a5c", margin: 0 }}>{t.bookingTitle}</h1>
          </div>
          <p style={{ color: "#64748b", fontSize: "15px", margin: 0 }}>{t.bookingSubtitle}</p>
        </div>

        {/* Info banner */}
        <div style={{ background: "#dbeafe", borderRadius: "12px", padding: "16px 20px", marginBottom: "28px", display: "flex", gap: "14px", alignItems: "flex-start" }}>
          <span style={{ fontSize: "22px", flexShrink: 0 }}>ℹ️</span>
          <div>
            <div style={{ fontWeight: 600, color: "#1e40af", fontSize: "14px", marginBottom: "4px" }}>{t.bookingHowTitle}</div>
            <div style={{ color: "#1e40af", fontSize: "13px", lineHeight: "1.6" }}>{t.bookingHowDesc}</div>
          </div>
        </div>

        {/* Booking form */}
        <div style={{ background: "#fff", borderRadius: "16px", padding: "32px", boxShadow: "0 2px 16px rgba(0,0,0,0.08)", marginBottom: "32px" }}>
          <h2 style={{ fontSize: "17px", fontWeight: 700, color: "#1e293b", marginBottom: "24px" }}>
            📝 {t.newRequestTitle}
          </h2>

          {!userId && (
            <div style={{ background: "#fef3c7", borderRadius: "10px", padding: "16px 20px", marginBottom: "20px", color: "#92400e", fontSize: "14px" }}>
              {t.loginRequired}{" "}
              <button onClick={() => navigate("login")} style={{ color: "#1d4ed8", fontWeight: 600, background: "none", border: "none", cursor: "pointer", padding: 0, textDecoration: "underline" }}>
                {t.loginHere}
              </button>
            </div>
          )}

          {error && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "8px", padding: "12px 16px", fontSize: "13px", marginBottom: "16px" }}>{error}</div>}
          {success && <div style={{ background: "#d1fae5", color: "#065f46", borderRadius: "8px", padding: "14px 16px", fontSize: "14px", marginBottom: "16px" }}>{success}</div>}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>

            {/* Date */}
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" }}>
                {t.preferredDate} *
              </label>
              <input
                required type="date" min={getTodayString()}
                value={form.booking_date}
                onChange={e => setForm(p => ({ ...p, booking_date: e.target.value }))}
                disabled={!userId}
                style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#1e293b", background: userId ? "#fff" : "#f8fafc", boxSizing: "border-box", outline: "none" }}
              />
            </div>

            {/* Available time slots */}
            {form.booking_date && (
              <div>
                <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" }}>
                  {t.availableTimeSlots || "Available Time Slots"} *
                </label>
                {slotsLoading ? (
                  <p style={{ color: "#64748b", fontSize: "13px", margin: 0 }}>{t.loadingSlots || "Loading slots..."}</p>
                ) : slots.length === 0 ? (
                  <div style={{ background: "#fef3c7", color: "#92400e", borderRadius: "8px", padding: "12px 16px", fontSize: "13px" }}>
                    ⚠️ {t.noSlotsWarning || "No available slots for this date. Please choose a different date."}
                  </div>
                ) : (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    {slots.map(s => (
                      <button
                        key={s.slot_id}
                        type="button"
                        onClick={() => setForm(p => ({ ...p, slot_id: s.slot_id }))}
                        style={{
                          padding: "9px 20px",
                          borderRadius: "8px",
                          border: `2px solid ${form.slot_id === s.slot_id ? "#1a3a5c" : "#e2e8f0"}`,
                          background: form.slot_id === s.slot_id ? "#1a3a5c" : "#f8fafc",
                          color: form.slot_id === s.slot_id ? "#fff" : "#1e293b",
                          fontWeight: 600,
                          fontSize: "14px",
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        🕐 {s.slot_time}
                        {s.location && <span style={{ fontSize: "11px", fontWeight: 400, marginLeft: "6px", opacity: 0.8 }}>· {s.location}</span>}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Purpose */}
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" }}>
                {t.appointmentPurpose} *
              </label>
              <select
                required value={form.purpose}
                onChange={e => setForm(p => ({ ...p, purpose: e.target.value }))}
                disabled={!userId}
                style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: form.purpose ? "#1e293b" : "#94a3b8", background: userId ? "#fff" : "#f8fafc", boxSizing: "border-box" }}
              >
                <option value="">{t.selectType}</option>
                {PURPOSES.map(p => <option key={p.value} value={p.value}>{p.label}</option>)}
              </select>
            </div>

            {/* Notes */}
            <div>
              <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" }}>
                {t.additionalNotes} <span style={{ color: "#94a3b8", fontWeight: 400 }}>{t.notesOptional}</span>
              </label>
              <textarea
                rows={3} placeholder={t.notesPlaceholder}
                value={form.notes}
                onChange={e => setForm(p => ({ ...p, notes: e.target.value }))}
                disabled={!userId}
                style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#1e293b", resize: "vertical", background: userId ? "#fff" : "#f8fafc", boxSizing: "border-box", fontFamily: "inherit" }}
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !userId || !form.slot_id}
              style={{ padding: "13px 32px", background: (submitting || !userId || !form.slot_id) ? "#94a3b8" : "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: (submitting || !userId || !form.slot_id) ? "not-allowed" : "pointer", alignSelf: "flex-start" }}
            >
              {submitting ? t.submitting : t.submitRequest}
            </button>
          </form>
        </div>

        {/* My bookings history */}
        <div>
          <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1a3a5c", marginBottom: "16px" }}>
            📋 {t.myHistoryTitle}
          </h2>

          {loadingHistory && <p style={{ color: "#64748b", textAlign: "center", padding: "24px" }}>Loading...</p>}

          {!loadingHistory && !userId && (
            <div style={{ background: "#fff", borderRadius: "14px", padding: "36px", textAlign: "center", color: "#94a3b8", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: "40px", marginBottom: "10px" }}>🔒</div>
              <p style={{ margin: 0, fontSize: "14px" }}>{t.loginToView}</p>
            </div>
          )}

          {!loadingHistory && userId && myBookings.length === 0 && (
            <div style={{ background: "#fff", borderRadius: "14px", padding: "36px", textAlign: "center", color: "#94a3b8", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
              <div style={{ fontSize: "40px", marginBottom: "10px" }}>📭</div>
              <p style={{ margin: 0, fontSize: "14px" }}>{t.noAppointments}</p>
            </div>
          )}

          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {myBookings.map(b => {
              const statusStyle = STATUS_STYLE[b.booking_status] || STATUS_STYLE.Pending;
              return (
                <div key={b.booking_id} style={{ background: "#fff", borderRadius: "12px", padding: "18px 22px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", alignItems: "center", gap: "16px" }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontWeight: 600, color: "#1e293b", marginBottom: "4px" }}>{b.purpose}</div>
                    <div style={{ fontSize: "12px", color: "#94a3b8" }}>
                      {b.booking_date ? new Date(b.booking_date).toLocaleDateString() : "—"}
                    </div>
                  </div>
                  <span style={{ padding: "4px 14px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: statusStyle.bg, color: statusStyle.color, flexShrink: 0 }}>
                    {b.booking_status}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
