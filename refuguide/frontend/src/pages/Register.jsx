import { useState } from "react";
import "./Auth.css";
import { registerUser } from "../api";
import profileIcon from "../assets/profile photo.png";

export default function Register({ navigate, t }) {
  const [form, setForm] = useState({ name: "", email: "", phone: "", nationality: "", password: "", confirm: "", agree: false, address: "" });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => { setPhoto(ev.target.result); setPhotoPreview(ev.target.result); };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) { setError(t.passwordMismatch); return; }
    setLoading(true); setError("");
    try {
      const nameParts = form.name.trim().split(" ");
      await registerUser({
        email: form.email, password: form.password,
        first_name: nameParts[0] || form.name,
        last_name: nameParts.slice(1).join(" ") || "",
        phone_number: form.phone, RoleType: "refugee",
        address: form.address, profile_picture: photo,
      });
      navigate("login");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page" style={{ position: "relative" }}>
      {/* Admin Dashboard button */}
      <button
        onClick={() => navigate("adminlogin")}
        style={{ position: "absolute", top: "82px", left: "20px", zIndex: 1001, display: "flex", alignItems: "center", gap: "7px", padding: "9px 18px", background: "#fff", color: "#1a3a5c", border: "none", borderRadius: "8px", fontSize: "13px", cursor: "pointer", fontWeight: 700, boxShadow: "0 2px 12px rgba(0,0,0,0.18)" }}
        onMouseEnter={e => e.currentTarget.style.background = "#f0f4ff"}
        onMouseLeave={e => e.currentTarget.style.background = "#fff"}
      >
        🛡️ Admin Dashboard
      </button>
      <div className="auth-left">
        <div className="auth-left-content">
          <div className="auth-brand" onClick={() => navigate("home")}>
            <span>🕊️</span> RefuGuide
          </div>
          <blockquote style={{ margin: "28px 0 24px", padding: "0 0 0 16px", borderLeft: "3px solid rgba(255,255,255,0.5)", fontStyle: "italic", fontSize: "17px", lineHeight: "1.7", color: "rgba(255,255,255,0.92)" }}>
            {t.registerQuote}
          </blockquote>
          <button className="hero-donate-btn" onClick={() => navigate("donate")} style={{ marginBottom: "24px", width: "100%" }}>
            💙 {t.supportDonate}
          </button>
          <div className="auth-features">
            <div className="auth-feature">✓ {t.regFeature1}</div>
            <div className="auth-feature">✓ {t.regFeature2}</div>
            <div className="auth-feature">✓ {t.regFeature3}</div>
            <div className="auth-feature">✓ {t.regFeature4}</div>
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div className="auth-form-box">
          <h1>{t.createAccount}</h1>
          <p className="auth-sub">{t.alreadyHaveAccount} <button className="auth-link" onClick={() => navigate("login")}>{t.logInLink}</button></p>

          {error && <div style={{ color: "#e74c3c", marginBottom: "12px", fontSize: "14px" }}>{error}</div>}
          <form className="auth-form" onSubmit={handleSubmit}>
            {/* Profile Photo */}
            <div className="form-group" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "10px" }}>
              <label style={{ alignSelf: "flex-start" }}>{t.profilePhoto}</label>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <img src={photoPreview || profileIcon} alt="Profile"
                  style={{ width: "72px", height: "72px", borderRadius: "50%", objectFit: "cover", border: "2px solid #3b82f6", flexShrink: 0 }} />
                <label style={{ cursor: "pointer", color: "#3b82f6", fontSize: "13px", fontWeight: 500, display: "flex", flexDirection: "column", gap: "4px" }}>
                  {photoPreview ? t.changePhoto : t.uploadPhoto}
                  <input type="file" accept="image/*" onChange={handlePhoto} style={{ display: "none" }} />
                  <span style={{ color: "#9ca3af", fontWeight: 400, fontSize: "12px" }}>{t.jpgPng}</span>
                </label>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>{t.fullNameLabel} *</label>
                <input required type="text" placeholder={t.fullNameLabel} value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
              </div>
              <div className="form-group">
                <label>{t.nationality} *</label>
                <select required value={form.nationality} onChange={e => setForm({...form, nationality: e.target.value})}>
                  <option value="">{t.selectCountry}</option>
                  <option value="Syria">Syria</option>
                  <option value="Eritrea">Eritrea</option>
                  <option value="Sudan">Sudan</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label>{t.emailAddr} *</label>
              <input required type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} />
            </div>
            <div className="form-group">
              <label>{t.phoneLabel2}</label>
              <input type="tel" placeholder="+20 ..." value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
            </div>
            <div className="form-group">
              <label>{t.addressLabel2}</label>
              <input type="text" placeholder={t.addressPlaceholder} value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>{t.passwordLabel} *</label>
                <input required type="password" placeholder={t.atLeast8} value={form.password} onChange={e => setForm({...form, password: e.target.value})} />
              </div>
              <div className="form-group">
                <label>{t.confirmPwdLabel} *</label>
                <input required type="password" placeholder={t.repeatPwd} value={form.confirm} onChange={e => setForm({...form, confirm: e.target.value})} />
              </div>
            </div>
            <label className="checkbox-label">
              <input type="checkbox" required checked={form.agree} onChange={e => setForm({...form, agree: e.target.checked})} />
              <span>{t.agreeTerms} <a href="#">{t.termsOfService}</a> {t.and} <a href="#">{t.privacyPolicy}</a></span>
            </label>
            <button type="submit" className="btn-primary auth-btn" disabled={loading}>
              {loading ? t.creatingAccount : t.createFreeAccountBtn}
            </button>
          </form>
          <p className="auth-note" style={{ marginTop: "16px" }}>🔒 {t.privacyNote}</p>
        </div>
      </div>
    </div>
  );
}
