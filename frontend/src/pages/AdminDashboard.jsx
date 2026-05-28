import { useState, useEffect, useCallback } from "react";
import { adminGetAll, adminCreate, adminUpdate, adminDelete, getAdminSlots, createSlot, deleteSlot, createNotification } from "../api";
import dashboardUserIcon from "../assets/dashboard icon.png";

function SlotManager() {
  const [date, setDate]     = useState(new Date().toISOString().split("T")[0]);
  const [slots, setSlots]   = useState([]);
  const [loading, setLoading] = useState(false);
  const [time, setTime]     = useState("");
  const [adding, setAdding] = useState(false);
  const [err, setErr]       = useState("");
  const [msg, setMsg]       = useState("");

  const load = useCallback(async () => {
    if (!date) return;
    setLoading(true);
    try { const r = await getAdminSlots(date); setSlots(r.data || []); }
    catch (e) { setErr(e.message); }
    finally { setLoading(false); }
  }, [date]);

  useEffect(() => { load(); }, [load]);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!time) return;
    setAdding(true); setErr(""); setMsg("");
    try {
      await createSlot({ slot_date: date, slot_time: time });
      setTime("");
      setMsg("Slot added.");
      load();
    } catch (ex) { setErr(ex.message); }
    finally { setAdding(false); }
  };

  const handleDelete = async (slotId) => {
    if (!window.confirm("Remove this slot?")) return;
    try { await deleteSlot(slotId); load(); }
    catch (ex) { setErr(ex.message); }
  };

  const inp = { padding: "9px 12px", borderRadius: "8px", border: "1.5px solid #e2e8f0", fontSize: "13px", color: "#1e293b", outline: "none", background: "#f8fafc" };

  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "32px" }}>
      <h2 style={{ fontSize: "20px", fontWeight: 700, color: "#1e293b", marginBottom: "4px" }}>📅 Appointment Slot Manager</h2>
      <p style={{ color: "#64748b", fontSize: "13px", marginBottom: "28px" }}>Add time slots per day. Booked slots are locked and cannot be deleted.</p>

      {/* Date picker */}
      <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "28px" }}>
        <label style={{ fontSize: "13px", fontWeight: 600, color: "#475569" }}>Select Date:</label>
        <input type="date" value={date} onChange={e => setDate(e.target.value)} style={{ ...inp, padding: "9px 14px" }} />
        <button onClick={load} style={{ padding: "9px 16px", background: "#f1f5f9", border: "none", borderRadius: "8px", color: "#475569", cursor: "pointer", fontSize: "16px" }} title="Refresh">↻</button>
      </div>

      {/* Add slot form */}
      <div style={{ background: "#fff", borderRadius: "14px", padding: "24px", boxShadow: "0 1px 6px rgba(0,0,0,0.07)", marginBottom: "28px" }}>
        <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#1e293b", marginBottom: "16px" }}>+ Add New Slot for {date}</h3>
        <form onSubmit={handleAdd} style={{ display: "flex", flexWrap: "wrap", gap: "12px", alignItems: "flex-end" }}>
          <div>
            <label style={{ display: "block", fontSize: "12px", fontWeight: 600, color: "#64748b", marginBottom: "5px" }}>Time *</label>
            <input type="time" required value={time} onChange={e => setTime(e.target.value)} style={inp} />
          </div>
          <button type="submit" disabled={adding} style={{ padding: "9px 22px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "8px", fontWeight: 600, fontSize: "13px", cursor: adding ? "not-allowed" : "pointer", opacity: adding ? 0.7 : 1 }}>
            {adding ? "Adding…" : "Add Slot"}
          </button>
        </form>
        {err && <p style={{ color: "#dc2626", fontSize: "12px", marginTop: "10px", marginBottom: 0 }}>{err}</p>}
        {msg && <p style={{ color: "#16a34a", fontSize: "12px", marginTop: "10px", marginBottom: 0 }}>{msg}</p>}
      </div>

      {/* Slots list */}
      <div style={{ background: "#fff", borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 6px rgba(0,0,0,0.07)" }}>
        <div style={{ padding: "16px 20px", borderBottom: "1px solid #f1f5f9", fontWeight: 700, fontSize: "14px", color: "#1e293b" }}>
          Slots for {date} {loading ? "(loading…)" : `— ${slots.length} total`}
        </div>
        {!loading && slots.length === 0 && (
          <div style={{ padding: "40px", textAlign: "center", color: "#94a3b8", fontSize: "13px" }}>No slots added for this date yet.</div>
        )}
        {slots.map(s => (
          <div key={s.slot_id} style={{ display: "flex", alignItems: "center", gap: "16px", padding: "14px 20px", borderBottom: "1px solid #f8fafc" }}>
            <span style={{ fontSize: "20px" }}>🕐</span>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600, color: "#1e293b", fontSize: "14px" }}>{s.slot_time}</div>
            </div>
            <span style={{ padding: "3px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: 600, background: s.booking_id ? "#d1fae5" : "#f1f5f9", color: s.booking_id ? "#065f46" : "#475569" }}>
              {s.booking_id ? `Booked (Booking #${s.booking_id})` : "Available"}
            </span>
            {!s.booking_id && (
              <button onClick={() => handleDelete(s.slot_id)} style={{ padding: "5px 12px", background: "#fee2e2", color: "#991b1b", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                Remove
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const ENTITIES = [
  {
   
    key: "user", label: "Users", icon: "👤", iconSrc: dashboardUserIcon, color: "#3b82f6", bg: "#eff6ff",
    pkField: "user_id",
    columns: ["user_id", "email", "RoleType", "AccountStatus"],
    colLabels: { user_id: "ID", email: "Email", RoleType: "Role", AccountStatus: "Status" },
    addFields: [
      { name: "email", label: "Email", type: "email", required: true },
      { name: "password", label: "Password", type: "password", required: true },
      { name: "RoleType", label: "Role", type: "select", options: ["employee"], required: true },
      { name: "AccountStatus", label: "Status", type: "select", options: ["active", "pending verification", "suspended"] },
    ],
    editFields: [
      { name: "AccountStatus", label: "Status", type: "select", options: ["active", "pending verification", "suspended"] },
    ],
  },
  {
    key: "userprofile", label: "User Profiles", icon: "🪪", color: "#8b5cf6", bg: "#f5f3ff",
    pkField: "_id",
    noAdd: true,
    columns: ["_id", "first_name", "last_name", "phone_number", "user_location", "specialty_language", "status", "user_id"],
    colLabels: { _id: "ID", first_name: "First Name", last_name: "Last Name", phone_number: "Phone", user_location: "Location", specialty_language: "Language", status: "Status", user_id: "User ID" },
    addFields: [],
    editFields: [
      { name: "status", label: "Status", type: "select", options: ["active", "inactive", "suspended"] },
      { name: "specialty_language", label: "Specialty Language", type: "select", options: ["", "Arabic", "English", "French", "Amharic", "Tigrinya", "Somali", "Swahili", "Hausa", "Oromo", "Sudanese Arabic", "Darija (Moroccan Arabic)", "Turkish", "Farsi", "Urdu", "Other"] },
    ],
  },
  {
    key: "booking", label: "Bookings", icon: "📅", color: "#22c55e", bg: "#f0fdf4",
    pkField: "booking_id",
    noAdd: true,
    columns: ["booking_id", "booking_date", "booking_status", "purpose", "user_id"],
    colLabels: { booking_id: "ID", booking_date: "Date", booking_status: "Status", purpose: "Purpose", user_id: "User ID" },
    addFields: [],
    editFields: [
      { name: "booking_status", label: "Status", type: "select", options: ["pending", "confirmed", "cancelled"] },
    ],
  },


  {
    key: "feedback", label: "Feedback", icon: "💬", color: "#a855f7", bg: "#faf5ff",
    pkField: "feedback_id",
    noAdd: true, noEdit: true, noDelete: true,
    columns: ["feedback_id", "user_id", "rating", "comments", "created_at"],
    colLabels: { feedback_id: "ID", user_id: "User ID", rating: "Rating", comments: "Comments", created_at: "Date" },
    addFields: [
      { name: "user_id", label: "User ID", type: "number" },
      { name: "rating", label: "Rating (1–5)", type: "number" },
      { name: "comments", label: "Comments", type: "textarea" },
    ],
    editFields: [
      { name: "rating", label: "Rating (1–5)", type: "number" },
      { name: "comments", label: "Comments", type: "textarea" },
    ],
  },
  {
    key: "payment", label: "Payments", icon: "💳", color: "#14b8a6", bg: "#f0fdfa",
    pkField: "payment_id",
    noAdd: true, noEdit: true, noDelete: true,
    columns: ["payment_id", "booking_id", "user_id", "payment_method", "amount", "payment_status", "payment_date"],
    colLabels: { payment_id: "ID", booking_id: "Booking", user_id: "User", payment_method: "Method", amount: "Amount", payment_status: "Status", payment_date: "Date" },
    addFields: [],
    editFields: [
      { name: "payment_status", label: "Status", type: "select", options: ["Pending", "Processing", "Completed", "Failed"] },
    ],
  },
  {
    key: "donor", label: "Donations", icon: "🤲", color: "#0d9488", bg: "#f0fdfa",
    noAdd: true, noEdit: true, noDelete: true,
    pkField: "donor_id",
    columns: ["donor_id", "donor_name", "cardholder_name", "amount", "cause"],
    colLabels: { donor_id: "ID", donor_name: "Donor", cardholder_name: "Card Holder", amount: "Amount", cause: "Cause" },
    addFields: [
      { name: "donor_name", label: "Donor Name", type: "text", required: true },
      { name: "cardholder_name", label: "Cardholder Name", type: "text", required: true },
      { name: "card_number", label: "Card Number", type: "text", required: true },
      { name: "exp_date", label: "Expiry Date", type: "text", required: true },
      { name: "CVV", label: "CVV", type: "text", required: true },
      { name: "amount", label: "Amount", type: "text" },
      { name: "cause", label: "Cause", type: "text" },
    ],
    editFields: [
      { name: "donor_name", label: "Donor Name", type: "text" },
      { name: "amount", label: "Amount", type: "text" },
      { name: "cause", label: "Cause", type: "text" },
    ],
  },
  {
    key: "notification", label: "Notifications", icon: "🔔", color: "#f59e0b", bg: "#fffbeb",
    pkField: "notification_id",
    columns: ["notification_id", "user_id", "message", "is_read"],
    colLabels: { notification_id: "ID", user_id: "User ID", message: "Message", is_read: "Read" },
    addFields: [
      { name: "user_id", label: "User ID", type: "number" },
      { name: "message", label: "Message", type: "textarea", required: true },
    ],
    editFields: [
      { name: "message", label: "Message", type: "textarea" },
      { name: "is_read", label: "Is Read", type: "select", options: ["0", "1"] },
    ],
  },
  {
    key: "support", label: "Support", icon: "🆘", color: "#ef4444", bg: "#fef2f2",
    pkField: "support_id",
    noAdd: true, noEdit: true,
    columns: ["support_id", "subject", "description", "submission_date"],
    colLabels: { support_id: "ID", subject: "Subject", description: "Description", submission_date: "Date" },
    addFields: [],
    editFields: [],
  },
  {
    key: "translator", label: "Translator Requests", icon: "🌐", color: "#0891b2", bg: "#ecfeff",
    pkField: "request_id",
    noAdd: true,
    columns: ["request_id", "full_name", "language_needed", "appointment_date", "appointment_location", "status"],
    colLabels: { request_id: "ID", full_name: "Requester", language_needed: "Language", appointment_date: "Date", appointment_location: "Location", status: "Status" },
    addFields: [],
    editFields: [
      { name: "status", label: "Status", type: "select", options: ["Pending", "Confirmed", "Completed", "Cancelled"] },
    ],
  },
  {
    key: "agency", label: "Agencies", icon: "🏢", color: "#6366f1", bg: "#eef2ff",
    pkField: "agency_id",
    columns: ["agency_id", "agency_name", "agency_type", "agency_email", "agency_ph_num"],
    colLabels: { agency_id: "ID", agency_name: "Name", agency_type: "Type", agency_email: "Email", agency_ph_num: "Phone" },
    addFields: [
      { name: "agency_name", label: "Agency Name", type: "text", required: true },
      { name: "agency_type", label: "Type", type: "text" },
      { name: "agency_address", label: "Address", type: "text" },
      { name: "agency_email", label: "Email", type: "email" },
      { name: "agency_ph_num", label: "Phone", type: "tel" },
    ],
    editFields: [
      { name: "agency_name", label: "Agency Name", type: "text" },
      { name: "agency_type", label: "Type", type: "text" },
      { name: "agency_email", label: "Email", type: "email" },
      { name: "agency_ph_num", label: "Phone", type: "tel" },
    ],
  },
  {
    key: "service", label: "Services", icon: "🗂️", color: "#1a3a5c", bg: "#e8f0fe",
    pkField: "service_id",
    columns: ["service_id", "service_key", "title", "icon", "sort_order", "is_active"],
    colLabels: { service_id: "ID", service_key: "Key", title: "Title", icon: "Icon", sort_order: "Order", is_active: "Active" },
    addFields: [
      { name: "service_key", label: "Service Key", type: "text", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "description", label: "Description", type: "textarea" },
      { name: "icon", label: "Icon (emoji)", type: "text" },
      { name: "color", label: "Color (hex)", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
    ],
    editFields: [
      { name: "title", label: "Title", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "icon", label: "Icon (emoji)", type: "text" },
      { name: "color", label: "Color (hex)", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
      { name: "is_active", label: "Active", type: "select", options: ["1", "0"] },
    ],
  },
  {
    key: "language-list", label: "Language List", icon: "🗣️", color: "#0891b2", bg: "#ecfeff",
    pkField: "language_id",
    columns: ["language_id", "language_name"],
    colLabels: { language_id: "ID", language_name: "Language" },
    addFields: [
      { name: "language_name", label: "Language Name", type: "text", required: true },
    ],
    editFields: [
      { name: "language_name", label: "Language Name", type: "text", required: true },
    ],
  },
  {
    key: "required-document", label: "Required Documents", icon: "📋", color: "#1B2F4E", bg: "#eaf0f6",
    pkField: "doc_id",
    columns: ["doc_id", "category", "title", "badge", "icon", "sort_order"],
    colLabels: { doc_id: "ID", category: "Category", title: "Title", badge: "Badge", icon: "Icon", sort_order: "Order" },
    addFields: [
      { name: "category", label: "Category", type: "text", required: true },
      { name: "title", label: "Title", type: "text", required: true },
      { name: "subtitle", label: "Subtitle", type: "text" },
      { name: "badge", label: "Badge Label", type: "text" },
      { name: "icon", label: "Icon (emoji)", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "sort_order", label: "Sort Order", type: "number" },
    ],
    editFields: [
      { name: "category", label: "Category", type: "text" },
      { name: "title", label: "Title", type: "text" },
      { name: "subtitle", label: "Subtitle", type: "text" },
      { name: "badge", label: "Badge Label", type: "text" },
      { name: "icon", label: "Icon (emoji)", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "sort_order", label: "Sort Order", type: "number" },
      { name: "is_active", label: "Active", type: "select", options: ["1", "0"] },
    ],
  },
  {
    key: "language-course", label: "Language Courses", icon: "📚", color: "#7d6608", bg: "#fefce8",
    pkField: "course_id",
    columns: ["course_id", "name", "tag", "location", "hours", "sort_order"],
    colLabels: { course_id: "ID", name: "Name", tag: "Tag", location: "Location", hours: "Hours", sort_order: "Order" },
    addFields: [
      { name: "name", label: "Course Name", type: "text", required: true },
      { name: "tag", label: "Tag", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "location", label: "Location", type: "text" },
      { name: "hours", label: "Hours", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
    ],
    editFields: [
      { name: "name", label: "Course Name", type: "text" },
      { name: "tag", label: "Tag", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "location", label: "Location", type: "text" },
      { name: "hours", label: "Hours", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
      { name: "is_active", label: "Active", type: "select", options: ["1", "0"] },
    ],
  },
  {
    key: "course-phone", label: "Course Phones", icon: "📞", color: "#059669", bg: "#ecfdf5",
    pkField: "phone_id",
    columns: ["phone_id", "course_name", "label", "number", "sort_order"],
    colLabels: { phone_id: "ID", course_name: "Course", label: "Label", number: "Number", sort_order: "Order" },
    addFields: [
      { name: "course_id", label: "Course ID", type: "number", required: true },
      { name: "number", label: "Phone Number", type: "text", required: true },
      { name: "label", label: "Label", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
    ],
    editFields: [
      { name: "label", label: "Label", type: "text" },
      { name: "number", label: "Phone Number", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
    ],
  },
  {
    key: "education", label: "Education Institutions", icon: "🎓", color: "#1e40af", bg: "#eff6ff",
    pkField: "institution_id",
    columns: ["institution_id", "type", "name", "tag", "location", "phone"],
    colLabels: { institution_id: "ID", type: "Type", name: "Name", tag: "Tag", location: "Location", phone: "Phone" },
    addFields: [
      { name: "type", label: "Type", type: "select", options: ["university", "school"], required: true },
      { name: "name", label: "Name", type: "text", required: true },
      { name: "tag", label: "Tag", type: "text" },
      { name: "icon", label: "Icon (emoji)", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "location", label: "Location", type: "text" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "website", label: "Website", type: "text" },
      { name: "hours", label: "Hours", type: "text" },
      { name: "fees", label: "Fees", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
    ],
    editFields: [
      { name: "type", label: "Type", type: "select", options: ["university", "school"] },
      { name: "name", label: "Name", type: "text" },
      { name: "tag", label: "Tag", type: "text" },
      { name: "description", label: "Description", type: "textarea" },
      { name: "location", label: "Location", type: "text" },
      { name: "phone", label: "Phone", type: "tel" },
      { name: "website", label: "Website", type: "text" },
      { name: "hours", label: "Hours", type: "text" },
      { name: "fees", label: "Fees", type: "text" },
      { name: "sort_order", label: "Sort Order", type: "number" },
      { name: "is_active", label: "Active", type: "select", options: ["1", "0"] },
    ],
  },
];

const STATUS_BG = { active: "#dcfce7", "pending verification": "#fef9c3", suspended: "#fee2e2", pending: "#fef9c3", confirmed: "#dcfce7", cancelled: "#fee2e2", Approved: "#dcfce7", Rejected: "#fee2e2", Pending: "#fef9c3", scheduled: "#dbeafe", completed: "#dcfce7", resolved: "#dcfce7", "in progress": "#fef9c3" };
const STATUS_FG = { active: "#166534", "pending verification": "#854d0e", suspended: "#991b1b", pending: "#854d0e", confirmed: "#166534", cancelled: "#991b1b", Approved: "#166534", Rejected: "#991b1b", Pending: "#854d0e", scheduled: "#1e40af", completed: "#166534", resolved: "#166534", "in progress": "#854d0e" };

function CellValue({ col, value }) {
  if (value === null || value === undefined || value === "") return <span style={{ color: "#94a3b8" }}>—</span>;
  if (col === "profile_picture")
    return <img src={value} alt="pic" style={{ width: "32px", height: "32px", borderRadius: "50%", objectFit: "cover", border: "1px solid #e2e8f0" }} onError={e => { e.currentTarget.style.display = "none"; }} />;
  if (["Status", "status", "booking_status", "AccountStatus"].includes(col))
    return <span style={{ background: STATUS_BG[value] || "#f1f5f9", color: STATUS_FG[value] || "#1e293b", padding: "3px 10px", borderRadius: "20px", fontSize: "12px", fontWeight: 600 }}>{value}</span>;
  if (["upload_at", "created_at", "submission_date", "booking_date"].includes(col)) {
    try { return new Date(value).toLocaleDateString(); } catch { return value; }
  }
  if (["ScheduledStartTime", "ScheduledEndTime"].includes(col)) {
    try { return new Date(value).toLocaleString(); } catch { return value; }
  }
  const str = String(value);
  return <span title={str}>{str.length > 42 ? str.slice(0, 42) + "…" : str}</span>;
}

function EntityForm({ entity, initialData, onSave, onCancel }) {
  const fields = initialData ? entity.editFields : entity.addFields;
  const [form, setForm] = useState(() => {
    const init = {};
    fields.forEach(f => { init[f.name] = initialData?.[f.name] ?? ""; });
    return init;
  });
  const [saving, setSaving] = useState(false);
  const [err, setErr] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); setSaving(true); setErr("");
    try { await onSave(form); }
    catch (ex) { setErr(ex.message); setSaving(false); }
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.45)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1000, padding: "24px" }}>
      <div style={{ background: "#fff", borderRadius: "16px", padding: "32px", width: "100%", maxWidth: "500px", maxHeight: "85vh", overflowY: "auto", boxShadow: "0 20px 60px rgba(0,0,0,0.18)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "24px" }}>
          <h2 style={{ color: "#1e293b", fontSize: "18px", fontWeight: 700, margin: 0 }}>
            {initialData ? `Edit ${entity.label.replace(/s$/, "")}` : `Add New ${entity.label.replace(/s$/, "")}`}
          </h2>
          <button onClick={onCancel} style={{ background: "none", border: "none", fontSize: "22px", cursor: "pointer", color: "#94a3b8" }}>×</button>
        </div>
        {err && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", marginBottom: "16px" }}>{err}</div>}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {fields.map(f => (
            <div key={f.name}>
              <label style={{ display: "block", color: "#475569", fontSize: "13px", fontWeight: 600, marginBottom: "5px" }}>{f.label}{f.required && " *"}</label>
              {f.type === "select" ? (
                <select required={f.required} value={form[f.name]} onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
                  style={{ width: "100%", padding: "9px 12px", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: "8px", color: "#1e293b", fontSize: "13px", boxSizing: "border-box" }}>
                  <option value="">— Select —</option>
                  {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              ) : f.type === "textarea" ? (
                <textarea value={form[f.name]} rows={3} onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
                  style={{ width: "100%", padding: "9px 12px", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: "8px", color: "#1e293b", fontSize: "13px", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit" }} />
              ) : (
                <input type={f.type} required={f.required} value={form[f.name]} onChange={e => setForm(p => ({ ...p, [f.name]: e.target.value }))}
                  style={{ width: "100%", padding: "9px 12px", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: "8px", color: "#1e293b", fontSize: "13px", boxSizing: "border-box" }} />
              )}
            </div>
          ))}
          <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
            <button type="submit" disabled={saving}
              style={{ flex: 1, padding: "11px", background: saving ? "#94a3b8" : entity.color, color: "#fff", border: "none", borderRadius: "8px", fontSize: "14px", fontWeight: 600, cursor: saving ? "not-allowed" : "pointer" }}>
              {saving ? "Saving…" : "Save"}
            </button>
            <button type="button" onClick={onCancel}
              style={{ flex: 1, padding: "11px", background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: "8px", fontSize: "14px", cursor: "pointer" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default function AdminDashboard({ adminUser, onAdminLogout }) {
  const [activeKey, setActiveKey] = useState(null);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [modal, setModal] = useState(null);
  const [search, setSearch] = useState("");

  const entity = ENTITIES.find(e => e.key === activeKey);

  const isSuperAdmin = adminUser?.email === "admin@gmail.com";

  const resolvedEntity = (() => {
    if (!entity || entity.key !== "user") return entity;
    return {
      ...entity,
      addFields: [
        { name: "email", label: "Email", type: "email", required: true },
        { name: "password", label: "Password", type: "password", required: true },
        { name: "RoleType", label: "Role", type: "select",
          options: isSuperAdmin ? ["employee", "admin"] : ["employee"],
          required: true },
        { name: "AccountStatus", label: "Status", type: "select", options: ["active", "pending verification", "suspended"] },
      ],
      editFields: [
        { name: "AccountStatus", label: "Status", type: "select", options: ["active", "pending verification", "suspended"] },
      ],
    };
  })();

  const loadData = useCallback(async () => {
    if (!activeKey) return;
    setLoading(true); setError(""); setData([]);
    try {
      const res = await adminGetAll(activeKey);
      setData(res.data || []);
    } catch (ex) { setError(ex.message); }
    finally { setLoading(false); }
  }, [activeKey]);

  useEffect(() => {
    if (activeKey) loadData();
  }, [loadData, activeKey]);

  const handleDelete = async (row) => {
    if (!window.confirm("Delete this record? This cannot be undone.")) return;
    try {
      await adminDelete(activeKey, row[entity.pkField]);
      setData(prev => prev.filter(r => r[entity.pkField] !== row[entity.pkField]));
    } catch (ex) { alert("Delete failed: " + ex.message); }
  };

  const handleSave = async (formData) => {
    if (modal.mode === "add") {
      const res = await adminCreate(activeKey, formData);
      setData(prev => [res.data, ...prev]);
    } else {
      const id = modal.row[entity.pkField];
      const res = await adminUpdate(activeKey, id, formData);
      setData(prev => prev.map(r => r[entity.pkField] === id ? (res.data || { ...r, ...formData }) : r));

      // Notify user when booking status changes
      if (activeKey === "booking" && formData.booking_status && modal.row.user_id) {
        const date = modal.row.booking_date ? new Date(modal.row.booking_date).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" }) : "";
        const status = formData.booking_status.toLowerCase();
        let message = "";
        if (status === "confirmed") message = `✅ Your appointment on ${date} has been confirmed.`;
        else if (status === "cancelled") message = `❌ Your appointment on ${date} has been cancelled.`;
        else if (status === "completed") message = `🏁 Your appointment on ${date} has been completed.`;
        if (message) await createNotification({ user_id: modal.row.user_id, message }).catch(() => {});
      }
    }
    setModal(null);
  };

  const filtered = entity
    ? data.filter(row => entity.columns.some(col => String(row[col] ?? "").toLowerCase().includes(search.toLowerCase())))
    : [];

  const displayName = adminUser?.profile?.first_name || adminUser?.email?.split("@")[0] || "Admin";

  const handleLogout = () => {
    localStorage.removeItem("refuguide_admin");
    if (onAdminLogout) onAdminLogout();
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter',system-ui,sans-serif" }}>

      {/* Sidebar */}
      <aside style={{ width: "220px", flexShrink: 0, background: "#1a3a5c", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "24px 20px 18px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>

            <span style={{ color: "#fff", fontWeight: 700, fontSize: "16px" }}>RefuGuide</span>
          </div>
        </div>

        <nav style={{ flex: 1, padding: "14px 10px", display: "flex", flexDirection: "column", gap: "2px", overflowY: "auto" }}>
          <button onClick={() => { setActiveKey(null); setSearch(""); }}
            style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", border: "none", cursor: "pointer", width: "100%", fontSize: "14px", fontWeight: activeKey === null ? 600 : 400, background: activeKey === null ? "rgba(255,255,255,0.12)" : "transparent", color: activeKey === null ? "#fff" : "rgba(255,255,255,0.55)", textAlign: "left" }}>
            <span>⊞</span> Dashboard
          </button>
          <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "14px 12px 5px" }}>Tools</div>
          <button onClick={() => { setActiveKey("slots"); setSearch(""); }}
            style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", border: "none", cursor: "pointer", width: "100%", fontSize: "14px", fontWeight: activeKey === "slots" ? 600 : 400, background: activeKey === "slots" ? "rgba(255,255,255,0.12)" : "transparent", color: activeKey === "slots" ? "#fff" : "rgba(255,255,255,0.55)", textAlign: "left" }}>
            <span>📅</span> Appointment Slots
          </button>
          <div style={{ color: "rgba(255,255,255,0.25)", fontSize: "10px", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", padding: "14px 12px 5px" }}>Entities</div>
          {ENTITIES.map(e => (
            <button key={e.key} onClick={() => { setActiveKey(e.key); setSearch(""); setData([]); setError(""); }}
              style={{ display: "flex", alignItems: "center", gap: "10px", padding: "10px 12px", borderRadius: "8px", border: "none", cursor: "pointer", width: "100%", fontSize: "14px", fontWeight: activeKey === e.key ? 600 : 400, background: activeKey === e.key ? "rgba(255,255,255,0.12)" : "transparent", color: activeKey === e.key ? "#fff" : "rgba(255,255,255,0.55)", textAlign: "left", transition: "color 0.15s" }}
              onMouseEnter={el => { if (activeKey !== e.key) el.currentTarget.style.color = "#fff"; }}
              onMouseLeave={el => { if (activeKey !== e.key) el.currentTarget.style.color = "rgba(255,255,255,0.55)"; }}>
              {e.iconSrc ? <img src={e.iconSrc} style={{ width: "18px", height: "18px", objectFit: "contain" }} alt="" /> : <span>{e.icon}</span>} {e.label}
            </button>
          ))}
        </nav>

        <div style={{ padding: "14px 12px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "rgba(59,130,246,0.18)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
              </svg>
            </div>
            <div style={{ overflow: "hidden" }}>
              <div style={{ color: "#fff", fontSize: "13px", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{displayName}</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: "11px" }}>Administrator</div>
            </div>
          </div>
          <button onClick={handleLogout}
            style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", padding: "9px 12px", background: "rgba(239,68,68,0.12)", color: "#fca5a5", border: "1px solid rgba(239,68,68,0.2)", borderRadius: "8px", fontSize: "13px", cursor: "pointer", fontWeight: 500 }}>
            → Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <main style={{ flex: 1, background: "#f0f2f7", display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {activeKey === "slots" ? (
          <SlotManager />
        ) : activeKey === null ? (
          /* Overview */
          <div style={{ flex: 1, overflowY: "auto", padding: "40px" }}>
            <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#1e293b", margin: "0 0 4px" }}>Dashboard</h1>
            <p style={{ color: "#64748b", fontSize: "15px", margin: "0 0 36px" }}>Welcome back, {displayName}!</p>
            <div style={{ color: "#94a3b8", fontSize: "11px", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "18px" }}>Manage Entities</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))", gap: "18px" }}>
              {ENTITIES.map(e => (
                <div key={e.key}
                  onClick={() => { setActiveKey(e.key); setSearch(""); setData([]); setError(""); }}
                  style={{ background: "#fff", borderRadius: "16px", padding: "24px", cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #e9edf2", transition: "transform 0.15s,box-shadow 0.15s" }}
                  onMouseEnter={el => { el.currentTarget.style.transform = "translateY(-3px)"; el.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.10)"; }}
                  onMouseLeave={el => { el.currentTarget.style.transform = "translateY(0)"; el.currentTarget.style.boxShadow = "0 1px 4px rgba(0,0,0,0.06)"; }}>
                  <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "20px" }}>
                    <div style={{ width: "48px", height: "48px", borderRadius: "14px", background: e.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "22px" }}>
                      {e.iconSrc ? <img src={e.iconSrc} style={{ width: "28px", height: "28px", objectFit: "contain" }} alt="" /> : e.icon}
                    </div>
                    <span style={{ color: "#cbd5e1", fontSize: "18px" }}>→</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: "16px", color: "#1e293b", marginBottom: "8px" }}>{e.label}</div>
                  <div style={{ color: e.color, fontSize: "13px", fontWeight: 600 }}>Manage {e.label} →</div>
                </div>
              ))}
            </div>
          </div>
        ) : activeKey !== "slots" ? (
          /* Entity table */
          <>
            <div style={{ background: "#fff", borderBottom: "1px solid #e9edf2", padding: "14px 24px", display: "flex", alignItems: "center", gap: "14px", flexShrink: 0 }}>
              <button onClick={() => { setActiveKey(null); setSearch(""); }}
                style={{ background: "none", border: "none", color: "#64748b", fontSize: "13px", cursor: "pointer", padding: "6px 10px", borderRadius: "6px" }}
                onMouseEnter={e => e.currentTarget.style.background = "#f1f5f9"}
                onMouseLeave={e => e.currentTarget.style.background = "none"}>
                ← Dashboard
              </button>
              <span style={{ color: "#e2e8f0" }}>/</span>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1 }}>
                <div style={{ width: "30px", height: "30px", borderRadius: "8px", background: entity.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "15px" }}>
                  {entity.iconSrc ? <img src={entity.iconSrc} style={{ width: "18px", height: "18px", objectFit: "contain" }} alt="" /> : entity.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: "15px", color: "#1e293b" }}>{entity.label}</div>
                  <div style={{ fontSize: "12px", color: "#94a3b8" }}>{loading ? "Loading…" : `${filtered.length} record${filtered.length !== 1 ? "s" : ""}`}</div>
                </div>
              </div>
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search…"
                style={{ padding: "8px 14px", background: "#f8fafc", border: "1.5px solid #e2e8f0", borderRadius: "8px", fontSize: "13px", width: "180px", outline: "none", color: "#1e293b" }} />
              {!entity.noAdd && (
                <button onClick={() => setModal({ mode: "add" })}
                  style={{ padding: "9px 18px", background: entity.color, color: "#fff", border: "none", borderRadius: "8px", fontSize: "13px", fontWeight: 600, cursor: "pointer" }}>
                  + Add New
                </button>
              )}
              <button onClick={loadData} title="Refresh"
                style={{ padding: "9px 12px", background: "#f1f5f9", color: "#64748b", border: "none", borderRadius: "8px", fontSize: "16px", cursor: "pointer" }}>↻</button>
            </div>

            <div style={{ flex: 1, overflow: "auto", padding: "22px 24px" }}>
              {error && <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "10px", padding: "14px 18px", marginBottom: "18px", fontSize: "13px" }}>{error}</div>}
              {loading && <div style={{ textAlign: "center", color: "#94a3b8", padding: "60px" }}>Loading…</div>}
              {!loading && (
                <div style={{ background: "#fff", borderRadius: "14px", overflow: "hidden", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", border: "1px solid #e9edf2" }}>
                  {filtered.length === 0 ? (
                    <div style={{ textAlign: "center", color: "#94a3b8", padding: "60px", fontSize: "14px" }}>
                      {search ? "No records match your search." : "No records found."}
                    </div>
                  ) : (
                    <div style={{ overflowX: "auto" }}>
                      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                        <thead>
                          <tr style={{ background: "#f8fafc" }}>
                            {entity.columns.map(col => (
                              <th key={col} style={{ padding: "12px 16px", textAlign: "left", color: "#64748b", fontWeight: 600, fontSize: "11px", textTransform: "uppercase", letterSpacing: "0.05em", borderBottom: "1px solid #e9edf2", whiteSpace: "nowrap" }}>
                                {entity.colLabels[col] || col}
                              </th>
                            ))}
                            <th style={{ padding: "12px 16px", textAlign: "right", color: "#64748b", fontWeight: 600, fontSize: "11px", textTransform: "uppercase", borderBottom: "1px solid #e9edf2" }}>Actions</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filtered.map((row, i) => (
                            <tr key={row[entity.pkField] ?? i} style={{ borderBottom: "1px solid #f1f5f9" }}
                              onMouseEnter={e => e.currentTarget.style.background = "#f8fafc"}
                              onMouseLeave={e => e.currentTarget.style.background = "transparent"}>
                              {entity.columns.map(col => (
                                <td key={col} style={{ padding: "13px 16px", color: "#334155", verticalAlign: "middle" }}>
                                  <CellValue col={col} value={row[col]} />
                                </td>
                              ))}
                              <td style={{ padding: "13px 16px", textAlign: "right", whiteSpace: "nowrap" }}>
                                {!entity.noEdit && (
                                  <button onClick={() => setModal({ mode: "edit", row })}
                                    style={{ padding: "5px 14px", background: "#eff6ff", color: "#1d4ed8", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: 600, cursor: "pointer", marginRight: "6px" }}>
                                    Edit
                                  </button>
                                )}
                                {!entity.noDelete && (activeKey !== "user" || isSuperAdmin) && (
                                  <button onClick={() => handleDelete(row)}
                                    style={{ padding: "5px 14px", background: "#fef2f2", color: "#dc2626", border: "none", borderRadius: "6px", fontSize: "12px", fontWeight: 600, cursor: "pointer" }}>
                                    Delete
                                  </button>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}
            </div>
          </>
        ) : null}
      </main>

      {modal && resolvedEntity && (
        <EntityForm entity={resolvedEntity} initialData={modal.mode === "edit" ? modal.row : null} onSave={handleSave} onCancel={() => setModal(null)} />
      )}
    </div>
  );
}
