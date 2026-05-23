"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Simplified Germany SVG map with major states
const states = [
  { id: "BY", name: "Bavaria", d: "M 280 280 L 340 260 L 360 320 L 320 380 L 260 360 Z", uni: "TU Munich, LMU" },
  { id: "BW", name: "Baden-Württemberg", d: "M 200 260 L 260 240 L 280 280 L 260 360 L 200 340 Z", uni: "Heidelberg, Stuttgart" },
  { id: "NW", name: "NRW", d: "M 140 160 L 220 140 L 240 200 L 200 240 L 140 220 Z", uni: "RWTH Aachen, Cologne" },
  { id: "BE", name: "Berlin", d: "M 310 160 L 330 155 L 335 175 L 315 180 Z", uni: "FU Berlin, TU Berlin, HU Berlin" },
  { id: "HH", name: "Hamburg", d: "M 220 80 L 250 70 L 260 95 L 230 100 Z", uni: "Uni Hamburg" },
  { id: "HE", name: "Hesse", d: "M 200 220 L 260 200 L 270 250 L 220 270 L 190 250 Z", uni: "Goethe University Frankfurt" },
  { id: "SN", name: "Saxony", d: "M 300 220 L 360 210 L 370 260 L 310 270 L 290 250 Z", uni: "TU Dresden" },
  { id: "RP", name: "Rhineland-Palatinate", d: "M 150 230 L 200 220 L 200 270 L 160 280 L 140 260 Z", uni: "Uni Mainz" },
];

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [form, setForm] = useState({ name: "", email: "", phone: "", course: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-16 sm:py-24 bg-bg">
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="mb-16">
          <motion.p
            className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            Get In Touch
          </motion.p>
          <motion.h2
            className="font-clash font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-dust-grey"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            Start Your<br /><span className="text-gradient">Germany Journey.</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Form */}
          <motion.div
            className="glass rounded-sm p-8"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-4"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  {[
                    { name: "name", placeholder: "Your Name", type: "text" },
                    { name: "email", placeholder: "Email Address", type: "email" },
                    { name: "phone", placeholder: "Phone Number", type: "tel" },
                    { name: "course", placeholder: "Course Interest (e.g. MS Computer Science)", type: "text" },
                  ].map((field) => (
                    <input
                      key={field.name}
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.name as keyof typeof form]}
                      onChange={(e) => setForm(f => ({ ...f, [field.name]: e.target.value }))}
                      className="w-full bg-bg border border-warm rounded-sm px-4 py-3 font-satoshi text-sm text-dust-grey placeholder-stone-brown focus:outline-none focus:border-dusty-taupe/60 focus:shadow-[0_0_0_3px_rgba(139,111,94,0.08)] transition-all"
                    />
                  ))}
                  <textarea
                    placeholder="Your message..."
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm(f => ({ ...f, message: e.target.value }))}
                    className="w-full bg-bg border border-warm rounded-sm px-4 py-3 font-satoshi text-sm text-dust-grey placeholder-stone-brown focus:outline-none focus:border-dusty-taupe/60 focus:shadow-[0_0_0_3px_rgba(139,111,94,0.08)] transition-all resize-none"
                  />
                  <button
                    type="submit"
                    className="w-full font-satoshi font-medium text-sm py-4 bg-dusty-taupe text-bg rounded-sm hover:bg-dust-grey transition-colors"
                  >
                    Send Message →
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  className="flex flex-col items-center justify-center py-16 text-center"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <svg viewBox="0 0 80 80" className="w-20 h-20 mb-6">
                    <circle cx="40" cy="40" r="36" stroke="#8B6F5E" strokeWidth="2" fill="none" />
                    <motion.path
                      d="M22 40 L34 52 L58 28"
                      stroke="#8B6F5E"
                      strokeWidth="3"
                      strokeLinecap="round"
                      fill="none"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                    />
                  </svg>
                  <h3 className="font-clash font-semibold text-2xl text-dust-grey mb-2">Message Sent!</h3>
                  <p className="font-satoshi text-sm text-stone-brown">
                    Our team will reach out within 24 hours.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Germany SVG Map */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="glass rounded-sm p-6 h-full min-h-[400px] flex flex-col">
              <p className="font-satoshi text-xs text-stone-brown mb-4 uppercase tracking-wider">
                Click a state to explore
              </p>
              <div className="flex-1 relative">
                <svg viewBox="100 50 320 380" className="w-full h-full">
                  {states.map((state) => (
                    <g key={state.id}>
                      <motion.path
                        d={state.d}
                        fill={hoveredState === state.id ? "rgba(139,111,94,0.25)" : "rgba(158,142,130,0.12)"}
                        stroke={hoveredState === state.id ? "#8B6F5E" : "#9E8E82"}
                        strokeWidth="1.5"
                        className="cursor-pointer"
                        onMouseEnter={() => setHoveredState(state.id)}
                        onMouseLeave={() => setHoveredState(null)}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.2 }}
                      />
                    </g>
                  ))}
                </svg>

                {/* Tooltip */}
                <AnimatePresence>
                  {hoveredState && (
                    <motion.div
                      className="absolute bottom-4 left-4 right-4 glass rounded-sm p-4"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {(() => {
                        const s = states.find(s => s.id === hoveredState);
                        return s ? (
                          <>
                            <div className="font-jakarta font-semibold text-dust-grey text-sm">{s.name}</div>
                            <div className="font-satoshi text-xs text-stone-brown mt-1">{s.uni}</div>
                          </>
                        ) : null;
                      })()}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating contact buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        {[
          { icon: "💬", label: "WhatsApp", color: "bg-stone-brown" },
          { icon: "📞", label: "Call", color: "bg-coffee-bean" },
        ].map((btn, i) => (
          <motion.button
            key={i}
            className={`${btn.color} w-12 h-12 rounded-full flex items-center justify-center shadow-lg relative group`}
            whileHover={{ scale: 1.1 }}
            animate={{ boxShadow: ["0 0 0 0 rgba(139,111,94,0.3)", "0 0 0 12px rgba(139,111,94,0)", "0 0 0 0 rgba(139,111,94,0)"] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.5 }}
          >
            <span className="text-lg">{btn.icon}</span>
            <span className="absolute right-14 bg-surface border border-warm text-dust-grey text-xs font-satoshi px-2 py-1 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
              {btn.label}
            </span>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
