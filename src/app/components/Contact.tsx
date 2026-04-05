import { useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Mail, MessageSquare, Send, Phone, MapPin, CheckCircle, ArrowRight } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "hola@kyndtech.com",
    color: "#00AEEF",
  },
  {
    icon: Phone,
    label: "Teléfono",
    value: "+1 (555) 123-4567",
    color: "#00FF9C",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: "Ciudad de México, MX",
    color: "#00AEEF",
  },
];

const services = [
  "Desarrollo Web",
  "Tienda Online",
  "Automatización",
  "Software a Medida",
  "Consultoría Tech",
  "Otro",
];

export function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    service: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1800));
    setSending(false);
    setSent(true);
  };

  return (
    <section
      id="contact"
      className="relative py-28 overflow-hidden"
      style={{ background: "#000" }}
    >
      {/* Background glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse, rgba(0,174,239,0.08) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
      />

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
            Contacto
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
            Hagamos{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00AEEF, #00FF9C)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              realidad
            </span>{" "}
            tu proyecto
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
            Cuéntanos tu idea y te respondemos en menos de 24 horas.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left sidebar — Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-6"
          >
            {/* Intro card */}
            <div
              className="p-6 rounded-xl"
              style={{
                background: "rgba(0,174,239,0.04)",
                border: "1px solid rgba(0,174,239,0.15)",
              }}
            >
              <MessageSquare size={28} style={{ color: "#00AEEF", marginBottom: "1rem" }} />
              <h3
                className="mb-3"
                style={{
                  fontFamily: "'Orbitron', monospace",
                  fontSize: "1.1rem",
                  fontWeight: 700,
                  color: "#fff",
                }}
              >
                ¿Tienes un proyecto en mente?
              </h3>
              <p
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.88rem",
                  lineHeight: 1.7,
                }}
              >
                Desde startups hasta grandes empresas, trabajamos contigo para
                entender tus objetivos y construir la solución perfecta.
              </p>
            </div>

            {/* Contact info */}
            <div className="flex flex-col gap-4">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                return (
                  <div
                    key={info.label}
                    className="flex items-center gap-4 p-4 rounded-xl transition-all duration-300 group cursor-pointer"
                    style={{
                      background: "rgba(255,255,255,0.02)",
                      border: "1px solid rgba(255,255,255,0.06)",
                    }}
                  >
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300 group-hover:scale-110"
                      style={{
                        background: `rgba(${info.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.1)`,
                        border: `1px solid rgba(${info.color === "#00AEEF" ? "0,174,239" : "0,255,156"}, 0.2)`,
                      }}
                    >
                      <Icon size={16} style={{ color: info.color }} />
                    </div>
                    <div>
                      <div
                        style={{
                          color: "rgba(255,255,255,0.35)",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "0.7rem",
                          letterSpacing: "0.1em",
                          textTransform: "uppercase",
                        }}
                      >
                        {info.label}
                      </div>
                      <div
                        style={{
                          color: "#fff",
                          fontFamily: "'Space Grotesk', sans-serif",
                          fontSize: "0.88rem",
                          fontWeight: 500,
                        }}
                      >
                        {info.value}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Response time badge */}
            <div
              className="flex items-center gap-3 px-4 py-3 rounded-xl"
              style={{
                background: "rgba(0,255,156,0.05)",
                border: "1px solid rgba(0,255,156,0.15)",
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full animate-pulse flex-shrink-0"
                style={{ background: "#00FF9C", boxShadow: "0 0 8px #00FF9C" }}
              />
              <span
                style={{
                  color: "rgba(255,255,255,0.6)",
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: "0.82rem",
                }}
              >
                Tiempo de respuesta:{" "}
                <strong style={{ color: "#00FF9C" }}>&lt; 24 horas</strong>
              </span>
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="lg:col-span-3"
          >
            <div
              className="p-8 rounded-2xl relative"
              style={{
                background: "rgba(10,10,10,0.8)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              {/* Corner accents */}
              <div
                className="absolute top-0 right-0 w-12 h-12"
                style={{ borderTop: "2px solid rgba(0,174,239,0.4)", borderRight: "2px solid rgba(0,174,239,0.4)" }}
              />
              <div
                className="absolute bottom-0 left-0 w-12 h-12"
                style={{ borderBottom: "2px solid rgba(0,255,156,0.4)", borderLeft: "2px solid rgba(0,255,156,0.4)" }}
              />

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <CheckCircle size={56} style={{ color: "#00FF9C", marginBottom: "1.5rem" }} />
                  <h3
                    className="mb-3"
                    style={{
                      fontFamily: "'Orbitron', monospace",
                      fontSize: "1.4rem",
                      fontWeight: 700,
                      color: "#fff",
                    }}
                  >
                    ¡Mensaje enviado!
                  </h3>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.5)",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: "0.95rem",
                    }}
                  >
                    Nos pondremos en contacto contigo en menos de 24 horas.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block mb-2 text-xs uppercase tracking-wider"
                        style={{
                          color: "rgba(255,255,255,0.4)",
                          fontFamily: "'Space Grotesk', sans-serif",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Nombre *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre completo"
                        className="tech-input w-full px-4 py-3 rounded-lg"
                      />
                    </div>
                    <div>
                      <label
                        className="block mb-2 text-xs uppercase tracking-wider"
                        style={{
                          color: "rgba(255,255,255,0.4)",
                          fontFamily: "'Space Grotesk', sans-serif",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="tu@email.com"
                        className="tech-input w-full px-4 py-3 rounded-lg"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        className="block mb-2 text-xs uppercase tracking-wider"
                        style={{
                          color: "rgba(255,255,255,0.4)",
                          fontFamily: "'Space Grotesk', sans-serif",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Empresa
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={form.company}
                        onChange={handleChange}
                        placeholder="Nombre de tu empresa"
                        className="tech-input w-full px-4 py-3 rounded-lg"
                      />
                    </div>
                    <div>
                      <label
                        className="block mb-2 text-xs uppercase tracking-wider"
                        style={{
                          color: "rgba(255,255,255,0.4)",
                          fontFamily: "'Space Grotesk', sans-serif",
                          letterSpacing: "0.1em",
                        }}
                      >
                        Servicio
                      </label>
                      <select
                        name="service"
                        value={form.service}
                        onChange={handleChange}
                        className="tech-input w-full px-4 py-3 rounded-lg"
                        style={{ appearance: "none" }}
                      >
                        <option value="" style={{ background: "#0a0a0a" }}>
                          Seleccionar...
                        </option>
                        {services.map((s) => (
                          <option key={s} value={s} style={{ background: "#0a0a0a" }}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      className="block mb-2 text-xs uppercase tracking-wider"
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        fontFamily: "'Space Grotesk', sans-serif",
                        letterSpacing: "0.1em",
                      }}
                    >
                      Mensaje *
                    </label>
                    <textarea
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      placeholder="Cuéntanos sobre tu proyecto, objetivos y cualquier detalle relevante..."
                      className="tech-input w-full px-4 py-3 rounded-lg resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sending}
                    className="w-full flex items-center justify-center gap-3 py-4 rounded-lg transition-all duration-300"
                    style={{
                      background: sending
                        ? "rgba(0,174,239,0.5)"
                        : "linear-gradient(135deg, #00AEEF, #0090d0)",
                      color: "#000",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      letterSpacing: "0.1em",
                      fontSize: "0.9rem",
                      textTransform: "uppercase",
                      boxShadow: sending
                        ? "none"
                        : "0 0 20px rgba(0,174,239,0.35), 0 0 40px rgba(0,174,239,0.1)",
                      cursor: sending ? "not-allowed" : "pointer",
                      border: "none",
                    }}
                    onMouseEnter={(e) => {
                      if (!sending) {
                        (e.currentTarget as HTMLButtonElement).style.boxShadow =
                          "0 0 30px rgba(0,174,239,0.6), 0 0 60px rgba(0,174,239,0.2)";
                        (e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.boxShadow =
                        "0 0 20px rgba(0,174,239,0.35), 0 0 40px rgba(0,174,239,0.1)";
                      (e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)";
                    }}
                  >
                    {sending ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-5 h-5 border-2 border-black border-t-transparent rounded-full"
                        />
                        Enviando...
                      </>
                    ) : (
                      <>
                        <Send size={18} />
                        Enviar Mensaje
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Tech grid background */}
      <div className="absolute inset-0 tech-grid pointer-events-none opacity-20" />
    </section>
  );
}
