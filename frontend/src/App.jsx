import { useState, useEffect } from "react";
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Donate from "./pages/Donate";
import Documents from "./pages/Documents";
import ChangePassword from "./pages/ChangePassword";
import Booking from "./pages/Booking";
import StoryForm from "./pages/StoryForm";
import Stories from "./pages/Stories";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import EmployeeLogin from "./pages/EmployeeLogin";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import Healthcare from "./pages/Healthcare";
import ArabicCourses from "./pages/ArabicCourses";
import PaymentForm from "./pages/PaymentForm";
import UserProfile from "./pages/UserProfile";
import TranslatorRequest from "./pages/TranslatorRequest";
import RequiredDocs from "./pages/RequiredDocs";
import Education from "./pages/Education";
import Universities from "./pages/Universities";
import Schools from "./pages/Schools";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FeedbackPopup from "./components/FeedbackPopup";
import { translations } from "./translations";
import "./App.css";

const PUBLIC_PAGES = ["login", "register", "donate", "sharestory", "stories", "healthcare", "arabiccourses", "requireddocs", "education", "universities", "schools"];
const ADMIN_PAGES = ["adminlogin", "admindashboard"];
const EMPLOYEE_PAGES = ["employeelogin", "employeedashboard"];

const ALL_PAGES = [
  "home", "about", "services", "contact", "login", "register", "donate",
  "documents", "changepassword", "booking", "payment", "sharestory", "stories",
  "healthcare", "arabiccourses", "adminlogin", "admindashboard", "profile", "translator",
  "employeelogin", "employeedashboard", "requireddocs", "education", "universities", "schools",
];

function getStoredUser() {
  try {
    const u = localStorage.getItem("refuguide_user");
    return u ? JSON.parse(u) : null;
  } catch { return null; }
}

function getStoredAdmin() {
  try {
    const a = localStorage.getItem("refuguide_admin");
    return a ? JSON.parse(a) : null;
  } catch { return null; }
}

function getStoredEmployee() {
  try {
    const e = localStorage.getItem("refuguide_employee");
    return e ? JSON.parse(e) : null;
  } catch { return null; }
}

function getStoredLang() {
  return localStorage.getItem("refuguide_lang") || "en";
}

function pageFromPath() {
  const p = window.location.pathname.replace(/^\//, "").toLowerCase() || "home";
  return ALL_PAGES.includes(p) ? p : null;
}

function getInitialPage() {
  const fromUrl = pageFromPath();
  if (fromUrl) return fromUrl;
  if (getStoredAdmin()) return "admindashboard";
  if (getStoredEmployee()) return "employeedashboard";
  return getStoredUser() ? "home" : "login";
}

function pushUrl(p) {
  const path = p === "home" ? "/" : `/${p}`;
  if (window.location.pathname !== path) {
    window.history.pushState({ page: p }, "", path);
  }
}

export default function App() {
  const [user, setUser] = useState(getStoredUser);
  const [adminUser, setAdminUser] = useState(getStoredAdmin);
  const [employeeUser, setEmployeeUser] = useState(getStoredEmployee);
  const [page, setPage] = useState(getInitialPage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingForPayment, setBookingForPayment] = useState(null);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [lang, setLang] = useState(getStoredLang);

  const t = translations[lang] || translations.en;

  // Sync URL → page on browser back/forward
  useEffect(() => {
    const handler = () => {
      const p = pageFromPath() || (getStoredUser() ? "home" : "login");
      setPage(p);
    };
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);

  // Sync page → URL whenever page state changes
  useEffect(() => {
    pushUrl(page);
  }, [page]);

  const setPageAndUrl = (p) => { setPage(p); window.scrollTo(0, 0); };

  const navigate = (p) => {
    if (ADMIN_PAGES.includes(p) || EMPLOYEE_PAGES.includes(p)) { setPageAndUrl(p); return; }
    if (!user && !PUBLIC_PAGES.includes(p)) {
      setPageAndUrl("login"); setMenuOpen(false); return;
    }
    setPageAndUrl(p); setMenuOpen(false);
  };

  const onLogin = (userData) => {
    localStorage.setItem("refuguide_user", JSON.stringify(userData));
    setUser(userData); setPageAndUrl("home");
  };

  const onLogout = () => {
    localStorage.removeItem("refuguide_user");
    setUser(null); setPageAndUrl("login");
  };

  const onProfileUpdate = (updatedProfile) => {
    const updated = { ...user, profile: updatedProfile };
    localStorage.setItem("refuguide_user", JSON.stringify(updated));
    setUser(updated);
  };

  const onAdminLogin = (adminData) => {
    localStorage.setItem("refuguide_admin", JSON.stringify(adminData));
    setAdminUser(adminData); setPageAndUrl("admindashboard");
  };

  const onAdminLogout = () => {
    localStorage.removeItem("refuguide_admin");
    setAdminUser(null); setPageAndUrl("login");
  };

  const onEmployeeLogin = (empData) => {
    localStorage.setItem("refuguide_employee", JSON.stringify(empData));
    setEmployeeUser(empData); setPageAndUrl("employeedashboard");
  };

  const onEmployeeLogout = () => {
    localStorage.removeItem("refuguide_employee");
    setEmployeeUser(null); setPageAndUrl("login");
  };

  const onLangChange = (l) => {
    localStorage.setItem("refuguide_lang", l);
    setLang(l);
  };

  const isRtl = lang === "ar";

  if (page === "adminlogin") {
    return <AdminLogin onAdminLogin={onAdminLogin} navigateMain={() => navigate("login")} />;
  }
  if (page === "admindashboard") {
    if (!adminUser) { navigate("adminlogin"); return null; }
    return <AdminDashboard adminUser={adminUser} onAdminLogout={onAdminLogout} />;
  }
  if (page === "employeelogin") {
    return <EmployeeLogin onEmployeeLogin={onEmployeeLogin} navigateMain={() => navigate("login")} />;
  }
  if (page === "employeedashboard") {
    if (!employeeUser) { navigate("employeelogin"); return null; }
    return <EmployeeDashboard employeeUser={employeeUser} onEmployeeLogout={onEmployeeLogout} />;
  }

  return (
    <div className="app" dir={isRtl ? "rtl" : "ltr"}>
      <Navbar
        page={page} navigate={navigate}
        menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        user={user} onLogout={onLogout}
        lang={lang} onLangChange={onLangChange} t={t}
        onOpenFeedback={() => setFeedbackOpen(true)}
      />
      <main>
        {page === "home"           && <Home navigate={navigate} t={t} />}
        {page === "about"          && <About navigate={navigate} t={t} />}
        {page === "services"       && <Services navigate={navigate} t={t} />}
        {page === "contact"        && <Contact t={t} />}
        {page === "login"          && <Login navigate={navigate} onLogin={onLogin} t={t} />}
        {page === "register"       && <Register navigate={navigate} t={t} />}
        {page === "donate"         && <Donate navigate={navigate} t={t} />}
        {page === "documents"      && <Documents user={user} t={t} />}
        {page === "changepassword" && <ChangePassword user={user} t={t} navigate={navigate} />}
        {page === "booking"        && <Booking user={user} navigate={navigate} t={t} onBookingCreated={(b) => { setBookingForPayment(b); setPageAndUrl("payment"); }} />}
        {page === "payment"        && <PaymentForm user={user} booking={bookingForPayment} navigate={navigate} t={t} />}
        {page === "sharestory"     && <StoryForm navigate={navigate} t={t} user={user} />}
        {page === "stories"        && <Stories navigate={navigate} t={t} />}
        {page === "healthcare"     && <Healthcare navigate={navigate} t={t} />}
        {page === "arabiccourses"  && <ArabicCourses navigate={navigate} t={t} />}
        {page === "profile"        && <UserProfile user={user} navigate={navigate} t={t} onProfileUpdate={onProfileUpdate} />}
        {page === "translator"     && <TranslatorRequest user={user} navigate={navigate} t={t} />}
        {page === "requireddocs"   && <RequiredDocs navigate={navigate} t={t} />}
        {page === "education"      && <Education navigate={navigate} t={t} />}
        {page === "universities"   && <Universities navigate={navigate} t={t} />}
        {page === "schools"        && <Schools navigate={navigate} t={t} />}
      </main>
      <Footer navigate={navigate} />
      {feedbackOpen && user && (
        <FeedbackPopup user={user} onClose={() => setFeedbackOpen(false)} />
      )}
      {user && !feedbackOpen && (
        <button className="fb-float-btn" onClick={() => setFeedbackOpen(true)}>
          <span>💬</span><span className="fb-float-label">Feedback</span>
        </button>
      )}
    </div>
  );
}
