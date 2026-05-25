import { useState } from "react";
import { submitStory } from "../api";
import hopeImage from "../assets/hope-amidst-crisis-resilience-refugee-children-concept-refugee-children-resilience-hope-crisis-humanitarian-efforts_918839-70579.avif";

const NATIONALITIES = ["Syria", "Eritrea", "Sudan"];

export default function StoryForm({ navigate, t, user }) {
  const [form, setForm] = useState({ name: "", nationality: "", story: "" });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.story.trim() || form.story.trim().length < 20) {
      setError("Please write at least 20 characters for your story.");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      const userId = user?.user_id || user?._id || null;
      await submitStory({ name: form.name, nationality: form.nationality, story: form.story, user_id: userId });
      setSubmitted(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", paddingTop: "100px", paddingBottom: "60px" }}>
      <div style={{ maxWidth: "780px", margin: "0 auto", padding: "0 24px" }}>

        {/* Page header */}
        <div style={{ marginBottom: "32px", textAlign: "center" }}>
     
          <h1 style={{ fontSize: "30px", fontWeight: 700, color: "#1a3a5c", margin: "0 0 12px" }}>{t.storyPageTitle}</h1>
          <p style={{ color: "#64748b", fontSize: "15px", margin: 0, maxWidth: "540px", marginInline: "auto", lineHeight: "1.7" }}>
            {t.storyPageSubtitle}
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "28px" }}>
          {/* Why it matters */}
          <div style={{ background: "linear-gradient(135deg, #1a3a5c, #2563eb)", borderRadius: "14px", padding: "28px", color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: "36px", marginBottom: "12px" }}>💬</div>
            <h3 style={{ fontSize: "17px", fontWeight: 700, marginBottom: "10px" }}>{t.storyWhyTitle}</h3>
            <p style={{ fontSize: "14px", lineHeight: "1.8", opacity: 0.9, margin: 0 }}>{t.storyWhyDesc}</p>
          </div>
          {/* Hope image */}
          <div style={{ borderRadius: "14px", overflow: "hidden", position: "relative", minHeight: "220px" }}>
            <img
              src={hopeImage}
              alt="Refugee children with hope"
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
            {/* Overlay caption */}
            <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, background: "linear-gradient(transparent, rgba(0,0,0,0.65))", padding: "24px 18px 16px", color: "#fff" }}>
              <p style={{ margin: 0, fontSize: "13px", fontStyle: "italic", lineHeight: "1.5", opacity: 0.95 }}>
                "Every child deserves a future filled with hope."
              </p>
            </div>
          </div>
        </div>

        {/* Form card */}
        <div style={{ background: "#fff", borderRadius: "16px", padding: "36px", boxShadow: "0 2px 16px rgba(0,0,0,0.08)" }}>

          {submitted ? (
            // Success state
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <div style={{ fontSize: "64px", marginBottom: "16px" }}>🌟</div>
              <h2 style={{ fontSize: "22px", fontWeight: 700, color: "#065f46", marginBottom: "10px" }}>{t.storySuccessTitle}</h2>
              <p style={{ color: "#64748b", fontSize: "15px", lineHeight: "1.7", maxWidth: "420px", margin: "0 auto 28px" }}>{t.storySuccessMsg}</p>
              <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", nationality: "", story: "" }); }}
                  style={{ padding: "11px 24px", background: "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
                >
                  {t.storySendAnother}
                </button>
                <button
                  onClick={() => navigate("home")}
                  style={{ padding: "11px 24px", background: "#f1f5f9", color: "#475569", border: "none", borderRadius: "10px", fontSize: "14px", fontWeight: 600, cursor: "pointer" }}
                >
                  ← {t.home}
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#1e293b", marginBottom: "26px", display: "flex", alignItems: "center", gap: "8px" }}>
                🖊️ {t.storyPageTitle}
              </h2>

              {error && (
                <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "8px", padding: "12px 16px", fontSize: "13px", marginBottom: "20px" }}>{error}</div>
              )}

              <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "22px" }}>
                {/* Name + Nationality row */}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" }}>
                      {t.storyNameLabel} *
                    </label>
                    <input
                      required type="text"
                      placeholder={t.storyNamePlaceholder}
                      value={form.name}
                      onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                      style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#1e293b", boxSizing: "border-box", outline: "none", fontFamily: "inherit" }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" }}>
                      {t.storyNationalityLabel} *
                    </label>
                    <select
                      required value={form.nationality}
                      onChange={e => setForm(p => ({ ...p, nationality: e.target.value }))}
                      style={{ width: "100%", padding: "11px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: form.nationality ? "#1e293b" : "#94a3b8", background: "#fff", boxSizing: "border-box", fontFamily: "inherit" }}
                    >
                      <option value="">{t.storySelectNationality}</option>
                      {NATIONALITIES.map(n => <option key={n} value={n}>{n}</option>)}
                    </select>
                  </div>
                </div>

                {/* Story textarea */}
                <div>
                  <label style={{ display: "block", fontSize: "13px", fontWeight: 600, color: "#475569", marginBottom: "7px" }}>
                    {t.storyTextLabel} *
                  </label>
                  <textarea
                    required rows={8}
                    placeholder={t.storyTextPlaceholder}
                    value={form.story}
                    onChange={e => setForm(p => ({ ...p, story: e.target.value }))}
                    style={{ width: "100%", padding: "12px 14px", borderRadius: "10px", border: "1.5px solid #e2e8f0", fontSize: "14px", color: "#1e293b", resize: "vertical", boxSizing: "border-box", fontFamily: "inherit", lineHeight: "1.7" }}
                  />
                  <div style={{ fontSize: "12px", color: "#94a3b8", marginTop: "5px", textAlign: "right" }}>
                    {form.story.length} characters
                  </div>
                </div>

            

                <button
                  type="submit" disabled={submitting}
                  style={{ padding: "14px 36px", background: submitting ? "#94a3b8" : "#1a3a5c", color: "#fff", border: "none", borderRadius: "10px", fontSize: "15px", fontWeight: 700, cursor: submitting ? "not-allowed" : "pointer", alignSelf: "flex-start", display: "flex", alignItems: "center", gap: "10px", transition: "background 0.2s" }}
                >
                  <span></span>
                  {submitting ? t.storySubmitting : t.storySubmitBtn}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
