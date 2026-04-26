import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Vendors from "./pages/Vendors";
import Contact from "./pages/Contact";
import Apply from "./pages/Apply";
import NotFound from "./pages/NotFound";

const NAV_HIDDEN_ROUTES = ["/legal", "/privacy", "/terms"];

export default function App() {
  const location = useLocation();
  const showNav = !NAV_HIDDEN_ROUTES.includes(location.pathname);

  return (
    <>
      <ScrollToTop />
      {showNav && <Navbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/vendors" element={<Vendors />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      {showNav && <Footer />}
    </>
  );
}
