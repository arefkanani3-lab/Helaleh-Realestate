import { motion } from "framer-motion";
import { Shield, Lock, Zap } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function About() {
  const sections = [
    {
      title: "Unrivaled Market Intelligence",
      description: "Harnessing real-time data and AI to spot the next high-growth areas in Spain and Dubai.",
      icon: <Zap className="text-[#D4AF37]" size={24} />
    },
    {
      title: "The Off-Market Vault",
      description: "Exclusive access to pocket listings and ultra-luxury estates never seen on the public market.",
      icon: <Lock className="text-[#D4AF37]" size={24} />
    },
    {
      title: "Seamless Execution",
      description: "End-to-end white-glove service, from initial advisory to keys in hand and beyond.",
      icon: <Shield className="text-[#D4AF37]" size={24} />
    }
  ];

  return (
    <motion.div 
      initial="hidden"
      animate="visible"
      className="bg-[#0a0a0a] min-h-screen pt-32 pb-24"
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-12 lg:gap-20 items-center mb-24">
        <motion.div variants={fadeUp} className="max-w-4xl">
          <p className="text-[#D4AF37] text-xs tracking-[0.4em] uppercase mb-6 font-medium">Our Ethos</p>
          <h1 className="font-serif text-4xl md:text-6xl text-white leading-tight mb-8">
            The Helaleh Standard: <br />
            <span className="italic text-white/90">Where Technology Meets Ultra-Luxury</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl leading-relaxed">
            Helaleh Real Estate advises international buyers and investors in two of the world's most desirable property markets: Spain and Dubai. Based in Spain and active in Dubai, Helaleh guides clients buying on the Costa del Sol, in Madrid and Barcelona, in Dubai's prime communities — and those moving between the two, combining market data with a personal, discreet service.
          </p>
        </motion.div>

        <motion.div variants={fadeUp} className="relative max-w-md w-full mx-auto lg:mx-0 lg:justify-self-end" data-testid="about-portrait">
          <div className="hidden sm:block absolute -inset-3 border border-[#D4AF37]/30 rounded-2xl translate-x-4 translate-y-4" aria-hidden="true" />
          <div className="relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/10">
            <img src="/helaleh-about.jpg" alt="Helaleh, founder of Helaleh Real Estate" className="w-full h-full object-cover object-top" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a]/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6">
              <p className="font-serif text-2xl text-white">Helaleh</p>
              <p className="text-[#D4AF37] text-[10px] tracking-[0.3em] uppercase mt-1">Founder · Spain &amp; Dubai</p>
            </div>
          </div>
        </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {sections.map((section, i) => (
            <motion.div
              key={section.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-10 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl hover:border-[#D4AF37]/30 transition-all duration-500 group"
            >
              <div className="mb-6 group-hover:scale-110 transition-transform duration-500">
                {section.icon}
              </div>
              <h3 className="font-serif text-xl text-white mb-4">{section.title}</h3>
              <p className="text-white/40 text-sm leading-relaxed">{section.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
