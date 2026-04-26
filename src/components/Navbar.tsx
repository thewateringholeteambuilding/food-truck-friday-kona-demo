import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Vendors", path: "/vendors" },
  { label: "Apply", path: "/apply" },
  { label: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-bone border-b-[3px] border-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        <Link
          to="/"
          className="font-heading font-bold text-xl uppercase tracking-brutal no-underline text-ink hover:bg-yellow px-2 py-1 transition-colors"
        >
          FTFK
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`font-heading font-semibold text-sm uppercase tracking-wide px-3 py-2 no-underline transition-colors border-b-[3px] ${
                location.pathname === link.path
                  ? "border-pop text-pop bg-pop-subtle"
                  : "border-transparent text-ink hover:bg-yellow hover:border-ink"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 border-[3px] border-ink bg-surface shadow-brutal"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-bone border-t-[3px] border-ink">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={`block font-heading font-semibold text-sm uppercase tracking-wide px-6 py-4 no-underline border-b-[3px] border-ink ${
                location.pathname === link.path
                  ? "bg-pop text-white"
                  : "text-ink hover:bg-yellow"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
