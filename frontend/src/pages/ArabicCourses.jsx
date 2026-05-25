import "./Services.css";
import "./ArabicCourses.css";

const courses = [
  {
    name: "St. Andrew's Refugee Services (StARS)",
    tag: "UNHCR Partner",
    tagColor: "#0891b2",
    desc: "The most directly relevant option for refugees. StARS offers various levels of Arabic, English, and IT courses to adult refugees. They specifically support Eritrean, Sudanese, and Syrian communities with hotlines staffed in multiple languages.",
    phones: [
      { label: "Arabic / English / Tigrinya", number: "01033348659" },
      { label: "Arabic / English / Somali / Amharic", number: "01064400281" },
    ],

  },
  {
    name: "Catholic Relief Services (CRS)",
    tag: "UNHCR Partner",
    tagColor: "#0891b2",
    desc: "CRS offers Arabic and English language classes, tutoring assistance programmes, and vocational training. You must be UNHCR-registered to access most services.",
    location: "Maadi: Building 33, Street 106, Hadyek El-Maadi",
    phones: [
      { label: "Education Hotline", number: "01285003114" },
      { label: "Education Hotline", number: "01030499923" },
    ],
    hours: "Sunday – Thursday, 9:00 am – 3:00 pm",

  },
  {
    name: "Caritas Egypt",
    tag: "Social Integration",
    tagColor: "#7c3aed",
    desc: "\"Learning and Employability Opportunities\" for vulnerable refugees. They work with Syrian, Sudanese, and other refugee communities, offering social integration support alongside language courses.",
    location: "Nasr City: 15 Mohamed Youssef Moussa Street",
    phones: [
      { label: "Main", number: "02 2796 1441" },
      { label: "Alt", number: "02 2796 1771" },
    ],
    hours: "Monday – Friday, 8:30 am – 3:30 pm",

  },
  {
    name: "Anchor Institute",
    tag: "Tailored Lessons",
    tagColor: "#d97706",
    desc: "Provides Egyptian Arabic ('Amiya) and Modern Standard Arabic (MSA) courses in Cairo. Their Egyptian Arabic course is designed for students, expats, and foreigners. Teachers tailor lessons to each student's individual needs, language goals, and learning style.",

  },
  {
    name: "Arab Academy (Arabic in Cairo)",
    tag: "Gov. Certified since 1997",
    tagColor: "#922b21",
    desc: "Certified and licensed by the Egyptian government since 1997. Offers immersive Arabic programs including one semester, a full year, or summer programs. They also design custom study-abroad Arabic immersion programs.",

  },
  {
    name: "UCAN Institute",
    tag: "Evening Classes",
    tagColor: "#475569",
    desc: "Offers evening Arabic classes in Cairo — structured and immersive — covering both Modern Standard Arabic and Egyptian Colloquial Arabic. Evening classes are designed for people with daytime commitments.",

  },
  {
    name: "AUC Arabic Language Institute (ALI)",
    tag: "Academic / Formal",
    tagColor: "#1a5276",
    desc: "The American University in Cairo's Arabic Language Institute is one of the oldest language and culture hubs in the Middle East. Teaches Modern Standard Arabic and Egyptian Colloquial Arabic at elementary, intermediate, and advanced levels.",

  },
];

export default function ArabicCourses({ navigate, t }) {
  return (
    <div className="services-page">
      {/* Hero */}
      <section className="page-hero">
        <div className="page-hero-bg" />
        <div className="container page-hero-content">
          <div className="section-tag" style={{ color: "rgba(255,255,255,0.7)" }}>Language Learning</div>
          <h1 className="page-hero-title">{t?.svc3Title || "Arabic Language Courses"}</h1>
          <p className="page-hero-desc">Certified Arabic and language programmes in Cairo for refugees and newcomers from beginner to advanced, online and in-person.</p>
        </div>
      </section>

      {/* Course list */}
      <section className="section">
        <div className="container">

          <div className="ac-list">
            {courses.map((c, i) => (
              <div className="ac-card" key={i}>
                <div className="ac-icon-wrap" >
                  <span>{c.icon}</span>
                </div>
                <div className="ac-body">
                  <div className="ac-top">
                    <div className="ac-name">{c.name}</div>
                    <span className="ac-tag" style={{ background: c.color + "18", color: c.color }}>{c.tag}</span>
                  </div>
                  <p className="ac-desc">{c.desc}</p>
                  <div className="ac-meta">
                    {c.location && (
                      <div className="ac-meta-row">
                        <span className="ac-meta-icon"></span>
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

      {/* CTA */}

    </div>
  );
}
