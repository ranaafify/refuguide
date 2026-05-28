import { useState, useEffect } from "react";
import { getEducationInstitutions } from "../api";
import "./Services.css";
import "./InstitutionList.css";

export default function Schools({ navigate, t }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEducationInstitutions("school")
      .then(res => setItems(res.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="services-page">
      <section className="page-hero inst-hero-school">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <button className="inst-back-btn" onClick={() => navigate("education")}>{t?.backToEducation || "← Back to Education"}</button>
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>{t?.primarySecondaryTag || "Primary & Secondary"}</div>
          <h1 className="page-hero-title">🏫 {t?.eduSchoolsTitle || "Schools"}</h1>
          <p className="page-hero-desc">{t?.schoolsPageDesc || "Government, NGO, and community schools providing education for refugee children from free public enrollment to supported international programs."}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="inst-count-badge inst-count-school">{items.length} {t?.schoolsListed || "Schools Listed"}</div>
          {loading && <p style={{ textAlign: "center", color: "#64748b" }}>{t?.loading || "Loading..."}</p>}
          <div className="inst-list">
            {items.map((s) => (
              <div className="inst-card" key={s.institution_id}>
                <div className="inst-icon-wrap inst-icon-school">{s.icon}</div>
                <div className="inst-info">
                  <div className="inst-header">
                    <div className="inst-name">{s.name}</div>
                    {s.tag && (
                      <span className="inst-tag" style={{ background: (s.tag_color || "#16426E") + "18", color: s.tag_color || "#16a34a" }}>
                        {s.tag}
                      </span>
                    )}
                  </div>
                  {s.location && <div className="inst-location">📍 {s.location}</div>}
                  <div className="inst-desc">{s.description}</div>
                  <div className="inst-meta">
                    {s.fees && <span className="inst-fees">💰 {s.fees}</span>}
                    {s.phone && (
                      <a href={`tel:${s.phone.replace(/\s/g, "")}`} className="inst-phone">📞 {s.phone}</a>
                    )}
                    {s.hours && <span className="inst-hours">🕗 {s.hours}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
