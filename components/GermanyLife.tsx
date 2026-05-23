"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const cities = [
  {
    name: "Munich",
    state: "Bavaria",
    costs: { rent: 900, food: 300, transport: 90, leisure: 150 },
    students: "120,000+",
    uni: "TU Munich, LMU",
    gradient: "from-coffee-bean/30 to-stone-brown/20",
  },
  {
    name: "Berlin",
    state: "Berlin",
    costs: { rent: 750, food: 280, transport: 86, leisure: 200 },
    students: "180,000+",
    uni: "FU Berlin, TU Berlin, HU Berlin",
    gradient: "from-stone-brown/30 to-dusty-taupe/10",
  },
  {
    name: "Hamburg",
    state: "Hamburg",
    costs: { rent: 820, food: 290, transport: 105, leisure: 160 },
    students: "70,000+",
    uni: "Uni Hamburg, HafenCity",
    gradient: "from-dusty-taupe/20 to-coffee-bean/20",
  },
  {
    name: "Frankfurt",
    state: "Hesse",
    costs: { rent: 950, food: 310, transport: 95, leisure: 180 },
    students: "50,000+",
    uni: "Goethe University",
    gradient: "from-coffee-bean/20 to-stone-brown/30",
  },
  {
    name: "Stuttgart",
    state: "Baden-Württemberg",
    costs: { rent: 870, food: 285, transport: 88, leisure: 140 },
    students: "45,000+",
    uni: "Uni Stuttgart, Hohenheim",
    gradient: "from-stone-brown/20 to-dusty-taupe/20",
  },
  {
    name: "Cologne",
    state: "NRW",
    costs: { rent: 780, food: 275, transport: 92, leisure: 170 },
    students: "90,000+",
    uni: "Uni Cologne, RWTH (nearby)",
    gradient: "from-dusty-taupe/15 to-coffee-bean/25",
  },
];

const INR_RATE = 90;

export function GermanyLife() {
  const [expanded, setExpanded] = useState<number | null>(null);
  const [currency, setCurrency] = useState<"EUR" | "INR">("EUR");
  const [sliders, setSliders] = useState({ rent: 800, food: 290, transport: 90, leisure: 160 });

  const total = Object.values(sliders).reduce((a, b) => a + b, 0);
  const fmt = (v: number) =>
    currency === "EUR" ? `€${v.toLocaleString()}` : `₹${(v * INR_RATE).toLocaleString()}`;

  return (
    <section className="py-16 sm:py-24 bg-surface">
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <div className="mb-16">
          <motion.p
            className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4"
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
          >
            Life in Germany
          </motion.p>
          <motion.h2
            className="font-clash font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-dust-grey"
            initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.7 }}
          >
            Choose Your<br /><span className="text-gradient">German City.</span>
          </motion.h2>
        </div>

        {/* City grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 mb-12 sm:mb-16">
          {cities.map((city, i) => (
            <motion.div
              key={i}
              className="rounded-sm overflow-hidden border border-warm cursor-pointer hover:border-dusty-taupe/30 hover:shadow-[0_8px_32px_rgba(139,111,94,0.10)] transition-all duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setExpanded(expanded === i ? null : i)}
            >
              {/* City card header */}
              <div className={`relative h-40 bg-gradient-to-br ${city.gradient} flex items-end p-5 overflow-hidden group`}>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-transparent to-bg/60"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="relative z-10">
                  <h3 className="font-clash font-semibold text-2xl text-dust-grey">{city.name}</h3>
                  <p className="font-satoshi text-xs text-silver">{city.state}</p>
                </div>
                <div className="absolute top-4 right-4">
                  <motion.div
                    animate={{ rotate: expanded === i ? 45 : 0 }}
                    className="w-6 h-6 border border-dusty-taupe/40 rounded-full flex items-center justify-center"
                  >
                    <span className="text-dusty-taupe text-sm">+</span>
                  </motion.div>
                </div>
              </div>

              {/* Expandable content */}
              <AnimatePresence>
                {expanded === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="overflow-hidden bg-bg"
                  >
                    <div className="p-5 space-y-4">
                      {/* Cost bars */}
                      {Object.entries(city.costs).map(([key, val]) => (
                        <div key={key}>
                          <div className="flex justify-between font-satoshi text-xs mb-1">
                            <span className="text-stone-brown capitalize">{key}</span>
                            <span className="text-dusty-taupe">€{val}/mo</span>
                          </div>
                          <div className="h-1 bg-stone-brown/20 rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-dusty-taupe/60 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${(val / 1200) * 100}%` }}
                              transition={{ duration: 0.6, delay: 0.1 }}
                            />
                          </div>
                        </div>
                      ))}
                      <div className="pt-2 border-t border-warm">
                        <div className="font-satoshi text-xs text-stone-brown">Students: <span className="text-dust-grey">{city.students}</span></div>
                        <div className="font-satoshi text-xs text-stone-brown mt-1">Universities: <span className="text-dust-grey">{city.uni}</span></div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Cost Calculator */}
        <motion.div
          className="glass rounded-sm p-8"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-clash font-semibold text-2xl text-dust-grey">Cost of Living Calculator</h3>
            <button
              onClick={() => setCurrency(currency === "EUR" ? "INR" : "EUR")}
              className="font-satoshi text-sm px-4 py-2 border border-dusty-taupe/40 rounded-sm text-dusty-taupe hover:bg-dusty-taupe/10 transition-colors"
            >
              <motion.span
                key={currency}
                initial={{ rotateX: 90, opacity: 0 }}
                animate={{ rotateX: 0, opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="inline-block"
              >
                {currency === "EUR" ? "EUR → INR" : "INR → EUR"}
              </motion.span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-6">
              {Object.entries(sliders).map(([key, val]) => (
                <div key={key}>
                  <div className="flex justify-between font-satoshi text-sm mb-2">
                    <span className="text-stone-brown capitalize">{key}</span>
                    <span className="text-dusty-taupe">{fmt(val)}/mo</span>
                  </div>
                  <input
                    type="range"
                    min={key === "rent" ? 400 : 100}
                    max={key === "rent" ? 1500 : 500}
                    value={val}
                    onChange={(e) => setSliders(s => ({ ...s, [key]: +e.target.value }))}
                    className="w-full accent-dusty-taupe"
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center justify-center">
              <div className="relative w-40 h-40">
                <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#9E8E82" strokeWidth="8" />
                  {Object.entries(sliders).map(([key, val], i, arr) => {
                    const colors = ["#8B6F5E", "#9E8E82", "#7A5C4E", "#C4B5AC"];
                    const pct = (val / total) * 251.2;
                    const offset = arr.slice(0, i).reduce((a, [, v]) => a + (v / total) * 251.2, 0);
                    return (
                      <motion.circle
                        key={key}
                        cx="50" cy="50" r="40"
                        fill="none"
                        stroke={colors[i]}
                        strokeWidth="8"
                        strokeDasharray={`${pct} ${251.2 - pct}`}
                        strokeDashoffset={-offset}
                        initial={{ strokeDasharray: "0 251.2" }}
                        animate={{ strokeDasharray: `${pct} ${251.2 - pct}` }}
                        transition={{ duration: 0.5 }}
                      />
                    );
                  })}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <motion.div
                    key={total + currency}
                    className="font-clash font-bold text-xl text-dust-grey"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {fmt(total)}
                  </motion.div>
                  <div className="font-satoshi text-xs text-stone-brown">per month</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
