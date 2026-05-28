import { useState, useEffect } from "react";
import { getRequiredDocuments } from "../api";
import "./RequiredDocs.css";

export default function RequiredDocs({ navigate, t }) {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getRequiredDocuments()
      .then(res => setDocs(res.data || []))
      .catch(() => setDocs([]))
      .finally(() => setLoading(false));
  }, []);

  // Group by category in order of first appearance
  const categories = [];
  const grouped = {};
  for (const d of docs) {
    if (!grouped[d.category]) {
      grouped[d.category] = [];
      categories.push(d.category);
    }
    grouped[d.category].push(d);
  }

  return (
    <div className="rd-page">
      {/* Hero */}
      <div className="rd-hero">
        <div className="rd-hero-tag">{t?.rdHeroTag || "DOCUMENTS & PERMITS"}</div>
        <div className="rd-hero-icon">📄</div>
        <h1 className="rd-hero-title">{t?.svcReqDocsTitle || "Required Documents & Permits"}</h1>
        <p className="rd-hero-desc">
          {t?.svcReqDocsDesc || "Learn which documents you need as a refugee in Egypt — UNHCR cards, residency permits, and more."}
        </p>
      </div>

      <div className="rd-body">
        {loading && <p style={{ textAlign: "center", color: "#64748b", padding: "32px 0" }}>{t?.loading || "Loading..."}</p>}

        {categories.map((category) => (
          <div key={category}>
            <div className="rd-section-label rd-label-orange">{category}</div>
            <div className="rd-cards">
              {grouped[category].map((c) => (
                <div className="rd-card" key={c.doc_id}>
                  <div className="rd-card-left">
                    <div className="rd-card-icon" style={{ background: c.icon_bg || "#eaf0f6" }}>{c.icon}</div>
                    <div className="rd-card-info">
                      <div className="rd-card-title">{c.title}</div>
                      <div className="rd-card-subtitle">{c.subtitle}</div>
                      <div className="rd-card-desc">{c.description}</div>
                    </div>
                  </div>
                  <span
                    className="rd-badge"
                    style={{
                      color: c.badge_color || "#64748b",
                      background: c.badge_bg || "#f1f5f9",
                      border: `1px solid ${c.badge_color || "#64748b"}30`,
                    }}
                  >
                    {c.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Floating book button */}
      <button className="rd-book-btn" onClick={() => navigate("booking")}>
        <span className="rd-book-icon">📅</span>
        {t?.rdBookBtn || "Book your date"}
      </button>
    </div>
  );
}
