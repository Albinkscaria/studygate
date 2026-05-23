"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Magnetic } from "./Magnetic";
import { GermanFlag } from "./GermanFlag";

function useCountUp(target: number, duration = 2000, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

function useTypingCycle(phrases: string[], speed = 60, pause = 2000) {
  const [displayed, setDisplayed] = useState("");
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const phrase = phrases[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (typing) {
      if (displayed.length < phrase.length) {
        timeout = setTimeout(() => setDisplayed(phrase.slice(0, displayed.length + 1)), speed);
      } else {
        timeout = setTimeout(() => setTyping(false), pause);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), speed / 2);
      } else {
        setPhraseIdx((i) => (i + 1) % phrases.length);
        setTyping(true);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, typing, phraseIdx, phrases, speed, pause]);

  return displayed;
}

const words = ["Kerala's", "Best", "German", "Consultancy."];

const taglines = [
  "Zero tuition. World-class education.",
  "From Kerala to Germany — we guide every step.",
  "1500+ students placed. Your turn next.",
  "APS · Visa · Blocked Account · All covered.",
  "Study free. Earn big. Live better.",
];

export function Hero() {
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStatsVisible(true), 1200);
    return () => clearTimeout(t);
  }, []);

  const students = useCountUp(1500, 2000, statsVisible);
  const unis = useCountUp(100, 1500, statsVisible);
  const typedText = useTypingCycle(taglines, 55, 2200);

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-bg">
      {/* Video background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        style={{ opacity: 0.45 }}
      >
        <source src="/Front_page_video.mp4" type="video/mp4" />
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-bg/50 pointer-events-none" />
      <div className="absolute inset-0 bg-warm-vignette pointer-events-none" />

      {/* Main content — grows to fill space */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-5 sm:px-6 pt-24 pb-6 w-full max-w-sm sm:max-w-2xl md:max-w-3xl lg:max-w-5xl xl:max-w-6xl 2xl:max-w-7xl mx-auto">

        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 glass rounded-full px-3 py-1.5 sm:px-4 sm:py-2 mb-6 sm:mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <GermanFlag />
          <span className="text-xs sm:text-sm">🇮🇳</span>
          <span className="font-satoshi text-[10px] sm:text-xs text-dusty-taupe tracking-wide">
            Recognized by Ministry of External Affairs, Govt of India
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="font-clash font-bold hero-text text-dust-grey mb-4 sm:mb-6">
              {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-[0.2em]"
              initial={{ opacity: 0, clipPath: "inset(100% 0 0 0)" }}
              animate={{ opacity: 1, clipPath: "inset(0% 0 0 0)" }}
              transition={{ duration: 0.7, delay: 0.5 + i * 0.08, ease: [0.76, 0, 0.24, 1] }}
            >
                  {word === "Best" ? (
                    <span className="german-text">{word}</span>
                  ) : word === "German" ? (
                    <span className="german-text">{word}</span>
                  ) : word === "Consultancy." ? (
                    <span className="text-gradient">{word}</span>
                  ) : (
                    word
                  )}
            </motion.span>
          ))}
        </h1>

        {/* Typing tagline */}
        <motion.div
          className="font-satoshi text-sm sm:text-base xl:text-lg text-dusty-taupe max-w-sm sm:max-w-2xl mx-auto mb-2 sm:mb-3 h-6 sm:h-7 flex items-center justify-center gap-1"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
        >
          <span>{typedText}</span>
          <span className="typing-cursor" />
        </motion.div>
        <motion.p
          className="font-satoshi text-xs sm:text-sm xl:text-base text-stone-brown max-w-sm sm:max-w-xl mx-auto mb-8 sm:mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.1 }}
        >
          Expert guidance for admissions, visa, language training &amp; life in Germany.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
        >
          <Magnetic>
            <button
              data-cursor
              data-cursor-label="Book"
              className="font-satoshi font-medium px-7 sm:px-8 py-3 sm:py-4 cta-german text-sm tracking-wide w-full sm:w-auto"
            >
              Book Free Consultation →
            </button>
          </Magnetic>
          <Magnetic>
            <button className="font-satoshi font-medium px-7 sm:px-8 py-3 sm:py-4 border border-stone-brown text-dust-grey rounded-sm hover:border-dusty-taupe hover:text-dusty-taupe transition-all duration-300 text-sm tracking-wide w-full sm:w-auto">
              Explore Universities
            </button>
          </Magnetic>
        </motion.div>

        <motion.div
          className="mt-6 inline-flex flex-col sm:flex-row sm:items-center gap-2 glass german-banner px-4 py-3 mx-auto max-w-2xl text-center sm:text-left"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.4 }}
        >
          <div className="flex items-center justify-center gap-2">
            <GermanFlag />
            <span className="font-semibold german-text">German-first advisory</span>
          </div>
          <p className="text-[11px] sm:text-sm text-stone-brown max-w-2xl">
            Fast-track your German study plan with visa support, university selection, and local living guidance.
          </p>
        </motion.div>
      </div>

      {/* Stats — in flow at bottom, no overlap */}
      <motion.div
        className="relative z-10 w-full px-4 sm:px-6 pb-10 sm:pb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: statsVisible ? 1 : 0, y: statsVisible ? 0 : 30 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="max-w-sm sm:max-w-2xl lg:max-w-4xl xl:max-w-5xl 2xl:max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3">
          {[
            { value: `${students.toLocaleString()}+`, label: "Success Stories" },
            { value: `${unis}+`, label: "Global Universities" },
            { value: "€0", label: "Tuition at Public Unis", bounce: true },
            { value: "5+", label: "Years of Excellence" },
          ].map((stat, i) => (
            <motion.div
              key={i}
              className="glass rounded-sm p-3 sm:p-4 text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: statsVisible ? 1 : 0, scale: statsVisible ? 1 : 0.9 }}
              transition={{
                duration: 0.5,
                delay: i * 0.1,
                type: stat.bounce ? "spring" : "tween",
                bounce: stat.bounce ? 0.4 : 0,
              }}
            >
              <div className="font-clash font-bold text-xl sm:text-2xl xl:text-3xl text-dust-grey">{stat.value}</div>
              <div className="font-satoshi text-[9px] sm:text-xs text-stone-brown mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden sm:block"
        animate={{ opacity: [0.4, 1, 0.4] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="20" height="28" viewBox="0 0 20 28" fill="none">
          <rect x="1" y="1" width="18" height="26" rx="9" stroke="#9E8E82" strokeWidth="1.5" />
          <motion.rect
            x="9" y="6" width="2" height="6" rx="1" fill="#8B6F5E"
            animate={{ y: [6, 14, 6] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>
      </motion.div>
    </section>
  );
}
