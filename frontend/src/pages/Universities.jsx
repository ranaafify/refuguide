import { useState, useEffect } from "react";
import { getEducationInstitutions } from "../api";
import "./Services.css";
import "./InstitutionList.css";

export default function Universities({ navigate, t }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getEducationInstitutions("university")
      .then(res => setItems(res.data || []))
      .catch(() => setItems([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="services-page">
      <section className="page-hero inst-hero-uni">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <button className="inst-back-btn" onClick={() => navigate("education")}>{t?.backToEducation || "← Back to Education"}</button>
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>{t?.higherEducationTag || "Higher Education"}</div>
          <h1 className="page-hero-title">🏛️ {t?.eduUniversitiesTitle || "Universities"}</h1>
          <p className="page-hero-desc">{t?.universitiesPageDesc || "Public and private universities in Egypt offering pathways for refugees — including subsidized tuition and scholarship programs."}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="inst-count-badge inst-count-uni">{items.length} {t?.universitiesListed || "Universities Listed"}</div>
          {loading && <p style={{ textAlign: "center", color: "#64748b" }}>{t?.loading || "Loading..."}</p>}
          <div className="inst-list">
            {items.map((h) => (
              <div className="inst-card" key={h.institution_id}>
                <div className="inst-icon-wrap inst-icon-uni">{h.icon}</div>
                <div className="inst-info">
                  <div className="inst-header">
                    <div className="inst-name">{h.name}</div>
                    {h.tag && (
                      <span className="inst-tag" style={{ background: (h.tag_color || "#1e40af") + "18", color: h.tag_color || "#1e40af" }}>
                        {h.tag}
                      </span>
                    )}
                  </div>
                  {h.location && <div className="inst-location">📍 {h.location}</div>}
                  <div className="inst-desc">{h.description}</div>
                  <div className="inst-meta">
                    {h.fees && <span className="inst-fees">💰 {h.fees}</span>}
                    {h.phone && (
                      <a href={`tel:${h.phone.replace(/\s/g, "")}`} className="inst-phone">📞 {h.phone}</a>
                    )}
                    {h.hours && <span className="inst-hours">🕗 {h.hours}</span>}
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
