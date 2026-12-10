import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Key, PieChart, RefreshCw, Sparkles } from "lucide-react";
import { Link } from "wouter";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
};

const phases = [
  {
    number: "01",
    title: "AI-Powered Market Forecasting",
    description: "We don't follow trends; we predict them. By analyzing macro-economic shifts, infrastructure developments, and AI-driven lifestyle data, we pinpoint emerging luxury communities with the highest potential for capital appreciation.",
    icon: <TrendingUp className="text-[#D4AF37]" size={24} />,
    tag: "Phase I"
  },
  {
    number: "02",
    title: "VIP Off-Plan & Early Access",
    description: "Timing is everything. Through our top-tier developer partnerships (Emaar, Omniyat, Nakheel), our investors receive exclusive 'first-pick' access to pre-launch projects, securing the best units at the absolute lowest entry prices.",
    icon: <Key className="text-[#D4AF37]" size={24} />,
    tag: "Phase II"
  },
  {
    number: "03",
    title: "Strategic Diversification",
    description: "We construct resilient portfolios tailored to your risk profile. From high-yield short-term rental apartments in Downtown to ultra-luxury waterfront mansions, we balance immediate cash flow with long-term legacy wealth.",
    icon: <PieChart className="text-[#D4AF37]" size={24} />,
    tag: "Phase III"
  },
  {
    number: "04",
    title: "Exit Strategy & Reinvestment",
    description: "A great investment requires a flawless exit. We constantly monitor your portfolio's performance, advising you on the exact optimal moment to hold, flip, or restructure your assets to compound your wealth.",
    icon: <RefreshCw className="text-[#D4AF37]" size={24} />,
    tag: "Phase IV"
  }
];

export default function PortfolioAdvisory() {
  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="bg-[#0a0a0a] min-h-screen pt-32 pb-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        {/* Navigation */}
        <motion.div variants={fadeUp} className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-white/40 hover:text-[#D4AF37] transition-colors group">
            <ArrowLeft size={16} className="transition-transform group-hover:-translate-x-1" />
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold">Back to Services</span>
          </Link>
        </motion.div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32 items-center">
          <motion.div variants={fadeUp}>
            <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Strategic Portfolio Advisory</p>
            <h1 className="font-serif text-5xl md:text-7xl text-white leading-[1.1] mb-8">
              Data-Driven <br />
              <span className="italic text-white/90">Wealth Creation.</span>
            </h1>
            <h2 className="text-white/80 text-xl md:text-2xl font-serif mb-8 leading-relaxed">
              Building, optimizing, and scaling real estate portfolios across Spain and Dubai.
            </h2>
            <p className="text-white/50 text-lg leading-relaxed max-w-xl">
              Real estate investment at the highest level requires more than capital; it requires foresight. At Helaleh, we merge elite human market intelligence with proprietary AI analytics to identify lucrative opportunities—often long before they become public knowledge.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 group"
          >
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80" 
              className="w-full h-full object-cover grayscale brightness-50 transition-transform duration-1000 group-hover:scale-110"
              alt="Data Analysis Abstract"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-[#D4AF37]/5 mix-blend-overlay" />
          </motion.div>
        </div>

        {/* Methodology Stepper */}
        <div className="mb-48 relative">
          <div className="text-center mb-24">
            <motion.h3 variants={fadeUp} className="font-serif text-3xl md:text-5xl text-white mb-6">
              Investment Methodology
            </motion.h3>
            <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto" />
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="relative space-y-12"
          >
            {/* Vertical Line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-white/5 via-white/20 to-white/5 hidden lg:block -translate-x-1/2" />

            {phases.map((phase, index) => (
              <motion.div 
                key={phase.number}
                variants={fadeUp}
                className={`relative flex flex-col lg:flex-row items-center gap-8 lg:gap-24 ${index % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                {/* Connector Dot */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0a0a0a] border border-[#D4AF37] z-10 hidden lg:block shadow-[0_0_15px_rgba(212,175,55,0.4)]" />

                {/* Content Card */}
                <div className="w-full lg:w-1/2">
                  <div className="p-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-[#D4AF37]/30 transition-all duration-500 group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
                      <span className="text-8xl font-serif text-white">{phase.number}</span>
                    </div>
                    
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#D4AF37]/10 flex items-center justify-center border border-[#D4AF37]/20 group-hover:bg-[#D4AF37] group-hover:text-black transition-all duration-500">
                        {phase.icon}
                      </div>
                      <span className="text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase font-bold">{phase.tag}</span>
                    </div>
                    
                    <h4 className="font-serif text-2xl text-white mb-4 group-hover:text-[#D4AF37] transition-colors">{phase.title}</h4>
                    <p className="text-white/40 text-sm leading-relaxed">{phase.description}</p>
                  </div>
                </div>

                {/* Empty space for alignment on desktop */}
                <div className="w-full lg:w-1/2 hidden lg:block" />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* CTA Section */}
        <motion.div 
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative rounded-3xl overflow-hidden p-12 md:p-24 text-center border border-white/10"
        >
          <div className="absolute inset-0 bg-white/[0.02] backdrop-blur-3xl" />
          <div className="absolute inset-0 bg-gradient-to-br from-[#D4AF37]/5 via-transparent to-transparent" />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h3 className="font-serif text-3xl md:text-5xl text-white mb-8 leading-tight">
              Unparalleled Insights. <br />
              <span className="italic text-white/80">Exponential Growth.</span>
            </h3>
            <p className="text-white/40 text-lg mb-12">
              Ready to construct a market-leading portfolio? Our advisory team is ready to audit your investment strategy.
            </p>
            <Link href="/contact">
              <button className="px-12 py-6 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-xl text-[12px] tracking-[0.2em] uppercase font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all duration-500 cursor-pointer">
                Schedule an Investment Audit
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
