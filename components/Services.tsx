"use client";
import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "./Reveal";

const services = [
  {
    title: "Bachelor's & Master's Programs",
    desc: "End-to-end admissions support for both Bachelor's and Master's programs across 100+ German public and private universities.",
    size: "col-span-2",
    icon: (
      <svg viewBox="0 0 120 80" className="w-24 h-16 mb-4" fill="none">
        <motion.path
          d="M10 70 L10 20 L60 5 L110 20 L110 70"
          stroke="#8B6F5E" strokeWidth="2" fill="none"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <motion.rect x="45" y="45" width="30" height="25" stroke="#9E8E82" strokeWidth="1.5" fill="none"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.8 }}
        />
        <motion.path d="M30 70 L30 40 L50 40 L50 70" stroke="#9E8E82" strokeWidth="1.5" fill="none"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 1 }}
        />
      </svg>
    ),
  },
  {
    title: "Ausbildung Programs",
    desc: "Specialized guidance for vocational training (Ausbildung) programs in Germany — a direct pathway to skilled employment.",
    size: "",
    icon: (
      <svg viewBox="0 0 60 60" className="w-12 h-12 mb-4" fill="none">
        <rect x="5" y="5" width="50" height="50" rx="2" stroke="#9E8E82" strokeWidth="1.5" />
        <motion.path d="M15 30 L25 40 L45 20" stroke="#8B6F5E" strokeWidth="2.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.3 }}
        />
      </svg>
    ),
  },
  {
    title: "Nursing Ausbildung",
    desc: "Dedicated support for nursing studies in Germany — one of the most in-demand career paths for international students.",
    size: "",
    icon: (
      <div className="w-12 h-12 mb-4 flex items-center justify-center border border-dusty-taupe/30 rounded-full">
        <span className="text-2xl">🏥</span>
      </div>
    ),
  },
  {
    title: "German Language Training",
    desc: "Kerala's top German language institute. A1 to C1 coaching with certified trainers. Safeland German Language Academy.",
    size: "",
    icon: (
      <div className="mb-4 flex gap-1 items-end h-8">
        {[3, 5, 4, 7, 5, 6, 4, 5, 3].map((h, i) => (
          <motion.div
            key={i}
            className="w-1 bg-dusty-taupe/50 rounded-full"
            style={{ height: h * 3 }}
            animate={{ scaleY: [1, 1.5, 1] }}
            transition={{ duration: 0.8, delay: i * 0.1, repeat: Infinity, repeatDelay: 2 }}
          />
        ))}
      </div>
    ),
  },
  {
    title: "Visa Assistance",
    desc: "Complete student visa guidance — document checklist, blocked account setup, embassy prep and mock interviews.",
    size: "",
    icon: (
      <div className="w-12 h-16 border border-dusty-taupe/40 rounded-sm flex items-center justify-center mb-4 group-hover:border-dusty-taupe transition-colors">
        <motion.div
          className="w-8 h-8 rounded-full border-2 border-dusty-taupe/60 flex items-center justify-center"
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.4 }}
        >
          <span className="text-dusty-taupe text-xs font-clash">✓</span>
        </motion.div>
      </div>
    ),
  },
  {
    title: "Spouse Visa",
    desc: "Simplified spouse visa services — helping families reunite in Germany with dedicated documentation and process support.",
    size: "",
    icon: (
      <div className="w-12 h-12 mb-4 flex items-center justify-center border border-dusty-taupe/30 rounded-full">
        <span className="text-2xl">💑</span>
      </div>
    ),
  },
  {
    title: "APS Certification",
    desc: "Expert guidance through the Academic Evaluation Centre (APS) — mandatory for Indian students applying to German universities.",
    size: "",
    icon: (
      <svg viewBox="0 0 60 60" className="w-12 h-12 mb-4" fill="none">
        <rect x="5" y="10" width="40" height="50" rx="2" stroke="#9E8E82" strokeWidth="1.5" />
        <line x1="13" y1="25" x2="37" y2="25" stroke="#8B6F5E" strokeWidth="1" />
        <line x1="13" y1="33" x2="37" y2="33" stroke="#8B6F5E" strokeWidth="1" />
        <line x1="13" y1="41" x2="28" y2="41" stroke="#8B6F5E" strokeWidth="1" />
        <motion.circle cx="46" cy="46" r="10" fill="#8B6F5E" fillOpacity="0.15" stroke="#8B6F5E" strokeWidth="1.5"
          initial={{ scale: 0 }} whileInView={{ scale: 1 }}
          viewport={{ once: true }} transition={{ type: "spring", delay: 0.5 }}
        />
        <motion.path d="M40 46 L44 50 L52 42" stroke="#8B6F5E" strokeWidth="1.5" strokeLinecap="round"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.7 }}
        />
      </svg>
    ),
  },
  {
    title: "Pre & Post Landing Services",
    desc: "Travel desk support for accommodation, insurance, forex, airport pickup, city orientation and ongoing student support.",
    size: "col-span-2",
    icon: (
      <svg viewBox="0 0 160 60" className="w-32 h-12 mb-4" fill="none">
        <motion.path d="M10 50 Q40 40 60 30 Q90 15 120 10 L150 5"
          stroke="#8B6F5E" strokeWidth="2" fill="none"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }}
          viewport={{ once: true }} transition={{ duration: 1.5, ease: "easeOut" }}
        />
        <motion.circle cx="150" cy="5" r="4" fill="#8B6F5E"
          initial={{ scale: 0 }} whileInView={{ scale: 1 }}
          viewport={{ once: true }} transition={{ delay: 1.3, type: "spring" }}
        />
      </svg>
    ),
  },
];

const whyUs = [
  "1500+ Success Stories in & out of India",
  "Professional & well-trained counselors",
  "Perfect guide to German Public University Entry",
  "Access to over 100 top global universities",
  "Pre & post-landing services for students",
  "Half-a-decade of triumphant track record",
  "Travel Desk support for accommodation, insurance, forex",
];

export function Services() {
  return (
    <section id="services" className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-24 bg-surface overflow-hidden">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.45 }}
      >
        <source src="/students.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-surface/60 pointer-events-none" />
      <div className="relative z-10 max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            Our Services
          </motion.p>
          <motion.h2
            className="font-clash font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-dust-grey mb-4"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            Every Step,<br /><span className="text-gradient">Covered.</span>
          </motion.h2>
          <motion.p
            className="font-satoshi text-stone-brown max-w-2xl leading-relaxed"
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.2 }}
          >
            Safeland International specializes in facilitating admissions for Bachelor&apos;s and Master&apos;s programs,
            Ausbildung, Nursing Studies, and Spouse Visa — ensuring a smooth and successful journey to Germany.
          </motion.p>
        </div>

        {/* Bento grid */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 auto-rows-auto mb-16 sm:mb-20">
          {services.map((s, i) => (
            <StaggerItem
              key={i}
              className={`group relative bg-bg border border-warm rounded-sm p-6 hover:-translate-y-2 transition-all duration-300 hover:border-dusty-taupe/40 hover:shadow-[0_4px_24px_rgba(139,111,94,0.10)] ${s.size}`}
            >
              {i === 0 && (
                <div className="absolute top-3 right-3 font-satoshi text-[9px] uppercase tracking-widest px-2 py-0.5 bg-dusty-taupe/15 border border-dusty-taupe/30 rounded-full text-dusty-taupe">
                  Most Popular
                </div>
              )}
              {i === 7 && (
                <div className="absolute top-3 right-3 font-satoshi text-[9px] uppercase tracking-widest px-2 py-0.5 bg-stone-brown/10 border border-stone-brown/20 rounded-full text-stone-brown">
                  Full Support
                </div>
              )}
              {s.icon}
              <h3 className="font-jakarta font-semibold text-dust-grey mb-2">{s.title}</h3>
              <p className="font-satoshi text-sm text-stone-brown leading-relaxed">{s.desc}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>

        {/* Why Choose Safeland */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            <p className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4">Why Choose Us</p>
            <h2 className="font-clash font-bold text-3xl lg:text-4xl text-dust-grey mb-4">
              Why Choose Safeland<br />
              <span className="text-gradient">International?</span>
            </h2>
            <p className="font-satoshi text-stone-brown text-sm leading-relaxed">
              Safeland International is dedicated to empowering students in their pursuit of higher education
              in Germany, with over 5 years of experience. We provide seamless support for admissions to German
              public universities, acting as a key facilitator in realizing academic aspirations.
            </p>
          </motion.div>

          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.1 }}
          >
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 glass rounded-sm px-4 py-3"
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.4 }}
              >
                <span className="text-dusty-taupe mt-0.5 shrink-0">✓</span>
                <span className="font-satoshi text-sm text-dust-grey">{item}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
