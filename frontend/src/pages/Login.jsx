import { useState } from "react";
import "./Auth.css";
import { loginUser } from "../api";

export default function Login({ navigate, onLogin, t }) {
  const [form, setForm] = useState({ email: "", password: "", remember: false });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const result = await loginUser(form.email, form.password);
      onLogin(result.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ position: "relative" }}>

      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-brand" onClick={() => navigate("home")}>
            <span>🕊️</span> RefuGuide
          </div>
          <h2>{t.welcomeBack}</h2>
          <p>{t.loginSubtitle}</p>
          <div className="auth-features">
            <div className="auth-feature">✓ {t.loginFeature1}</div>
            <div className="auth-feature">✓ {t.loginFeature2}</div>
            <div className="auth-feature">✓ {t.loginFeature3}</div>
            <div className="auth-feature">✓ {t.loginFeature4}</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-box">
          <h1>{t.logIn}</h1>
          <p className="auth-sub">{t.noAccount} <button className="auth-link" onClick={() => navigate("register")}>{t.signUpFree}</button></p>

          {error && <div style={{ color: "#e74c3c", marginBottom: "12px", fontSize: "14px" }}>{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t.emailAddr}</label>
              <input required type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="form-group">
              <label>
                {t.password}
                <button type="button" className="forgot-link">{t.forgotPassword}</button>
              </label>
              <input required type="password" placeholder="••••••••" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} />
            </div>
            <label className="checkbox-label">
              <input type="checkbox" checked={form.remember} onChange={e => setForm({ ...form, remember: e.target.checked })} />
              <span>{t.keepLoggedIn}</span>
            </label>
            <button type="submit" className="btn-primary auth-btn" disabled={loading}>
              {loading ? t.loggingIn : `${t.logIn} →`}
            </button>
          </form>

          <div className="auth-divider"><span>{t.orContinueWith}</span></div>

        </div>
      </div>
    </div>
  );
}
