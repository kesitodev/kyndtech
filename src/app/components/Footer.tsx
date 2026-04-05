import { Zap, Github, Twitter, Linkedin, Instagram, ArrowUp } from "lucide-react";

const links = {
  Servicios: ["Desarrollo Web", "Tiendas Online", "Automatización", "Software a Medida"],
  Empresa: ["Sobre Nosotros", "Portafolio", "Testimonios", "Blog Tech"],
  Legal: ["Términos de Uso", "Privacidad", "Cookies"],
};

const socials = [
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer
      className="relative pt-16 pb-8 overflow-hidden"
      style={{ background: "#030303", borderTop: "1px solid rgba(0,174,239,0.12)" }}
    >
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[100px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(0,174,239,0.06) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-14">
          {/* Brand */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-2 mb-4">
              <div
                className="relative w-8 h-8 flex items-center justify-center rounded"
                style={{ border: "1px solid #00AEEF", background: "rgba(0,174,239,0.08)" }}
              >
                <Zap size={16} style={{ color: "#00AEEF" }} />
              </div>
              <span
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#fff",
                  letterSpacing: "0.1em",
                }}
              >
                KYND<span style={{ color: "#00AEEF" }}>TECH</span>
              </span>
            </div>

            <p
              className="mb-6 max-w-xs leading-relaxed"
              style={{
                color: "rgba(255,255,255,0.35)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.88rem",
                lineHeight: 1.75,
              }}
            >
              Transformamos ideas en soluciones digitales de alto impacto. Tu socio tecnológico de confianza.
            </p>

            {/* Socials */}
            <div className="flex gap-3">
              {socials.map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    aria-label={s.label}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300 group"
                    style={{
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.4)",
                      background: "transparent",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "#00AEEF";
                      (e.currentTarget as HTMLAnchorElement).style.color = "#00AEEF";
                      (e.currentTarget as HTMLAnchorElement).style.background = "rgba(0,174,239,0.08)";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "0 0 12px rgba(0,174,239,0.2)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLAnchorElement).style.borderColor = "rgba(255,255,255,0.08)";
                      (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.4)";
                      (e.currentTarget as HTMLAnchorElement).style.background = "transparent";
                      (e.currentTarget as HTMLAnchorElement).style.boxShadow = "none";
                    }}
                  >
                    <Icon size={15} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4
                className="mb-4"
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: "#00AEEF",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                }}
              >
                {category}
              </h4>
              <ul className="flex flex-col gap-3">
                {items.map((item) => (
                  <li key={item}>
                    <a
                      href="#"
                      className="transition-all duration-300 flex items-center gap-1.5 group"
                      style={{
                        color: "rgba(255,255,255,0.35)",
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: "0.85rem",
                        textDecoration: "none",
                      }}
                      onMouseEnter={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "#fff";
                        (e.currentTarget as HTMLAnchorElement).style.paddingLeft = "4px";
                      }}
                      onMouseLeave={(e) => {
                        (e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.35)";
                        (e.currentTarget as HTMLAnchorElement).style.paddingLeft = "0";
                      }}
                    >
                      <span
                        className="w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: "rgba(0,174,239,0.4)" }}
                      />
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6"
          style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.25)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.8rem",
            }}
          >
            © 2026 Kynd Tech. Todos los derechos reservados.{" "}
            <span style={{ color: "rgba(0,174,239,0.5)" }}>Hecho con ❤️ y código.</span>
          </p>

          {/* Back to top */}
          <button
            onClick={scrollTop}
            className="flex items-center gap-2 transition-all duration-300 group"
            style={{
              color: "rgba(255,255,255,0.3)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.75rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              background: "transparent",
              border: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "#00AEEF";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.3)";
            }}
          >
            Volver arriba
            <div
              className="w-7 h-7 rounded flex items-center justify-center transition-all duration-300"
              style={{ border: "1px solid rgba(255,255,255,0.1)" }}
            >
              <ArrowUp size={13} />
            </div>
          </button>
        </div>
      </div>
    </footer>
  );
}
