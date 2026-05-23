"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { StaggerContainer, StaggerItem } from "./Reveal";
import { GermanFlag } from "./GermanFlag";

const serviceLinks = ["Bachelor's & Master's", "Ausbildung Programs", "Nursing Ausbildung", "Spouse Visa", "German Language", "Visa Assistance", "APS Certification", "Pre & Post Landing"];
const universities = ["TU Munich", "LMU Munich", "Heidelberg", "RWTH Aachen", "FU Berlin", "TU Berlin", "Uni Hamburg", "Uni Stuttgart"];
const socials = [
  { name: "Instagram", icon: "📸" },
  { name: "LinkedIn", icon: "💼" },
  { name: "YouTube", icon: "▶️" },
  { name: "WhatsApp", icon: "💬" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer className="bg-surface border-t border-warm">
      <div className="gold-line" />
      <div className="section-divider" />
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-12 sm:py-16">
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
          {/* Col 1 — Brand */}
          <StaggerItem>
            <div className="mb-4 flex items-center gap-3">
              <GermanFlag />
              <div>
                <div className="font-clash font-bold text-2xl text-dust-grey tracking-tight">
                  Safeland<span className="text-dusty-taupe">.</span>
                </div>
                <div className="font-satoshi text-[10px] text-stone-brown tracking-[0.2em] uppercase">International</div>
              </div>
            </div>
            <p className="font-satoshi text-sm text-stone-brown leading-relaxed mb-3">
              Kerala&apos;s best German study abroad consultancy. Recognized by Ministry of External Affairs, Govt of India.
            </p>
            <div className="flex items-center gap-1.5 mb-5">
              <span className="text-sm">🇮🇳</span>
              <span className="font-satoshi text-xs text-dusty-taupe">MoEA Recognized</span>
            </div>
            <div className="flex gap-3">
              {socials.map((s) => (
                <motion.button
                  key={s.name}
                  className="w-9 h-9 border border-warm rounded-sm flex items-center justify-center text-sm hover:border-dusty-taupe/50 hover:bg-dusty-taupe/10 hover:-translate-y-0.5 transition-all duration-200"
                  whileHover={{ scale: 1.1 }}
                  title={s.name}
                >
                  {s.icon}
                </motion.button>
              ))}
            </div>
          </StaggerItem>

          {/* Col 2 — Services */}
          <StaggerItem>
            <h4 className="font-jakarta font-semibold text-dust-grey text-sm mb-5 uppercase tracking-wider">Services</h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s}>
                  <a href="#" className="font-satoshi text-sm text-stone-brown hover:text-dusty-taupe transition-colors relative group inline-block">
                    {s}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-dusty-taupe group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Col 3 — Universities */}
          <StaggerItem>
            <h4 className="font-jakarta font-semibold text-dust-grey text-sm mb-5 uppercase tracking-wider">Top Universities</h4>
            <ul className="space-y-2.5">
              {universities.map((u) => (
                <li key={u}>
                  <a href="#" className="font-satoshi text-sm text-stone-brown hover:text-dusty-taupe transition-colors relative group inline-block">
                    {u}
                    <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-dusty-taupe group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </StaggerItem>

          {/* Col 4 — Newsletter */}
          <StaggerItem>
            <h4 className="font-jakarta font-semibold text-dust-grey text-sm mb-5 uppercase tracking-wider">Stay Updated</h4>
            <p className="font-satoshi text-sm text-stone-brown mb-4">
              Get Germany study tips, visa updates, and scholarship alerts from Safeland.
            </p>
            {!subscribed ? (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-bg border border-warm rounded-sm px-4 py-2.5 font-satoshi text-sm text-dust-grey placeholder-stone-brown focus:outline-none focus:border-dusty-taupe/60 transition-colors"
                />
                <button
                  type="submit"
                  className="w-full font-satoshi text-sm py-2.5 cta-german"
                >
                  Subscribe →
                </button>
              </form>
            ) : (
              <motion.div
                className="text-center py-4"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: "spring" }}
              >
                <div className="text-2xl mb-2">🎉</div>
                <p className="font-satoshi text-sm text-dusty-taupe">You&apos;re subscribed!</p>
              </motion.div>
            )}
          </StaggerItem>
        </StaggerContainer>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-warm">
        <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-4 sm:py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-satoshi text-xs text-stone-brown">
            © 2024 Safeland International. All rights reserved. Kerala&apos;s Best German Consultancy.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
              <a key={link} href="#" className="font-satoshi text-xs text-stone-brown hover:text-dusty-taupe transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
