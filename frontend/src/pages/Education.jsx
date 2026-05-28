import "./Education.css";

export default function Education({ navigate, t }) {
  return (
    <div className="edu-page">
      {/* Hero */}
      <section className="edu-hero">
        <div className="edu-hero-tag">{t?.eduHeroTag || "EDUCATION IN EGYPT"}</div>
        <div className="edu-hero-icon">🎓</div>
        <h1 className="edu-hero-title">{t?.svcEduTitle || "Education Universities & Schools"}</h1>
        <p className="edu-hero-desc">
          {t?.svcEduDesc || "Access universities, schools, and education programs available to refugees and asylum seekers in Egypt."}
        </p>
      </section>

      {/* Two nav cards */}
      <div className="edu-cards-wrapper">
        <button className="edu-nav-card edu-card-uni" onClick={() => navigate("universities")}>
          <div className="edu-card-icon">🏛️</div>
          <div className="edu-card-body">
            <h2 className="edu-card-title">{t?.eduUniversitiesTitle || "Universities"}</h2>
            <p className="edu-card-desc">
              {t?.eduUniversitiesDesc || "Higher education opportunities at public and private universities across Egypt including subsidized fees and scholarship programs for refugees."}
            </p>
            <span className="edu-card-count">8 {t?.eduInstitutionsListed || "institutions listed"}</span>
          </div>
          <span className="edu-card-arrow">→</span>
        </button>

        <button className="edu-nav-card edu-card-school" onClick={() => navigate("schools")}>
          <div className="edu-card-icon">🏫</div>
          <div className="edu-card-body">
            <h2 className="edu-card-title">{t?.eduSchoolsTitle || "Schools"}</h2>
            <p className="edu-card-desc">
              {t?.eduSchoolsDesc || "Primary and secondary education for refugee children including free government schools, UNHCR community centers, and NGO-supported programs."}
            </p>
            <span className="edu-card-count">8 {t?.eduSchoolsListed || "schools listed"}</span>
          </div>
          <span className="edu-card-arrow">→</span>
        </button>
      </div>
    </div>
  );
}
