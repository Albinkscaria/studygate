"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  { q: "Is tuition really free in Germany?", a: "Yes — German states offer free education in public universities for both citizens and international students. You only pay a semester contribution of ~€350 which covers public transport and admin fees." },
  { q: "What marks do I need for a Master's in Germany?", a: "German universities generally require a minimum of 55% marks in your Bachelor's degree for Master's program eligibility. Safeland International helps you identify the right universities based on your academic profile." },
  { q: "Do I need to know German to study in Germany?", a: "Not necessarily. Many Master's programs are fully in English. However, Safeland's German Language Academy offers A1 to C1 training to help you thrive in Germany both academically and socially." },
  { q: "What is APS certification?", a: "APS (Academic Evaluation Centre) is a mandatory document verification process for Indian students applying to German universities. It verifies your academic credentials and typically takes 4–8 weeks. Safeland guides you through every step." },
  { q: "What is a blocked account?", a: "A blocked account (Sperrkonto) is a German bank account with approximately €11,208 deposited to prove you can support yourself financially. It is required for the student visa. We assist with Fintiba, Coracle, and Deutsche Bank setups." },
  { q: "How long does the visa process take?", a: "Typically 6–12 weeks after submitting a complete application. We recommend starting the process at least 3 months before your intended travel date. Safeland's team handles the entire documentation process." },
  { q: "What is the cost of living in Germany?", a: "The cost of living in Germany for students is much lower compared to other study-abroad destinations. Monthly expenses typically range from €700–1,200 depending on the city, with generous student discounts available." },
  { q: "What services does Safeland offer beyond admissions?", a: "Safeland provides pre and post-landing services including travel desk support for accommodation, insurance, forex, airport pickup, city orientation, health insurance guidance, and ongoing student support throughout your studies." },
  { q: "Can I work while studying in Germany?", a: "Yes — international students can work up to 120 full days or 240 half days per year. Average student jobs pay €12–15/hour, helping offset living costs significantly." },
  { q: "What is an Ausbildung program?", a: "Ausbildung is a German vocational training program that combines practical work experience with theoretical education. It's a direct pathway to skilled employment in Germany and Safeland specializes in placing students in these programs." },
  { q: "Does Safeland help with Spouse Visa?", a: "Yes — Safeland offers dedicated spouse visa services, simplifying the path for families to reunite in Germany with complete documentation and process support." },
  { q: "Why choose Safeland International?", a: "Safeland International is recognized by the Ministry of External Affairs, Govt of India, with 1500+ success stories, 5+ years of experience, professional counselors, and access to 100+ global universities. We are Kerala's most trusted Germany consultancy." },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 sm:py-24 bg-surface">
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <motion.p
              className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4"
              initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            >
              FAQ
            </motion.p>
            <motion.h2
              className="font-clash font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-dust-grey mb-6"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ duration: 0.7 }}
            >
              Questions<br />We Hear<br /><span className="text-gradient">Every Day.</span>
            </motion.h2>
            <p className="font-satoshi text-stone-brown leading-relaxed mb-8">
              Can&apos;t find your answer? Book a free 30-minute consultation with our Germany experts at Safeland International.
            </p>
            <button className="font-satoshi text-sm px-6 py-3 bg-dusty-taupe text-bg rounded-sm hover:bg-dust-grey transition-colors">
              Ask Us Directly →
            </button>

            {/* Mission & Vision */}
            <motion.div
              className="mt-10 glass rounded-sm p-6"
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.3 }}
            >
              <div className="font-satoshi text-xs tracking-[0.2em] uppercase text-dusty-taupe mb-3">Mission & Vision</div>
              <p className="font-satoshi text-xs text-stone-brown leading-relaxed">
                Safeland International is dedicated to empowering students in their pursuit of higher education
                in Germany, with over 5 years of experience. Our vision is to lead in breaking down global
                educational barriers, creating a future where diverse students effortlessly access educational
                opportunities and contribute meaningfully to a global society.
              </p>
            </motion.div>
          </div>

          {/* Right — accordion */}
          <div className="space-y-2">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                className={`border rounded-sm overflow-hidden transition-all duration-300 ${
                  open === i
                    ? "border-dusty-taupe/40 shadow-[0_4px_20px_rgba(139,111,94,0.08)]"
                    : "border-warm hover:border-dusty-taupe/20"
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.5 }}
              >
                <button
                  className="w-full flex items-center justify-between px-5 py-4 text-left"
                  onClick={() => setOpen(open === i ? null : i)}
                >
                  <span className="font-jakarta font-medium text-dust-grey text-sm pr-4">{faq.q}</span>
                  <motion.span
                    className="text-dusty-taupe text-lg shrink-0"
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    +
                  </motion.span>
                </button>
                <AnimatePresence>
                  {open === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <p className="font-satoshi text-sm text-stone-brown leading-relaxed px-5 pb-4">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
