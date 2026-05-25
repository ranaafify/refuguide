import { useState, useEffect } from "react";
import { getAllStories } from "../api";
import hopeImage from "../assets/hope-amidst-crisis-resilience-refugee-children-concept-refugee-children-resilience-hope-crisis-humanitarian-efforts_918839-70579.avif";

const FLAG = { syria: "🇸🇾", eritrea: "🇪🇷", sudan: "🇸🇩" };
const NAT_LABEL = { syria: "Syria", eritrea: "Eritrea", sudan: "Sudan" };
const NAT_COLOR = {
  syria:   { bg: "#dbeafe", color: "#1d4ed8", dot: "#3b82f6" },
  eritrea: { bg: "#d1fae5", color: "#065f46", dot: "#10b981" },
  sudan:   { bg: "#fef3c7", color: "#92400e", dot: "#f59e0b" },
};

function getInitials(name) {
  return (name || "?").split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

function AvatarColor(name) {
  const colors = ["#1a3a5c","#2563eb","#065f46","#92400e","#6d28d9","#be123c","#0f766e"];
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
  return colors[Math.abs(hash) % colors.length];
}

export default function Stories({ navigate, t }) {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    getAllStories()
      .then(res => setStories(res.data || []))
      .catch(() => setError("Could not load stories. Please try again."))
      .finally(() => setLoading(false));
  }, []);

  const filtered = filter === "all"
    ? stories
    : stories.filter(s => s.nationality === filter);

  const counts = { all: stories.length, syria: 0, eritrea: 0, sudan: 0 };
  stories.forEach(s => { if (counts[s.nationality] !== undefined) counts[s.nationality]++; });

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8" }}>

      {/* Hero banner */}
      <div style={{ position: "relative", height: "280px", overflow: "hidden" }}>
        <img src={hopeImage} alt="Hope" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 30%" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to bottom, rgba(10,30,60,0.65), rgba(10,30,60,0.85))", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 24px" }}>
       
          <h1 style={{ color: "#fff", fontSize: "32px", fontWeight: 800, margin: "0 0 10px", textShadow: "0 2px 8px rgba(0,0,0,0.4)" }}>
            {t.livesTouched}
          </h1>
          <p style={{ color: "rgba(255,255,255,0.85)", fontSize: "15px", maxWidth: "500px", margin: 0, lineHeight: "1.7" }}>
            {t.storyPageSubtitle}
          </p>
        </div>
      </div>

      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px 60px" }}>

        {/* Filter tabs */}
        <div style={{ display: "flex", gap: "10px", marginBottom: "32px", flexWrap: "wrap", alignItems: "center" }}>
          {[
            { key: "all", label: `All Stories (${counts.all})` },
            { key: "syria",   label: `🇸🇾 Syria (${counts.syria})` },
            { key: "eritrea", label: `🇪🇷 Eritrea (${counts.eritrea})` },
            { key: "sudan",   label: `🇸🇩 Sudan (${counts.sudan})` },
          ].map(f => (
            <button key={f.key} onClick={() => setFilter(f.key)}
              style={{ padding: "8px 18px", borderRadius: "24px", border: "none", cursor: "pointer", fontSize: "13px", fontWeight: 600, transition: "all 0.15s",
                background: filter === f.key ? "#1a3a5c" : "#fff",
                color: filter === f.key ? "#fff" : "#475569",
                boxShadow: filter === f.key ? "0 4px 14px rgba(26,58,92,0.3)" : "0 1px 4px rgba(0,0,0,0.08)",
              }}
            >{f.label}</button>
          ))}
        
        </div>

        {/* States */}
        {loading && (
          <div style={{ textAlign: "center", padding: "60px", color: "#64748b" }}>
            <div style={{ fontSize: "40px", marginBottom: "12px" }}>⏳</div>
            <p style={{ margin: 0 }}>Loading stories...</p>
          </div>
        )}
        {error && (
          <div style={{ background: "#fee2e2", color: "#991b1b", borderRadius: "12px", padding: "20px", textAlign: "center" }}>{error}</div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div style={{ background: "#fff", borderRadius: "16px", padding: "60px", textAlign: "center", color: "#94a3b8", boxShadow: "0 2px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ fontSize: "48px", marginBottom: "12px" }}>📭</div>
            <p style={{ margin: 0, fontSize: "15px" }}>No stories yet for this filter.</p>
          </div>
        )}

        {/* Stories grid */}
        {!loading && !error && filtered.length > 0 && (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: "20px" }}>
            {filtered.map(story => {
              const nat = story.nationality || "syria";
              const natStyle = NAT_COLOR[nat] || NAT_COLOR.syria;
              const isExpanded = expanded === story.story_id;
              const SHORT_LEN = 220;
              const isLong = story.user_story.length > SHORT_LEN;
              const displayText = isLong && !isExpanded
                ? story.user_story.slice(0, SHORT_LEN) + "…"
                : story.user_story;

              return (
                <div key={story.story_id}
                  style={{ background: "#fff", borderRadius: "16px", padding: "24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", display: "flex", flexDirection: "column", gap: "16px", transition: "transform 0.15s, box-shadow 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(0,0,0,0.12)"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 2px 12px rgba(0,0,0,0.07)"; }}
                >
                  {/* Header */}
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ width: "46px", height: "46px", borderRadius: "50%", background: AvatarColor(story.user_name), display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: "16px", flexShrink: 0 }}>
                      {getInitials(story.user_name)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700, color: "#1e293b", fontSize: "15px" }}>{story.user_name}</div>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginTop: "3px" }}>
                        <span style={{ background: natStyle.bg, color: natStyle.color, borderRadius: "12px", padding: "2px 10px", fontSize: "12px", fontWeight: 600 }}>
                          {FLAG[nat]} {NAT_LABEL[nat] || nat}
                        </span>
                      </div>
                    </div>
                    <div style={{ fontSize: "22px", opacity: 0.15, fontFamily: "Georgia, serif", lineHeight: 1 }}>"</div>
                  </div>

                  {/* Story text */}
                  <p style={{ color: "#475569", fontSize: "14px", lineHeight: "1.8", margin: 0, fontStyle: "italic" }}>
                    "{displayText}"
                  </p>

                  {isLong && (
                    <button onClick={() => setExpanded(isExpanded ? null : story.story_id)}
                      style={{ alignSelf: "flex-start", background: "none", border: "none", color: "#2563eb", fontSize: "13px", fontWeight: 600, cursor: "pointer", padding: 0, textDecoration: "underline" }}>
                      {isExpanded ? "Show less ↑" : "Read more ↓"}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA */}
        {!loading && (
          <div style={{ textAlign: "center", marginTop: "48px" }}>
            <button onClick={() => navigate("sharestory")}
              style={{ padding: "13px 32px", background: "linear-gradient(135deg, #1a3a5c, #2563eb)", color: "#fff", border: "none", borderRadius: "50px", fontSize: "15px", fontWeight: 700, cursor: "pointer", boxShadow: "0 6px 24px rgba(37,99,235,0.35)" }}>
              ✨ {t.shareYourStory}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
