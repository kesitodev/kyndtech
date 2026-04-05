import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { ExternalLink, Github } from "lucide-react";

const categories = ["Todos", "Web App", "E-Commerce", "Automatización", "Software"];

const projects = [
  {
    id: 1,
    title: "NeuroShop Platform",
    category: "E-Commerce",
    description: "Tienda online de alto tráfico con más de 10,000 productos, IA de recomendaciones y pasarelas de pago múltiples. Incrementó ventas en un 340%.",
    image: "https://images.unsplash.com/photo-1763872038252-e6c4e0a11067?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY29tbWVyY2UlMjBkaWdpdGFsJTIwc3RvcmUlMjB0ZWNobm9sb2d5fGVufDF8fHx8MTc3NTMzMTg0Mnww&ixlib=rb-4.1.0&q=80&w=800",
    tags: ["Next.js", "Stripe", "PostgreSQL"],
    color: "#00FF9C",
    stats: "+340% ventas",
  },
  {
    id: 2,
    title: "DataFlow Analytics",
    category: "Software",
    description: "Dashboard analítico en tiempo real para empresa de logística. Procesa más de 1M de registros diarios con visualizaciones interactivas y alertas automáticas.",
    image: "https://images.unsplash.com/photo-1762279389083-abf71f22d338?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwbmV0d29yayUyMGRhdGElMjB2aXN1YWxpemF0aW9ufGVufDF8fHx8MTc3NTMzMTg0Nnww&ixlib=rb-4.1.0&q=80&w=800",
    tags: ["React", "Node.js", "InfluxDB"],
    color: "#00AEEF",
    stats: "1M+ registros/día",
  },
  {
    id: 3,
    title: "AutoProcess Bot Suite",
    category: "Automatización",
    description: "Suite de bots para automatización de procesos empresariales: facturación, CRM, reportes y notificaciones. Ahorra 40+ horas semanales al equipo.",
    image: "https://images.unsplash.com/photo-1764664281859-c5bd20adfbb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGF1dG9tYXRpb24lMjB3b3JrZmxvdyUyMGRpZ2l0YWx8ZW58MXx8fHwxNzc1MzMxODQyfDA&ixlib=rb-4.1.0&q=80&w=800",
    tags: ["Python", "N8N", "OpenAI"],
    color: "#00FF9C",
    stats: "40h/sem ahorradas",
  },
  {
    id: 4,
    title: "TechCorp Web App",
    category: "Web App",
    description: "Plataforma SaaS para gestión de recursos humanos con módulos de nómina, asistencia, desempeño y comunicación interna. Más de 500 usuarios activos.",
    image: "https://images.unsplash.com/photo-1767817099805-d79e31fb968c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMGNvZGUlMjBkYXJrJTIwc2NyZWVufGVufDF8fHx8MTc3NTI2NzcxMnww&ixlib=rb-4.1.0&q=80&w=800",
    tags: ["React", "TypeScript", "Supabase"],
    color: "#00AEEF",
    stats: "500+ usuarios",
  },
  {
    id: 5,
    title: "MedConnect CRM",
    category: "Software",
    description: "CRM personalizado para clínica médica: gestión de pacientes, citas, historial clínico y facturación electrónica integrada con el sistema tributario.",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBzb2Z0d2FyZSUyMGRldmVsb3BtZW50JTIwdGVhbSUyMG1vZGVybiUyMG9mZmljZXxlbnwxfHx8fDE3NzUzMzE4NDZ8MA&ixlib=rb-4.1.0&q=80&w=800",
    tags: ["Vue.js", "Laravel", "MySQL"],
    color: "#00FF9C",
    stats: "3x más eficiencia",
  },
  {
    id: 6,
    title: "CryptoTrack Dashboard",
    category: "Web App",
    description: "Dashboard de seguimiento de activos cripto con alertas en tiempo real, análisis técnico integrado y conexión a múltiples exchanges vía API.",
    image: "https://images.unsplash.com/photo-1720962158789-9389a4f399da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMGRhcmslMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzc1MzMxODM4fDA&ixlib=rb-4.1.0&q=80&w=800",
    tags: ["React", "WebSockets", "Chart.js"],
    color: "#00AEEF",
    stats: "Real-time data",
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
      className="relative rounded-xl overflow-hidden group cursor-pointer"
      style={{
        border: `1px solid rgba(255,255,255,0.07)`,
        background: "#0a0a0a",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700"
          style={{
            transform: hovered ? "scale(1.08)" : "scale(1)",
            filter: "brightness(0.5) saturate(0.7)",
          }}
        />
        {/* Overlay */}
        <div
          className="absolute inset-0 transition-opacity duration-400"
          style={{
            background: `linear-gradient(135deg, rgba(${project.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.2) 0%, rgba(0,0,0,0.6) 100%)`,
            opacity: hovered ? 1 : 0.6,
          }}
        />

        {/* Stats badge */}
        <div
          className="absolute top-4 right-4 px-3 py-1 rounded-full text-xs"
          style={{
            background: "rgba(0,0,0,0.8)",
            border: `1px solid ${project.color}`,
            color: project.color,
            fontFamily: "'Space Grotesk', sans-serif",
            fontWeight: 600,
            letterSpacing: "0.05em",
            backdropFilter: "blur(8px)",
          }}
        >
          {project.stats}
        </div>

        {/* Category */}
        <div
          className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs"
          style={{
            background: "rgba(0,0,0,0.75)",
            border: "1px solid rgba(255,255,255,0.1)",
            color: "rgba(255,255,255,0.6)",
            fontFamily: "'Space Grotesk', sans-serif",
            backdropFilter: "blur(8px)",
          }}
        >
          {project.category}
        </div>

        {/* Action buttons on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute inset-0 flex items-center justify-center gap-3"
            >
              <button
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all duration-300"
                style={{
                  background: project.color,
                  color: "#000",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                }}
              >
                <ExternalLink size={14} />
                Ver Proyecto
              </button>
              <button
                className="p-2 rounded-lg transition-all duration-300"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  color: "#fff",
                  border: "1px solid rgba(255,255,255,0.2)",
                  backdropFilter: "blur(8px)",
                }}
              >
                <Github size={16} />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-5">
        <h3
          className="mb-2 transition-colors duration-300"
          style={{
            fontFamily: "'Orbitron', monospace",
            fontSize: "1rem",
            fontWeight: 700,
            color: hovered ? project.color : "#fff",
            letterSpacing: "0.02em",
          }}
        >
          {project.title}
        </h3>

        <p
          className="mb-4 line-clamp-2"
          style={{
            color: "rgba(255,255,255,0.45)",
            fontFamily: "'Space Grotesk', sans-serif",
            fontSize: "0.83rem",
            lineHeight: 1.6,
          }}
        >
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 rounded text-xs"
              style={{
                background: `rgba(${project.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.08)`,
                border: `1px solid rgba(${project.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.2)`,
                color: project.color,
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "0.7rem",
                letterSpacing: "0.05em",
              }}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom border glow on hover */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px transition-opacity duration-400"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.color}, transparent)`,
          opacity: hovered ? 1 : 0,
        }}
      />
    </motion.div>
  );
}

export function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  const filtered =
    activeCategory === "Todos"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative py-28 overflow-hidden"
      style={{ background: "#000" }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div ref={titleRef} className="text-center mb-12">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase"
            style={{
              border: "1px solid rgba(0,255,156,0.3)",
              color: "#00FF9C",
              background: "rgba(0,255,156,0.05)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "0.15em",
            }}
          >
            Portafolio
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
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
            Proyectos que{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #00FF9C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              hablan por sí solos
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="max-w-xl mx-auto mb-8"
            style={{
              color: "rgba(255,255,255,0.4)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.95rem",
            }}
          >
            Cada proyecto es una historia de transformación digital. Aquí algunos de nuestros trabajos más destacados.
          </motion.p>

          {/* Category filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className="px-4 py-2 rounded-full text-sm transition-all duration-300"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.8rem",
                  letterSpacing: "0.05em",
                  background:
                    activeCategory === cat
                      ? "linear-gradient(135deg, #00AEEF, #00FF9C)"
                      : "transparent",
                  color: activeCategory === cat ? "#000" : "rgba(255,255,255,0.5)",
                  border:
                    activeCategory === cat
                      ? "1px solid transparent"
                      : "1px solid rgba(255,255,255,0.12)",
                  fontWeight: activeCategory === cat ? 700 : 400,
                  boxShadow:
                    activeCategory === cat ? "0 0 15px rgba(0,174,239,0.3)" : "none",
                }}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative grid */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-20" />
    </section>
  );
}
