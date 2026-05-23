"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Magnetic } from "./Magnetic";
import { GermanFlag } from "./GermanFlag";

const links = ["Services", "Universities", "Journey", "Reviews", "Contact"];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 80);
      // Detect active section
      const sections = ["services", "universities", "journey", "reviews", "contact"];
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-12 xl:px-16 2xl:px-24 py-4 sm:py-5 flex items-center justify-between"
        style={{
          backdropFilter: scrolled ? "blur(24px) saturate(1.8)" : "none",
          background: scrolled ? "rgba(252,249,245,0.92)" : "transparent",
          borderBottom: scrolled ? "1px solid rgba(139,111,94,0.12)" : "none",
          boxShadow: scrolled ? "0 4px 32px rgba(139,111,94,0.08)" : "none",
          transition: "all 400ms ease",
        }}
      >
        {/* Logo */}
        <motion.a
          href="#"
          className="flex flex-col leading-none items-center gap-2 sm:gap-3"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="flex items-center gap-2">
            <GermanFlag />
            <span className="font-clash font-bold text-xl text-dust-grey tracking-tight">
              Safeland<span className="text-dusty-taupe">.</span>
            </span>
          </div>
          <span className="font-satoshi text-[9px] text-stone-brown tracking-[0.18em] uppercase">
            International
          </span>
        </motion.a>

        {/* Desktop links */}
        <div className="hidden lg:flex items-center gap-8">
          {links.map((link, i) => (
            <motion.button
              key={link}
              onClick={() => scrollTo(link)}
              className="font-satoshi text-sm text-silver hover:text-dust-grey transition-colors relative group"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.05 }}
            >
              {link}
              <span className={`absolute -bottom-0.5 left-0 h-px bg-dusty-taupe transition-all duration-300 ${
                activeSection === link.toLowerCase() ? "w-full" : "w-0 group-hover:w-full"
              }`} />
              {activeSection === link.toLowerCase() && (
                <span className="absolute -top-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-dusty-taupe" />
              )}
            </motion.button>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="hidden lg:block"
        >
          <Magnetic>
            <button
              data-cursor
              data-cursor-label="Book"
              className="font-satoshi text-sm px-5 py-2.5 bg-gradient-to-r from-black via-red-600 to-yellow-400 text-white rounded-sm hover:brightness-110 transition duration-300 shadow-[0_18px_60px_-40px_rgba(0,0,0,0.65)]"
            >
              Free Consultation
            </button>
          </Magnetic>
        </motion.div>

        {/* Hamburger */}
        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <motion.span className="block w-6 h-px bg-dust-grey" animate={{ rotate: open ? 45 : 0, y: open ? 5 : 0 }} />
          <motion.span className="block w-6 h-px bg-dust-grey" animate={{ opacity: open ? 0 : 1 }} />
          <motion.span className="block w-6 h-px bg-dust-grey" animate={{ rotate: open ? -45 : 0, y: open ? -5 : 0 }} />
        </button>
      </motion.nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-bg flex flex-col items-center justify-center overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <svg className="absolute inset-0 w-full h-full opacity-5" viewBox="0 0 400 300" fill="none">
              <rect x="40" y="200" width="320" height="80" fill="#8B6F5E" />
              {[60, 100, 140, 180, 220, 260, 300, 340].map((x, i) => (
                <rect key={i} x={x} y="120" width="20" height="80" fill="#8B6F5E" />
              ))}
              <rect x="30" y="100" width="340" height="20" fill="#8B6F5E" />
              <rect x="160" y="40" width="80" height="60" fill="#8B6F5E" />
            </svg>
            <div className="flex flex-col items-center gap-8">
              {links.map((link, i) => (
                <motion.button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="font-clash text-4xl font-semibold text-dust-grey"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07, duration: 0.5 }}
                >
                  {link}
                </motion.button>
              ))}
              <motion.button
                className="mt-4 font-satoshi text-sm px-6 py-3 bg-dusty-taupe text-bg rounded-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                onClick={() => setOpen(false)}
              >
                Free Consultation
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
