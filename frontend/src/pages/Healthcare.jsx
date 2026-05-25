import "./Services.css";
import "./Healthcare.css";

const hospitals = [
  { name: "Cairo University Hospital",    specialty: "General & Emergency",        discount: "50% off", icon: "🏥", desc: "Egypt's largest public hospital offering comprehensive emergency and general medical services with dedicated refugee support desks." },
  { name: "Ain Shams Medical Center",     specialty: "Pediatrics & Maternity",     discount: "40% off", icon: "👶", desc: "Specialized center for children and mothers, providing prenatal care, neonatal services, and pediatric consultations." },
  { name: "Dar Al Shifa Hospital",        specialty: "Surgical & Orthopedic",      discount: "35% off", icon: "🔬", desc: "Advanced surgical and orthopedic facility equipped with modern operating theaters and post-operative rehabilitation." },
  { name: "Al Helal Hospital",            specialty: "Mental Health & Psychiatry",  discount: "60% off", icon: "🧠", desc: "Dedicated mental health center offering therapy, counselling, and psychiatric support tailored to trauma-affected refugees." },
  { name: "Nasser Medical Institute",     specialty: "Oncology & Chronic Disease",  discount: "45% off", icon: "💊", desc: "Specialist institute for cancer treatment and long-term chronic disease management with subsidised medication programs." },
  { name: "Alexandria Medical City",      specialty: "Dental & Ophthalmology",     discount: "30% off", icon: "👁️", desc: "Multi-specialty facility covering dental care, eye exams, corrective lenses, and minor ophthalmic surgeries." },
];

const DISCOUNT_COLOR = { "60% off": "#16a34a", "50% off": "#0891b2", "45% off": "#7c3aed", "40% off": "#d97706", "35% off": "#dc2626", "30% off": "#64748b" };

export default function Healthcare({ navigate, t }) {
  return (
    <div className="services-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>Healthcare Network</div>
          <h1 className="page-hero-title">🏥 {t?.svc4Title || "Healthcare & Hospital Referrals"}</h1>
          <p className="page-hero-desc">Access our network of partner hospitals and clinics offering special refugee-friendly services, discounted treatments, and priority care.</p>
        </div>
      </section>

      {/* Hospital list */}
      <section className="section">
        <div className="container">
          <div className="hc-partner-count">15+ Partner Hospitals</div>
          <div className="hc-list">
            {hospitals.map((h, i) => (
              <div className="hc-card" key={i}>
                <div className="hc-icon-wrap">{h.icon}</div>
                <div className="hc-info">
                  <div className="hc-name">{h.name}</div>
                  <div className="hc-specialty">{h.specialty}</div>
                  <div className="hc-desc">{h.desc}</div>
                </div>
                <div className="hc-discount" style={{ background: (DISCOUNT_COLOR[h.discount] || "#0891b2") + "18", color: DISCOUNT_COLOR[h.discount] || "#0891b2" }}>
                  {h.discount}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
     
    </div>
  );
}
