import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";

const navLinks = [
  { name: "Accueil", href: "#accueil" },
  { name: "Véhicules", href: "#vehicules" },
  { name: "Services", href: "#services" },
  { name: "À propos", href: "#apropos" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Top info bar */}
      <div className="hidden bg-slate-900 py-2 text-sm text-slate-300 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-6">
            <a
              href="https://maps.google.com/?q=Carrefour+saint+rita+Cotonou"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <MapPin size={14} className="text-[#0084A8]" />
              <span>Carrefour Saint Rita, à l'emplacement de l'ex BOA</span>
            </a>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="tel:+2290155919696"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone size={14} className="text-[#E30613]" />
              <span>+229 01 55 91 96 96</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "glass shadow-lg"
            : "bg-white"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
          <a
            href="#accueil"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#accueil");
            }}
            className="flex items-center"
            aria-label="Retour à l'accueil"
          >
            <Logo size="md" variant="dark" />
          </a>

          {/* Desktop navigation */}
          <div className="hidden items-center gap-8 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="relative text-sm font-medium text-slate-700 transition-colors hover:text-[#0084A8]"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden items-center gap-4 lg:flex">
            <a
              href="tel:+2290155919696"
              className="flex items-center gap-2 rounded-full border-2 border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 transition-all hover:border-[#0084A8] hover:text-[#0084A8]"
            >
              <Phone size={16} />
              Appelez-nous
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#contact");
              }}
              className="rounded-full bg-gradient-to-r from-[#E30613] to-[#ff2d3d] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-red-200 transition-all hover:shadow-xl hover:shadow-red-300"
            >
              Demander un devis
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 lg:hidden"
            aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[73px] z-40 bg-white shadow-xl lg:hidden"
          >
            <div className="flex flex-col px-4 py-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="border-b border-slate-100 py-4 text-lg font-medium text-slate-700 transition-colors hover:text-[#0084A8]"
                >
                  {link.name}
                </a>
              ))}
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="tel:+2290155919696"
                  className="flex items-center justify-center gap-2 rounded-full border-2 border-slate-200 py-3 text-sm font-semibold text-slate-700"
                >
                  <Phone size={18} />
                  +229 01 55 91 96 96
                </a>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick("#contact");
                  }}
                  className="rounded-full bg-gradient-to-r from-[#E30613] to-[#ff2d3d] py-3 text-center text-sm font-semibold text-white"
                >
                  Demander un devis
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
