import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: "easeOut" }
};

export default function MarketIntelligence() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-28 pb-20">
      {/* 1. The Executive Hero */}
      <section className="px-6 mb-24 md:mb-32 max-w-7xl mx-auto">
        <motion.div {...fadeIn}>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">
            Clarity in a <br />Complex Market.
          </h1>
          <p className="text-xl text-gray-400 mt-8 max-w-2xl leading-relaxed">
            Global Macro Insights. AI-Driven Alpha. Elite Real Estate.
          </p>
        </motion.div>
      </section>

      {/* 2. The Alpha Dashboard */}
      <section className="px-6 mb-32 max-w-7xl mx-auto">
        <motion.div 
          {...fadeIn}
          className="grid grid-cols-1 md:grid-cols-3 gap-12 border-y border-white/10 py-16"
        >
          <div className="text-center md:text-left md:border-r border-white/10 pr-8">
            <span className="block text-6xl font-serif text-[#d4af37] mb-4">AED 25M+</span>
            <p className="text-gray-400 uppercase tracking-[0.2em] text-sm">Surge in Ultra-Prime Transactions</p>
          </div>
          <div className="text-center md:text-left md:border-r border-white/10 px-8">
            <span className="block text-6xl font-serif text-[#d4af37] mb-4">Limited</span>
            <p className="text-gray-400 uppercase tracking-[0.2em] text-sm">Waterfront Supply Scarcity</p>
          </div>
          <div className="text-center md:text-left pl-8">
            <span className="block text-6xl font-serif text-[#d4af37] mb-4">#1</span>
            <p className="text-gray-400 uppercase tracking-[0.2em] text-sm">Global UHNWI Migration Destination</p>
          </div>
        </motion.div>
      </section>

      {/* 3. Ultra-Prime Sectors */}
      <section className="px-6 mb-32 max-w-7xl mx-auto">
        <motion.h2 {...fadeIn} className="text-3xl font-serif mb-12 text-center md:text-left">Strategic High-Net-Worth Enclaves</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Palm Jumeirah", data: "Capital appreciation up 18% YoY" },
            { name: "Jumeira Bay Island", data: "Record-breaking land value density" },
            { name: "Emirates Hills", data: "Highest retention rate of trophy assets" }
          ].map((sector, i) => (
            <motion.div
              key={sector.name}
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: i * 0.1 }}
              className="bg-[#111111] border border-white/10 p-10 rounded-2xl hover:border-[#d4af37]/30 transition-colors"
            >
              <h3 className="text-xl font-serif mb-4 text-white">{sector.name}</h3>
              <p className="text-gray-400 leading-relaxed">{sector.data}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. The Global Arbitrage */}
      <section className="px-6 mb-32 max-w-7xl mx-auto">
        <motion.div {...fadeIn} className="mb-16">
          <h2 className="text-4xl font-serif mb-4">Global Prime Wealth Index</h2>
          <p className="text-gray-400">Square meters of ultra-prime property acquired per AED 1M.</p>
        </motion.div>
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 py-12 border-b border-white/10">
          {[
            { city: "Monaco", value: "16 sqm", highlight: false },
            { city: "New York", value: "34 sqm", highlight: false },
            { city: "London", value: "33 sqm", highlight: false },
            { city: "Dubai", value: "105 sqm", highlight: true }
          ].map((item) => (
            <motion.div 
              key={item.city}
              {...fadeIn}
              className="text-center md:text-left"
            >
              <p className="text-gray-500 uppercase tracking-widest text-xs mb-2">{item.city}</p>
              <p className={`font-serif ${item.highlight ? 'text-[#d4af37] text-4xl md:text-5xl' : 'text-gray-400 text-3xl'}`}>
                {item.value}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. The Invisible Market */}
      <section className="mb-32 bg-[#080808] py-24 border-y border-white/5">
        <div className="px-6 max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="max-w-3xl">
            <h2 className="text-3xl md:text-4xl font-serif text-[#d4af37] mb-8">The Invisible Market</h2>
            <p className="text-xl text-gray-400 leading-relaxed font-serif italic">
              "With over 45% of Dubai’s AED 50M+ transactions occurring entirely off-market, the city’s true trophy assets remain invisible to the public. These exchanges happen in the shadows of private networks, away from the noise of portals. Helaleh secures your seat at the table, providing unrivaled access to this ultra-prime deal flow."
            </p>
          </motion.div>
        </div>
      </section>

      {/* 6. The Director's Verdict */}
      <section className="px-6 mb-32 max-w-5xl mx-auto">
        <motion.div {...fadeIn} className="text-center flex flex-col items-center">
          <Quote size={64} className="text-[#d4af37]/20 mb-8" />
          <p className="text-2xl md:text-4xl font-serif italic text-white/90 leading-tight mb-8">
            "We are no longer in a phase of broad accumulation. 2026 marks a shift from volume to value. We are moving into a period of strategic positioning, targeting unique trophy assets that will soon be completely unavailable due to extreme supply constraints."
          </p>
          <p className="text-sm tracking-[0.4em] uppercase text-gray-500 font-bold">
            - HEAD OF PRIVATE OFFICE, HELALEH
          </p>
        </motion.div>
      </section>

      {/* 7. The Gated Dossier */}
      <section className="px-6 mb-16 max-w-7xl mx-auto">
        <motion.div
          {...fadeIn}
          className="bg-gradient-to-br from-[#111111] to-[#0d0d0d] border border-[#d4af37]/20 rounded-2xl p-10 md:p-16 text-center"
        >
          <p className="text-[#d4af37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Private Intelligence</p>
          <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 leading-tight">
            Access the Off-Market Dossier
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            Our quarterly intelligence report covers unreported transactions, emerging micro-markets, and curated off-plan opportunities unavailable on any public portal.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-3 px-10 py-4 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-xl text-xs tracking-[0.2em] uppercase font-bold shadow-2xl hover:scale-[1.02] transition-all"
          >
            Request Private Access
          </a>
        </motion.div>
      </section>
    </div>
  );
}
