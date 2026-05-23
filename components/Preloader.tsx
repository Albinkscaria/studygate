"use client";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { GermanFlag } from "./GermanFlag";

const stripes = [
  { color: "#EDE8E0", delay: 0 },
  { color: "#E8DDD5", delay: 0.06 },
  { color: "#D4C4B8", delay: 0.12 },
  { color: "#C4B5AC", delay: 0.18 },
  { color: "#9E8E82", delay: 0.24 },
  { color: "#F8F5F0", delay: 0.30 },
];

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const [contentVisible, setContentVisible] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setContentVisible(true), 700);
    const t2 = setTimeout(() => setVisible(false), 2400);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[9998] flex overflow-hidden">
      {/* Stripe curtain */}
      {stripes.map((s, i) => (
        <motion.div
          key={i}
          className="flex-1 h-full"
          style={{ background: s.color }}
          initial={{ scaleY: 0, transformOrigin: "top" }}
          animate={{ scaleY: 1 }}
          exit={{ scaleY: 0 }}
          transition={{ duration: 0.5, delay: s.delay, ease: [0.76, 0, 0.24, 1] }}
        />
      ))}

      {/* Content */}
      {contentVisible && (
        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          {/* Plane takeoff */}
          <div className="w-64 h-28 mb-6 relative">
            <svg viewBox="0 0 260 120" className="w-full h-full" fill="none">
              {/* Ground line */}
              <line x1="20" y1="100" x2="240" y2="100" stroke="#1A1714" strokeWidth="1" strokeOpacity="0.15" />
              {/* Runway dashes */}
              {[0, 1, 2, 3, 4].map((n) => (
                <rect key={n} x={40 + n * 36} y="97" width="20" height="3" rx="1" fill="#1A1714" fillOpacity="0.15" />
              ))}
              {/* Flight arc */}
              <motion.path
                d="M 30 98 Q 100 95 160 60 Q 200 35 240 5"
                stroke="#8B6F5E" strokeWidth="1" strokeDasharray="5 4" strokeOpacity="0.6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.0, ease: "easeOut" }}
              />
              {/* Plane body moving along arc */}
              <motion.g
                initial={{ x: 20, y: 90, rotate: 0, opacity: 0 }}
                animate={{
                  x: [20, 60, 110, 160, 210, 248],
                  y: [90, 88, 70, 48, 22, 2],
                  rotate: [0, -4, -14, -22, -28, -32],
                  opacity: [0, 1, 1, 1, 1, 0.7],
                }}
                transition={{ duration: 1.3, ease: [0.4, 0, 0.2, 1], times: [0, 0.15, 0.35, 0.55, 0.8, 1] }}
              >
                <path d="M0 0 L16 -3 L16 3 L0 0Z" fill="#1A1714" />
                <path d="M5 -3 L11 -9 L13 -3Z" fill="#5C4F47" />
                <path d="M5 3 L11 9 L13 3Z" fill="#5C4F47" />
                <path d="M0 0 L-4 -4 L-2 0Z" fill="#8B6F5E" />
                <path d="M0 0 L-4 4 L-2 0Z" fill="#8B6F5E" />
              </motion.g>

              {/* Speed lines */}
              {[0, 1, 2].map((n) => (
                <motion.line
                  key={n}
                  x1={8 + n * 7} y1={95 + n * 3}
                  x2={24 + n * 7} y2={95 + n * 3}
                  stroke="#8B6F5E" strokeWidth="1"
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: [0, 0.5, 0], scaleX: [0, 1, 0] }}
                  transition={{ duration: 0.45, delay: 0.1 + n * 0.07, repeat: 3, repeatDelay: 0.2 }}
                  style={{ transformOrigin: "right" }}
                />
              ))}
            </svg>
          </div>

          {/* Brand */}
          <motion.div
            className="text-center"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex items-center justify-center gap-3">
              <GermanFlag />
              <div className="font-clash font-bold text-4xl text-dust-grey tracking-tight">
                Safeland<span className="text-dusty-taupe">.</span>
              </div>
            </div>
            <div className="font-satoshi text-xs text-silver mt-1 tracking-[0.2em] uppercase">
              International
            </div>
            <div className="font-satoshi text-[9px] text-stone-brown/60 mt-1 tracking-[0.15em] uppercase">
              Kerala&apos;s Best German Consultancy
            </div>
            <div className="mt-5 w-36 mx-auto h-px bg-stone-brown/30 overflow-hidden rounded-full">
              <motion.div
                className="h-full bg-dusty-taupe rounded-full"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 1.4, ease: "easeInOut" }}
              />
            </div>
            <p className="font-satoshi text-[10px] text-stone-brown/60 mt-3 tracking-[0.2em] uppercase">
              Preparing your journey
            </p>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
