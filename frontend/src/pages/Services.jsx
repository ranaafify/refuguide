import { useState } from "react";
import "./Services.css";

const hospitals = [
  { name: "Cairo University Hospital", specialty: "General & Emergency", discount: "50% off", icon: "🏥" },
  { name: "Ain Shams Medical Center", specialty: "Pediatrics & Maternity", discount: "40% off", icon: "👶" },
  { name: "Dar Al Shifa Hospital", specialty: "Surgical & Orthopedic", discount: "35% off", icon: "🔬" },
  { name: "Al Helal Hospital", specialty: "Mental Health & Psychiatry", discount: "60% off", icon: "🧠" },
  { name: "Nasser Medical Institute", specialty: "Oncology & Chronic Disease", discount: "45% off", icon: "💊" },
  { name: "Alexandria Medical City", specialty: "Dental & Ophthalmology", discount: "30% off", icon: "👁️" },
];

export default function Services({ navigate, t }) {
  const [selected, setSelected] = useState(null);

  const services = [
    {
      id: "docs", icon: "📄", color: "#1a5276",
      badgeKey: "", badgeType: "badge-blue",
      titleKey: "svc1Title", descKey: "svc1Desc", timeKey: "svc1Time", costKey: "svc1Cost",
      featKeys: ["svc1F1", "svc1F2", "svc1F3", "svc1F4", "svc1F5", "svc1F6"],
    },
    {
      id: "unhcr", icon: "🏛️", color: "#117a65",
      badgeKey: "", badgeType: "badge-green",
      titleKey: "svc2Title", descKey: "svc2Desc", timeKey: "svc2Time", costKey: "svc2Cost",
      featKeys: ["svc2F1", "svc2F2", "svc2F3", "svc2F4", "svc2F5", "svc2F6"],
    },
    {
      id: "translator", icon: "🌐", color: "#154360",
      badgeKey: "", badgeType: "badge-blue",
      titleKey: "svcTransTitle", descKey: "svcTransDesc", timeKey: "svcTransTime", costKey: "svcTransCost",
      featKeys: ["svcTransF1", "svcTransF2", "svcTransF3", "svcTransF4"],
    },
    {
      id: "arabic", icon: "📚", color: "#7d6608",
      badgeKey: "", badgeType: "badge-gold",
      titleKey: "svc3Title", descKey: "svc3Desc", timeKey: "svc3Time", costKey: "svc3Cost",
      featKeys: ["svc3F1", "svc3F2", "svc3F3", "svc3F4", "svc3F5", "svc3F6"],
    },
    {
      id: "health", icon: "🏥", color: "#922b21",
      badgeKey: "", badgeType: "badge-red",
      titleKey: "svc4Title", descKey: "svc4Desc", timeKey: "svc4Time", costKey: "svc4Cost",
      featKeys: ["svc4F1", "svc4F2", "svc4F3", "svc4F4", "svc4F5", "svc4F6"],
    },

  ];

  const closeModal = () => setSelected(null);

  return (
    <div className="services-page">
      <section className="page-hero">
        <div className="page-hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>{t.whatWeOfferTag}</div>
          <h1 className="page-hero-title">{t.servicesPageTitle}</h1>
          <p className="page-hero-desc">{t.servicesPageDesc}</p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map((s) => (
              <div className="service-detail-card" key={s.id} onClick={() =>
                s.id === "health" ? navigate("healthcare") :
                  s.id === "docs" ? navigate("documents") :
                    s.id === "unhcr" ? navigate("booking") :
                      s.id === "arabic" ? navigate("arabiccourses") :
                        s.id === "translator" ? navigate("translator") :
                          setSelected(s)
              }>
                <div className="sdc-header">
                  <div className="sdc-icon" style={{ background: s.color + "18" }}>{s.icon}</div>
                  <div className="sdc-info">
                    <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                      <h3>{t[s.titleKey]}</h3>
                      <span className={`badge ${s.badgeType}`}>{t[s.badgeKey]}</span>
                    </div>
                    <p>{t[s.descKey]}</p>
                  </div>
                  <div className="sdc-toggle">→</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selected && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={closeModal}>✕</button>
            <div className="modal-header">
              <div className="modal-icon" style={{ background: selected.color + "18" }}>{selected.icon}</div>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                  <h2 className="modal-title">{t[selected.titleKey]}</h2>
                  <span className={`badge ${selected.badgeType}`}>{t[selected.badgeKey]}</span>
                </div>
                <p className="modal-desc">{t[selected.descKey]}</p>
              </div>
            </div>
            <div className="modal-meta">
              <div className="sdc-meta-item">
                <span className="meta-label">⏱ {t.processingTime}</span>
                <span className="meta-value">{t[selected.timeKey]}</span>
              </div>
              <div className="sdc-meta-item">
                <span className="meta-label">💰 {t.cost}</span>
                <span className="meta-value">{t[selected.costKey]}</span>
              </div>
            </div>
            <h4 className="modal-features-title">{t.whatsIncluded}</h4>
            <div className="features-grid">
              {selected.featKeys.map((k, i) => (
                <div className="feature-item" key={i}>
                  <span className="feature-check">✓</span>
                  {t[k]}
                </div>
              ))}
            </div>
            <div className="modal-actions">
              <button className="btn-primary" onClick={() => { closeModal(); navigate("register"); }}>{t.getStarted}</button>
              <button className="btn-outline" onClick={closeModal}>{t.close}</button>
            </div>
          </div>
        </div>
      )}



      {/* CTA */}

    </div>
  );
}
