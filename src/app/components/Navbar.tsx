import { useState, useEffect } from "react";
import { Menu, X, Zap } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

const navLinks = [
  { label: "Inicio", href: "#hero" },
  { label: "Servicios", href: "#services" },
  { label: "Nosotros", href: "#about" },
  { label: "Proyectos", href: "#portfolio" },
  { label: "Testimonios", href: "#testimonials" },
  { label: "Contacto", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navLinks.map((l) => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50"
      style={{
        background: scrolled
          ? "rgba(0,0,0,0.92)"
          : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(0,174,239,0.12)" : "1px solid transparent",
        transition: "all 0.4s ease",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => scrollTo("#hero")}
          className="flex items-center gap-2 group"
        >
          <div
            className="relative w-8 h-8 flex items-center justify-center rounded"
            style={{ border: "1px solid #00AEEF", background: "rgba(0,174,239,0.08)" }}
          >
            <Zap size={16} style={{ color: "#00AEEF" }} />
            <span
              className="absolute inset-0 rounded animate-pulse-glow"
              style={{ boxShadow: "0 0 10px rgba(0,174,239,0.4)" }}
            />
          </div>
          <span
            className="font-orbitron tracking-widest text-white"
            style={{ fontSize: "1.1rem", fontWeight: 700, fontFamily: "'Orbitron', monospace" }}
          >
            KYND<span style={{ color: "#00AEEF" }}>TECH</span>
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = activeSection === link.href.slice(1);
            return (
              <li key={link.label}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="relative text-sm tracking-wider transition-all duration-300"
                  style={{
                    color: isActive ? "#00AEEF" : "rgba(255,255,255,0.7)",
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 500,
                    letterSpacing: "0.05em",
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute -bottom-1 left-0 right-0 h-px"
                      style={{ background: "linear-gradient(90deg, #00AEEF, #00FF9C)" }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        {/* CTA */}
        <button
          onClick={() => scrollTo("#contact")}
          className="hidden md:flex btn-primary px-5 py-2 rounded text-sm"
          style={{
            border: "1px solid #00AEEF",
            color: "#00AEEF",
            background: "transparent",
            fontFamily: "'Space Grotesk', sans-serif",
            letterSpacing: "0.08em",
            fontSize: "0.8rem",
          }}
        >
          INICIAR PROYECTO
        </button>

        {/* Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2"
          style={{ color: "#00AEEF" }}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{
              background: "rgba(0,0,0,0.97)",
              borderBottom: "1px solid rgba(0,174,239,0.15)",
            }}
          >
            <ul className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-base w-full text-left py-2"
                    style={{
                      color: "rgba(255,255,255,0.8)",
                      fontFamily: "'Space Grotesk', sans-serif",
                      borderBottom: "1px solid rgba(255,255,255,0.05)",
                    }}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => scrollTo("#contact")}
                  className="btn-primary w-full py-3 rounded text-sm mt-2"
                  style={{
                    border: "1px solid #00AEEF",
                    color: "#00AEEF",
                    background: "transparent",
                    fontFamily: "'Space Grotesk', sans-serif",
                    letterSpacing: "0.08em",
                    fontSize: "0.8rem",
                  }}
                >
                  INICIAR PROYECTO
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
