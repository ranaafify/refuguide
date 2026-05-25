import "./Home.css";
import refuguideVideo from "../assets/refuguide video .mp4";

export default function Home({ navigate, t }) {
  const stats = [
    { number: "139,000+", label: t.statSyrian },
    { number: "40,800+", label: t.statEritrean },
    { number: "672,000+", label: t.statSudanese },
  ];

  const services = [
    { icon: "📄", title: t.svcDocTitle, desc: t.svcDocDesc, color: "#e8f4fd" },
    { icon: "🏛️", title: t.svcUNHCRTitle, desc: t.svcUNHCRDesc, color: "#dbeafe" },
    { icon: "📚", title: t.svcArabicTitle, desc: t.svcArabicDesc, color: "#eff6ff" },
    { icon: "🏥", title: t.svcHealthTitle, desc: t.svcHealthDesc, color: "#e0f2fe" },
  ];

  const testimonials = [
    { name: "Amira K.", country: t.t1Country, text: t.t1Text, avatar: "AK" },
    { name: "Hassan M.", country: t.t2Country, text: t.t2Text, avatar: "HM" },
    { name: "Fatima L.", country: t.t3Country, text: t.t3Text, avatar: "FL" },
  ];

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-overlay"></div>
          <div className="hero-pattern"></div>
        </div>
        <div className="container hero-wrapper">
          <div className="hero-content">
            {/* UNHCR booking CTA */}
            <button
              onClick={() => navigate("booking")}
              style={{
                display: "inline-flex", alignItems: "center", gap: "10px",
                padding: "12px 24px", marginBottom: "24px",
                background: "rgba(255,255,255,0.15)", backdropFilter: "blur(8px)",
                border: "2px solid rgba(255,255,255,0.5)", borderRadius: "50px",
                color: "#fff", fontSize: "15px", fontWeight: 700, cursor: "pointer",
                boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                transition: "background 0.2s, transform 0.15s",
              }}
              onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.25)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
              onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.15)"; e.currentTarget.style.transform = "translateY(0)"; }}
            >
              <span style={{ fontSize: "20px" }}>📅</span>
              {t.heroBookBtn}
              <span style={{ fontSize: "13px", opacity: 0.8 }}>→</span>
            </button>

            <h1 className="hero-title">
              {t.heroTitle}<br />
              <span className="hero-title-accent">{t.heroTitleAccent}</span>
            </h1>
            <p className="hero-desc">{t.heroDesc}</p>
            <div className="hero-actions">
              <button className="btn-primary" onClick={() => navigate("services")}>{t.exploreServices}</button>
              <button className="btn-hero-outline" onClick={() => navigate("register")}>{t.createFreeAccount}</button>
            </div>

          </div>
          <div className="hero-right">
            <div className="hero-video">
              <video width="100%" height="auto" controls>
                <source src={refuguideVideo} type="video/mp4" />
              </video>
            </div>
            <div className="hero-story-content">
              <h3 className="hero-story-title">{t.helpFamilies}</h3>
              <p className="hero-story-desc">{t.nawalStory}</p>
              <button className="hero-donate-btn" onClick={() => navigate("donate")} style={{ marginBottom: 0 }}>
                💙 {t.supportDonate}
              </button>
            </div>
          </div>
        </div>
        <div className="hero-scroll">
          <div className="scroll-arrow">↓</div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-bar">
        <div className="container">
          <div className="stats-grid">
            {stats.map((s, i) => (
              <div className="stat-item" key={i}>
                <div className="stat-number">{s.number}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag">{t.whatWeOffer}</div>
            <h2 className="section-title">{t.servicesSectionTitle}</h2>
            <div className="divider center"></div>
            <p className="section-subtitle">{t.servicesSectionDesc}</p>
          </div>
          <div className="grid-3">
            {services.map((s, i) => (
              <div className="card service-card" key={i} style={{ "--card-bg": s.color }}>
                <div style={{ fontSize: "36px", marginBottom: "12px" }}>{s.icon}</div>
                <h3 className="card-title">{s.title}</h3>
                <p className="card-text">{s.desc}</p>
                <button className="service-link" onClick={() => navigate("services")}>{t.learnMore}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section section-alt how-section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag">{t.simpleProcess}</div>
            <h2 className="section-title">{t.howItWorksTitle}</h2>
            <div className="divider center"></div>
            <p className="section-subtitle">{t.howItWorksDesc}</p>
          </div>
          <div className="steps-grid">
            <div className="step">
              <div className="step-number">01</div>
              <div className="step-content"><h3>{t.step1Title}</h3><p>{t.step1Desc}</p></div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">02</div>
              <div className="step-content"><h3>{t.step2Title}</h3><p>{t.step2Desc}</p></div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">03</div>
              <div className="step-content"><h3>{t.step3Title}</h3><p>{t.step3Desc}</p></div>
            </div>
            <div className="step-arrow">→</div>
            <div className="step">
              <div className="step-number">04</div>
              <div className="step-content"><h3>{t.step4Title}</h3><p>{t.step4Desc}</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag">{t.realStories}</div>
            <h2 className="section-title">{t.livesTouched}</h2>
            <div className="divider center"></div>
          </div>
          <div className="grid-3">
            {testimonials.map((t2, i) => (
              <div className="testimonial-card" key={i}>
                <p className="testimonial-text">{t2.text}</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{t2.avatar}</div>
                  <div>
                    <div className="author-name">{t2.name}</div>
                    <div className="author-country">🌍 {t2.country}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Share Your Story CTA */}
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <div style={{ width: "48px", height: "2px", background: "#e2e8f0", margin: "0 auto 32px" }}></div>

            <div style={{ display: "inline-flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
              <button
                onClick={() => navigate("sharestory")}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  padding: "14px 32px",
                  background: "linear-gradient(135deg, #1a3a5c, #2563eb)",
                  color: "#fff", border: "none", borderRadius: "50px",
                  fontSize: "15px", fontWeight: 700, cursor: "pointer",
                  boxShadow: "0 6px 24px rgba(37,99,235,0.35)",
                  transition: "transform 0.15s, box-shadow 0.15s",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 32px rgba(37,99,235,0.45)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(37,99,235,0.35)"; }}
              >
                {t.shareYourStory}
              </button>

              <button
                onClick={() => navigate("stories")}
                style={{
                  display: "inline-flex", alignItems: "center", gap: "10px",
                  padding: "14px 32px",
                  background: "#fff",
                  color: "#1a3a5c", border: "2px solid #1a3a5c", borderRadius: "50px",
                  fontSize: "15px", fontWeight: 700, cursor: "pointer",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
                  transition: "transform 0.15s, box-shadow 0.15s",
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.14)"; }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 4px 14px rgba(0,0,0,0.08)"; }}
              >
                📖 {t.viewMoreStories || "View More Stories"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}

    </div>
  );
}
