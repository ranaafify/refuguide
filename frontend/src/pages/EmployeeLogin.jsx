import { useState } from "react";
import { loginUser } from "../api";

export default function EmployeeLogin({ onEmployeeLogin, navigateMain }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await loginUser(email, password);
      if (result.data?.RoleType !== "employee") {
        setError("Access denied. This account does not have employee privileges.");
        return;
      }
      onEmployeeLogin(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#1a3a5c", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ width: "60px", height: "60px", borderRadius: "16px", background: "#395e85", border: "1.5px solid #4376ac", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", fontSize: "28px" }}>
            🌐
          </div>
          <h1 style={{ color: "#fff", fontSize: "24px", fontWeight: 700, margin: "0 0 4px" }}>Employee Portal</h1>
          <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>RefuGuide Translator Team</p>
        </div>

        <div style={{ background: "#1a3a5c", borderRadius: "16px", padding: "36px", boxShadow: "0 8px 32px rgba(0,0,0,0.4)", border: "1px solid rgba(34,197,94,0.1)" }}>
          {error && (
            <div style={{ background: "#450a0a", color: "#fca5a5", borderRadius: "8px", padding: "12px 16px", fontSize: "13px", marginBottom: "20px", border: "1px solid rgba(239,68,68,0.2)" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: "13px", fontWeight: 500, marginBottom: "6px" }}>
                Employee Email
              </label>
              <input
                required type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="employee@refuguide.org"
                style={{ width: "100%", padding: "11px 14px", background: "#121e39", border: "1.5px solid #374151", borderRadius: "8px", color: "#f1f5f9", fontSize: "14px", boxSizing: "border-box", outline: "none" }}
                onFocus={e => e.currentTarget.style.borderColor = "#395e85"}
                onBlur={e => e.currentTarget.style.borderColor = "#374151"}
              />
            </div>
            <div>
              <label style={{ display: "block", color: "#9ca3af", fontSize: "13px", fontWeight: 500, marginBottom: "6px" }}>
                Password
              </label>
              <input
                required type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: "100%", padding: "11px 14px", background: "#121e39", border: "1.5px solid #374151", borderRadius: "8px", color: "#f1f5f9", fontSize: "14px", boxSizing: "border-box", outline: "none" }}
                onFocus={e => e.currentTarget.style.borderColor = "#395e85"}
                onBlur={e => e.currentTarget.style.borderColor = "#374151"}
              />
            </div>
            <button
              type="submit" disabled={loading}
              style={{ padding: "12px", background: loading ? "#395e85" : "#395e85", color: "#fff", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", marginTop: "4px", transition: "background 0.2s" }}

            >
              {loading ? "Signing in…" : "Sign In to Dashboard"}
            </button>
          </form>
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            onClick={navigateMain}
            style={{ background: "none", border: "none", color: "#6b7280", fontSize: "13px", cursor: "pointer", textDecoration: "underline" }}
          >
            ← Back to main site
          </button>
        </div>
      </div>
    </div>
  );
}
