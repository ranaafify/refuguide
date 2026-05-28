import { useState, useEffect } from "react";
import "./Contact.css";
import { sendContactMessage, getAgencies } from "../api";

export default function Contact({ t }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", service: "", message: "" });
  const [sent, setSent] = useState(false);
  const [agencies, setAgencies] = useState([]);

  useEffect(() => {
    getAgencies().then(res => setAgencies(res.data || [])).catch(() => {});
  }, []);

  const faqs = [
    { q: t.faq1Q, a: t.faq1A },
    { q: t.faq2Q, a: t.faq2A },
    { q: t.faq3Q, a: t.faq3A },
    { q: t.faq4Q, a: t.faq4A },
    { q: t.faq5Q, a: t.faq5A },
  ];

  const serviceOptions = [
    t.svc1Title, t.svc2Title, t.svc3Title,
    t.svc4Title, t.svc5Title, t.svc6Title, t.other,
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try { await sendContactMessage(form); } catch { }
    setSent(true);
  };

  return (
    <div className="contact-page">
      <section className="page-hero">
        <div className="page-hero-bg"></div>
        <div className="container page-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>{t.contactHeroTag}</div>
          <h1 className="page-hero-title">{t.contactTitle}</h1>
          <p className="page-hero-desc">{t.contactDesc}</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Info */}
            <div className="contact-info">
              <h2>{t.getInTouch}</h2>
              <div className="divider"></div>
              <p style={{ color: "var(--text-light)", marginBottom: "32px", lineHeight: "1.8" }}>
                {t.contactIntro}
              </p>
              <div className="contact-items">
                <div className="contact-item">
                  <div className="contact-item-icon">📞</div>
                  <div>
                    <div className="contact-item-label">{t.phoneLabel}</div>
                    <div className="contact-item-value">+20 2 1234 5678</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">🚨</div>
                  <div>
                    <div className="contact-item-label">{t.emergencyLabel}</div>
                    <div className="contact-item-value" style={{ color: "var(--accent)" }}>+20 100 999 8888</div>
                  </div>
                </div>
                <div className="contact-item">
                  <div className="contact-item-icon">✉️</div>
                  <div>
                    <div className="contact-item-label">{t.emailLabel}</div>
                    <div className="contact-item-value">Refuguide@gmail.com</div>
                  </div>
                </div>
              </div>

            </div>

            {/* Form */}
            <div className="contact-form-box">
              {sent ? (
                <div className="sent-msg">
                  <div style={{ fontSize: "56px", marginBottom: "16px" }}>✅</div>
                  <h3>{t.sentTitle}</h3>
                  <p>{t.sentDesc}</p>
                  <button className="btn-primary" onClick={() => setSent(false)}>{t.sendAnother}</button>
                </div>
              ) : (
                <>
                  <h3>{t.sendMessage}</h3>
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                      <div className="form-group">
                        <label>{t.fullName} *</label>
                        <input required type="text" placeholder={t.fullName} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                      </div>
                      <div className="form-group">
                        <label>{t.emailAddress} *</label>
                        <input required type="email" placeholder="your@email.com" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                      </div>
                    </div>
                    <div className="form-row">
                      <div className="form-group">
                        <label>{t.phoneNumber}</label>
                        <input type="tel" placeholder="+20 ..." value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                      </div>
                      <div className="form-group">
                        <label>{t.serviceNeeded}</label>
                        <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })}>
                          <option value="">{t.selectService}</option>
                          {serviceOptions.map(o => <option key={o}>{o}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="form-group">
                      <label>{t.yourMessage} *</label>
                      <textarea required rows="5" value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}></textarea>
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: "100%" }}>{t.sendBtn}</button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Official Resources — from agency table */}
      {agencies.map(agency => (
        <section className="section section-alt" key={agency.agency_id}>
          <div className="container">
            <div className="section-header center">

              <h2 className="section-title">{agency.agency_name}</h2>
              <div className="divider center"></div>
              {agency.subtitle && <p className="section-subtitle">{agency.subtitle}</p>}
            </div>
            <div className="unhcr-box">
              <div className="unhcr-col">
                {agency.agency_address && (
                  <div className="contact-item">
                    <div className="contact-item-icon">📍</div>
                    <div>
                      <div className="contact-item-label">{t.addressLabel}</div>
                      <div className="contact-item-value">{agency.agency_address}</div>
                    </div>
                  </div>
                )}
                {(agency.phones?.length > 0 || agency.agency_ph_num) && (
                  <div className="contact-item">
                    <div className="contact-item-icon">📞</div>
                    <div>
                      <div className="contact-item-label">{t.phoneNumbers}</div>
                      <div className="contact-item-value">
                        {agency.phones?.length > 0
                          ? agency.phones.map((p, i) => (
                              <span key={i}>
                                {p.number}
                                {p.label && <span style={{ color: "#7f8c8d", fontSize: "13px" }}> ({p.label})</span>}
                                {i < agency.phones.length - 1 && <br />}
                              </span>
                            ))
                          : agency.agency_ph_num
                        }
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div className="unhcr-col">
                {(agency.emails?.length > 0 || agency.agency_email) && (
                  <div className="contact-item" style={{ alignItems: "flex-start" }}>
                    <div className="contact-item-icon">📧</div>
                    <div>
                      <div className="contact-item-label">{t.mainContact}</div>
                      {agency.emails?.length > 0 ? (
                        <ul className="unhcr-email-list">
                          {agency.emails.map((e, i) => (
                            <li key={i}>
                              {e.label && <span>{e.label}:</span>}{" "}
                              <a href={`mailto:${e.email}`}>{e.email} ↗</a>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <a href={`mailto:${agency.agency_email}`}>{agency.agency_email} ↗</a>
                      )}
                    </div>
                  </div>
                )}
                {agency.hours?.length > 0 && (
                  <div className="contact-item" style={{ alignItems: "flex-start" }}>
                    <div className="contact-item-icon">🕐</div>
                    <div>
                      <div className="contact-item-label">{t.openingHours || "Opening Hours"}</div>
                      <ul className="unhcr-hours-list">
                        {agency.hours.map((h, i) => (
                          <li key={i} className={h.hours === "Closed" ? "hours-closed" : ""}>
                            <span className="hours-day">{h.day}</span>
                            <span className="hours-time">{h.hours}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* FAQ */}
      <section className="section">
        <div className="container">
          <div className="section-header center">
            <div className="section-tag">{t.commonQuestions}</div>
            <h2 className="section-title">{t.faqTitle}</h2>
            <div className="divider center"></div>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <div className={`faq-item ${openFaq === i ? "open" : ""}`} key={i}>
                <button className="faq-q" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{f.q}</span>
                  <span className="faq-icon">{openFaq === i ? "−" : "+"}</span>
                </button>
                {openFaq === i && <div className="faq-a">{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
