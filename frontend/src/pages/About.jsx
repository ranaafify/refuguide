import "./About.css";

const team = [
  { name: "Dr. Layla Hassan", roleKey: "role1", avatar: "LH", bg: "#1a5276" },
  { name: "Omar Khalil",      roleKey: "role2", avatar: "OK", bg: "#c0392b" },
  { name: "Nadia Farouk",     roleKey: "role3", avatar: "NF", bg: "#117a65" },
  { name: "Yusuf Ali",        roleKey: "role4", avatar: "YA", bg: "#6c3483" },
];

const partners = [
  { name: "UNHCR Egypt", icon: "🏛️" },
  { name: "WHO",          icon: "🏥" },
  { name: "UNICEF",       icon: "👶" },
  { name: "IOM",          icon: "🌐" },
  { name: "Cairo University", icon: "🎓" },
  { name: "Red Crescent", icon: "🌙" },
];

export default function About({ navigate, t }) {
  const values = [
    { icon: "🤝", titleKey: "valDignityTitle",    descKey: "valDignityDesc" },
    { icon: "🛡️", titleKey: "valSafetyTitle",     descKey: "valSafetyDesc" },
    { icon: "🌍", titleKey: "valInclusivityTitle", descKey: "valInclusivityDesc" },
    { icon: "💡", titleKey: "valEmpowerTitle",     descKey: "valEmpowerDesc" },
  ];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>{t.ourStory}</div>
          <h1 className="page-hero-title">{t.aboutTitle}</h1>
          <p className="page-hero-desc">{t.aboutDesc}</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <div className="section-tag">{t.ourMission}</div>
              <h2 className="section-title">{t.missionTitle}</h2>
              <div className="divider"></div>
              <p style={{ fontSize: "16px", color: "var(--text-light)", lineHeight: "1.9", marginBottom: "20px" }}>
                {t.missionP1}
              </p>
              <p style={{ fontSize: "16px", color: "var(--text-light)", lineHeight: "1.9", marginBottom: "32px" }}>
                {t.missionP2}
              </p>
              <button className="btn-primary" onClick={() => navigate("services")}>{t.seeOurServices}</button>
            </div>
           
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag">{t.ourFoundation}</div>
            <h2 className="section-title">{t.valuesTitle}</h2>
            <div className="divider center"></div>
          </div>
          <div className="grid-4">
            {values.map((v, i) => (
              <div className="card value-card" key={i}>
                <div style={{ fontSize: "36px", marginBottom: "16px" }}>{v.icon}</div>
                <h3 className="card-title">{t[v.titleKey]}</h3>
                <p className="card-text">{t[v.descKey]}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      

      {/* Partners */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag">{t.trustedBy}</div>
            <h2 className="section-title">{t.ourPartners}</h2>
            <div className="divider center"></div>
          </div>
          <div className="partners-grid">
            {partners.map((p, i) => (
              <div className="partner-item" key={i}>
                <div className="partner-icon">{p.icon}</div>
                <div className="partner-name">{p.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
