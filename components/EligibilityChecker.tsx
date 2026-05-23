"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const steps = [
  {
    q: "What's your degree?",
    options: ["Engineering", "Science", "Business", "Arts", "Other"],
    key: "degree",
  },
  {
    q: "Your GPA / Percentage?",
    options: ["Below 60%", "60–70%", "70–80%", "80–90%", "90%+"],
    key: "gpa",
  },
  {
    q: "German language level?",
    options: ["None", "A1–A2", "B1–B2", "C1+"],
    key: "language",
  },
  {
    q: "Target study level?",
    options: ["Bachelor's", "Master's", "PhD"],
    key: "level",
  },
  {
    q: "Monthly budget (EUR)?",
    options: ["< €800", "€800–1200", "€1200–1800", "€1800+"],
    key: "budget",
  },
];

const scoreMap: Record<string, number> = {
  Engineering: 20, Science: 18, Business: 16, Arts: 12, Other: 10,
  "Below 60%": 5, "60–70%": 10, "70–80%": 15, "80–90%": 18, "90%+": 20,
  None: 5, "A1–A2": 10, "B1–B2": 18, "C1+": 20,
  "Bachelor's": 15, "Master's": 20, "PhD": 18,
  "< €800": 10, "€800–1200": 15, "€1200–1800": 18, "€1800+": 20,
};

const uniMatches = ["TU Munich", "RWTH Aachen", "TU Berlin", "Uni Hamburg", "Uni Stuttgart"];

export function EligibilityChecker() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [done, setDone] = useState(false);

  const score = Math.min(100, Object.values(answers).reduce((a, v) => a + (scoreMap[v] || 0), 0));

  const select = (val: string) => {
    const newAnswers = { ...answers, [steps[step].key]: val };
    setAnswers(newAnswers);
    if (step < steps.length - 1) {
      setTimeout(() => setStep(s => s + 1), 300);
    } else {
      setTimeout(() => setDone(true), 300);
    }
  };

  const reset = () => { setStep(0); setAnswers({}); setDone(false); };

  return (
    <section className="py-16 sm:py-24 bg-bg">
      <div className="max-w-xs sm:max-w-lg md:max-w-xl lg:max-w-2xl mx-auto px-4 sm:px-6">
        <div className="mb-12 text-center">
          <motion.p
            className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            Quick Check
          </motion.p>
          <motion.h2
            className="font-clash font-bold text-3xl sm:text-4xl xl:text-5xl text-dust-grey"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            Are You <span className="text-gradient">Germany-Ready?</span>
          </motion.h2>
        </div>

        <motion.div
          className="glass rounded-sm p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          {!done ? (
            <>
              {/* Progress bar */}
              <div className="flex gap-1 mb-8">
                {steps.map((_, i) => (
                  <div key={i} className="flex-1 h-0.5 rounded-full overflow-hidden bg-stone-brown/30">
                    <motion.div
                      className="h-full bg-dusty-taupe"
                      animate={{ width: i < step ? "100%" : i === step ? "50%" : "0%" }}
                      transition={{ duration: 0.4 }}
                    />
                  </div>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="font-satoshi text-xs text-stone-brown mb-2">Question {step + 1} of {steps.length}</p>
                  <h3 className="font-clash font-semibold text-2xl text-dust-grey mb-6">{steps[step].q}</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {steps[step].options.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => select(opt)}
                        className={`font-satoshi text-sm px-4 py-3 border rounded-sm text-left transition-all duration-200 ${
                          answers[steps[step].key] === opt
                            ? "border-dusty-taupe bg-dusty-taupe/15 text-dust-grey"
                            : "border-warm text-stone-brown hover:border-dusty-taupe/40 hover:text-dust-grey"
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="font-satoshi text-xs text-stone-brown mb-6 uppercase tracking-wider">Your Eligibility Score</p>

              {/* Score meter */}
              <div className="relative w-40 h-40 mx-auto mb-6">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#9E8E82" strokeWidth="8" />
                  <motion.circle
                    cx="50" cy="50" r="40"
                    fill="none"
                    stroke="#8B6F5E"
                    strokeWidth="8"
                    strokeLinecap="round"
                    strokeDasharray="251.2"
                    initial={{ strokeDashoffset: 251.2 }}
                    animate={{ strokeDashoffset: 251.2 - (score / 100) * 251.2 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.span
                    className="font-clash font-bold text-3xl text-dust-grey"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {score}
                  </motion.span>
                  <span className="font-satoshi text-xs text-stone-brown">/ 100</span>
                </div>
              </div>

              <h3 className="font-clash font-semibold text-xl text-dust-grey mb-2">
                {score >= 80 ? "Excellent Profile!" : score >= 60 ? "Strong Candidate" : "Good Starting Point"}
              </h3>
              <p className="font-satoshi text-sm text-stone-brown mb-6">
                {score >= 80
                  ? "You qualify for top German universities. Let's get started."
                  : score >= 60
                  ? "With the right guidance, Germany is very achievable for you."
                  : "We can help you build a stronger profile. Book a free consultation."}
              </p>

              {/* University matches */}
              <div className="flex flex-wrap gap-2 justify-center mb-6">
                {uniMatches.slice(0, Math.ceil(score / 20)).map((u, i) => (
                  <motion.span
                    key={u}
                    className="font-satoshi text-xs px-3 py-1.5 bg-dusty-taupe/10 border border-dusty-taupe/30 rounded-sm text-dusty-taupe"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 + i * 0.1 }}
                  >
                    {u}
                  </motion.span>
                ))}
              </div>

              <div className="flex gap-3 justify-center">
                <button className="font-satoshi text-sm px-6 py-3 bg-dusty-taupe text-bg rounded-sm hover:bg-dust-grey transition-colors">
                  Book Free Consultation →
                </button>
                <button onClick={reset} className="font-satoshi text-sm px-6 py-3 border border-warm text-stone-brown rounded-sm hover:border-dusty-taupe/40 transition-colors">
                  Retake
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
