import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeIn = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: "easeOut" }
};

export default function StrategicAdvisory() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-28 pb-20">
      {/* 1. The Boardroom Hero */}
      <section className="px-6 mb-24 md:mb-32 max-w-7xl mx-auto">
        <motion.div {...fadeIn}>
          <h1 className="text-5xl md:text-7xl font-serif text-white leading-tight">
            Beyond Acquisition. <br />True Wealth Architecture.
          </h1>
          <p className="text-xl text-gray-400 mt-8 max-w-2xl leading-relaxed">
            A proprietary framework for structuring high-yield, tax-efficient, and generational portfolios in the UAE.
          </p>
        </motion.div>
      </section>

      {/* 2. The Helaleh Blueprint (3 Pillars) */}
      <section className="px-6 mb-32 max-w-7xl mx-auto">
        <motion.h2 {...fadeIn} className="text-3xl font-serif mb-12 text-center md:text-left">The Helaleh Methodology</motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { id: "01", title: "Precision Entry", text: "Identifying off-market, undervalued trophy assets before they reach the public sector." },
            { id: "02", title: "Yield Optimization", text: "Engineered for maximum returns through well-timed asset acquisition, value enhancement, and strategic exit." },
            { id: "03", title: "Generational Preservation", text: "Legal structuring for 100% tax-free succession and long-term asset protection." }
          ].map((pillar, i) => (
            <motion.div
              key={pillar.id}
              {...fadeIn}
              transition={{ ...fadeIn.transition, delay: i * 0.1 }}
              className="bg-[#111111] border border-white/10 p-10 rounded-2xl hover:border-[#d4af37]/30 transition-colors group"
            >
              <span className="text-[#d4af37] font-serif text-lg mb-4 block opacity-50 group-hover:opacity-100 transition-opacity">{pillar.id} /</span>
              <h3 className="text-2xl font-serif mb-4 text-white">{pillar.title}</h3>
              <p className="text-gray-400 leading-relaxed">{pillar.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. Jurisdictional Arbitrage & Fiscal Sovereignty */}
      <section className="mb-32 bg-gradient-to-r from-[#111] to-[#0a0a0a] border-y border-[#d4af37]/20 py-24">
        <div className="px-6 max-w-7xl mx-auto">
          <motion.div {...fadeIn} className="max-w-4xl">
            <h2 className="text-3xl md:text-5xl font-serif text-[#d4af37] mb-8">Fiscal Planning & Wealth Sovereignty in Dubai</h2>
            <p className="text-xl text-gray-300 leading-relaxed font-serif italic">
              "For investors from high-tax domiciles, Dubai residency is not simply a lifestyle upgrade — it is a strategic wealth decision. Establish a 0% capital gains base in one of the world's most transparent and well-regulated financial centres, and structurally reposition your portfolio within a jurisdiction built for long-term prosperity."
            </p>
          </motion.div>
        </div>
      </section>

      {/* 4. The 10-Year Horizon (Data Visualization) */}
      <section className="px-6 mb-32 max-w-7xl mx-auto text-center">
        <motion.div {...fadeIn} className="mb-20">
          <h2 className="text-4xl font-serif mb-4">The Compounding Advantage</h2>
          <p className="text-gray-400 text-lg">Projected 10-year net yield of AED 10M invested, factoring in local tax policies.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-end">
          <motion.div {...fadeIn} className="p-8 border-b border-white/5 md:border-b-0 md:border-r">
            <p className="text-gray-500 uppercase tracking-widest text-xs mb-4">New York / California</p>
            <p className="text-gray-400 font-serif text-3xl mb-2">AED 13.2M</p>
            <p className="text-[10px] text-white/20 uppercase tracking-tighter">Heavy Capital Gains & State Taxes</p>
          </motion.div>
          
          <motion.div {...fadeIn} className="p-8 order-last md:order-none">
            <p className="text-[#d4af37] uppercase tracking-widest text-xs mb-4 font-bold">Dubai</p>
            <p className="text-[#d4af37] font-serif text-5xl md:text-6xl mb-2 drop-shadow-[0_0_15px_rgba(212,175,55,0.3)]">AED 18.5M</p>
            <p className="text-[10px] text-[#d4af37]/40 uppercase tracking-tighter">0% Property Tax, 0% Capital Gains</p>
          </motion.div>

          <motion.div {...fadeIn} className="p-8 border-b border-white/5 md:border-b-0 md:border-l">
            <p className="text-gray-500 uppercase tracking-widest text-xs mb-4">London / Sydney</p>
            <p className="text-gray-400 font-serif text-3xl mb-2">AED 12.8M</p>
            <p className="text-[10px] text-white/20 uppercase tracking-tighter">Stamp Duty, Capital Gains & Inheritance Tax</p>
          </motion.div>
        </div>
      </section>

      {/* 5. The Boardroom CTA */}
      <section className="px-6 max-w-4xl mx-auto">
        <motion.div 
          {...fadeIn}
          className="text-center bg-gradient-to-b from-[#111111] to-transparent p-16 rounded-[3rem] border border-white/5"
        >
          <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white">Architect Your Legacy.</h2>
          <p className="text-gray-400 text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            Commission a bespoke wealth allocation strategy tailored to your global portfolio.
          </p>
          <Link href="/contact">
            <button
              className="cursor-pointer px-12 py-6 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-full text-sm tracking-[0.3em] uppercase font-bold transition-all duration-300 hover:scale-[1.05] hover:shadow-[0_0_50px_rgba(212,175,55,0.4)] active:scale-[0.98]"
              data-testid="button-schedule-private-session"
            >
              SCHEDULE PRIVATE SESSION
            </button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}
