import { useState, useEffect, useRef } from "react";
import "./Navbar.css";

const LANG_LABELS = { en: "English", ar: "Arabic", es: "Español" };

export default function Navbar({ page, navigate, menuOpen, setMenuOpen, user, onLogout, lang, onLangChange, t }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const links = [
    { key: "home", label: t.home },
    { key: "about", label: t.about },
    { key: "services", label: t.services },
    { key: "contact", label: t.contact },
    { key: "donate", label: t.donate },
  ];

  const displayName = user?.profile?.first_name || user?.email?.split("@")[0] || "User";
  const avatar = user?.profile?.profile_picture || null;
  const role = user?.RoleType || "";

  const goTo = (p) => { setDropdownOpen(false); setLangOpen(false); navigate(p); };
  const handleLang = (l) => { onLangChange(l); setLangOpen(false); setDropdownOpen(false); };

  return (
    <nav className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="nav-inner">
        <div className="nav-logo" onClick={() => navigate("home")}>
          <div className="logo-icon">🕊️</div>
          <div className="logo-text">
            <span className="logo-main">RefuGuide</span>
          </div>
        </div>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          {links.map(l => (
            <li key={l.key}>
              <button className={`nav-link ${page === l.key ? "active" : ""}`} onClick={() => navigate(l.key)}>
                {l.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="nav-actions">
          {user ? (
            <div className="profile-dropdown" ref={dropdownRef}>
              {/* Profile avatar button */}
              <button className="profile-avatar-btn" onClick={() => { setDropdownOpen(o => !o); setLangOpen(false); }}>
                {avatar
                  ? <img src={avatar} alt={displayName} />
                  : <div className="profile-avatar-initials">{displayName[0].toUpperCase()}</div>
                }
                <span className="profile-name">{displayName}</span>
                <span style={{ fontSize: "10px", color: "rgba(255,255,255,0.7)", marginLeft: "2px" }}>▾</span>
              </button>

              {dropdownOpen && (
                <div className="profile-menu">
                  {/* Header */}
                  <div className="profile-menu-header">
                    {avatar
                      ? <img src={avatar} alt={displayName} />
                      : <div className="pm-initials">{displayName[0].toUpperCase()}</div>
                    }
                    <div>
                      <div className="pm-name">{displayName}</div>
                      <div className="pm-role">{role}</div>
                    </div>
                  </div>

                  {/* Language */}
                  <button className="profile-menu-item" onClick={() => setLangOpen(o => !o)}>
                    <span className="pm-icon">🌐</span>
                    {t.language}: <strong style={{ marginLeft: 4 }}>{LANG_LABELS[lang]}</strong>
                    <span style={{ marginLeft: "auto", fontSize: "11px" }}>{langOpen ? "▲" : "▼"}</span>
                  </button>
                  {langOpen && (
                    <div className="lang-sub">
                      {Object.entries(LANG_LABELS).map(([code, label]) => (
                        <button key={code} className={`lang-option ${lang === code ? "active" : ""}`} onClick={() => handleLang(code)}>
                          {lang === code ? "● " : "○ "}{label}
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Documents */}
                  <button className="profile-menu-item" onClick={() => goTo("documents")}>
                    <span className="pm-icon">📄</span>{t.myDocuments}
                  </button>

                  {/* Change password */}
                  <button className="profile-menu-item" onClick={() => goTo("changepassword")}>
                    <span className="pm-icon">🔒</span>{t.changePassword}
                  </button>

                  <div className="pm-divider" />

                  {/* Logout */}
                  <button className="profile-menu-item logout" onClick={() => { setDropdownOpen(false); onLogout(); }}>
                    <span className="pm-icon">↩</span>{t.logout}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <button className="btn-nav-outline login" onClick={() => navigate("login")}>Log In</button>
              <button className="btn-nav-fill sign" onClick={() => navigate("register")}>Sign Up</button>
            </>
          )}
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
          <span className={menuOpen ? "open" : ""}></span>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu">
          {links.map(l => (
            <button key={l.key} className={`mobile-link ${page === l.key ? "active" : ""}`} onClick={() => navigate(l.key)}>{l.label}</button>
          ))}
          <div className="mobile-actions">
            {user ? (
              <>
                <button className="btn-nav-outline" onClick={() => { setMenuOpen(false); navigate("documents"); }}>{t.myDocuments}</button>
                <button className="btn-nav-outline" onClick={() => { setMenuOpen(false); onLogout(); }}>{t.logout}</button>
              </>
            ) : (
              <>
                <button className="btn-nav-outline" onClick={() => navigate("login")}>Log In</button>
                <button className="btn-nav-fill" onClick={() => navigate("register")}>Sign Up</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
