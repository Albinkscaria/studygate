"use client";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [isHovering, setIsHovering] = useState(false);
  const pos = useRef({ x: -100, y: -100 });
  const current = useRef({ x: -100, y: -100 });
  const rafId = useRef<number>(0);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
    };

    const handleEnter = (e: Event) => {
      const el = e.target as HTMLElement;
      setIsHovering(true);
      setLabel(el.dataset.cursorLabel || "");
    };
    const handleLeave = () => {
      setIsHovering(false);
      setLabel("");
    };

    document.addEventListener("mousemove", move);
    document.querySelectorAll("[data-cursor]").forEach((el) => {
      el.addEventListener("mouseenter", handleEnter);
      el.addEventListener("mouseleave", handleLeave);
    });

    const animate = () => {
      current.current.x += (pos.current.x - current.current.x) * 0.12;
      current.current.y += (pos.current.y - current.current.y) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${current.current.x - 10}px, ${current.current.y - 10}px)`;
      }
      rafId.current = requestAnimationFrame(animate);
    };
    rafId.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("mousemove", move);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="cursor-dot hidden lg:flex items-center justify-center"
      style={{ width: isHovering ? 56 : 20, height: isHovering ? 56 : 20, transition: "width 0.3s, height 0.3s" }}
    >
      <motion.div
        className="rounded-full border border-dusty-taupe flex items-center justify-center"
        style={{
          width: "100%",
          height: "100%",
          background: isHovering ? "rgba(139,111,94,0.12)" : "transparent",
        }}
        animate={{ scale: isHovering ? 1 : 1 }}
      >
        {label && (
          <span className="text-[9px] font-satoshi text-dusty-taupe whitespace-nowrap px-1">
            {label}
          </span>
        )}
      </motion.div>
    </div>
  );
}
