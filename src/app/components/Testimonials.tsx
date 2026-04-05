import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Carlos Mendoza",
    role: "CEO",
    company: "Retail Solutions S.A.",
    avatar: "CM",
    content:
      "Kynd Tech transformó completamente nuestra operación digital. La tienda que desarrollaron aumentó nuestras ventas online en un 340% en solo 6 meses. El equipo es excepcional, profesional y siempre disponible.",
    rating: 5,
    color: "#00AEEF",
    metric: "+340% ventas",
  },
  {
    id: 2,
    name: "Ana Rodríguez",
    role: "Directora de Operaciones",
    company: "LogiTech Corp",
    avatar: "AR",
    content:
      "El dashboard analítico que nos desarrollaron procesa millones de datos en tiempo real. La visibilidad que nos dio sobre nuestras operaciones es increíble. No podría imaginar volver a trabajar sin él.",
    rating: 5,
    color: "#00FF9C",
    metric: "1M+ datos/día",
  },
  {
    id: 3,
    name: "Miguel Torres",
    role: "Fundador",
    company: "HealthConnect",
    avatar: "MT",
    content:
      "El CRM médico que desarrollaron para nuestra clínica es exactamente lo que necesitábamos. Ahorramos 3 horas diarias en procesos administrativos y nuestros pacientes están mucho más satisfechos.",
    rating: 5,
    color: "#00AEEF",
    metric: "3h/día ahorradas",
  },
  {
    id: 4,
    name: "Laura Vásquez",
    role: "Gerente de Marketing",
    company: "BrandForce Agency",
    avatar: "LV",
    content:
      "La automatización de nuestros procesos de marketing fue un game changer. Los bots que desarrolló Kynd Tech nos ahorran 40 horas semanales y eliminaron errores humanos al 100%.",
    rating: 5,
    color: "#00FF9C",
    metric: "40h/sem ahorradas",
  },
  {
    id: 5,
    name: "David Morales",
    role: "CTO",
    company: "FinTech Ventures",
    avatar: "DM",
    content:
      "El nivel técnico del equipo de Kynd Tech es sobresaliente. Construyeron nuestra plataforma SaaS desde cero con una arquitectura impecable. Escalamos de 0 a 500 usuarios en 3 meses sin ningún inconveniente.",
    rating: 5,
    color: "#00AEEF",
    metric: "0→500 usuarios",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const prev = () => setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((c) => (c + 1) % testimonials.length);

  const visibleIndices = [
    (current - 1 + testimonials.length) % testimonials.length,
    current,
    (current + 1) % testimonials.length,
  ];

  return (
    <section
      id="testimonials"
      className="relative py-28 overflow-hidden"
      style={{ background: "#030303" }}
    >
      {/* Top/bottom dividers */}
      <div className="section-divider absolute top-0 left-0 right-0" />

      <div className="max-w-7xl mx-auto px-6" ref={ref}>
        {/* Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase"
            style={{
              border: "1px solid rgba(0,174,239,0.3)",
              color: "#00AEEF",
              background: "rgba(0,174,239,0.05)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "0.15em",
            }}
          >
            Testimonios
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1 }}
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "#fff",
              marginBottom: "1rem",
              letterSpacing: "-0.01em",
            }}
          >
            Lo que dicen nuestros{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #00FF9C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              clientes
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            style={{
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.95rem",
            }}
          >
            Resultados reales de empresas que confiaron en nosotros.
          </motion.p>
        </div>

        {/* Testimonials slider */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
        >
          {/* Desktop: 3 visible */}
          <div className="hidden lg:grid grid-cols-3 gap-6 mb-8">
            {visibleIndices.map((idx, pos) => {
              const t = testimonials[idx];
              const isCenter = pos === 1;
              return (
                <motion.div
                  key={t.id + "-" + current}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: isCenter ? 1.03 : 0.97 }}
                  transition={{ duration: 0.5 }}
                  className="tech-card rounded-xl p-6 relative"
                  style={{
                    border: isCenter
                      ? `1px solid rgba(${t.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.3)`
                      : "1px solid rgba(255,255,255,0.06)",
                    background: isCenter ? "rgba(15,15,15,0.9)" : "rgba(8,8,8,0.6)",
                    boxShadow: isCenter
                      ? `0 0 40px rgba(${t.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.1)`
                      : "none",
                  }}
                >
                  <TestimonialContent testimonial={t} />
                </motion.div>
              );
            })}
          </div>

          {/* Mobile: 1 visible */}
          <div className="lg:hidden mb-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.4 }}
                className="tech-card rounded-xl p-6"
                style={{
                  border: `1px solid rgba(${testimonials[current].color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.25)`,
                  background: "rgba(15,15,15,0.9)",
                }}
              >
                <TestimonialContent testimonial={testimonials[current]} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.5)",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#00AEEF";
                (e.currentTarget as HTMLButtonElement).style.color = "#00AEEF";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)";
              }}
            >
              <ChevronLeft size={16} />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="rounded-full transition-all duration-300"
                  style={{
                    width: i === current ? "24px" : "8px",
                    height: "8px",
                    background: i === current
                      ? "linear-gradient(90deg, #00AEEF, #00FF9C)"
                      : "rgba(255,255,255,0.15)",
                  }}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                border: "1px solid rgba(255,255,255,0.1)",
                color: "rgba(255,255,255,0.5)",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "#00AEEF";
                (e.currentTarget as HTMLButtonElement).style.color = "#00AEEF";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLButtonElement).style.borderColor = "rgba(255,255,255,0.1)";
                (e.currentTarget as HTMLButtonElement).style.color = "rgba(255,255,255,0.5)";
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </motion.div>
      </div>

      <div className="section-divider absolute bottom-0 left-0 right-0" />
    </section>
  );
}

function TestimonialContent({ testimonial: t }: { testimonial: typeof testimonials[0] }) {
  return (
    <>
      {/* Quote icon */}
      <Quote
        size={28}
        style={{ color: t.color, opacity: 0.5, marginBottom: "1rem" }}
      />

      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: t.rating }).map((_, i) => (
          <Star
            key={i}
            size={14}
            style={{ color: "#FFD700", fill: "#FFD700" }}
          />
        ))}
      </div>

      {/* Content */}
      <p
        className="mb-5 leading-relaxed"
        style={{
          color: "rgba(255,255,255,0.7)",
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.9rem",
          lineHeight: 1.75,
          fontStyle: "italic",
        }}
      >
        "{t.content}"
      </p>

      {/* Metric badge */}
      <div
        className="inline-block px-3 py-1 rounded-full text-xs mb-5"
        style={{
          background: `rgba(${t.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.1)`,
          border: `1px solid rgba(${t.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.25)`,
          color: t.color,
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 600,
          letterSpacing: "0.05em",
        }}
      >
        {t.metric}
      </div>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-sm flex-shrink-0"
          style={{
            background: `linear-gradient(135deg, ${t.color}, rgba(0,0,0,0.5))`,
            color: "#000",
            fontFamily: "'Orbitron', monospace",
            fontWeight: 700,
            fontSize: "0.7rem",
          }}
        >
          {t.avatar}
        </div>
        <div>
          <div
            style={{
              color: "#fff",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: "0.9rem",
            }}
          >
            {t.name}
          </div>
          <div
            style={{
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.75rem",
            }}
          >
            {t.role} · {t.company}
          </div>
        </div>
      </div>
    </>
  );
}
