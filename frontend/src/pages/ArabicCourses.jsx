import { useState, useEffect } from "react";
import { getLanguageCourses } from "../api";
import "./Services.css";
import "./ArabicCourses.css";

export default function ArabicCourses({ navigate, t }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getLanguageCourses()
      .then(res => setCourses(res.data || []))
      .catch(() => setCourses([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="services-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>{t?.languageLearningTag || "Language Learning"}</div>
          <h1 className="page-hero-title">{t?.svc3Title || "Arabic Language Courses"}</h1>
          <p className="page-hero-desc">{t?.arabicCoursesPageDesc || "Certified Arabic and language programmes in Cairo for refugees and newcomers from beginner to advanced, online and in-person."}</p>
        </div>
      </section>

      {/* Course list */}
      <section className="section">
        <div className="container">
          {loading && <p style={{ textAlign: "center", color: "#64748b" }}>{t?.loading || "Loading..."}</p>}
          <div className="ac-list">
            {courses.map((c) => (
              <div className="ac-card" key={c.course_id}>
                <div className="ac-body">
                  <div className="ac-top">
                    <div className="ac-name">{c.name}</div>
                    <span className="ac-tag" style={{ background: (c.tag_color || "#0891b2") + "18", color: c.tag_color || "#0891b2" }}>{c.tag}</span>
                  </div>
                  <p className="ac-desc">{c.description}</p>
                  <div className="ac-meta">
                    {c.location && (
                      <div className="ac-meta-row">
                        <span className="ac-meta-icon">📍</span>
                        <span>{c.location}</span>
                      </div>
                    )}
                    {c.phones?.map((p, j) => (
                      <div className="ac-meta-row" key={j}>
                        <span className="ac-meta-icon">📞</span>
                        <span className="ac-meta-label">{p.label}:</span>
                        <a href={`tel:${p.number.replace(/\s/g, "")}`} className="ac-phone">{p.number}</a>
                      </div>
                    ))}
                    {c.hours && (
                      <div className="ac-meta-row">
                        <span className="ac-meta-icon">🕗</span>
                        <span>{c.hours}</span>
                      </div>
                    )}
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
