import { useState } from "react";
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
import Healthcare from "./pages/Healthcare";
import ArabicCourses from "./pages/ArabicCourses";
import PaymentForm from "./pages/PaymentForm";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import { translations } from "./translations";
import "./App.css";

const PUBLIC_PAGES = ["login", "register", "donate", "sharestory", "stories", "healthcare", "arabiccourses"];
const ADMIN_PAGES = ["adminlogin", "admindashboard"];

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

function getStoredLang() {
  return localStorage.getItem("refuguide_lang") || "en";
}

export default function App() {
  const [user, setUser] = useState(getStoredUser);
  const [adminUser, setAdminUser] = useState(getStoredAdmin);
  const [page, setPage] = useState(() => {
    if (getStoredAdmin()) return "admindashboard";
    return getStoredUser() ? "home" : "login";
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingForPayment, setBookingForPayment] = useState(null);
  const [lang, setLang] = useState(getStoredLang);

  const t = translations[lang] || translations.en;

  const navigate = (p) => {
    if (ADMIN_PAGES.includes(p)) { setPage(p); window.scrollTo(0, 0); return; }
    if (!user && !PUBLIC_PAGES.includes(p)) {
      setPage("login"); setMenuOpen(false); window.scrollTo(0, 0); return;
    }
    setPage(p); setMenuOpen(false); window.scrollTo(0, 0);
  };

  const onLogin = (userData) => {
    localStorage.setItem("refuguide_user", JSON.stringify(userData));
    setUser(userData); setPage("home"); window.scrollTo(0, 0);
  };

  const onLogout = () => {
    localStorage.removeItem("refuguide_user");
    setUser(null); setPage("login"); window.scrollTo(0, 0);
  };

  const onAdminLogin = (adminData) => {
    localStorage.setItem("refuguide_admin", JSON.stringify(adminData));
    setAdminUser(adminData); setPage("admindashboard"); window.scrollTo(0, 0);
  };

  const onAdminLogout = () => {
    localStorage.removeItem("refuguide_admin");
    setAdminUser(null); setPage("login"); window.scrollTo(0, 0);
  };

  const onLangChange = (l) => {
    localStorage.setItem("refuguide_lang", l);
    setLang(l);
  };

  const isRtl = lang === "ar";

  // Admin pages render full-screen without Navbar/Footer
  if (page === "adminlogin") {
    return <AdminLogin onAdminLogin={onAdminLogin} navigateMain={() => setPage("login")} />;
  }
  if (page === "admindashboard") {
    if (!adminUser) { setPage("adminlogin"); return null; }
    return <AdminDashboard adminUser={adminUser} onAdminLogout={onAdminLogout} />;
  }

  return (
    <div className="app" dir={isRtl ? "rtl" : "ltr"}>
      <Navbar
        page={page} navigate={navigate}
        menuOpen={menuOpen} setMenuOpen={setMenuOpen}
        user={user} onLogout={onLogout}
        lang={lang} onLangChange={onLangChange} t={t}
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
        {page === "booking"        && <Booking user={user} navigate={navigate} t={t} onBookingCreated={(b) => { setBookingForPayment(b); setPage("payment"); window.scrollTo(0,0); }} />}
        {page === "payment"        && <PaymentForm user={user} booking={bookingForPayment} navigate={navigate} t={t} />}
        {page === "sharestory"     && <StoryForm navigate={navigate} t={t} user={user} />}
        {page === "stories"        && <Stories navigate={navigate} t={t} />}
        {page === "healthcare"     && <Healthcare navigate={navigate} t={t} />}
        {page === "arabiccourses"  && <ArabicCourses navigate={navigate} t={t} />}
      </main>
      <Footer navigate={navigate} />
    </div>
  );
}
