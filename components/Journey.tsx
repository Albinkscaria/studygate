"use client";
import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const steps = [
  { num: 1, title: "Free Consultation", desc: "30-min call to understand your profile, goals, and timeline.", icon: "📅" },
  { num: 2, title: "Profile Evaluation", desc: "Detailed assessment of academics, language skills, and eligibility.", icon: "📊" },
  { num: 3, title: "University Shortlisting", desc: "Curated list of 5–8 universities matching your profile.", icon: "✅" },
  { num: 4, title: "Document Prep", desc: "SOP, LOR, CV, transcripts — crafted to perfection.", icon: "📄" },
  { num: 5, title: "APS & Application", desc: "APS certification and university application submission.", icon: "📝" },
  { num: 6, title: "Visa & Block Account", desc: "Student visa application and €11,208 blocked account setup.", icon: "🛂" },
  { num: 7, title: "Fly to Germany", desc: "Pre-departure briefing, accommodation, and arrival support.", icon: "✈️" },
];

function StepNode({ step, index, activeStep }: { step: typeof steps[0]; index: number; activeStep: number }) {
  const isActive = index === activeStep;
  const isDone = index < activeStep;

  return (
    <motion.div
      className="relative flex flex-col items-center text-center"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
    >
      <motion.div
        className="w-14 h-14 rounded-full border-2 flex items-center justify-center mb-3 text-xl relative z-10"
        animate={{
          borderColor: isActive ? "#8B6F5E" : isDone ? "rgba(139,111,94,0.5)" : "rgba(158,142,130,0.3)",
          backgroundColor: isActive ? "rgba(139,111,94,0.15)" : isDone ? "rgba(139,111,94,0.06)" : "transparent",
          scale: isActive ? 1.1 : 1,
        }}
        transition={{ duration: 0.4 }}
      >
        {step.icon}
        {isActive && (
          <motion.div
            className="absolute inset-0 rounded-full border border-dusty-taupe"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 0, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        )}
      </motion.div>
      <h3
        className="font-jakarta font-semibold text-xs mb-1 transition-colors duration-300"
        style={{ color: isActive ? "#1A1714" : isDone ? "#8B6F5E" : "#9E8E82" }}
      >
        {step.title}
      </h3>
      <p className="font-satoshi text-[10px] text-stone-brown leading-relaxed hidden lg:block max-w-[100px]">
        {step.desc}
      </p>
    </motion.div>
  );
}

export function Journey() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.8", "end 0.2"],
  });

  // Drive active step from scroll
  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  useEffect(() => {
    const unsub = scrollYProgress.on("change", (v) => {
      setActiveStep(Math.min(steps.length - 1, Math.floor(v * steps.length)));
    });
    return unsub;
  }, [scrollYProgress]);

  return (
    <section ref={sectionRef} id="journey" className="py-16 sm:py-24 bg-surface">
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            The Process
          </motion.p>
          <motion.h2
            className="font-clash font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-dust-grey"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            Your Journey to<br />
            <span className="text-gradient">Germany in 7 Steps.</span>
          </motion.h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Track line */}
          <div className="hidden lg:block absolute top-7 left-7 right-7 h-px bg-stone-brown/20 z-0">
            <motion.div
              className="h-full bg-dusty-taupe"
              style={{ width: lineWidth }}
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-4 sm:gap-6 lg:gap-2 relative z-10">
            {steps.map((step, i) => (
              <StepNode key={i} step={step} index={i} activeStep={activeStep} />
            ))}
          </div>
        </div>

        {/* Active step detail card */}
        <motion.div
          className="mt-12 glass rounded-sm p-6 max-w-md border-l-2 border-dusty-taupe/40"
          key={activeStep}
          initial={{ opacity: 0, y: 10, x: -10 }}
          animate={{ opacity: 1, y: 0, x: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-dusty-taupe/15 border border-dusty-taupe/30 flex items-center justify-center shrink-0">
              <span className="text-xl">{steps[activeStep].icon}</span>
            </div>
            <div>
              <div className="font-satoshi text-xs text-dusty-taupe uppercase tracking-widest">
                Step {steps[activeStep].num} of 7
              </div>
              <div className="font-jakarta font-semibold text-dust-grey">
                {steps[activeStep].title}
              </div>
            </div>
          </div>
          <p className="font-satoshi text-sm text-stone-brown leading-relaxed">
            {steps[activeStep].desc}
          </p>
          <div className="mt-4 flex gap-1">
            {steps.map((_, i) => (
              <div key={i} className={`h-0.5 flex-1 rounded-full transition-all duration-300 ${
                i < activeStep ? "bg-dusty-taupe" : i === activeStep ? "bg-dusty-taupe/60" : "bg-stone-brown/20"
              }`} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
