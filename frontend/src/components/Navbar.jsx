import { useState, useEffect, useRef, useCallback } from "react";
import { getNotifications, markNotificationRead, markAllNotificationsRead } from "../api";
import "./Navbar.css";

const LANG_LABELS = { en: "English", ar: "العربية", es: "Español", fr: "Français" };

export default function Navbar({ page, navigate, menuOpen, setMenuOpen, user, onLogout, lang, onLangChange, t, onOpenFeedback }) {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);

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
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const profileId = user?.user_id || user?._id;

  const fetchNotifs = useCallback(() => {
    if (!profileId) return;
    getNotifications(profileId)
      .then(res => {
        console.log('[notif] profileId:', profileId, 'count:', res.data?.length, res.data);
        setNotifications(res.data || []);
      })
      .catch(err => console.log('[notif] fetch error:', err));
  }, [profileId]);

  useEffect(() => {
    if (!profileId) return;
    fetchNotifs();
    const interval = setInterval(fetchNotifs, 15000);
    return () => clearInterval(interval);
  }, [fetchNotifs, profileId]);

  const unreadCount = notifications.filter(n => !n.is_read).length;

  const handleMarkRead = async (id) => {
    await markNotificationRead(id).catch(() => {});
    setNotifications(prev => prev.map(n => n.notification_id === id ? { ...n, is_read: 1 } : n));
  };

  const handleMarkAllRead = async () => {
    await markAllNotificationsRead(profileId).catch(() => {});
    setNotifications(prev => prev.map(n => ({ ...n, is_read: 1 })));
  };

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
          {user && (
            <div className="notif-wrapper" ref={notifRef}>
              <button className="notif-btn" onClick={() => { setNotifOpen(o => !o); setDropdownOpen(false); fetchNotifs(); }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                {unreadCount > 0 && <span className="notif-badge">{unreadCount > 99 ? "99+" : unreadCount}</span>}
              </button>

              {notifOpen && (
                <div className="notif-dropdown">
                  <div className="notif-header">
                    <span>{t.notifications || "Notifications"}</span>
                    {unreadCount > 0 && (
                      <button className="notif-mark-all" onClick={handleMarkAllRead}>{t.markAllRead || "Mark all as read"}</button>
                    )}
                  </div>
                  <div className="notif-list">
                    {notifications.length === 0 ? (
                      <div className="notif-empty">{t.noNotifications || "No notifications yet"}</div>
                    ) : (
                      notifications.map(n => (
                        <div key={n.notification_id} className={`notif-item ${!n.is_read ? "unread" : ""}`}>
                          <div className="notif-msg">{n.message}</div>
                          <div className="notif-meta">
                            <span className="notif-time">{n.created_at ? new Date(n.created_at).toLocaleDateString() : ""}</span>
                            {!n.is_read && (
                              <button className="notif-read-btn" onClick={() => handleMarkRead(n.notification_id)}>{t.markRead || "Mark read"}</button>
                            )}
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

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

                  {/* My Profile */}
                  <button className="profile-menu-item" onClick={() => goTo("profile")}>
                    <span className="pm-icon">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                    </span>{t.myProfile || "My Profile"}
                  </button>





                  {/* Feedback */}
                  <button className="profile-menu-item" onClick={() => { setDropdownOpen(false); onOpenFeedback(); }}>
                    <span className="pm-icon">💬</span>{t.giveFeedback || "Give Feedback"}
                  </button>

                  {/* Documents */}
                  <button className="profile-menu-item" onClick={() => goTo("documents")}>
                    <span className="pm-icon">📄</span>{t.myDocuments}
                  </button>

                  {/* Change password */}
                  <button className="profile-menu-item" onClick={() => goTo("changepassword")}>
                    <span className="pm-icon"><i className="fa-solid fa-lock"></i></span>{t.changePassword}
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
              <button className="btn-nav-outline login" onClick={() => navigate("login")}>{t.logIn || "Log In"}</button>
              <button className="btn-nav-fill sign" onClick={() => navigate("register")}>{t.signUp || "Sign Up"}</button>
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
                <button className="btn-nav-outline" onClick={() => navigate("login")}>{t.logIn || "Log In"}</button>
                <button className="btn-nav-fill" onClick={() => navigate("register")}>{t.signUp || "Sign Up"}</button>
              </>
            )}
          </div>
        </div>
      )}
    </nav>

  );
}
