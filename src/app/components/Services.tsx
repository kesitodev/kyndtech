import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Globe,
  ShoppingCart,
  Bot,
  Code2,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Globe,
    title: "Desarrollo Web",
    subtitle: "Landing pages & Web Apps",
    description:
      "Creamos sitios web y aplicaciones web de alto rendimiento con tecnologías modernas, SEO optimizado y máxima velocidad de carga.",
    features: ["React / Next.js", "SEO Avanzado", "Diseño Responsive", "Alta Performance"],
    color: "#00AEEF",
    gradient: "linear-gradient(135deg, rgba(0,174,239,0.15), rgba(0,174,239,0.02))",
    borderColor: "rgba(0,174,239,0.25)",
    glowColor: "rgba(0,174,239,0.3)",
  },
  {
    icon: ShoppingCart,
    title: "Tiendas Online",
    subtitle: "E-commerce & Marketplaces",
    description:
      "Desarrollamos tiendas online completas con pasarelas de pago integradas, gestión de inventario, panel de administración y experiencia de compra optimizada para maximizar conversiones.",
    features: ["WooCommerce / Shopify", "Pasarelas de Pago", "Panel Admin", "Gestión de Stock"],
    color: "#00FF9C",
    gradient: "linear-gradient(135deg, rgba(0,255,156,0.12), rgba(0,255,156,0.02))",
    borderColor: "rgba(0,255,156,0.25)",
    glowColor: "rgba(0,255,156,0.3)",
  },
  {
    icon: Bot,
    title: "Automatización",
    subtitle: "Procesos & Workflows",
    description:
      "Automatizamos procesos repetitivos de tu negocio mediante bots, integraciones API y flujos de trabajo inteligentes que reducen costos operativos y eliminan errores humanos.",
    features: ["Bots & Scrapers", "Integración de APIs", "Workflows N8N/Zapier", "IA Integrada"],
    color: "#00AEEF",
    gradient: "linear-gradient(135deg, rgba(0,174,239,0.15), rgba(0,174,239,0.02))",
    borderColor: "rgba(0,174,239,0.25)",
    glowColor: "rgba(0,174,239,0.3)",
  },
  {
    icon: Code2,
    title: "Software a Medida",
    subtitle: "Soluciones Empresariales",
    description:
      "Diseñamos y desarrollamos software personalizado según las necesidades específicas de tu empresa: CRMs, ERPs, dashboards analíticos, aplicaciones móviles y sistemas de gestión.",
    features: ["CRM / ERP Custom", "Apps Móviles", "Dashboards Analytics", "APIs REST / GraphQL"],
    color: "#00FF9C",
    gradient: "linear-gradient(135deg, rgba(0,255,156,0.12), rgba(0,255,156,0.02))",
    borderColor: "rgba(0,255,156,0.25)",
    glowColor: "rgba(0,255,156,0.3)",
  },
];

function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = service.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: "easeOut" }}
      className="tech-card corner-accent relative rounded-xl p-7 group cursor-default"
      style={{ background: service.gradient, border: `1px solid ${service.borderColor}` }}
    >
      {/* Icon */}
      <div
        className="w-12 h-12 rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
        style={{
          background: `rgba(${service.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.1)`,
          border: `1px solid ${service.borderColor}`,
        }}
      >
        <Icon size={22} style={{ color: service.color }} />
      </div>

      {/* Badge */}
      <span
        className="inline-block px-2 py-1 rounded text-xs mb-3 tracking-wider uppercase"
        style={{
          background: `rgba(${service.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.08)`,
          color: service.color,
          fontFamily: "'Space Grotesk', sans-serif",
          border: `1px solid ${service.borderColor}`,
          fontSize: "0.65rem",
          letterSpacing: "0.12em",
        }}
      >
        {service.subtitle}
      </span>

      {/* Title */}
      <h3
        className="mb-3 transition-all duration-300"
        style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: "1.15rem",
          fontWeight: 700,
          color: "#ffffff",
          letterSpacing: "0.02em",
        }}
      >
        {service.title}
      </h3>

      {/* Description */}
      <p
        className="mb-5 leading-relaxed"
        style={{
          color: "rgba(255,255,255,0.55)",
          fontFamily: "'Space Grotesk', sans-serif",
          fontSize: "0.9rem",
          lineHeight: 1.7,
        }}
      >
        {service.description}
      </p>

      {/* Features */}
      <ul className="flex flex-col gap-2 mb-6">
        {service.features.map((feat) => (
          <li
            key={feat}
            className="flex items-center gap-2"
            style={{
              color: "rgba(255,255,255,0.65)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "0.82rem",
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: service.color, boxShadow: `0 0 6px ${service.color}` }}
            />
            {feat}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        className="flex items-center gap-2 text-sm group/btn transition-all duration-300"
        style={{ color: service.color, fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600 }}
      >
        Saber más
        <ArrowRight
          size={15}
          className="group-hover/btn:translate-x-1 transition-transform duration-300"
        />
      </button>

      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 pointer-events-none"
        style={{ boxShadow: `0 0 40px ${service.glowColor}` }}
      />
    </motion.div>
  );
}

export function Services() {
  const titleRef = useRef(null);
  const titleInView = useInView(titleRef, { once: true });

  return (
    <section
      id="services"
      className="relative py-28 overflow-hidden"
      style={{ background: "#000" }}
    >
      {/* Background accent */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg, transparent, #00AEEF, transparent)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div ref={titleRef} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs tracking-widest uppercase"
            style={{
              border: "1px solid rgba(0,174,239,0.3)",
              color: "#00AEEF",
              background: "rgba(0,174,239,0.05)",
              fontFamily: "'Space Grotesk', sans-serif",
              letterSpacing: "0.15em",
            }}
          >
            Nuestros Servicios
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: "clamp(1.8rem, 4vw, 3rem)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.01em",
              marginBottom: "1rem",
            }}
          >
            Soluciones que{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #00FF9C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              impulsan
            </span>{" "}
            tu negocio
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-2xl mx-auto"
            style={{
              color: "rgba(255,255,255,0.45)",
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "1rem",
              lineHeight: 1.8,
            }}
          >
            Ofrecemos un stack completo de servicios tecnológicos diseñados para escalar
            y adaptarse a las necesidades de tu empresa.
          </motion.p>
        </div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>

      {/* Background decorative grid */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-30" />
    </section>
  );
}
