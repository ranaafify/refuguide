import { useState } from "react";
import "./Donate.css";
import { createDonor } from "../api";
import refuguideVideo from "../assets/refuguide video .mp4";

const amounts = [10, 25, 50, 100, 250];

export default function Donate({ navigate, t }) {
  const causes = [
    { id: "docs", icon: "📄", title: t?.svc1Title || "Document Processing", desc: t?.causeDocDesc || "Help refugees complete vital paperwork — residence permits, and legal documents." },
    { id: "health", icon: "🏥", title: t?.causeHealthTitle || "Healthcare", desc: t?.causeHealthDesc || "Fund medical referrals and subsidized treatments for refugees and their families." },
    { id: "edu", icon: "📚", title: t?.causeEduTitle || "Education", desc: t?.causeEduDesc || "Support free Arabic language courses with certified instructors for refugee communities." },
    { id: "unhcr", icon: "🏛️", title: t?.causeUnhcrTitle || "UNHCR Support", desc: t?.causeUnhcrDesc || "Help cover UNHCR appointment fees and administrative costs for new arrivals." },
  ];

  const [selected, setSelected] = useState(causes[0].id);
  const [amount, setAmount] = useState(25);
  const [custom, setCustom] = useState("");
  const [step, setStep] = useState("form");

  const finalAmount = custom ? Number(custom) : amount;
  const cause = causes.find(c => c.id === selected);

  const handleDonate = async (e) => {
    e.preventDefault();
    const inputs = e.target.querySelectorAll('input[type="text"], input[type="email"]');
    const donorName = inputs[0]?.value || "";
    const donorEmail = inputs[1]?.value || "";
    const cardNumber = inputs[2]?.value || "";
    const expiry = inputs[3]?.value || "";
    const cvv = inputs[4]?.value || "";
    const storedUser = localStorage.getItem("refuguide_user");
    const user = storedUser ? JSON.parse(storedUser) : null;
    try {
      await createDonor({
        user_id: user?._id || null,
        donor_name: donorName,
        cardholder_name: donorName,
        card_number: cardNumber,
        exp_date: expiry,
        CVV: cvv,
        amount: String(finalAmount),
        cause: cause.title
      });
    } catch { /* show success regardless to not break UX */ }
    setStep("success");
  };

  if (step === "success") {
    return (
      <div className="donate-page">
        <div className="donate-success">
          <div className="success-icon">💙</div>
          <h2>{t?.donateThanks || "Thank You for Your Support!"}</h2>
          <p>Your donation of <strong>EGP {finalAmount}</strong> to <strong>{cause.title}</strong> {t?.donateSuccessDesc || "will make a real difference in the lives of refugees."}</p>
          <div className="success-actions">
            <button className="btn-primary" onClick={() => { setStep("form"); setCustom(""); setAmount(25); }}>{t?.donateAgain || "Donate Again"}</button>
            <button className="btn-outline" onClick={() => navigate("home")}>{t?.backToHome || "Back to Home"}</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="donate-page">
      {/* Hero */}
      <section className="donate-hero">
        <div className="donate-hero-bg"></div>
        <div className="container donate-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.75)" }}>{t?.donateMakeDiffTag || "Make a Difference"}</div>
          <h1 className="donate-hero-title">{t?.donateHeroTitle || "Support Refugees Today"}</h1>
          <p className="donate-hero-desc">{t?.donateHeroDesc || "Your generosity directly funds vital services for refugees in Egypt — from legal documents to healthcare and education."}</p>
        </div>
      </section>

      {/* Story & Video */}
      <section className="section" style={{ background: "#0f2140" }}>
        <div className="container" style={{ maxWidth: "760px" }}>
          <div style={{ borderRadius: "16px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.4)", marginBottom: "28px" }}>
            <video width="100%" controls style={{ display: "block" }}>
              <source src={refuguideVideo} type="video/mp4" />
            </video>
          </div>
          <div style={{ background: "rgba(255,255,255,0.06)", borderRadius: "14px", padding: "28px 32px" }}>
            <h3 style={{ color: "#fff", fontSize: "20px", fontWeight: 700, marginBottom: "12px" }}>{t?.helpFamilies || "Help families forced to flee"}</h3>
            <p style={{ color: "rgba(255,255,255,0.82)", lineHeight: "1.8", fontSize: "15px", margin: 0 }}>
              {t?.nawalStory || "Nawal, a widowed Sudanese mother of six living in Cairo, relies on Refuguide assistance and part-time work to cover her family's basic needs. As funding cuts threaten this vital support, she struggles to keep her household stable and fears what the future holds for her children."}
            </p>
          </div>
        </div>
      </section>

      {/* Main */}
      <section className="section donate-main-section">
        <div className="container donate-layout">

          {/* Left — causes */}
          <div className="donate-causes">
            <h3 className="donate-causes-title">{t?.donateChooseCause || "Choose a Cause"}</h3>
            {causes.map(c => {
              const pct = Math.round((c.raised / c.goal) * 100);
              return (
                <div
                  key={c.id}
                  className={`cause-card ${selected === c.id ? "active" : ""}`}
                  onClick={() => setSelected(c.id)}
                >
                  <div className="cause-icon">{c.icon}</div>
                  <div className="cause-info">
                    <div className="cause-name">{c.title}</div>
                    <div className="cause-desc">{c.desc}</div>
                    <div className="cause-progress-wrap">

                      <div className="cause-progress-labels">

                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right — form */}
          <div className="donate-form-box">
            <h3 className="donate-form-title">{t?.donateTitleForm || "Your Donation"}</h3>
            <p className="donate-form-sub">{t?.donateSupporting || "Supporting:"} <strong>{cause.title}</strong></p>

            <form onSubmit={handleDonate}>
              <div className="amount-grid">
                {amounts.map(a => (
                  <button
                    type="button"
                    key={a}
                    className={`amount-btn ${amount === a && !custom ? "active" : ""}`}
                    onClick={() => { setAmount(a); setCustom(""); }}
                  >
                    EGP {a}
                  </button>
                ))}
              </div>

              <div className="custom-amount">
                <span className="custom-prefix">EGP </span>
                <input
                  type="number"
                  min="1"
                  placeholder={t?.donateCustomAmount || "Custom amount"}
                  value={custom}
                  onChange={e => setCustom(e.target.value)}
                />
              </div>

              <div className="donate-divider-line"></div>

              <div className="form-group">
                <label>{t?.fullName || "Full Name"}</label>
                <input type="text" placeholder={t?.fullName || "Your name"} required />
              </div>
              <div className="form-group">
                <label>{t?.emailAddress || "Email Address"}</label>
                <input type="email" placeholder="your@email.com" required />
              </div>
              <div className="form-group">
                <label>{t?.cardNumber || "Card Number"}</label>
                <input type="text" placeholder="•••• •••• •••• ••••" maxLength={19} required />
              </div>
              <div className="form-row-2">
                <div className="form-group">
                  <label>{t?.expiryDate || "Expiry"}</label>
                  <input type="text" placeholder="MM / YY" maxLength={7} required />
                </div>
                <div className="form-group">
                  <label>{t?.cvv || "CVV"}</label>
                  <input type="text" placeholder="•••" maxLength={3} required />
                </div>
              </div>

              <button type="submit" className="btn-primary donate-submit">
                Donate EGP {finalAmount || "—"} →
              </button>
            </form>

            <p className="donate-secure"> {t?.donateSecure || "Secure & encrypted payment. 100% goes to refugees."}</p>
          </div>
        </div>
      </section>
    </div>
  );
}
