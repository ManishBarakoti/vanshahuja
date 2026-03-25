import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { LOGO_URL, WHATSAPP_URL, PHONE_RAW } from "../constants";

const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Rooms", href: "#rooms" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      data-testid="main-header"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0F172A]/97 backdrop-blur-md py-3 shadow-xl"
          : "bg-gradient-to-b from-black/60 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => goTo(e, "#home")}
          data-testid="header-logo"
          className="flex-shrink-0"
        >
          <img
            src={LOGO_URL}
            alt="Paradise Inn Homestays"
            className="h-14 w-auto object-contain"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => goTo(e, link.href)}
              className="text-white/85 hover:text-[#D4AF37] text-sm font-medium tracking-widest uppercase transition-colors duration-200"
              data-testid={`nav-${link.label.toLowerCase()}`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href={`tel:${PHONE_RAW}`}
            className="text-white/70 hover:text-[#D4AF37] flex items-center gap-1.5 text-sm transition-colors"
            data-testid="header-phone"
          >
            <Phone size={14} />
            {PHONE_RAW}
          </a>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="header-book-btn"
            className="bg-[#D4AF37] hover:bg-[#B5952F] text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_14px_rgba(212,175,55,0.4)]"
          >
            Book Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          data-testid="mobile-menu-toggle"
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          className="md:hidden bg-[#0F172A] border-t border-white/10 px-6 py-6"
          data-testid="mobile-menu"
        >
          <nav className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => goTo(e, link.href)}
                className="text-white/85 hover:text-[#D4AF37] py-3 border-b border-white/10 text-base font-medium transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 bg-[#D4AF37] hover:bg-[#B5952F] text-white text-center font-semibold px-6 py-3 rounded-full transition-all duration-300"
              data-testid="mobile-book-btn"
            >
              Book Now on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
