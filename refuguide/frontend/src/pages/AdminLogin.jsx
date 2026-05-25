import { useState } from "react";
import { loginUser } from "../api";

export default function AdminLogin({ onAdminLogin, navigateMain }) {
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
      if (result.data?.RoleType !== "admin") {
        setError("Access denied. This account does not have admin privileges.");
        return;
      }
      onAdminLogin(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#103154", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
      <div style={{ width: "100%", maxWidth: "420px" }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div style={{ fontSize: "40px", marginBottom: "8px" }}></div>
          <h1 style={{ color: "#fff", fontSize: "24px", fontWeight: 700, margin: "0 0 4px" }}>Admin Portal</h1>
          <p style={{ color: "#64748b", fontSize: "14px", margin: 0 }}>RefuGuide Administration</p>
        </div>

        {/* Card */}
        <div style={{ background: "#103154", opacity: 0.5, borderRadius: "16px", padding: "36px", boxShadow: "0 8px 32px rgba(0,0,0,0.4)" }}>
          {error && (
            <div style={{ background: "#7f1d1d", color: "#fca5a5", borderRadius: "8px", padding: "12px 16px", fontSize: "13px", marginBottom: "20px" }}>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={{ display: "block", color: "#94a3b8", fontSize: "13px", fontWeight: 500, marginBottom: "6px" }}>Admin Email</label>
              <input
                required type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="admin@refuguide.org"
                style={{ width: "100%", padding: "11px 14px", background: "#0f172a", border: "1.5px solid #334155", borderRadius: "8px", color: "#f1f5f9", fontSize: "14px", boxSizing: "border-box", outline: "none" }}
              />
            </div>
            <div>
              <label style={{ display: "block", color: "#94a3b8", fontSize: "13px", fontWeight: 500, marginBottom: "6px" }}>Password</label>
              <input
                required type="password" value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                style={{ width: "100%", padding: "11px 14px", background: "#0f172a", border: "1.5px solid #334155", borderRadius: "8px", color: "#f1f5f9", fontSize: "14px", boxSizing: "border-box", outline: "none" }}
              />
            </div>
            <button
              type="submit" disabled={loading}
              style={{ padding: "12px", background: loading ? "#1a3a5c" : "#1a3a5c", color: "#fff", border: "none", borderRadius: "8px", fontSize: "15px", fontWeight: 600, cursor: loading ? "not-allowed" : "pointer", marginTop: "4px" }}
              onMouseEnter={e => e.currentTarget.style.background = "#"}
              onMouseLeave={e => e.currentTarget.style.background = "#395e85"}
            >
              Admin Dashboard

              {loading ? "Verifying..." : "Sign In to Dashboard"}
            </button>
          </form>
        </div>

        <div style={{ textAlign: "center", marginTop: "20px" }}>
          <button
            onClick={navigateMain}
            style={{ background: "none", border: "none", color: "#64748b", fontSize: "13px", cursor: "pointer", textDecoration: "underline" }}
          >
            ← Back to main site
          </button>
        </div>
      </div>
    </div>
  );
}
