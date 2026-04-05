import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";

const PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 2 + 1,
  duration: Math.random() * 6 + 4,
  delay: Math.random() * 4,
  color: Math.random() > 0.5 ? "#00AEEF" : "#00FF9C",
  opacity: Math.random() * 0.5 + 0.2,
}));

const words = ["Innovación", "Tecnología", "Futuro", "Precisión"];

export function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [typing, setTyping] = useState(true);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const word = words[wordIndex];
    if (typing) {
      if (displayed.length < word.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(word.slice(0, displayed.length + 1));
        }, 80);
      } else {
        timeoutRef.current = setTimeout(() => setTyping(false), 1800);
      }
    } else {
      if (displayed.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayed(displayed.slice(0, -1));
        }, 40);
      } else {
        setWordIndex((i) => (i + 1) % words.length);
        setTyping(true);
      }
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [displayed, typing, wordIndex]);

  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden tech-grid"
      style={{ background: "#000000" }}
    >
      {/* Radial glow blobs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,174,239,0.12) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(0,255,156,0.1) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -20, 0],
            opacity: [p.opacity, p.opacity * 0.3, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Circuit lines decoration */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ opacity: 0.08 }}
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Horizontal lines */}
        <line x1="0" y1="30%" x2="30%" y2="30%" stroke="#00AEEF" strokeWidth="1" />
        <line x1="70%" y1="30%" x2="100%" y2="30%" stroke="#00AEEF" strokeWidth="1" />
        <line x1="0" y1="70%" x2="25%" y2="70%" stroke="#00FF9C" strokeWidth="1" />
        <line x1="75%" y1="70%" x2="100%" y2="70%" stroke="#00FF9C" strokeWidth="1" />
        {/* Vertical lines */}
        <line x1="15%" y1="0" x2="15%" y2="25%" stroke="#00AEEF" strokeWidth="1" />
        <line x1="15%" y1="75%" x2="15%" y2="100%" stroke="#00AEEF" strokeWidth="1" />
        <line x1="85%" y1="0" x2="85%" y2="25%" stroke="#00FF9C" strokeWidth="1" />
        <line x1="85%" y1="75%" x2="85%" y2="100%" stroke="#00FF9C" strokeWidth="1" />
        {/* Corner nodes */}
        <circle cx="15%" cy="30%" r="3" fill="#00AEEF" />
        <circle cx="85%" cy="30%" r="3" fill="#00AEEF" />
        <circle cx="15%" cy="70%" r="3" fill="#00FF9C" />
        <circle cx="85%" cy="70%" r="3" fill="#00FF9C" />
        {/* Extra decorative elements */}
        <rect x="10%" y="28%" width="10" height="10" fill="none" stroke="#00AEEF" strokeWidth="1" transform="rotate(45, calc(10% + 5px), calc(28% + 5px))" />
        <rect x="85%" y="68%" width="10" height="10" fill="none" stroke="#00FF9C" strokeWidth="1" transform="rotate(45)" />
      </svg>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
          style={{
            border: "1px solid rgba(0,174,239,0.3)",
            background: "rgba(0,174,239,0.06)",
            color: "#00AEEF",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.75rem",
            letterSpacing: "0.15em",
          }}
        >
          <span
            className="w-2 h-2 rounded-full animate-pulse"
            style={{ background: "#00FF9C", boxShadow: "0 0 8px #00FF9C" }}
          />
          SOLUCIONES TECNOLÓGICAS DE VANGUARDIA
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: "clamp(3rem, 10vw, 7rem)",
            fontWeight: 900,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
          }}
        >
          <span
            className="shimmer-text"
            style={{
              background: "linear-gradient(135deg, #ffffff 0%, #00AEEF 50%, #00FF9C 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            KYND TECH
          </span>
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex items-center justify-center gap-2 mb-6"
          style={{
            fontSize: "clamp(1.2rem, 3vw, 2rem)",
            fontFamily: "'Space Grotesk', sans-serif",
            color: "rgba(255,255,255,0.85)",
            fontWeight: 300,
            letterSpacing: "0.04em",
            minHeight: "2.5rem",
          }}
        >
          <span>Construimos el</span>
          <span
            style={{
              color: "#00FF9C",
              fontWeight: 600,
              textShadow: "0 0 15px rgba(0,255,156,0.6)",
              minWidth: "180px",
              textAlign: "left",
            }}
          >
            {displayed}
            <span className="animate-blink" style={{ color: "#00AEEF" }}>|</span>
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="max-w-2xl mx-auto mb-10"
          style={{
            color: "rgba(255,255,255,0.5)",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "clamp(0.95rem, 2vw, 1.1rem)",
            lineHeight: 1.8,
          }}
        >
          Transformamos ideas en soluciones digitales de alto impacto. Desarrollamos software,
          tiendas online y sistemas de automatización que impulsan el crecimiento de tu negocio.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={scrollToContact}
            className="group flex items-center gap-2 px-8 py-4 rounded transition-all duration-300"
            style={{
              background: "linear-gradient(135deg, #00AEEF, #0080b0)",
              color: "#000",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              letterSpacing: "0.08em",
              fontSize: "0.9rem",
              boxShadow: "0 0 20px rgba(0,174,239,0.4), 0 0 40px rgba(0,174,239,0.1)",
              border: "none",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 30px rgba(0,174,239,0.7), 0 0 60px rgba(0,174,239,0.2)";
              (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                "0 0 20px rgba(0,174,239,0.4), 0 0 40px rgba(0,174,239,0.1)";
              (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
            }}
          >
            INICIAR PROYECTO
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={scrollToServices}
            className="btn-secondary group flex items-center gap-2 px-8 py-4 rounded"
            style={{
              border: "1px solid rgba(0,255,156,0.4)",
              color: "#00FF9C",
              background: "transparent",
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              letterSpacing: "0.08em",
              fontSize: "0.9rem",
            }}
          >
            VER SERVICIOS
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.4 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-16"
        >
          {[
            { value: "50+", label: "Proyectos" },
            { value: "100%", label: "Satisfacción" },
            { value: "5★", label: "Valoración" },
            { value: "24/7", label: "Soporte" },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center">
              <span
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: "1.6rem",
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #00AEEF, #00FF9C)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </span>
              <span
                style={{
                  color: "rgba(255,255,255,0.4)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
        style={{ color: "rgba(255,255,255,0.3)" }}
      >
        <span
          style={{
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            fontFamily: "'Space Grotesk', sans-serif",
          }}
        >
          SCROLL
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  );
}
