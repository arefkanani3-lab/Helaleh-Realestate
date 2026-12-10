import { motion } from "framer-motion";
import { ArrowLeft, BarChart3, Camera, Globe, Gavel, CheckCircle2 } from "lucide-react";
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
    title: "Precision Valuation",
    description: "We discard guesswork. Utilizing proprietary AI-driven market analytics and in-depth knowledge of the Spanish and Dubai markets, we accurately price your asset to ensure maximum yield without prolonged market exposure.",
    icon: <BarChart3 className="text-[#D4AF37]" size={24} />,
    tag: "Phase I"
  },
  {
    number: "02",
    title: "Cinematic Curation",
    description: "Our in-house creative team produces bespoke, Hollywood-grade marketing materials. From architectural photography and drone videography to private hardcover lookbooks, we craft a compelling narrative around your property.",
    icon: <Camera className="text-[#D4AF37]" size={24} />,
    tag: "Phase II"
  },
  {
    number: "03",
    title: "The Global Whisper Network",
    description: "To protect your privacy, we initiate targeted, off-market campaigns. Your property is discreetly pitched directly to qualified international buyers and private wealth networks, keeping it exclusive and highly desirable.",
    icon: <Globe className="text-[#D4AF37]" size={24} />,
    tag: "Phase III"
  },
  {
    number: "04",
    title: "Ruthless Negotiation & Closing",
    description: "Our directors act as your protective shield. We aggressively negotiate on your behalf to secure the highest possible exit value, while our legal concierge ensures a frictionless, secure, and swift transfer of ownership.",
    icon: <Gavel className="text-[#D4AF37]" size={24} />,
    tag: "Phase IV"
  }
];

export default function AssetDisposition() {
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
            <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Premium Asset Disposition</p>
            <h1 className="font-serif text-5xl md:text-7xl text-white leading-[1.1] mb-8">
              Mastering the <br />
              <span className="italic text-white/90">Global Sale.</span>
            </h1>
            <h2 className="text-white/80 text-xl md:text-2xl font-serif mb-8 leading-relaxed">
              Positioning Elite Real Estate in Spain and Dubai for Maximum Return and Absolute Discretion.
            </h2>
            <p className="text-white/50 text-lg leading-relaxed max-w-xl">
              Your property is a masterpiece, and it deserves to be presented as one. We do not simply 'list' properties; we launch them. Helaleh bypasses public noise to present your asset directly to our private network of UHNW individuals, global family offices, and elite wealth managers.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10 group"
          >
            <img 
              src="https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&q=80" 
              className="w-full h-full object-cover grayscale brightness-50 transition-transform duration-1000 group-hover:scale-110"
              alt="Premium Architecture"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent" />
            <div className="absolute inset-0 bg-[#D4AF37]/5 mix-blend-overlay" />
          </motion.div>
        </div>

        {/* Methodology Stepper */}
        <div className="mb-48 relative">
          <div className="text-center mb-24">
            <motion.h3 variants={fadeUp} className="font-serif text-3xl md:text-5xl text-white mb-6">
              The Helaleh Methodology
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
              Maximum Value. Global Reach. <br />
              <span className="italic text-white/80">Complete Confidentiality.</span>
            </h3>
            <p className="text-white/40 text-lg mb-12">
              Ready to position your asset for an elite exit? Our directors are standing by for a private consultation.
            </p>
            <Link href="/contact">
              <button className="px-12 py-6 bg-gradient-to-r from-[#F3E5AB] via-[#D4AF37] to-[#AA771C] text-[#1A1A1A] rounded-xl text-[12px] tracking-[0.2em] uppercase font-bold shadow-2xl hover:scale-105 active:scale-95 transition-all duration-500 cursor-pointer">
                Request a Private Valuation
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
