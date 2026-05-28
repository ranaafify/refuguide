import { useState, useEffect } from "react";
import { getHospitals } from "../api";
import "./Services.css";
import "./Healthcare.css";

const DISCOUNT_COLOR = {
  "60% off": "#16a34a",
  "50% off": "#0891b2",
  "45% off": "#7c3aed",
  "40% off": "#d97706",
  "35% off": "#dc2626",
  "30% off": "#64748b",
};

export default function Healthcare({ navigate, t }) {
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getHospitals()
      .then(res => setHospitals(res.data || []))
      .catch(err => setError(err.message || "Failed to load hospitals"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>{t?.healthcareNetwork || "Healthcare Network"}</div>
          <h1 className="page-hero-title">🏥 {t?.svc4Title || "Healthcare & Hospital Referrals"}</h1>
          <p className="page-hero-desc">{t?.hcPageDesc || "Access our network of partner hospitals and clinics offering special refugee-friendly services, discounted treatments, and priority care."}</p>
        </div>
      </section>

      {/* Hospital list */}
      <section className="section">
        <div className="container">
          {loading && (
            <p style={{ textAlign: "center", color: "#64748b", padding: "40px 0" }}>{t?.loadingHospitals || "Loading hospitals..."}</p>
          )}

          {error && (
            <div style={{ background: "#fee2e2", color: "#991b1b", padding: "16px 20px", borderRadius: "10px", marginBottom: "24px", fontSize: "14px" }}>
              ⚠️ Could not load hospital data: <strong>{error}</strong>
              <br />Make sure the server is running on <code>localhost:5000</code>.
            </div>
          )}

          {!loading && !error && (
            <div className="hc-partner-count">{hospitals.length} {t?.partnerHospitals || "Partner Hospitals"}</div>
          )}

          <div className="hc-list">
            {hospitals.map((h) => {
              const discountColor = DISCOUNT_COLOR[h.discount] || "#0891b2";
              return (
                <div className="hc-card" key={h.hospital_id}>
                  <div className="hc-icon-wrap">{h.icon}</div>
                  <div className="hc-info">
                    <div className="hc-name">{h.name}</div>
                    <div className="hc-specialty">{h.specialty}</div>
                    <div className="hc-desc">{h.description}</div>
                  </div>
                  <div className="hc-discount" style={{ background: discountColor + "18", color: discountColor }}>
                    {h.discount}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
