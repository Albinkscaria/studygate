"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

const panels = [
  {
    title: "Tuition-Free Education",
    body: "Most public German universities charge zero tuition fees — even for international students. Pay only a semester contribution of ~€350.",
    icon: (
      <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
        <circle cx="40" cy="40" r="30" stroke="#8B6F5E" strokeWidth="2" strokeDasharray="4 4" />
        <text x="40" y="46" textAnchor="middle" fill="#8B6F5E" fontSize="22" fontFamily="sans-serif">€</text>
        <path d="M40 10 L40 70 M10 40 L70 40" stroke="#9E8E82" strokeWidth="1" />
      </svg>
    ),
  },
  {
    title: "€45,000 Avg Starting Salary",
    body: "Germany's engineering and tech sectors offer some of Europe's highest graduate salaries, with strong growth potential.",
    icon: (
      <svg viewBox="0 0 80 60" className="w-20 h-14" fill="none">
        {[10, 20, 35, 50, 65].map((h, i) => (
          <motion.rect
            key={i}
            x={8 + i * 14}
            y={60 - h}
            width="10"
            height={h}
            fill="#8B6F5E"
            fillOpacity={0.3 + i * 0.15}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
            style={{ transformOrigin: "bottom" }}
          />
        ))}
      </svg>
    ),
  },
  {
    title: "Permanent Residency in 5 Years",
    body: "Work in Germany for 5 years and qualify for permanent residency. A clear, structured path to European citizenship.",
    icon: (
      <svg viewBox="0 0 200 40" className="w-40 h-10" fill="none">
        {["Study", "Work", "PR", "Citizen", "Home"].map((label, i) => (
          <g key={i}>
            <motion.circle
              cx={20 + i * 40}
              cy={20}
              r={8}
              fill="#8B6F5E"
              fillOpacity={0.2}
              stroke="#8B6F5E"
              strokeWidth="1.5"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.4 }}
            />
            {i < 4 && (
              <motion.line
                x1={28 + i * 40}
                y1={20}
                x2={52 + i * 40}
                y2={20}
                stroke="#9E8E82"
                strokeWidth="1"
                strokeDasharray="4 2"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.4 }}
              />
            )}
          </g>
        ))}
      </svg>
    ),
  },
  {
    title: "Top-Ranked Universities",
    body: "TU Munich, LMU, Heidelberg, RWTH Aachen — Germany's universities consistently rank among the world's best.",
    icon: (
      <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
        <circle cx="40" cy="40" r="28" stroke="#9E8E82" strokeWidth="1" />
        <circle cx="40" cy="40" r="18" stroke="#8B6F5E" strokeWidth="1.5" />
        <motion.circle
          cx="40" cy="40" r="5"
          fill="#8B6F5E"
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, type: "spring" }}
        />
        <line x1="40" y1="12" x2="40" y2="22" stroke="#8B6F5E" strokeWidth="2" />
        <line x1="40" y1="58" x2="40" y2="68" stroke="#8B6F5E" strokeWidth="2" />
        <line x1="12" y1="40" x2="22" y2="40" stroke="#8B6F5E" strokeWidth="2" />
        <line x1="58" y1="40" x2="68" y2="40" stroke="#8B6F5E" strokeWidth="2" />
      </svg>
    ),
  },
  {
    title: "Home Away from Home",
    body: "Germany hosts 400,000+ Indian students. Vibrant Indian communities, familiar food, and a welcoming culture await.",
    icon: (
      <svg viewBox="0 0 80 60" className="w-20 h-14" fill="none">
        <rect x="2" y="10" width="36" height="40" rx="2" fill="#8B6F5E" fillOpacity="0.15" stroke="#8B6F5E" strokeWidth="1" />
        <rect x="42" y="10" width="36" height="40" rx="2" fill="#9E8E82" fillOpacity="0.15" stroke="#9E8E82" strokeWidth="1" />
        <line x1="40" y1="0" x2="40" y2="60" stroke="#1A1714" strokeWidth="0.5" strokeDasharray="3 3" />
        <text x="20" y="35" textAnchor="middle" fill="#8B6F5E" fontSize="14">IN</text>
        <text x="60" y="35" textAnchor="middle" fill="#9E8E82" fontSize="14">DE</text>
      </svg>
    ),
  },
];

export function WhyGermany() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {

    const mobile = window.innerWidth < 768;
    if (mobile) return;

    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const timer = setTimeout(() => {
      const totalWidth = track.scrollWidth - window.innerWidth;
      if (totalWidth <= 0) return;

      const ctx = gsap.context(() => {
        gsap.to(track, {
          x: -totalWidth,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${totalWidth}`,
            scrub: 0.8,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
          },
        });
      }, section);

      return () => ctx.revert();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  // Single JSX tree — CSS handles mobile vs desktop layout
  return (
    <section ref={sectionRef} id="why" className="bg-bg">
      {/* Mobile layout — visible only on small screens */}
      <div className="md:hidden px-4 sm:px-6 py-12 sm:py-16">
        <p className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4">Why Germany</p>
        <h2 className="font-clash font-bold text-3xl sm:text-4xl text-dust-grey leading-tight mb-10 sm:mb-12">
          The World&apos;s Best<br />
          <span className="text-gradient">Education Deal.</span>
        </h2>
        <div className="space-y-12">
          {panels.map((panel, i) => (
            <div key={i} className="border-l-2 border-dusty-taupe/20 pl-6">
              <div className="mb-4">{panel.icon}</div>
              <h3 className="font-clash font-semibold text-xl text-dust-grey mb-2">{panel.title}</h3>
              <p className="font-satoshi text-sm text-stone-brown leading-relaxed">{panel.body}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Desktop layout — horizontal scroll track */}
      <div
        ref={trackRef}
        className="hidden md:flex flex-nowrap will-change-transform"
      >
        {/* Intro panel */}
        <div className="min-w-[90vw] sm:min-w-[60vw] md:min-w-[40vw] h-screen flex flex-col justify-center px-8 sm:px-12 md:px-16 lg:px-20 shrink-0">
          <p className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4">
            Why Germany
          </p>
          <h2 className="font-clash font-bold text-4xl sm:text-5xl lg:text-6xl text-dust-grey leading-tight">
            The World&apos;s Best
            <br />
            <span className="text-gradient">Education Deal.</span>
          </h2>
          <p className="font-satoshi text-stone-brown mt-4 max-w-xs text-sm">
            Scroll to explore why 400,000+ Indian students choose Germany every year.
          </p>
          <div className="mt-8 flex items-center gap-2 text-stone-brown text-sm font-satoshi">
            <span>Scroll</span>
            <motion.span animate={{ x: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
              →
            </motion.span>
          </div>
        </div>

        {/* Content panels */}
        {panels.map((panel, i) => (
          <div
            key={i}
            className="min-w-[85vw] sm:min-w-[60vw] md:min-w-[38vw] h-screen flex flex-col justify-center px-8 sm:px-10 md:px-12 shrink-0"
            style={{ borderLeft: "1px solid rgba(26,23,20,0.08)" }}
          >
            <div className="mb-8">{panel.icon}</div>
            <h3 className="font-clash font-semibold text-3xl lg:text-4xl text-dust-grey mb-4">
              {panel.title}
            </h3>
            <p className="font-satoshi text-stone-brown leading-relaxed max-w-sm text-sm">
              {panel.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
