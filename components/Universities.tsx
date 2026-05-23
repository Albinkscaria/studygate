"use client";
import { motion } from "framer-motion";
import { Reveal } from "./Reveal";

const universities = [
  { name: "TU Munich", short: "TUM", rank: "#37 QS", city: "Munich", programs: "580+" },
  { name: "LMU Munich", short: "LMU", rank: "#54 QS", city: "Munich", programs: "460+" },
  { name: "Heidelberg", short: "UHD", rank: "#87 QS", city: "Heidelberg", programs: "320+" },
  { name: "RWTH Aachen", short: "RWTH", rank: "#106 QS", city: "Aachen", programs: "410+" },
  { name: "FU Berlin", short: "FUB", rank: "#98 QS", city: "Berlin", programs: "350+" },
  { name: "TU Berlin", short: "TUB", rank: "#154 QS", city: "Berlin", programs: "290+" },
  { name: "Uni Hamburg", short: "UHH", rank: "#179 QS", city: "Hamburg", programs: "270+" },
  { name: "Uni Stuttgart", short: "USTT", rank: "#201 QS", city: "Stuttgart", programs: "240+" },
  { name: "TU Dresden", short: "TUD", rank: "#224 QS", city: "Dresden", programs: "260+" },
  { name: "Uni Mannheim", short: "UMA", rank: "#251 QS", city: "Mannheim", programs: "180+" },
  { name: "Uni Cologne", short: "UKK", rank: "#271 QS", city: "Cologne", programs: "300+" },
  { name: "Uni Frankfurt", short: "GUF", rank: "#301 QS", city: "Frankfurt", programs: "280+" },
];

// Duplicate for seamless loop
const track = [...universities, ...universities];

export function Universities() {
  return (
    <section id="universities" className="py-16 sm:py-24 bg-bg overflow-hidden">
      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mb-10 sm:mb-12">
        <Reveal>
          <p className="font-satoshi text-xs tracking-[0.25em] uppercase text-dusty-taupe mb-4">
            Top Destinations
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="font-clash font-bold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl text-dust-grey">
            100+ Universities.<br />
            <span className="text-gradient">Infinite Futures.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="font-satoshi text-stone-brown text-sm mt-4 max-w-xl leading-relaxed">
            Safeland International has successfully placed students in Germany&apos;s top public and private
            universities. Upload your emblem images to{" "}
            <code className="text-dusty-taupe text-xs">/public/universities/</code> to display them below.
          </p>
        </Reveal>
      </div>

      {/* Single marquee row — left to right */}
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to right, #F8F5F0, transparent)" }} />
        <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
          style={{ background: "linear-gradient(to left, #F8F5F0, transparent)" }} />
        <div className="flex gap-4 marquee-track">
          {track.map((uni, i) => (
            <UniCard key={i} uni={uni} />
          ))}
        </div>
      </div>

      <div className="max-w-xs sm:max-w-2xl md:max-w-3xl lg:max-w-6xl xl:max-w-7xl 2xl:max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 mt-10 sm:mt-12">
        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="glass rounded-sm px-6 py-4 flex items-center gap-4">
              <div className="font-clash font-bold text-3xl text-dusty-taupe">100+</div>
              <div>
                <div className="font-jakarta font-semibold text-dust-grey text-sm">Partner Universities</div>
                <div className="font-satoshi text-xs text-stone-brown">Public &amp; Private across Germany</div>
              </div>
            </div>
            <motion.button
              className="font-satoshi text-sm px-6 py-3 bg-dusty-taupe text-bg rounded-sm hover:bg-dust-grey transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View All Universities →
            </motion.button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function UniCard({ uni }: { uni: typeof universities[0] }) {
  return (
    <div className="shrink-0 w-52 h-32 bg-surface border border-warm rounded-sm p-4 flex flex-col justify-between hover:border-dusty-taupe/40 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(139,111,94,0.10)] transition-all duration-300 group">
      <div className="w-10 h-10 rounded-sm bg-dusty-taupe/10 border border-dusty-taupe/20 flex items-center justify-center overflow-hidden">
        <span className="font-clash font-bold text-dusty-taupe text-[10px] leading-none text-center px-0.5">
          {uni.short}
        </span>
      </div>
      <div>
        <div className="font-jakarta font-semibold text-dust-grey text-xs leading-tight">{uni.name}</div>
        <div className="flex items-center justify-between mt-1">
          <span className="font-satoshi text-[10px] text-stone-brown">{uni.city}</span>
          <span className="font-satoshi text-[10px] text-dusty-taupe">{uni.rank}</span>
        </div>
        <div className="mt-1 font-satoshi text-[9px] text-stone-brown/70">{uni.programs} programs</div>
      </div>
    </div>
  );
}
