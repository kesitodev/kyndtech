import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Target, Cpu, Users, TrendingUp } from "lucide-react";

const values = [
  {
    icon: Cpu,
    title: "Tecnología de Punta",
    desc: "Usamos las últimas herramientas y frameworks del mercado para entregar soluciones de vanguardia.",
    color: "#00AEEF",
  },
  {
    icon: Target,
    title: "Enfoque en Resultados",
    desc: "Cada proyecto está orientado a generar impacto real y medible en tu negocio.",
    color: "#00FF9C",
  },
  {
    icon: Users,
    title: "Equipo Especializado",
    desc: "Desarrolladores, diseñadores y estrategas digitales trabajando juntos por tu éxito.",
    color: "#00AEEF",
  },
  {
    icon: TrendingUp,
    title: "Escalabilidad",
    desc: "Construimos sistemas que crecen junto a tu empresa sin comprometer el rendimiento.",
    color: "#00FF9C",
  },
];

export function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="relative py-28 overflow-hidden"
      style={{ background: "#030303" }}
    >
      {/* Top divider */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image & visual */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative"
          >
            {/* Main image */}
            <div
              className="relative rounded-2xl overflow-hidden"
              style={{ border: "1px solid rgba(0,174,239,0.2)" }}
            >
              <img
                src="https://images.unsplash.com/photo-1632835221568-8f6e715f7c54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwc3RhcnR1cCUyMHRlYW0lMjBpbm5vdmF0aW9uJTIwY29sbGFib3JhdGlvbnxlbnwxfHx8fDE3NzUzMzE4NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipo Kynd Tech"
                className="w-full object-cover"
                style={{ height: "420px", filter: "brightness(0.7) saturate(0.8)" }}
              />

              {/* Color overlay */}
              <div
                className="absolute inset-0"
                style={{
                  background: "linear-gradient(135deg, rgba(0,174,239,0.15) 0%, rgba(0,0,0,0.4) 100%)",
                }}
              />

              {/* Corner accents */}
              <div
                className="absolute top-4 left-4 w-10 h-10"
                style={{ borderTop: "2px solid #00AEEF", borderLeft: "2px solid #00AEEF" }}
              />
              <div
                className="absolute bottom-4 right-4 w-10 h-10"
                style={{ borderBottom: "2px solid #00FF9C", borderRight: "2px solid #00FF9C" }}
              />

              {/* Badge overlay */}
              <div
                className="absolute bottom-6 left-6 px-4 py-3 rounded-lg"
                style={{
                  background: "rgba(0,0,0,0.85)",
                  border: "1px solid rgba(0,174,239,0.3)",
                  backdropFilter: "blur(12px)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Orbitron', monospace",
                    fontSize: "1.4rem",
                    fontWeight: 700,
                    color: "#00AEEF",
                  }}
                >
                  2020
                </div>
                <div
                  style={{
                    color: "rgba(255,255,255,0.5)",
                    fontSize: "0.75rem",
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                >
                  Fundada
                </div>
              </div>
            </div>

            {/* Floating stats card */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 px-5 py-4 rounded-xl hidden lg:block"
              style={{
                background: "rgba(0,0,0,0.9)",
                border: "1px solid rgba(0,255,156,0.25)",
                backdropFilter: "blur(12px)",
                boxShadow: "0 0 30px rgba(0,255,156,0.1)",
              }}
            >
              <div
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  color: "#00FF9C",
                  textShadow: "0 0 15px rgba(0,255,156,0.6)",
                }}
              >
                50+
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "0.7rem",
                  fontFamily: "'Space Grotesk', sans-serif",
                  letterSpacing: "0.1em",
                }}
              >
                PROYECTOS ENTREGADOS
              </div>
            </motion.div>
          </motion.div>

          {/* Right — Text content */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <span
              className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase"
              style={{
                border: "1px solid rgba(0,255,156,0.3)",
                color: "#00FF9C",
                background: "rgba(0,255,156,0.05)",
                fontFamily: "'Space Grotesk', sans-serif",
                letterSpacing: "0.15em",
              }}
            >
              Sobre Nosotros
            </span>

            <h2
              className="mb-6"
              style={{
                fontFamily: "'Orbitron', monospace",
                fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
                fontWeight: 800,
                color: "#fff",
                lineHeight: 1.2,
                letterSpacing: "-0.01em",
              }}
            >
              Construimos el{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #00AEEF, #00FF9C)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                futuro digital
              </span>{" "}
              de tu empresa
            </h2>

            <p
              className="mb-6 leading-relaxed"
              style={{
                color: "rgba(255,255,255,0.55)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "1rem",
                lineHeight: 1.8,
              }}
            >
              En <strong style={{ color: "#00AEEF" }}>Kynd Tech</strong> somos un equipo de
              desarrolladores apasionados por la tecnología y la innovación. Nació con la misión
              de transformar la manera en que las empresas adoptan soluciones digitales.
            </p>

            <p
              className="mb-8 leading-relaxed"
              style={{
                color: "rgba(255,255,255,0.45)",
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.95rem",
                lineHeight: 1.8,
              }}
            >
              Nos diferenciamos por combinar un enfoque técnico de alto nivel con un
              entendimiento profundo del negocio del cliente. No desarrollamos código; 
              construimos soluciones que generan valor real.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((val, i) => {
                const Icon = val.icon;
                return (
                  <motion.div
                    key={val.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
                    className="flex items-start gap-3 p-4 rounded-lg transition-all duration-300 group cursor-default"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div
                      className="w-9 h-9 rounded flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{
                        background: `rgba(${val.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.1)`,
                        border: `1px solid rgba(${val.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.2)`,
                      }}
                    >
                      <Icon size={16} style={{ color: val.color }} />
                    </div>
                    <div>
                      <div
                        className="mb-1"
                        style={{
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontWeight: 600,
                          color: "#fff",
                          fontSize: "0.85rem",
                        }}
                      >
                        {val.title}
                      </div>
                      <div
                        style={{
                          color: "rgba(255,255,255,0.4)",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "0.78rem",
                          lineHeight: 1.6,
                        }}
                      >
                        {val.desc}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}