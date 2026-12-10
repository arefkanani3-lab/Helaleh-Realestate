import { motion } from "framer-motion";
import { Link } from "wouter";
import { Vault, Brain, HandshakeIcon } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const pillars = [
  {
    title: "The Off-Market Vault",
    description: "True luxury is rarely advertised. Gain exclusive access to our private portfolio of unlisted, ultra-luxury properties. We leverage our elite network to source off-market assets long before they reach the public domain.",
    icon: <Vault className="text-[#D4AF37]" size={28} />
  },
  {
    title: "AI-Driven Market Intelligence",
    description: "We leave nothing to chance. By fusing advanced artificial intelligence with elite human expertise, we analyze real-time market data, forecast valuations, and identify the most lucrative acquisition opportunities with pinpoint accuracy.",
    icon: <Brain className="text-[#D4AF37]" size={28} />
  },
  {
    title: "Seamless White-Glove Execution",
    description: "From the initial strategic consultation and rigorous due diligence to structuring the deal and final handover, our senior advisors manage every intricate detail of your acquisition flawlessly and securely.",
    icon: <HandshakeIcon className="text-[#D4AF37]" size={28} />
  }
];

export default function PrimeAssetAcquisition() {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="bg-[#0a0a0a] min-h-screen"
    >
      {/* Hero Section */}
      <section className="pt-40 pb-24 md:pt-48 md:pb-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <motion.div variants={fadeUp} className="max-w-4xl mx-auto text-center">
            <h1 className="font-serif text-5xl md:text-7xl text-white leading-tight mb-6">
              Prime Asset Acquisition
            </h1>
            <h2 className="text-xl md:text-2xl text-[#D4AF37] font-light tracking-wide mb-8">
              Elite Property Sourcing for the World's Most Discerning Investors.
            </h2>
            <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-12 max-w-3xl mx-auto">
              We do not simply search the market; we source the extraordinary. At Helaleh Real Estate, property acquisition is treated as a high-level corporate transaction. We secure coveted, off-market real estate in Spain and Dubai, tailored exclusively to your strategic vision and investment portfolio.
            </p>
            <Link href="/consultation">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-4 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#0a0a0a] font-medium tracking-[0.1em] uppercase text-sm rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                data-testid="button-consultation"
              >
                Request a Private Consultation
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* The Philosophy Section */}
      <section className="py-24 md:py-32 border-y border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <motion.div 
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-12">
              Beyond the Public Market.
            </h2>
            <p className="text-white/60 text-lg md:text-xl leading-relaxed">
              Acquiring a trophy asset in Marbella, Madrid or Dubai requires more than browsing public listings. It demands strategic foresight, unrivaled market intelligence, and a deeply connected network. Whether you are seeking a signature waterfront mansion, a bespoke penthouse, or a high-yield investment portfolio, our tailored procurement process is designed to secure properties that align perfectly with your legacy. We act as your dedicated representatives, ensuring absolute discretion and maximum value optimization at every stage of the acquisition journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The Core Pillars Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <motion.h2 
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="font-serif text-3xl md:text-4xl text-white text-center mb-16"
          >
            The Core Pillars
          </motion.h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, i) => (
              <motion.div
                key={pillar.title}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="p-10 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl hover:border-[#D4AF37]/30 transition-all duration-500 group hover:bg-white/[0.05]"
                data-testid={`card-pillar-${i + 1}`}
              >
                <div className="mb-8 group-hover:scale-110 transition-transform duration-500">
                  {pillar.icon}
                </div>
                <h3 className="font-serif text-2xl text-white mb-5">{pillar.title}</h3>
                <p className="text-white/50 text-base leading-relaxed">{pillar.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Section */}
      <section className="py-24 md:py-32 border-t border-white/10">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
          <motion.div 
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="font-serif text-4xl md:text-5xl text-white mb-8">
              Initiate Your Acquisition Strategy
            </h2>
            <p className="text-white/60 text-lg md:text-xl leading-relaxed mb-12">
              Partner with Helaleh Real Estate to navigate the luxury property markets of Spain and Dubai with confidence. Let our experts curate a selection of prime assets specifically for you.
            </p>
            
            <div className="flex items-center justify-center">
              <Link href="/consultation">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#0a0a0a] font-medium tracking-[0.1em] uppercase text-sm rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(212,175,55,0.3)]"
                  data-testid="button-speak-advisor"
                >
                  Speak with an Advisor
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
