import { useState } from "react";
import { changePassword } from "../api";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";

export default function ChangePassword({ user, t, navigate }) {
  const [form, setForm] = useState({ old: "", newP: "", confirm: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.newP !== form.confirm) { setError(t.passwordMismatch); return; }
    setLoading(true); setError(""); setSuccess("");
    try {
      await changePassword(user._id || user.user_id, form.old, form.newP);
      setSuccess(t.passwordSuccess);
      setForm({ old: "", newP: "", confirm: "" });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "100px", display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: "460px", margin: "0 24px" }}>
        <div style={{ background: "#fff", borderRadius: "16px", padding: "36px 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.08)" }}>
          <h1 style={{ fontSize: "22px", fontWeight: 700, color: "#1a3a5c", marginBottom: "6px" }}>   <FontAwesomeIcon icon={faLock} style={{ fontSize: "40px", color: "#1a3a5c", marginBottom: "5px" }} /> {t.changePassword}</h1>
          <p style={{ color: "#64748b", fontSize: "14px", marginBottom: "28px" }}>{t.changePasswordDesc || "Choose a strong password with at least 8 characters."}</p>

          {error && <div style={{ background: "#fee2e2", color: "#991b1b", padding: "12px 16px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" }}>{error}</div>}
          {success && <div style={{ background: "#d1fae5", color: "#065f46", padding: "12px 16px", borderRadius: "8px", marginBottom: "16px", fontSize: "14px" }}>{success}</div>}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            {[
              { key: "old", label: t.currentPassword, placeholder: "••••••••" },
              { key: "newP", label: t.newPassword, placeholder: t.atLeast8 || "At least 8 characters" },
              { key: "confirm", label: t.confirmPassword, placeholder: t.repeatNewPwd || "Repeat new password" },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label style={{ fontSize: "13px", fontWeight: 600, color: "#475569", display: "block", marginBottom: "6px" }}>{label}</label>
                <input
                  required type="password" placeholder={placeholder}
                  value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })}
                  style={{ width: "100%", padding: "11px 14px", borderRadius: "8px", border: "1.5px solid #e2e8f0", fontSize: "14px", boxSizing: "border-box", outline: "none" }}
                />
              </div>
            ))}
            <button type="submit" disabled={loading}
              style={{ padding: "12px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.7 : 1, marginTop: "4px" }}>
              {loading ? (t.updating || "Updating...") : t.updatePassword}
            </button>
          </form>

          <button onClick={() => navigate("home")}
            style={{ marginTop: "18px", background: "none", border: "none", color: "#64748b", fontSize: "13px", cursor: "pointer", padding: 0 }}>
            {t.backToHome || "← Back to Home"}
          </button>
        </div>
      </div>
    </div>
  );
}
